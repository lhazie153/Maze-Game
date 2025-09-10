// Game state
let gameState = {
    currentScreen: 'avatar',
    selectedAvatar: null,
    selectedMode: null,
    selectedQuestionType: null,
    timeLeft: 240, // Default 4 minutes for easy mode
    score: 0,
    lives: 3,
    playerPosition: { x: 1, y: 1 },
    gameTimer: null,
    questionsCorrect: 0,
    questionsTotal: 0,
    playerPath: [], // Track player movement for rollback
    mathProblems: {
        easy: [
            { question: "5 + 3 = ?", answer: 8 },
            { question: "10 - 4 = ?", answer: 6 },
            { question: "2 × 6 = ?", answer: 12 },
            { question: "15 ÷ 3 = ?", answer: 5 },
            { question: "7 + 8 = ?", answer: 15 },
            { question: "20 - 12 = ?", answer: 8 }
        ],
        medium: [
            { question: "15 + 27 = ?", answer: 42 },
            { question: "8 × 9 = ?", answer: 72 },
            { question: "144 ÷ 12 = ?", answer: 12 },
            { question: "25 - 17 = ?", answer: 8 },
            { question: "6 × 7 = ?", answer: 42 },
            { question: "81 ÷ 9 = ?", answer: 9 }
        ],
        hard: [
            { question: "234 + 567 = ?", answer: 801 },
            { question: "15 × 13 = ?", answer: 195 },
            { question: "256 ÷ 16 = ?", answer: 16 },
            { question: "89 - 47 = ?", answer: 42 },
            { question: "12² = ?", answer: 144 },
            { question: "√64 = ?", answer: 8 }
        ]
    },
    geographyProblems: {
        easy: [
            { question: "What is the capital of France?", answer: "Paris" },
            { question: "Which continent is Egypt in?", answer: "Africa" },
            { question: "What ocean is between America and Europe?", answer: "Atlantic" },
            { question: "What is the largest country in the world?", answer: "Russia" },
            { question: "Which mountain range contains Mount Everest?", answer: "Himalayas" }
        ],
        medium: [
            { question: "What is the capital of Australia?", answer: "Canberra" },
            { question: "Which river flows through London?", answer: "Thames" },
            { question: "What is the smallest country in the world?", answer: "Vatican" },
            { question: "Which desert is the largest in the world?", answer: "Sahara" },
            { question: "What is the longest river in the world?", answer: "Nile" }
        ],
        hard: [
            { question: "What is the capital of Kazakhstan?", answer: "Astana" },
            { question: "Which strait separates Europe and Africa?", answer: "Gibraltar" },
            { question: "What is the deepest ocean trench?", answer: "Mariana" },
            { question: "Which country has the most time zones?", answer: "France" },
            { question: "What is the highest waterfall in the world?", answer: "Angel" }
        ]
    },
    currentProblem: null,
    currentEnemy: null,
    mazes: {
        easy: [
            [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
            [1,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
            [1,0,1,1,1,0,1,1,1,0,1,1,1,0,1],
            [1,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
            [1,0,1,1,1,0,1,1,1,0,1,1,1,0,1],
            [1,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
            [1,0,1,1,1,0,1,1,1,0,1,1,1,0,1],
            [1,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
            [1,0,1,1,1,0,1,1,1,0,1,1,1,0,1],
            [1,0,0,0,0,0,0,0,0,0,0,0,0,2,1],
            [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]
        ],
        medium: [
            [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
            [1,0,0,0,1,0,0,0,1,0,0,0,1,0,1],
            [1,0,1,0,1,0,1,0,1,0,1,0,1,0,1],
            [1,0,1,0,0,0,1,0,0,0,1,0,0,0,1],
            [1,0,1,1,1,0,1,1,1,0,1,1,1,0,1],
            [1,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
            [1,0,1,0,1,1,1,0,1,1,1,0,1,0,1],
            [1,0,1,0,0,0,0,0,0,0,0,0,1,0,1],
            [1,0,1,1,1,0,1,0,1,0,1,1,1,0,1],
            [1,0,0,0,0,0,1,0,1,0,0,0,0,2,1],
            [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]
        ],
        hard: [
            [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
            [1,0,1,0,1,0,1,0,1,0,1,0,1,0,1],
            [1,0,1,0,1,0,1,0,1,0,1,0,1,0,1],
            [1,0,1,0,1,0,1,0,1,0,1,0,1,0,1],
            [1,0,1,0,1,0,1,0,1,0,1,0,1,0,1],
            [1,0,1,0,1,0,1,0,1,0,1,0,1,0,1],
            [1,0,1,0,1,0,1,0,1,0,1,0,1,0,1],
            [1,0,1,0,1,0,1,0,1,0,1,0,1,0,1],
            [1,0,1,0,1,0,1,0,1,0,1,0,1,0,1],
            [1,0,0,0,0,0,0,0,0,0,0,0,0,2,1],
            [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]
        ]
    },
    enemyPositions: {
        easy: [
            {x: 7, y: 3, enemy: 'gizmo'},
            {x: 7, y: 7, enemy: 'jinx'}
        ],
        medium: [
            {x: 7, y: 3, enemy: 'gizmo'},
            {x: 3, y: 5, enemy: 'terra'},
            {x: 11, y: 7, enemy: 'killermoth'}
        ],
        hard: [
            {x: 5, y: 2, enemy: 'gizmo'},
            {x: 9, y: 4, enemy: 'terra'},
            {x: 3, y: 6, enemy: 'killermoth'},
            {x: 11, y: 8, enemy: 'slade'}
        ]
    },
    titanColors: {
        robin: {
            background: '#0D0D0D',
            walls: '#FF0000',
            path: '#FFD700'
        },
        raven: {
            background: '#1A1A2E',
            walls: '#4B0082',
            path: '#8B0000'
        },
        starfire: {
            background: '#2E0854',
            walls: '#FF69B4',
            path: '#FFA500'
        },
        beastboy: {
            background: '#003300',
            walls: '#32CD32',
            path: '#800080'
        },
        cyborg: {
            background: '#1C1C1C',
            walls: '#00CED1',
            path: '#C0C0C0'
        }
    },
    titanEndings: {
        robin: { image: 'robin_ending.jpg', message: 'Robin has reached the Batcave!' },
        raven: { image: 'raven_ending.jpg', message: 'Raven enters the dark portal!' },
        starfire: { image: 'starfire_ending.jpg', message: 'Starfire reunites with her alien friends!' },
        beastboy: { image: 'beastboy_ending.jpg', message: 'Beast Boy found the pizza place!' },
        cyborg: { image: 'cyborg_ending.jpg', message: 'Cyborg reaches his favorite car!' }
    }
};

// DOM elements
const avatarScreen = document.getElementById('avatar-screen');
const modeScreen = document.getElementById('mode-screen');
const questionTypeScreen = document.getElementById('question-type-screen');
const gameScreen = document.getElementById('game-screen');
const questionScreen = document.getElementById('question-screen');
const victoryScreen = document.getElementById('victory-screen');
const defeatScreen = document.getElementById('defeat-screen');

// Initialize game
function init() {
    console.log('Initializing Teen Titans game...');
    
    // Avatar selection
    document.querySelectorAll('.avatar-option').forEach(option => {
        option.addEventListener('click', selectAvatar);
    });
    
    // Mode selection
    document.querySelectorAll('.mode-btn').forEach(btn => {
        btn.addEventListener('click', selectMode);
    });
    
    // Question type selection
    document.querySelectorAll('.type-btn').forEach(btn => {
        btn.addEventListener('click', selectQuestionType);
    });
    
    // Start game button
    const startGameBtn = document.getElementById('start-game-btn');
    if (startGameBtn) {
        startGameBtn.addEventListener('click', startGame);
    }
    
    // Control buttons
    const upBtn = document.getElementById('up-btn');
    const downBtn = document.getElementById('down-btn');
    const leftBtn = document.getElementById('left-btn');
    const rightBtn = document.getElementById('right-btn');
    
    if (upBtn) upBtn.addEventListener('click', () => movePlayer('up'));
    if (downBtn) downBtn.addEventListener('click', () => movePlayer('down'));
    if (leftBtn) leftBtn.addEventListener('click', () => movePlayer('left'));
    if (rightBtn) rightBtn.addEventListener('click', () => movePlayer('right'));
    
    // Submit answer button
    const submitAnswer = document.getElementById('submit-answer');
    if (submitAnswer) {
        submitAnswer.addEventListener('click', checkAnswer);
    }
    
    // Restart buttons
    const restartBtn = document.getElementById('restart-btn');
    const defeatRestartBtn = document.getElementById('defeat-restart-btn');
    if (restartBtn) {
        restartBtn.addEventListener('click', resetGame);
    }
    if (defeatRestartBtn) {
        defeatRestartBtn.addEventListener('click', resetGame);
    }
    
    // Keyboard controls
    document.addEventListener('keydown', handleKeyPress);
    
    // Show initial screen
    showScreen('avatar');
}

function selectAvatar(e) {
    const avatarType = e.currentTarget.dataset.avatar;
    gameState.selectedAvatar = avatarType;
    
    // Update visual selection
    document.querySelectorAll('.avatar-option').forEach(option => {
        option.classList.remove('selected');
    });
    e.currentTarget.classList.add('selected');
    
    // Move to mode selection after a short delay
    setTimeout(() => {
        showScreen('mode');
    }, 500);
}

function selectMode(e) {
    const mode = e.currentTarget.dataset.mode;
    gameState.selectedMode = mode;
    
    // Set time based on mode
    switch(mode) {
        case 'easy':
            gameState.timeLeft = 240; // 4 minutes
            break;
        case 'medium':
            gameState.timeLeft = 150; // 2.5 minutes
            break;
        case 'hard':
            gameState.timeLeft = 90; // 1.5 minutes
            break;
    }
    
    showScreen('question-type');
}

function selectQuestionType(e) {
    const type = e.currentTarget.dataset.type;
    gameState.selectedQuestionType = type;
    
    // Update visual selection
    document.querySelectorAll('.type-btn').forEach(btn => {
        btn.classList.remove('selected');
    });
    e.currentTarget.classList.add('selected');
}

function startGame() {
    if (!gameState.selectedAvatar || !gameState.selectedMode || !gameState.selectedQuestionType) {
        alert('Please select avatar, mode, and question type first!');
        return;
    }
    
    console.log('Starting Teen Titans mission with:', gameState.selectedAvatar, gameState.selectedMode, gameState.selectedQuestionType);
    
    gameState.currentScreen = 'game';
    gameState.score = 0;
    gameState.lives = 3;
    gameState.questionsCorrect = 0;
    gameState.questionsTotal = 0;
    gameState.playerPosition = { x: 1, y: 1 };
    gameState.playerPath = [{ x: 1, y: 1 }];
    
    showScreen('game');
    setupPlayer();
    drawMaze();
    updateDisplay();
    
    // Start timer
    gameState.gameTimer = setInterval(() => {
        gameState.timeLeft--;
        updateDisplay();
        
        if (gameState.timeLeft <= 0) {
            endGame(false, 'Time\'s up! The Hive captured you!');
        }
    }, 1000);
}

function showScreen(screenName) {
    console.log('Showing screen:', screenName);
    
    document.querySelectorAll('.screen').forEach(screen => {
        screen.classList.add('hidden');
    });
    
    gameState.currentScreen = screenName;
    
    switch(screenName) {
        case 'avatar':
            avatarScreen.classList.remove('hidden');
            break;
        case 'mode':
            modeScreen.classList.remove('hidden');
            break;
        case 'question-type':
            questionTypeScreen.classList.remove('hidden');
            break;
        case 'game':
            gameScreen.classList.remove('hidden');
            break;
        case 'question':
            questionScreen.classList.remove('hidden');
            break;
        case 'victory':
            victoryScreen.classList.remove('hidden');
            break;
        case 'defeat':
            defeatScreen.classList.remove('hidden');
            break;
    }
}

function setupPlayer() {
    const player = document.getElementById('player');
    const avatarImg = `${gameState.selectedAvatar}.png`;
    player.style.backgroundImage = `url(${avatarImg})`;
    updatePlayerPosition();
}

function drawMaze() {
    const canvas = document.getElementById('maze-canvas');
    const ctx = canvas.getContext('2d');
    const cellSize = 40;
    const maze = gameState.mazes[gameState.selectedMode];
    
    // Get colors based on selected Titan
    const colors = gameState.titanColors[gameState.selectedAvatar];
    
    // Set canvas background color
    canvas.style.background = colors.background;
    
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    for (let y = 0; y < maze.length; y++) {
        for (let x = 0; x < maze[y].length; x++) {
            if (maze[y][x] === 1) {
                // Wall
                ctx.fillStyle = colors.walls;
                ctx.fillRect(x * cellSize, y * cellSize, cellSize, cellSize);
            } else if (maze[y][x] === 0) {
                // Path
                ctx.fillStyle = colors.path;
                ctx.fillRect(x * cellSize, y * cellSize, cellSize, cellSize);
            } else if (maze[y][x] === 2) {
                // Exit
                ctx.fillStyle = '#FFD700';
                ctx.fillRect(x * cellSize, y * cellSize, cellSize, cellSize);
                ctx.fillStyle = '#000000';
                ctx.font = '12px Arial';
                ctx.textAlign = 'center';
                ctx.fillText('EXIT', x * cellSize + cellSize/2, y * cellSize + cellSize/2 + 3);
            }
        }
    }
    
    // Draw enemy locations
    const enemyPositions = gameState.enemyPositions[gameState.selectedMode];
    enemyPositions.forEach(pos => {
        ctx.fillStyle = '#FF0000';
        ctx.fillRect(pos.x * cellSize + 5, pos.y * cellSize + 5, cellSize - 10, cellSize - 10);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = '12px Arial';
        ctx.textAlign = 'center';
        ctx.fillText('!', pos.x * cellSize + cellSize/2, pos.y * cellSize + cellSize/2 + 3);
    });
}

function movePlayer(direction) {
    if (gameState.currentScreen !== 'game') return;
    
    let newX = gameState.playerPosition.x;
    let newY = gameState.playerPosition.y;
    
    switch(direction) {
        case 'up': newY--; break;
        case 'down': newY++; break;
        case 'left': newX--; break;
        case 'right': newX++; break;
    }
    
    const maze = gameState.mazes[gameState.selectedMode];
    
    // Check if move is valid (not hitting walls or boundaries)
    if (newX >= 0 && newX < maze[0].length && 
        newY >= 0 && newY < maze.length &&
        maze[newY][newX] !== 1) {
        
        gameState.playerPosition.x = newX;
        gameState.playerPosition.y = newY;
        gameState.playerPath.push({ x: newX, y: newY });
        updatePlayerPosition();
        
        // Check for enemy encounter
        const enemyPositions = gameState.enemyPositions[gameState.selectedMode];
        const enemyPos = enemyPositions.find(pos => 
            pos.x === newX && pos.y === newY
        );
        
        if (enemyPos) {
            gameState.currentEnemy = enemyPos.enemy;
            showQuestion();
        }
        
        // Check for exit
        if (maze[newY][newX] === 2) {
            endGame(true, gameState.titanEndings[gameState.selectedAvatar].message);
        }
    }
}

function updatePlayerPosition() {
    const player = document.getElementById('player');
    const cellSize = 40;
    player.style.left = (gameState.playerPosition.x * cellSize + 5) + 'px';
    player.style.top = (gameState.playerPosition.y * cellSize + 5) + 'px';
}

function showQuestion() {
    gameState.currentScreen = 'question';
    showScreen('question');
    
    const problems = gameState.selectedQuestionType === 'math' 
        ? gameState.mathProblems[gameState.selectedMode]
        : gameState.geographyProblems[gameState.selectedMode];
    
    const randomIndex = Math.floor(Math.random() * problems.length);
    gameState.currentProblem = problems[randomIndex];
    
    // Set enemy image and title
    const enemyImage = document.getElementById('enemy-image');
    const questionTitle = document.getElementById('question-title');
    
    if (gameState.currentEnemy === 'slade') {
        questionTitle.textContent = 'Slade Challenge!';
        enemyImage.innerHTML = `<img src="slade.png" alt="Slade">`;
    } else {
        questionTitle.textContent = 'Hive Challenge!';
        enemyImage.innerHTML = `<img src="${gameState.currentEnemy}.png" alt="${gameState.currentEnemy}">`;
    }
    
    document.getElementById('question-text').textContent = gameState.currentProblem.question;
    document.getElementById('answer-input').value = '';
    document.getElementById('question-feedback').textContent = '';
    document.getElementById('answer-input').focus();
}

function checkAnswer() {
    const userAnswer = document.getElementById('answer-input').value.trim();
    const correctAnswer = gameState.currentProblem.answer.toString().toLowerCase();
    const userAnswerLower = userAnswer.toLowerCase();
    
    gameState.questionsTotal++;
    
    const feedback = document.getElementById('question-feedback');
    
    if (userAnswerLower === correctAnswer || 
        (gameState.selectedQuestionType === 'geography' && 
         correctAnswer.includes(userAnswerLower) && userAnswerLower.length > 2)) {
        
        feedback.textContent = 'Correct! You defeated the enemy!';
        feedback.className = 'correct';
        gameState.score += 10;
        gameState.questionsCorrect++;
        
        setTimeout(() => {
            gameState.currentScreen = 'game';
            showScreen('game');
            updateDisplay();
        }, 1500);
    } else {
        feedback.textContent = `Wrong! The answer was: ${gameState.currentProblem.answer}`;
        feedback.className = 'incorrect';
        gameState.lives--;
        
        setTimeout(() => {
            // Move player back 2 steps
            rollbackPlayer();
            gameState.currentScreen = 'game';
            showScreen('game');
            updateDisplay();
            
            if (gameState.lives <= 0) {
                endGame(false, 'No more lives left! The Hive has captured you!');
            }
        }, 2500);
    }
}

function rollbackPlayer() {
    // Move back 2 steps in the path
    if (gameState.playerPath.length > 2) {
        gameState.playerPath.splice(-2, 2);
        const lastPosition = gameState.playerPath[gameState.playerPath.length - 1];
        gameState.playerPosition = { ...lastPosition };
    } else if (gameState.playerPath.length > 1) {
        gameState.playerPath.splice(-1, 1);
        const lastPosition = gameState.playerPath[gameState.playerPath.length - 1];
        gameState.playerPosition = { ...lastPosition };
    }
    updatePlayerPosition();
}

function updateDisplay() {
    const minutes = Math.floor(gameState.timeLeft / 60);
    const seconds = gameState.timeLeft % 60;
    document.getElementById('timer').textContent = 
        `Time: ${minutes}:${seconds.toString().padStart(2, '0')}`;
    
    const heartsDisplay = '❤️'.repeat(gameState.lives) + '🖤'.repeat(3 - gameState.lives);
    document.getElementById('lives').textContent = `Lives: ${heartsDisplay}`;
    
    document.getElementById('score').textContent = `Score: ${gameState.score}`;
}

function endGame(won, message) {
    clearInterval(gameState.gameTimer);
    
    if (won) {
        gameState.currentScreen = 'victory';
        showScreen('victory');
        
        const victoryTitle = document.getElementById('victory-title');
        const victoryMessage = document.getElementById('victory-message');
        const victoryImage = document.getElementById('victory-image');
        const correctCount = document.getElementById('correct-count');
        const totalCount = document.getElementById('total-count');
        const scoreValue = document.getElementById('score-value');
        
        victoryTitle.textContent = 'Mission Complete!';
        victoryMessage.textContent = message;
        
        // Show character-specific ending image
        const ending = gameState.titanEndings[gameState.selectedAvatar];
        victoryImage.innerHTML = `<img src="${ending.image}" alt="${gameState.selectedAvatar} ending">`;
        
        correctCount.textContent = gameState.questionsCorrect;
        totalCount.textContent = gameState.questionsTotal;
        scoreValue.textContent = gameState.score;
    } else {
        gameState.currentScreen = 'defeat';
        showScreen('defeat');
        
        const defeatTitle = document.getElementById('defeat-title');
        const defeatMessage = document.getElementById('defeat-message');
        const defeatCorrectCount = document.getElementById('defeat-correct-count');
        const defeatTotalCount = document.getElementById('defeat-total-count');
        const defeatScoreValue = document.getElementById('defeat-score-value');
        
        defeatTitle.textContent = 'Mission Failed!';
        defeatMessage.textContent = message;
        defeatCorrectCount.textContent = gameState.questionsCorrect;
        defeatTotalCount.textContent = gameState.questionsTotal;
        defeatScoreValue.textContent = gameState.score;
    }
}

function resetGame() {
    console.log('Resetting Teen Titans game...');
    clearInterval(gameState.gameTimer);
    
    // Reset all game state
    gameState.currentScreen = 'avatar';
    gameState.selectedAvatar = null;
    gameState.selectedMode = null;
    gameState.selectedQuestionType = null;
    gameState.timeLeft = 240;
    gameState.score = 0;
    gameState.lives = 3;
    gameState.questionsCorrect = 0;
    gameState.questionsTotal = 0;
    gameState.playerPosition = { x: 1, y: 1 };
    gameState.playerPath = [];
    gameState.currentEnemy = null;
    
    // Clear selections
    document.querySelectorAll('.avatar-option').forEach(option => {
        option.classList.remove('selected');
    });
    document.querySelectorAll('.type-btn').forEach(btn => {
        btn.classList.remove('selected');
    });
    
    showScreen('avatar');
}

function handleKeyPress(e) {
    if (gameState.currentScreen === 'game') {
        switch(e.key) {
            case 'ArrowUp':
            case 'w':
            case 'W':
                e.preventDefault();
                movePlayer('up');
                break;
            case 'ArrowDown':
            case 's':
            case 'S':
                e.preventDefault();
                movePlayer('down');
                break;
            case 'ArrowLeft':
            case 'a':
            case 'A':
                e.preventDefault();
                movePlayer('left');
                break;
            case 'ArrowRight':
            case 'd':
            case 'D':
                e.preventDefault();
                movePlayer('right');
                break;
        }
    } else if (gameState.currentScreen === 'question') {
        if (e.key === 'Enter') {
            checkAnswer();
        }
    }
}

// Start the game when page loads
document.addEventListener('DOMContentLoaded', init);

