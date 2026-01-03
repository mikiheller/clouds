// Cloud data with all the information
const cloudData = {
    cumulus: {
        name: "Cumulus",
        nickname: "The Fluffy Cotton Balls",
        identify: "Big, fluffy cotton ball clouds with flat bottoms. White and puffy, usually appearing on sunny days floating low to medium in the sky.",
        significance: "Usually means nice, fair weather! Great day to play outside. If they grow tall during the day, storms might come later.",
        images: [
            "https://images.unsplash.com/photo-1534088568595-a066f410bcda?w=800&h=600&fit=crop",
            "https://images.unsplash.com/photo-1517483000871-1dbf64a6e1c6?w=800&h=600&fit=crop",
            "https://images.unsplash.com/photo-1501630834273-4b5604d2ee31?w=800&h=600&fit=crop",
            "https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?w=800&h=600&fit=crop"
        ]
    },
    stratus: {
        name: "Stratus",
        nickname: "The Gray Blanket",
        identify: "A big, flat gray blanket covering the sky. No real shape, just a smooth layer low in the sky. Sometimes touches the ground as fog!",
        significance: "Often brings drizzly, gray days with light rain or mist. Good day for indoor activities or wearing a light rain jacket!",
        images: [
            "https://images.unsplash.com/photo-1485236715568-ddc5ee6ca227?w=800&h=600&fit=crop",
            "https://images.unsplash.com/photo-1468276311594-df7cb65d8df6?w=800&h=600&fit=crop",
            "https://images.unsplash.com/photo-1513002749550-c59d786b8e6c?w=800&h=600&fit=crop",
            "https://images.unsplash.com/photo-1428592953211-077101b2021b?w=800&h=600&fit=crop"
        ]
    },
    cirrus: {
        name: "Cirrus",
        nickname: "The Wispy Feathers",
        identify: "Thin, wispy, and feathery looking. Very high up in the sky, white and delicate. Often curved or have hooks at the ends.",
        significance: "Usually means fair weather now, but if you see lots of them coming, weather might change in a day or two. Made of ice crystals!",
        images: [
            "https://images.unsplash.com/photo-1517911041065-4c8c69a8e7a5?w=800&h=600&fit=crop",
            "https://images.unsplash.com/photo-1534274988757-a28bf1a57c17?w=800&h=600&fit=crop",
            "https://images.unsplash.com/photo-1505533542167-8c89838bb19e?w=800&h=600&fit=crop",
            "https://images.unsplash.com/photo-1558418294-9da149757cfd?w=800&h=600&fit=crop"
        ]
    },
    cumulonimbus: {
        name: "Cumulonimbus",
        nickname: "The Thunderstorm Giants",
        identify: "HUGE clouds that tower super high! Dark and gray at the bottom with a flat, anvil-shaped top like a mushroom.",
        significance: "Watch out! These are thunderstorm clouds! They bring heavy rain, lightning, thunder, and sometimes hail. Head indoors!",
        images: [
            "https://images.unsplash.com/photo-1605727216801-e27ce1d0cc28?w=800&h=600&fit=crop",
            "https://images.unsplash.com/photo-1527482937786-6f79e6fe6b3c?w=800&h=600&fit=crop",
            "https://images.unsplash.com/photo-1599136833372-6cadc0f71860?w=800&h=600&fit=crop",
            "https://images.unsplash.com/photo-1461511669078-d46bf351cd6e?w=800&h=600&fit=crop"
        ]
    },
    nimbostratus: {
        name: "Nimbostratus",
        nickname: "The Rainy Day Clouds",
        identify: "Dark gray layer covering the whole sky. Thick and heavy looking - you often can't see the sun at all. Rain or snow is falling!",
        significance: "Grab your raincoat! These bring steady rain or snow that can last for hours. Perfect day for reading and hot cocoa!",
        images: [
            "https://images.unsplash.com/photo-1534274988757-a28bf1a57c17?w=800&h=600&fit=crop",
            "https://images.unsplash.com/photo-1501691223387-dd0500403074?w=800&h=600&fit=crop",
            "https://images.unsplash.com/photo-1515694346937-94d85e41e6f0?w=800&h=600&fit=crop",
            "https://images.unsplash.com/photo-1438449805896-28a666819a20?w=800&h=600&fit=crop"
        ]
    },
    altocumulus: {
        name: "Altocumulus",
        nickname: "The Cotton Ball Parade",
        identify: "Medium-sized puffy clouds in groups or rows. Like little cotton balls arranged in patterns in the middle of the sky.",
        significance: "Usually means fair weather! But on warm, humid mornings, a thunderstorm might pop up in the afternoon.",
        images: [
            "https://images.unsplash.com/photo-1517483000871-1dbf64a6e1c6?w=800&h=600&fit=crop",
            "https://images.unsplash.com/photo-1504253163759-c23fccaebb55?w=800&h=600&fit=crop",
            "https://images.unsplash.com/photo-1536514498073-50e69d39c6cf?w=800&h=600&fit=crop",
            "https://images.unsplash.com/photo-1534088568595-a066f410bcda?w=800&h=600&fit=crop"
        ]
    },
    stratocumulus: {
        name: "Stratocumulus",
        nickname: "The Lumpy Blanket",
        identify: "Low, lumpy clouds covering lots of the sky. Gray or whitish with darker patches, like a bumpy, wavy blanket with blue sky peeking through.",
        significance: "The most common clouds on Earth! Usually means dry weather - no rain expected. Often appear in morning or evening.",
        images: [
            "https://images.unsplash.com/photo-1501630834273-4b5604d2ee31?w=800&h=600&fit=crop",
            "https://images.unsplash.com/photo-1508739773434-c26b3d09e071?w=800&h=600&fit=crop",
            "https://images.unsplash.com/photo-1491002052546-bf38f186af56?w=800&h=600&fit=crop",
            "https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?w=800&h=600&fit=crop"
        ]
    },
    cirrostratus: {
        name: "Cirrostratus",
        nickname: "The Sun Halo Makers",
        identify: "Thin, sheet-like clouds very high in the sky. Make the sky look milky or hazy. Can create a halo (ring) around the sun or moon!",
        significance: "Often means rain or snow is coming in the next day or two. A sun halo is a sign that weather might change soon!",
        images: [
            "https://images.unsplash.com/photo-1505533542167-8c89838bb19e?w=800&h=600&fit=crop",
            "https://images.unsplash.com/photo-1558418294-9da149757cfd?w=800&h=600&fit=crop",
            "https://images.unsplash.com/photo-1517911041065-4c8c69a8e7a5?w=800&h=600&fit=crop",
            "https://images.unsplash.com/photo-1534274988757-a28bf1a57c17?w=800&h=600&fit=crop"
        ]
    },
    cirrocumulus: {
        name: "Cirrocumulus",
        nickname: "The Fish Scale Sky",
        identify: "Tiny, white, puffy cloudlets in patterns very high up. Look like fish scales or ripples in water. No shadows because they're so thin!",
        significance: "Pretty rare and beautiful! Usually means fair weather, but can appear before a storm arrives in a day or two.",
        images: [
            "https://images.unsplash.com/photo-1536514498073-50e69d39c6cf?w=800&h=600&fit=crop",
            "https://images.unsplash.com/photo-1517483000871-1dbf64a6e1c6?w=800&h=600&fit=crop",
            "https://images.unsplash.com/photo-1504253163759-c23fccaebb55?w=800&h=600&fit=crop",
            "https://images.unsplash.com/photo-1534088568595-a066f410bcda?w=800&h=600&fit=crop"
        ]
    }
};

