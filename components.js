// =============================================================================
// КОМПОНЕНТЫ ИНТЕРФЕЙСА
// =============================================================================

function WelcomeScreen({ onStart }) {
    return (
        <div className="text-center p-6 max-w-2xl mx-auto fade-in">
            {/* Логотип ВГУ */}
            <div className="mb-8 flex justify-center">
                <div className="bg-white p-3 rounded-xl shadow-lg border border-blue-100">
                    <img 
                        src="maxresdefault.png" 
                        alt="ВГУ имени П.М. Машерова"
                        className="max-w-full h-auto rounded-lg"
                        style={{ 
                            maxWidth: '350px',
                            width: '100%',
                            height: 'auto'
                        }}
                        onError={(e) => {
                            // Fallback если изображение не загрузится
                            e.target.style.display = 'none';
                            const fallback = document.createElement('div');
                            fallback.className = 'bg-blue-800 text-white p-4 rounded-lg text-center';
                            fallback.innerHTML = `
                                <div class="text-xl font-bold">ВИТЕБСКИЙ</div>
                                <div class="text-lg font-semibold">ГОСУДАРСТВЕННЫЙ УНИВЕРСИТЕТ</div>
                                <div class="text-md">имени П.М. МАШЕРОВА</div>
                            `;
                            e.target.parentNode.appendChild(fallback);
                        }}
                    />
                </div>
            </div>

            <h1 className="text-3xl font-bold text-blue-800 mb-4">
                Найди свою специальность в ВГУ
            </h1>
            <p className="text-gray-600 mb-6 text-lg leading-relaxed">
                Пройди профориентационный тест и мы подберем для тебя 
                идеальные специальности в ВГУ имени П.М. Машерова 
                на основе твоих интересов и способностей!
            </p>
            
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
                <p className="text-blue-700 font-medium">
                    🎯 Тест определит:
                </p>
                <ul className="text-blue-600 text-sm mt-2 text-left max-w-md mx-auto">
                    <li>• Наиболее подходящий факультет</li>
                    <li>• Конкретные специальности</li>
                    <li>• Проходные баллы и план приёма</li>
                    <li>• Будущие профессии</li>
                </ul>
            </div>

            <button 
                onClick={onStart}
                className="px-8 py-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium transition-colors shadow-lg text-lg transform hover:scale-105 transition-transform"
            >
                Начать тест
            </button>
            
            <p className="text-gray-500 text-sm mt-4">
                Тест займет 5-10 минут
            </p>
        </div>
    );
}

function AnswerOption({ option, isSelected, onSelect }) {
    return (
        <div 
            onClick={() => onSelect(option.text)}
            className={`p-4 border-2 rounded-lg cursor-pointer transition-all duration-200 ${
                isSelected 
                    ? 'border-blue-500 bg-blue-50 ring-2 ring-blue-200 scale-105' 
                    : 'border-gray-300 hover:border-blue-400 hover:bg-gray-50'
            }`}
        >
            <div className="flex items-center gap-3">
                <span className="text-2xl">{option.emoji}</span>
                <span className="font-medium text-gray-800">{option.text}</span>
            </div>
        </div>
    );
}

