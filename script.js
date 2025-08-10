// World Flag Quiz Game
class FlagQuiz {
    constructor() {
        this.countries = [];
        this.currentQuestion = 0;
        this.score = 0;
        this.startTime = null;
        this.endTime = null;
        this.timerInterval = null;
        this.currentQuestions = [];
        this.isAnswerSelected = false;
        
        this.initializeElements();
        this.bindEvents();
        this.loadCountries();
    }

    initializeElements() {
        // Screens
        this.startScreen = document.getElementById('startScreen');
        this.quizScreen = document.getElementById('quizScreen');
        this.endScreen = document.getElementById('endScreen');
        
        // Quiz elements
        this.flagImage = document.getElementById('flagImage');
        this.questionNumber = document.getElementById('questionNumber');
        this.progressFill = document.getElementById('progressFill');
        this.timer = document.getElementById('timer');
        this.answerButtons = document.querySelectorAll('.answer-btn');
        
        // End screen elements
        this.finalScore = document.getElementById('finalScore');
        this.finalTime = document.getElementById('finalTime');
        this.accuracy = document.getElementById('accuracy');
        this.performanceMessage = document.getElementById('performanceMessage');
        
        // Buttons
        this.startBtn = document.getElementById('startBtn');
        this.playAgainBtn = document.getElementById('playAgainBtn');
    }

    bindEvents() {
        this.startBtn.addEventListener('click', () => this.startQuiz());
        this.playAgainBtn.addEventListener('click', () => this.resetQuiz());
        
        this.answerButtons.forEach(button => {
            button.addEventListener('click', (e) => this.handleAnswer(e));
        });
    }

    async loadCountries() {
        try {
            // Show loading state
            this.startBtn.innerHTML = '<span class="loading"></span> Loading...';
            this.startBtn.disabled = true;

            // Fetch countries from the API
            const response = await fetch('https://restcountries.com/v3.1/all');
            const data = await response.json();
            
            // Filter countries that have flags and process the data
            this.countries = data
                .filter(country => country.flags && country.flags.png)
                .map(country => ({
                    name: country.name.common,
                    flag: country.flags.png,
                    region: country.region
                }))
                .sort((a, b) => a.name.localeCompare(b.name));

            // Enable start button
            this.startBtn.innerHTML = 'Start Quiz';
            this.startBtn.disabled = false;
            
        } catch (error) {
            console.error('Error loading countries:', error);
            // Fallback to a smaller dataset if API fails
            this.loadFallbackData();
        }
    }