// Game state
let currentScore = 0;
let currentStreak = 0;
let bestStreak = 0;
let highScore = 0;
let questionNumber = 1;
let currentQuestion = null;
let isRetrying = false;
let usedQuestions = [];

// DOM Elements
const quizImage = document.getElementById('quiz-image');
const questionNumberEl = document.getElementById('question-number');
const answerOptions = document.getElementById('answer-options');
const resultMessage = document.getElementById('result-message');
const nextBtn = document.getElementById('next-btn');
const currentScoreEl = document.getElementById('current-score');
const currentStreakEl = document.getElementById('current-streak');
const bestStreakEl = document.getElementById('best-streak');
const highScoreEl = document.getElementById('high-score');

// Modal Elements
const modalOverlay = document.getElementById('modal-overlay');
const notecardTitle = document.getElementById('notecard-title');
const notecardNickname = document.getElementById('notecard-nickname');
const notecardImage = document.getElementById('notecard-image');
const notecardIdentify = document.getElementById('notecard-identify');
const notecardSignificance = document.getElementById('notecard-significance');
const gotItBtn = document.getElementById('got-it-btn');

// Load saved scores from localStorage
function loadScores() {
    bestStreak = parseInt(localStorage.getItem('cloudQuiz_bestStreak')) || 0;
    highScore = parseInt(localStorage.getItem('cloudQuiz_highScore')) || 0;
    updateScoreDisplay();
}