function QuestionStep({ question, onAnswer, currentStep, totalSteps, testType, faculty }) {
    const [selected, setSelected] = useState(null);
    const [inputValue, setInputValue] = useState('');
    const [error, setError] = useState('');

    // Проверяем, является ли вопрос полем ввода
    const isInputQuestion = question.type === 'input';

    const handleSelect = (answer) => {
        setSelected(answer);
        setError('');
    };

    const handleInputChange = (e) => {
        const value = e.target.value;
        setInputValue(value);
        setError('');
        
        // Базовая валидация
        if (value && question.validation) {
            const numValue = parseInt(value);
            if (isNaN(numValue) || numValue < question.validation.min || numValue > question.validation.max) {
                setError(question.validation.message);
            }
        }
    };

    const handleNext = () => {
        if (isInputQuestion) {
            if (!inputValue.trim()) {
                setError('Пожалуйста, введите ваши баллы');
                return;
            }
            
            const numValue = parseInt(inputValue);
            if (isNaN(numValue) || numValue < question.validation.min || numValue > question.validation.max) {
                setError(question.validation.message);
                return;
            }
            
            onAnswer(inputValue);
            setInputValue('');
        } else {
            if (selected) {
                onAnswer(selected);
                setSelected(null);
            }
        }
    };

    const progress = ((currentStep) / totalSteps) * 100;

    return (
        <div className="max-w-2xl mx-auto fade-in">
            <div className="mb-4">
                {testType === "углубленный" && faculty && (
                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 mb-3">
                        <p className="text-blue-800 font-medium text-sm">
                            📚 Углубленный тест для факультета: <strong>{faculty}</strong>
                        </p>
                        <p className="text-blue-600 text-xs mt-1">
                            Ответьте на вопросы для точного подбора специальности
                        </p>
                    </div>
                )}
                
                <div className="flex justify-between text-sm text-gray-500 mb-2">
                    <span>
                        {testType === "углубленный" ? "Углубленный вопрос" : "Общий вопрос"} {currentStep} из {totalSteps}
                    </span>
                    <span>{Math.round(progress)}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3">
                    <div 
                        className="bg-blue-600 h-3 rounded-full progress-bar"
                        style={{ width: `${progress}%` }}
                    ></div>
                </div>
            </div>

            <h2 className="text-xl font-semibold mb-6 text-gray-800">
                {question.text}
            </h2>

            {isInputQuestion ? (
                <div className="mb-6">
                    <div className="relative">
                        <input
                            type="number"
                            value={inputValue}
                            onChange={handleInputChange}
                            placeholder={question.placeholder}
                            className="w-full p-4 border-2 border-gray-300 rounded-lg text-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all"
                            min={question.validation?.min}
                            max={question.validation?.max}
                        />
                        <div className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400">
                            баллов
                        </div>
                    </div>
                    {error && (
                        <p className="text-red-500 text-sm mt-2">{error}</p>
                    )}
                    <p className="text-gray-500 text-sm mt-2">
                        💡 Подсказка: введите сумму баллов за 3 предмета ЦТ/ЦЭ
                    </p>
                </div>
            ) : (
                <div className="grid gap-3 mb-6">
                    {question.options.map((option, index) => (
                        <AnswerOption
                            key={index}
                            option={option}
                            isSelected={selected === option.text}
                            onSelect={handleSelect}
                        />
                    ))}
                </div>
            )}

            <button
                onClick={handleNext}
                disabled={isInputQuestion ? !inputValue.trim() || !!error : !selected}
                className="w-full py-3 bg-blue-600 text-white rounded-lg disabled:bg-gray-400 disabled:cursor-not-allowed font-medium hover:bg-blue-700 transition-colors text-lg"
            >
                {currentStep === totalSteps ? 'Узнать результат' : 'Далее'}
            </button>
        </div>
    );
}

function LoadingSpinner({ message = "Мы анализируем твои ответы..." }) {
    return (
        <div className="text-center p-8 fade-in">
            <div className="loading-spinner mx-auto mb-4"></div>
            <h3 className="text-lg font-semibold text-gray-700 mb-2">Идет подбор рекомендаций</h3>
            <p className="text-gray-600">{message}</p>
            <p className="text-sm text-gray-500 mt-2">Обычно это занимает 10-20 секунд</p>
        </div>
    );
}

function FacultyResult({ result, onContinue }) {
    return (
        <div className="max-w-2xl mx-auto text-center p-6 fade-in">
            <h2 className="text-2xl font-bold text-green-600 mb-4">
                🎉 Твой факультет!
            </h2>
            
            <div className="bg-green-50 border-2 border-green-200 rounded-xl p-6 mb-6">
                <h3 className="text-xl font-bold text-green-800 mb-3">
                    {result.faculty}
                </h3>
                <p className="text-gray-700 text-left">{result.reason}</p>
            </div>

            <p className="text-gray-600 mb-6">
                Отлично! Теперь давай подберем конкретные специальности на этом факультете.
            </p>

            <button
                onClick={onContinue}
                className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 font-medium text-lg transition-colors"
            >
                Подобрать специальности →
            </button>
        </div>
    );
}