    loadFallbackData() {
        // Fallback data with popular countries
        this.countries = [
            { name: "United States", flag: "https://flagcdn.com/w320/us.png" },
            { name: "United Kingdom", flag: "https://flagcdn.com/w320/gb.png" },
            { name: "Canada", flag: "https://flagcdn.com/w320/ca.png" },
            { name: "Germany", flag: "https://flagcdn.com/w320/de.png" },
            { name: "France", flag: "https://flagcdn.com/w320/fr.png" },
            { name: "Japan", flag: "https://flagcdn.com/w320/jp.png" },
            { name: "Australia", flag: "https://flagcdn.com/w320/au.png" },
            { name: "Brazil", flag: "https://flagcdn.com/w320/br.png" },
            { name: "Italy", flag: "https://flagcdn.com/w320/it.png" },
            { name: "Spain", flag: "https://flagcdn.com/w320/es.png" },
            { name: "China", flag: "https://flagcdn.com/w320/cn.png" },
            { name: "India", flag: "https://flagcdn.com/w320/in.png" },
            { name: "Russia", flag: "https://flagcdn.com/w320/ru.png" },
            { name: "South Korea", flag: "https://flagcdn.com/w320/kr.png" },
            { name: "Mexico", flag: "https://flagcdn.com/w320/mx.png" },
            { name: "Netherlands", flag: "https://flagcdn.com/w320/nl.png" },
            { name: "Sweden", flag: "https://flagcdn.com/w320/se.png" },
            { name: "Norway", flag: "https://flagcdn.com/w320/no.png" },
            { name: "Denmark", flag: "https://flagcdn.com/w320/dk.png" },
            { name: "Finland", flag: "https://flagcdn.com/w320/fi.png" },
            { name: "Switzerland", flag: "https://flagcdn.com/w320/ch.png" },
            { name: "Austria", flag: "https://flagcdn.com/w320/at.png" },
            { name: "Belgium", flag: "https://flagcdn.com/w320/be.png" },
            { name: "Poland", flag: "https://flagcdn.com/w320/pl.png" },
            { name: "Czech Republic", flag: "https://flagcdn.com/w320/cz.png" },
            { name: "Hungary", flag: "https://flagcdn.com/w320/hu.png" },
            { name: "Portugal", flag: "https://flagcdn.com/w320/pt.png" },
            { name: "Greece", flag: "https://flagcdn.com/w320/gr.png" },
            { name: "Turkey", flag: "https://flagcdn.com/w320/tr.png" },
            { name: "Argentina", flag: "https://flagcdn.com/w320/ar.png" },
            { name: "Chile", flag: "https://flagcdn.com/w320/cl.png" },
            { name: "Colombia", flag: "https://flagcdn.com/w320/co.png" },
            { name: "Peru", flag: "https://flagcdn.com/w320/pe.png" },
            { name: "Venezuela", flag: "https://flagcdn.com/w320/ve.png" },
            { name: "South Africa", flag: "https://flagcdn.com/w320/za.png" },
            { name: "Egypt", flag: "https://flagcdn.com/w320/eg.png" },
            { name: "Nigeria", flag: "https://flagcdn.com/w320/ng.png" },
            { name: "Kenya", flag: "https://flagcdn.com/w320/ke.png" },
            { name: "Morocco", flag: "https://flagcdn.com/w320/ma.png" },
            { name: "Thailand", flag: "https://flagcdn.com/w320/th.png" },
            { name: "Vietnam", flag: "https://flagcdn.com/w320/vn.png" },
            { name: "Malaysia", flag: "https://flagcdn.com/w320/my.png" },
            { name: "Singapore", flag: "https://flagcdn.com/w320/sg.png" },
            { name: "Philippines", flag: "https://flagcdn.com/w320/ph.png" },
            { name: "Indonesia", flag: "https://flagcdn.com/w320/id.png" },
            { name: "New Zealand", flag: "https://flagcdn.com/w320/nz.png" },
            { name: "Ireland", flag: "https://flagcdn.com/w320/ie.png" },
            { name: "Iceland", flag: "https://flagcdn.com/w320/is.png" },
            { name: "Luxembourg", flag: "https://flagcdn.com/w320/lu.png" },
            { name: "Estonia", flag: "https://flagcdn.com/w320/ee.png" },
            { name: "Latvia", flag: "https://flagcdn.com/w320/lv.png" },
            { name: "Lithuania", flag: "https://flagcdn.com/w320/lt.png" },
            { name: "Slovakia", flag: "https://flagcdn.com/w320/sk.png" },
            { name: "Slovenia", flag: "https://flagcdn.com/w320/si.png" },
            { name: "Croatia", flag: "https://flagcdn.com/w320/hr.png" },
            { name: "Serbia", flag: "https://flagcdn.com/w320/rs.png" },
            { name: "Bulgaria", flag: "https://flagcdn.com/w320/bg.png" },
            { name: "Romania", flag: "https://flagcdn.com/w320/ro.png" },
            { name: "Ukraine", flag: "https://flagcdn.com/w320/ua.png" },
            { name: "Belarus", flag: "https://flagcdn.com/w320/by.png" },
            { name: "Moldova", flag: "https://flagcdn.com/w320/md.png" },
            { name: "Georgia", flag: "https://flagcdn.com/w320/ge.png" },
            { name: "Armenia", flag: "https://flagcdn.com/w320/am.png" },
            { name: "Azerbaijan", flag: "https://flagcdn.com/w320/az.png" },
            { name: "Kazakhstan", flag: "https://flagcdn.com/w320/kz.png" },
            { name: "Uzbekistan", flag: "https://flagcdn.com/w320/uz.png" },
            { name: "Kyrgyzstan", flag: "https://flagcdn.com/w320/kg.png" },
            { name: "Tajikistan", flag: "https://flagcdn.com/w320/tj.png" },
            { name: "Turkmenistan", flag: "https://flagcdn.com/w320/tm.png" },
            { name: "Mongolia", flag: "https://flagcdn.com/w320/mn.png" },
            { name: "Nepal", flag: "https://flagcdn.com/w320/np.png" },
            { name: "Bangladesh", flag: "https://flagcdn.com/w320/bd.png" },
            { name: "Sri Lanka", flag: "https://flagcdn.com/w320/lk.png" },
            { name: "Pakistan", flag: "https://flagcdn.com/w320/pk.png" },
            { name: "Afghanistan", flag: "https://flagcdn.com/w320/af.png" },
            { name: "Iran", flag: "https://flagcdn.com/w320/ir.png" },
            { name: "Iraq", flag: "https://flagcdn.com/w320/iq.png" },
            { name: "Syria", flag: "https://flagcdn.com/w320/sy.png" },
            { name: "Lebanon", flag: "https://flagcdn.com/w320/lb.png" },
            { name: "Jordan", flag: "https://flagcdn.com/w320/jo.png" },
            { name: "Israel", flag: "https://flagcdn.com/w320/il.png" },
            { name: "Saudi Arabia", flag: "https://flagcdn.com/w320/sa.png" },
            { name: "Yemen", flag: "https://flagcdn.com/w320/ye.png" },
            { name: "Oman", flag: "https://flagcdn.com/w320/om.png" },
            { name: "United Arab Emirates", flag: "https://flagcdn.com/w320/ae.png" },
            { name: "Qatar", flag: "https://flagcdn.com/w320/qa.png" },
            { name: "Kuwait", flag: "https://flagcdn.com/w320/kw.png" },
            { name: "Bahrain", flag: "https://flagcdn.com/w320/bh.png" }
        ];

        this.startBtn.innerHTML = 'Start Quiz';
        this.startBtn.disabled = false;
    }