// Save scores to localStorage
function saveScores() {
    localStorage.setItem('cloudQuiz_bestStreak', bestStreak.toString());
    localStorage.setItem('cloudQuiz_highScore', highScore.toString());
}

// Update the score display
function updateScoreDisplay() {
    currentScoreEl.textContent = currentScore;
    currentStreakEl.textContent = currentStreak;
    bestStreakEl.textContent = bestStreak;
    highScoreEl.textContent = highScore;
    
    // Add animation to streak when it increases
    if (currentStreak > 0) {
        currentStreakEl.parentElement.style.transform = 'scale(1.1)';
        setTimeout(() => {
            currentStreakEl.parentElement.style.transform = 'scale(1)';
        }, 200);
    }
}

// Get random cloud type
function getRandomCloudType() {
    const cloudTypes = Object.keys(cloudData);
    
    // If we've used all questions, reset
    if (usedQuestions.length >= cloudTypes.length * 2) {
        usedQuestions = [];
    }
    
    let randomType;
    let randomImageIndex;
    let attempts = 0;
    
    do {
        randomType = cloudTypes[Math.floor(Math.random() * cloudTypes.length)];
        randomImageIndex = Math.floor(Math.random() * cloudData[randomType].images.length);
        attempts++;
    } while (usedQuestions.includes(`${randomType}-${randomImageIndex}`) && attempts < 50);
    
    usedQuestions.push(`${randomType}-${randomImageIndex}`);
    
    return {
        type: randomType,
        imageIndex: randomImageIndex
    };
}

// Generate wrong answers
function getWrongAnswers(correctType, count) {
    const cloudTypes = Object.keys(cloudData).filter(t => t !== correctType);
    const shuffled = cloudTypes.sort(() => Math.random() - 0.5);
    return shuffled.slice(0, count);
}

// Shuffle array
function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

// Generate new question
function generateQuestion() {
    const question = getRandomCloudType();
    const cloud = cloudData[question.type];
    
    currentQuestion = {
        type: question.type,
        cloud: cloud,
        imageUrl: cloud.images[question.imageIndex]
    };
    
    // Set the image
    quizImage.src = currentQuestion.imageUrl;
    quizImage.alt = `Cloud to identify`;
    
    // Update question number
    questionNumberEl.textContent = `Question ${questionNumber}`;
    
    // Generate answer options (1 correct + 3 wrong)
    const wrongAnswers = getWrongAnswers(question.type, 3);
    const allAnswers = shuffleArray([question.type, ...wrongAnswers]);
    
    // Clear previous options
    answerOptions.innerHTML = '';
    
    // Create answer buttons
    allAnswers.forEach(type => {
        const btn = document.createElement('button');
        btn.className = 'answer-btn';
        btn.textContent = cloudData[type].name;
        btn.dataset.type = type;
        btn.addEventListener('click', () => handleAnswer(type));
        answerOptions.appendChild(btn);
    });
    
    // Hide result and next button
    resultMessage.classList.add('hidden');
    nextBtn.classList.add('hidden');
    
    // Enable all buttons
    document.querySelectorAll('.answer-btn').forEach(btn => {
        btn.disabled = false;
        btn.classList.remove('correct', 'incorrect');
    });
}