function SpecialtyCard({ specialty, index, userScore }) {
    const [score, setScore] = useState(0);

    useEffect(() => {
        const timer = setTimeout(() => {
            setScore(specialty.match_score);
        }, 300 * (index + 1));
        return () => clearTimeout(timer);
    }, [specialty.match_score, index]);

    // Функция для оценки шансов поступления
    const getAdmissionChance = () => {
        if (!userScore) return null;
        
        const numScore = parseInt(userScore);
        const specialtyAvgScore = getSpecialtyAverageScore(specialty.specialty);
        
        if (!specialtyAvgScore) return null;
        
        if (numScore >= specialtyAvgScore + 30) return "🎯 Высокие шансы";
        if (numScore >= specialtyAvgScore) return "👍 Хорошие шансы"; 
        if (numScore >= specialtyAvgScore - 30) return "⚠️ Средние шансы";
        return "💡 Низкие шансы - рекомендовано улучшить баллы";
    };

    const admissionChance = getAdmissionChance();

    return (
        <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-lg fade-in hover:shadow-xl transition-shadow">
            <div className="flex justify-between items-start mb-4">
                <div className="flex-1">
                    <p className="text-sm text-blue-600 font-semibold mb-1">{specialty.faculty}</p>
                    <h3 className="text-xl font-bold text-gray-800 mb-2">{specialty.specialty}</h3>
                </div>
                <div className="text-right">
                    <span className="text-2xl font-bold text-blue-600">{score}%</span>
                    <div className="text-sm text-gray-500">совпадение</div>
                </div>
            </div>

            <p className="text-gray-600 mb-4 leading-relaxed">{specialty.match_reason}</p>

            {/* Блок с оценкой шансов поступления */}
            {admissionChance && (
                <div className="mb-4 p-3 bg-blue-50 rounded-lg border border-blue-200">
                    <p className="text-sm font-medium text-blue-800">
                        {admissionChance}
                    </p>
                    {userScore && (
                        <p className="text-xs text-blue-600 mt-1">
                            Ваши баллы: {userScore} | Обычный проходной: {getSpecialtyAverageScore(specialty.specialty) || 'уточняйте'}
                        </p>
                    )}
                </div>
            )}

            <div className="mb-4">
                <div className="flex justify-between text-sm text-gray-500 mb-2">
                    <span>Совпадение с интересами</span>
                    <span>{score}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3">
                    <div 
                        className="bg-gradient-to-r from-blue-500 to-purple-600 h-3 rounded-full progress-bar"
                        style={{ width: `${score}%` }}
                    ></div>
                </div>
            </div>

            <div>
                <h4 className="font-semibold text-gray-700 mb-3">🚀 Возможные профессии:</h4>
                <div className="flex flex-wrap gap-2">
                    {specialty.career_paths.map((job, i) => (
                        <span 
                            key={i}
                            className="px-3 py-1 bg-gradient-to-r from-blue-100 to-purple-100 text-blue-800 rounded-full text-sm font-medium border border-blue-200"
                        >
                            {job}
                        </span>
                    ))}
                </div>
            </div>
        </div>
    );
}

// Вспомогательная функция для получения средних баллов по специальностям
function getSpecialtyAverageScore(specialtyName) {
    const scoreData = {
        "Программная инженерия": 316,
        "Информационные системы и технологии": 289,
        "Прикладная информатика": 281,
        "Правоведение": 342,
        "Международное право": 370,
        "Психология": 301,
        "Романо-германская филология": 331,
        "Историческое образование": 294,
        "Начальное образование": 285,
        "Образование в области физической культуры": 246,
        "Художественное образование": 249,
        "Биология": 262,
        "Микробиология": 250, // примерный
        "Экология": 240 // примерный
    };
    
    return scoreData[specialtyName];
}