    startQuiz() {
        this.resetQuiz();
        this.generateQuestions();
        this.showScreen(this.quizScreen);
        this.startTimer();
        this.loadQuestion();
    }

    resetQuiz() {
        this.currentQuestion = 0;
        this.score = 0;
        this.startTime = null;
        this.endTime = null;
        this.currentQuestions = [];
        this.isAnswerSelected = false;
        
        if (this.timerInterval) {
            clearInterval(this.timerInterval);
            this.timerInterval = null;
        }
        
        this.showScreen(this.startScreen);
    }

    generateQuestions() {
        // Shuffle countries and select 20 random ones
        const shuffled = [...this.countries].sort(() => Math.random() - 0.5);
        this.currentQuestions = shuffled.slice(0, 20);
    }

    loadQuestion() {
        if (this.currentQuestion >= this.currentQuestions.length) {
            this.endQuiz();
            return;
        }

        const question = this.currentQuestions[this.currentQuestion];
        this.flagImage.src = question.flag;
        
        // Update progress
        this.questionNumber.textContent = `Question ${this.currentQuestion + 1} of 20`;
        this.progressFill.style.width = `${((this.currentQuestion + 1) / 20) * 100}%`;
        
        // Generate answer options
        this.generateAnswers(question);
        
        // Reset answer state
        this.isAnswerSelected = false;
        this.answerButtons.forEach(btn => {
            btn.disabled = false;
            btn.classList.remove('correct', 'incorrect');
        });
    }

    generateAnswers(correctCountry) {
        // Get 3 random incorrect countries
        const incorrectCountries = this.countries
            .filter(country => country.name !== correctCountry.name)
            .sort(() => Math.random() - 0.5)
            .slice(0, 3);
        
        // Combine correct and incorrect answers
        const allAnswers = [correctCountry, ...incorrectCountries];
        
        // Shuffle the answers
        const shuffledAnswers = allAnswers.sort(() => Math.random() - 0.5);
        
        // Update button text
        this.answerButtons.forEach((button, index) => {
            button.textContent = shuffledAnswers[index].name;
            button.dataset.country = shuffledAnswers[index].name;
        });
    }

    handleAnswer(event) {
        if (this.isAnswerSelected) return;
        
        this.isAnswerSelected = true;
        const selectedButton = event.target;
        const selectedCountry = selectedButton.dataset.country;
        const correctCountry = this.currentQuestions[this.currentQuestion].name;
        
        // Disable all buttons
        this.answerButtons.forEach(btn => btn.disabled = true);
        
        // Check if answer is correct
        const isCorrect = selectedCountry === correctCountry;
        
        if (isCorrect) {
            this.score++;
            selectedButton.classList.add('correct');
        } else {
            selectedButton.classList.add('incorrect');
            // Highlight the correct answer
            this.answerButtons.forEach(btn => {
                if (btn.dataset.country === correctCountry) {
                    btn.classList.add('correct');
                }
            });
        }
        
        // Wait 1.5 seconds before moving to next question
        setTimeout(() => {
            this.currentQuestion++;
            this.loadQuestion();
        }, 1500);
    }

    startTimer() {
        this.startTime = Date.now();
        this.timerInterval = setInterval(() => {
            const elapsed = Date.now() - this.startTime;
            const minutes = Math.floor(elapsed / 60000);
            const seconds = Math.floor((elapsed % 60000) / 1000);
            this.timer.textContent = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
        }, 1000);
    }

    endQuiz() {
        this.endTime = Date.now();
        if (this.timerInterval) {
            clearInterval(this.timerInterval);
        }
        
        this.showResults();
        this.showScreen(this.endScreen);
    }

    showResults() {
        const totalTime = this.endTime - this.startTime;
        const minutes = Math.floor(totalTime / 60000);
        const seconds = Math.floor((totalTime % 60000) / 1000);
        const accuracy = Math.round((this.score / 20) * 100);
        
        this.finalScore.textContent = `${this.score}/20`;
        this.finalTime.textContent = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
        this.accuracy.textContent = `${accuracy}%`;
        
        // Set performance message
        let message = '';
        if (accuracy >= 90) {
            message = '🎉 Excellent! You\'re a flag expert!';
        } else if (accuracy >= 75) {
            message = '👏 Great job! You know your flags well!';
        } else if (accuracy >= 50) {
            message = '👍 Good effort! Keep practicing!';
        } else if (accuracy >= 25) {
            message = '📚 Not bad! Study more flags to improve!';
        } else {
            message = '🌍 Keep learning! The world is full of amazing flags!';
        }
        
        this.performanceMessage.textContent = message;
    }

    showScreen(screen) {
        // Hide all screens
        [this.startScreen, this.quizScreen, this.endScreen].forEach(s => {
            s.classList.remove('active');
        });
        
        // Show target screen
        screen.classList.add('active');
    }
}

// Initialize the game when the page loads
document.addEventListener('DOMContentLoaded', () => {
    new FlagQuiz();
}); 