// Handle answer selection
function handleAnswer(selectedType) {
    const isCorrect = selectedType === currentQuestion.type;
    const buttons = document.querySelectorAll('.answer-btn');
    
    // Disable all buttons
    buttons.forEach(btn => {
        btn.disabled = true;
        if (btn.dataset.type === currentQuestion.type) {
            btn.classList.add('correct');
        } else if (btn.dataset.type === selectedType && !isCorrect) {
            btn.classList.add('incorrect');
        }
    });
    
    if (isCorrect) {
        // Correct answer!
        if (!isRetrying) {
            currentScore++;
            currentStreak++;
            
            // Check for new records
            if (currentStreak > bestStreak) {
                bestStreak = currentStreak;
            }
            if (currentScore > highScore) {
                highScore = currentScore;
            }
            
            saveScores();
        }
        
        resultMessage.textContent = getCorrectMessage();
        resultMessage.className = 'result-message correct';
        resultMessage.classList.remove('hidden');
        
        isRetrying = false;
        nextBtn.classList.remove('hidden');
        
    } else {
        // Wrong answer
        currentStreak = 0;
        
        resultMessage.textContent = "Not quite! Let's learn about this cloud...";
        resultMessage.className = 'result-message incorrect';
        resultMessage.classList.remove('hidden');
        
        // Show notecard after a short delay
        setTimeout(() => {
            showNotecard(currentQuestion.type);
        }, 1000);
    }
    
    updateScoreDisplay();
}

// Get a random correct message
function getCorrectMessage() {
    const messages = [
        "🎉 Amazing! You got it!",
        "⭐ Fantastic! That's correct!",
        "🌟 You're a cloud expert!",
        "✨ Perfect! Great job!",
        "🎯 Bullseye! That's right!",
        "🏆 Incredible! Keep it up!",
        "💪 You nailed it!",
        "🔥 On fire! Correct!"
    ];
    return messages[Math.floor(Math.random() * messages.length)];
}

// Show the notecard modal
function showNotecard(cloudType) {
    const cloud = cloudData[cloudType];
    
    notecardTitle.textContent = cloud.name;
    notecardNickname.textContent = cloud.nickname;
    notecardImage.src = cloud.images[0];
    notecardIdentify.textContent = cloud.identify;
    notecardSignificance.textContent = cloud.significance;
    
    modalOverlay.classList.remove('hidden');
}

// Close notecard and retry
function closeNotecardAndRetry() {
    modalOverlay.classList.add('hidden');
    isRetrying = true;
    
    // Reset the current question for retry
    resultMessage.classList.add('hidden');
    nextBtn.classList.add('hidden');
    
    // Re-enable buttons and remove classes
    document.querySelectorAll('.answer-btn').forEach(btn => {
        btn.disabled = false;
        btn.classList.remove('correct', 'incorrect');
    });
}

// Go to next question
function nextQuestion() {
    questionNumber++;
    generateQuestion();
}

// Event Listeners
gotItBtn.addEventListener('click', closeNotecardAndRetry);
nextBtn.addEventListener('click', nextQuestion);

// Close modal when clicking outside
modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) {
        closeNotecardAndRetry();
    }
});

// Initialize the game
loadScores();
generateQuestion();