function FinalResults({ results, onRestart, faculty }) {
    // Находим баллы ЦТ пользователя
    const userScore = Object.values(results[0]?.facultyDeepAnswers || {})
        .find((answer, index) => {
            // Ищем ответ на вопрос о баллах ЦТ
            return typeof answer === 'string' && !isNaN(parseInt(answer));
        });

    // Функция для фильтрации данных по факультету
    const getFilteredAdmissionData = () => {
        const facultyMapping = {
            "Факультет математики и информационных технологий": [
                "Прикладная математика",
                "Информационные системы и технологии",
                "Прикладная информатика",
                "Программная инженерия",
                "Физико-математическое образование (математика и информатика)",
                "Физико-математическое образование (математика и физика)",
                "Управление информационными ресурсами"
            ],
            "Факультет химико-биологических и географических наук": [
                "Природоведческое образование (Биология и химия)",
                "Биология"
            ],
            "Педагогический факультет": [
                "Начальное образование",
                "Специальное и инклюзивное образование",
                "Дошкольное образование",
                "Музыкальное образование"
            ],
            "Факультет физической культуры и спорта": [
                "Образование в области физической культуры",
                "Тренерская деятельность (с указанием вида спорта)"
            ],
            "Художественно-графический факультет": [
                "Художественное образование",
                "Дизайн (предметно-пространственной среды)"
            ],
            "Факультет гуманитарного знания и коммуникаций": [
                "Романо-германская филология",
                "Белорусская филология",
                "Русская филология",
                "Историческое образование"
            ],
            "Факультет социальной педагогики и психологии": [
                "Психология",
                "Социально-педагогическое и психологическое образование"
            ],
            "Юридический факультет": [
                "Правоведение",
                "Международное право"
            ]
        };

        const facultySpecialties = facultyMapping[faculty] || [];
        
        // Все данные из таблицы
        const allData = [
            // Факультет математики и информационных технологий
            { id: 1, specialty: "Прикладная математика", faculty: "Факультет математики и информационных технологий", plan: 19, score: 257, competition: "1,2" },
            { id: 2, specialty: "Информационные системы и технологии", faculty: "Факультет математики и информационных технологий", plan: 23, score: 289, competition: "-" },
            { id: 3, specialty: "Прикладная информатика", faculty: "Факультет математики и информационных технологий", plan: 22, score: 281, competition: "-" },
            { id: 4, specialty: "Программная инженерия", faculty: "Факультет математики и информационных технологий", plan: 21, score: 316, competition: "-" },
            { id: 5, specialty: "Физико-математическое образование (математика и информатика)", faculty: "Факультет математики и информационных технологий", plan: 22, score: 208, competition: "-" },
            { id: 6, specialty: "Физико-математическое образование (математика и физика)", faculty: "Факультет математики и информационных технологий", plan: 22, score: 178, competition: "-" },
            { id: 7, specialty: "Управление информационными ресурсами", faculty: "Факультет математики и информационных технологий", plan: 21, score: "-", competition: "1,24" },

            // Факультет химико-биологических и географических наук
            { id: 8, specialty: "Природоведческое образование (Биология и химия)", faculty: "Факультет химико-биологических и географических наук", plan: 24, score: 194, competition: "1,1" },
            { id: 9, specialty: "Биология", faculty: "Факультет химико-биологических и географических наук", plan: 22, score: 262, competition: "-" },

            // Педагогический факультет
            { id: 10, specialty: "Начальное образование", faculty: "Педагогический факультет", plan: 28, score: 285, competition: "1,6" },
            { id: 11, specialty: "Специальное и инклюзивное образование", faculty: "Педагогический факультет", plan: 20, score: 298, competition: "-" },
            { id: 12, specialty: "Дошкольное образование", faculty: "Педагогический факультет", plan: 27, score: 234, competition: "-" },
            { id: 13, specialty: "Музыкальное образование", faculty: "Педагогический факультет", plan: 20, score: 190, competition: "1,0" },

            // Факультет физической культуры и спорта
            { id: 14, specialty: "Образование в области физической культуры", faculty: "Факультет физической культуры и спорта", plan: 45, score: 246, competition: "2,04" },
            { id: 15, specialty: "Тренерская деятельность (с указанием вида спорта)", faculty: "Факультет физической культуры и спорта", plan: 16, score: 238, competition: "2,2" },

            // Художественно-графический факультет
            { id: 16, specialty: "Художественное образование", faculty: "Художественно-графический факультет", plan: 30, score: 249, competition: "1,6" },
            { id: 17, specialty: "Дизайн (предметно-пространственной среды)", faculty: "Художественно-графический факультет", plan: 12, score: 236, competition: "4,6" },

            // Факультет гуманитарного знания и коммуникаций
            { id: 18, specialty: "Романо-германская филология", faculty: "Факультет гуманитарного знания и коммуникаций", plan: 40, score: 331, competition: "2,2" },
            { id: 19, specialty: "Белорусская филология", faculty: "Факультет гуманитарного знания и коммуникаций", plan: 12, score: 230, competition: "1,0" },
            { id: 20, specialty: "Русская филология", faculty: "Факультет гуманитарного знания и коммуникаций", plan: 18, score: 315, competition: "1,5" },
            { id: 21, specialty: "Историческое образование", faculty: "Факультет гуманитарного знания и коммуникаций", plan: 25, score: 294, competition: "1,4" },

            // Факультет социальной педагогики и психологии
            { id: 22, specialty: "Психология", faculty: "Факультет социальной педагогики и психологии", plan: 22, score: 301, competition: "2,2" },
            { id: 23, specialty: "Социально-педагогическое и психологическое образование", faculty: "Факультет социальной педагогики и психологии", plan: 45, score: 263, competition: "-" },

            // Юридический факультет
            { id: 24, specialty: "Правоведение", faculty: "Юридический факультет", plan: 42, score: 342, competition: "6,3" },
            { id: 25, specialty: "Международное право", faculty: "Юридический факультет", plan: 2, score: 370, competition: "-" }
        ];

        // Фильтруем данные только для рекомендованного факультета
        return allData.filter(item => facultySpecialties.includes(item.specialty));
    };

    const filteredData = getFilteredAdmissionData();

    return (
        <div className="max-w-6xl mx-auto fade-in">
            <div className="text-center mb-8">
                <h2 className="text-3xl font-bold text-gray-800 mb-3">
                    🎓 Вот что мы подобрали для тебя!
                </h2>
                <p className="text-gray-600 text-lg">
                    На основе твоих ответов мы выбрали специальности, которые идеально тебе подходят
                </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6 mb-8">
                {results.map((specialty, index) => (
                    <SpecialtyCard 
                        key={index} 
                        specialty={specialty} 
                        index={index}
                        userScore={userScore}
                    />
                ))}
            </div>

            {/* Секция с планом приема и проходными баллами ТОЛЬКО для рекомендованного факультета */}
            {filteredData.length > 0 && (
                <div className="bg-white rounded-xl p-6 border border-gray-200 mb-8">
                    <h3 className="text-2xl font-bold text-gray-800 mb-6 text-center">
                        📊 План приёма и проходные баллы - {faculty}
                    </h3>
                    
                    <div className="overflow-x-auto">
                        <table className="min-w-full bg-white border border-gray-300">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th className="py-3 px-4 border-b text-left text-sm font-semibold text-gray-700">№ п/п</th>
                                    <th className="py-3 px-4 border-b text-left text-sm font-semibold text-gray-700">Специальность</th>
                                    <th className="py-3 px-4 border-b text-left text-sm font-semibold text-gray-700">План приёма</th>
                                    <th className="py-3 px-4 border-b text-left text-sm font-semibold text-gray-700">Проходные баллы</th>
                                    <th className="py-3 px-4 border-b text-left text-sm font-semibold text-gray-700">Конкурс</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filteredData.map((item, index) => (
                                    <tr key={item.id}>
                                        <td className="py-2 px-4 border-b">{index + 1}</td>
                                        <td className="py-2 px-4 border-b">{item.specialty}</td>
                                        <td className="py-2 px-4 border-b">{item.plan}</td>
                                        <td className="py-2 px-4 border-b">{item.score}</td>
                                        <td className="py-2 px-4 border-b">{item.competition}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    <div className="mt-4 text-sm text-gray-600">
                        <p>💡 <strong>Примечание:</strong> Проходные баллы и план приёма указаны на последнюю приемную кампанию и могут изменяться.</p>
                    </div>
                </div>
            )}

            <div className="text-center bg-white rounded-xl p-6 border border-gray-200">
                <p className="text-gray-600 mb-4">
                    Хочешь попробовать другие ответы? Может, найдешь что-то еще интереснее!
                </p>
                <button
                    onClick={onRestart}
                    className="px-8 py-3 bg-gray-600 text-white rounded-lg hover:bg-gray-700 font-medium transition-colors"
                >
                    🔄 Пройти тест заново
                </button>
            </div>
        </div>
    );
}

function ErrorScreen({ error, onRetry }) {
    return (
        <div className="max-w-2xl mx-auto text-center p-6 fade-in">
            <div className="bg-red-50 border border-red-200 rounded-xl p-6 mb-6">
                <h3 className="text-xl font-bold text-red-700 mb-2">Произошла ошибка</h3>
                <p className="text-red-600">{error}</p>
            </div>
            <button
                onClick={onRetry}
                className="px-6 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 font-medium"
            >
                Попробовать снова
            </button>
        </div>
    );
}