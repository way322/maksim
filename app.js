// =============================================================================
// ГЛАВНОЕ ПРИЛОЖЕНИЕ
// =============================================================================

function App() {
    const [currentStage, setCurrentStage] = useState('welcome');
    const [currentQuestionSet, setCurrentQuestionSet] = useState([]);
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [interestAnswers, setInterestAnswers] = useState({});
    const [facultyDeepAnswers, setFacultyDeepAnswers] = useState({});
    const [facultyResult, setFacultyResult] = useState(null);
    const [specialtyResults, setSpecialtyResults] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState(null);

    // Запуск общего теста (10 вопросов)
    const startTest = () => {
        setCurrentQuestionSet(INTEREST_QUESTIONS);
        setCurrentStage('interestTest');
        setCurrentQuestionIndex(0);
        setInterestAnswers({});
        setError(null);
    };

    // Обработка ответов общего теста
    const handleInterestAnswer = async (answer) => {
        const currentQuestion = currentQuestionSet[currentQuestionIndex];
        const newAnswers = {
            ...interestAnswers,
            [currentQuestion.id]: answer
        };
        
        setInterestAnswers(newAnswers);

        if (currentQuestionIndex === currentQuestionSet.length - 1) {
            setIsLoading(true);
            setError(null);
            
            try {
                const faculty = await getFacultyRecommendation(newAnswers);
                setFacultyResult(faculty);
                setCurrentStage('facultyResult');
            } catch (err) {
                setError(err.message);
                setCurrentStage('error');
            } finally {
                setIsLoading(false);
            }
        } else {
            setCurrentQuestionIndex(currentQuestionIndex + 1);
        }
    };

    // Запуск углубленного теста по факультету
    const startFacultyDeepTest = () => {
        if (facultyResult && facultyResult.faculty) {
            const deepQuestions = FACULTY_DEEP_QUESTIONS[facultyResult.faculty] || getDefaultDeepQuestions();
            setCurrentQuestionSet(deepQuestions);
            setCurrentStage('facultyDeepTest');
            setCurrentQuestionIndex(0);
            setFacultyDeepAnswers({});
        }
    };

    // Обработка ответов углубленного теста
    const handleFacultyDeepAnswer = async (answer) => {
        const currentQuestion = currentQuestionSet[currentQuestionIndex];
        const newAnswers = {
            ...facultyDeepAnswers,
            [currentQuestion.id]: answer
        };
        
        setFacultyDeepAnswers(newAnswers);

        if (currentQuestionIndex === currentQuestionSet.length - 1) {
            setIsLoading(true);
            setError(null);
            
            try {
                const specialties = await getSpecialtyRecommendations(
                    interestAnswers, 
                    newAnswers, 
                    facultyResult.faculty
                );
                setSpecialtyResults(specialties);
                setCurrentStage('finalResults');
            } catch (err) {
                setError(err.message);
                setCurrentStage('error');
            } finally {
                setIsLoading(false);
            }
        } else {
            setCurrentQuestionIndex(currentQuestionIndex + 1);
        }
    };

    const handleRestart = () => {
        setCurrentStage('welcome');
        setInterestAnswers({});
        setFacultyDeepAnswers({});
        setFacultyResult(null);
        setSpecialtyResults([]);
        setError(null);
    };

    const handleRetry = () => {
        setError(null);
        setCurrentStage('welcome');
    };

    const renderCurrentScreen = () => {
        if (isLoading) {
            return <LoadingSpinner />;
        }

        if (error) {
            return <ErrorScreen error={error} onRetry={handleRetry} />;
        }

        switch (currentStage) {
            case 'welcome':
                return <WelcomeScreen onStart={startTest} />;
            
            case 'interestTest':
                const interestQuestion = currentQuestionSet[currentQuestionIndex];
                return (
                    <div className="w-full max-w-2xl mx-auto bg-white rounded-xl shadow-sm p-6">
                        <QuestionStep
                            question={interestQuestion}
                            onAnswer={handleInterestAnswer}
                            currentStep={currentQuestionIndex + 1}
                            totalSteps={currentQuestionSet.length}
                            testType="общий"
                        />
                    </div>
                );
            
            case 'facultyResult':
                return (
                    <FacultyResult 
                        result={facultyResult} 
                        onContinue={startFacultyDeepTest} 
                    />
                );
            
            case 'facultyDeepTest':
                const deepQuestion = currentQuestionSet[currentQuestionIndex];
                return (
                    <div className="w-full max-w-2xl mx-auto bg-white rounded-xl shadow-sm p-6">
                        <QuestionStep
                            question={deepQuestion}
                            onAnswer={handleFacultyDeepAnswer}
                            currentStep={currentQuestionIndex + 1}
                            totalSteps={currentQuestionSet.length}
                            testType="углубленный"
                            faculty={facultyResult.faculty}
                        />
                    </div>
                );
            
            case 'finalResults':
                return <FinalResults results={specialtyResults} onRestart={handleRestart} faculty={facultyResult.faculty} />;
            
            default:
                return <WelcomeScreen onStart={startTest} />;
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 py-8 px-4">
            <div className="container mx-auto">
                {/* Убираем header на главной странице, так как логотип уже есть в WelcomeScreen */}
                {currentStage !== 'welcome' && (
                    <header className="text-center mb-8">
                        <h1 className="text-xl font-bold text-gray-800 mb-2">
                            ВГУ им. П.М. Машерова
                        </h1>
                        <p className="text-gray-600 text-sm">
                            Профориентационный тест
                        </p>
                    </header>
                )}

                <main>
                    {renderCurrentScreen()}
                </main>

                <footer className="text-center mt-8 text-sm text-gray-500">
                    <p className="mt-1">© 2026 ВГУ им. П.М. Машерова</p>
                </footer>
            </div>
        </div>
    );
}

// =============================================================================
// ЗАПУСК ПРИЛОЖЕНИЯ
// =============================================================================

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);