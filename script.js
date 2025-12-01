// Player Database (Static Definition)
const playersDB = [
    { id: 1, name: "Manzano", fullName: "Hugo Manzano Lara", position: "POR", dorsal: 1 },
    { id: 2, name: "Herrero", fullName: "Adrian Herrero Gonzalez", position: "DEF", dorsal: 4 },
    { id: 3, name: "Reche", fullName: "Ivan Reche Sanchez", position: "DEF", dorsal: 93 },
    { id: 4, name: "Pescaito", fullName: "Santiago Ruiz Gallego", position: "DEF", dorsal: 17 },
    { id: 5, name: "Pajinhas", fullName: "Mario Ramirez Barragan", position: "DEF", dorsal: 69 },
    { id: 6, name: "Rulas", fullName: "Raul Ramirez Barragan", position: "MED", dorsal: 0 },
    { id: 7, name: "Thomi", fullName: "Thomas Alejandro Rincon Rojas", position: "MED", dorsal: 14 },
    { id: 8, name: "Migu", fullName: "Miguel Andres Blas Ramos", position: "MED", dorsal: 19 },
    { id: 9, name: "Vichu", fullName: "Javier Gil Hernandez", position: "MED", dorsal: 7 },
    { id: 10, name: "Blacky", fullName: "Javier Alexander Loor Moreira", position: "MED", dorsal: 23 },
    { id: 11, name: "Nicky", fullName: "Nicolas Gabriel Riso Borches", position: "MED", dorsal: 6 },
    { id: 12, name: "Kaikujap", fullName: "Kai Ibarrondo Kimura", position: "DEL", dorsal: 11 },
    { id: 13, name: "La Gota", fullName: "Mario Rubio Cortes", position: "DEL", dorsal: 79 },
    { id: 14, name: "Roy", fullName: "Rodrigo Criado Romero", position: "DEL", dorsal: 9 },
    { id: 15, name: "Agostini", fullName: "Eduardo Agostini Nogales", position: "DEL", dorsal: 68 }
];

// Constants
const INITIAL_USER_BUDGET = 1000;
const INITIAL_PLAYER_VALUE = 1500;
const USER_VALUE_PER_POINT = 10;
const PLAYER_VALUE_PER_POINT = 5;

// DOM Elements
const loginSection = document.getElementById('login-section');
const registrationSection = document.getElementById('registration-section');
const gameSection = document.getElementById('game-section');
const dashboardSection = document.getElementById('dashboard-section');
const adminSection = document.getElementById('admin-section');

const loginInput = document.getElementById('login-input'); // Renamed from email-input
const loginBtn = document.getElementById('login-btn');

const usernameInput = document.getElementById('username-input');
const registerBtn = document.getElementById('register-btn');

const continueBtn = document.getElementById('continue-btn');
const simulateBtn = document.getElementById('simulate-btn');

const adminBtn = document.getElementById('admin-btn');
const closeAdminBtn = document.getElementById('close-admin-btn');
const adminBody = document.getElementById('admin-body');

const playerDisplay = document.getElementById('player-display');
const playerNameEl = document.getElementById('player-name');
const playerFullnameEl = document.getElementById('player-fullname');
const playerDorsalEl = document.getElementById('player-dorsal');
const playerPosEl = document.getElementById('player-pos');

const userBudgetEl = document.getElementById('user-budget');
const leaderboardBody = document.getElementById('leaderboard-body');

// State
let gameState = {
    // Maps playerId -> { points: number }
    playersState: {}, 
    // List of users: { email, username, assignedPlayerId }
    users: [],
    currentUserEmail: null
};

// Temporary storage for registration flow
let tempEmail = null;

function init() {
    loadGameState();
    
    loginBtn.addEventListener('click', handleLogin);
    registerBtn.addEventListener('click', handleRegistration);
    continueBtn.addEventListener('click', showDashboard);
    simulateBtn.addEventListener('click', simulateWeek);
    adminBtn.addEventListener('click', openAdminPanel);
    closeAdminBtn.addEventListener('click', closeAdminPanel);
}

function loadGameState() {
    const storedState = localStorage.getItem('athenaGameState');
    if (storedState) {
        gameState = JSON.parse(storedState);
    } else {
        // Initialize with Mock Data if empty
        initializeMockData();
        saveGameState();
    }
}

function saveGameState() {
    localStorage.setItem('athenaGameState', JSON.stringify(gameState));
}

function initializeMockData() {
    // Initialize all players with 0 points
    playersDB.forEach(p => {
        gameState.playersState[p.id] = { points: 0 };
    });

    // Create some mock users
    const mockData = [
        { email: "zeus@olympus.com", username: "Zeus" },
        { email: "hera@olympus.com", username: "Hera" },
        { email: "ares@olympus.com", username: "Ares" },
        { email: "poseidon@olympus.com", username: "Poseidon" },
        { email: "athena@olympus.com", username: "Athena" }
    ];

    mockData.forEach(mock => {
        const randomPlayer = playersDB[Math.floor(Math.random() * playersDB.length)];
        gameState.users.push({
            email: mock.email,
            username: mock.username,
            assignedPlayerId: randomPlayer.id
        });
        
        // Give some random initial points
        gameState.playersState[randomPlayer.id].points += Math.floor(Math.random() * 10);
    });
}

function handleLogin() {
    const input = loginInput.value.trim();
    if (!input) {
        alert("Por favor, introduce tu usuario o correo.");
        return;
    }

    // Check if input matches an existing username
    const userByUsername = gameState.users.find(u => u.username.toLowerCase() === input.toLowerCase());
    if (userByUsername) {
        gameState.currentUserEmail = userByUsername.email;
        showDashboard();
        return;
    }

    // Check if input matches an existing email
    const userByEmail = gameState.users.find(u => u.email.toLowerCase() === input.toLowerCase());
    if (userByEmail) {
        // Prompt implies we should use username, but let's allow email login with a nudge
        // Or enforce: "Por favor, usa tu nombre de usuario para entrar: [Username]"
        // But for better UX, I'll log them in.
        gameState.currentUserEmail = userByEmail.email;
        showDashboard();
        return;
    }

    // If neither, check if it looks like an email to start registration
    if (input.includes('@')) {
        startRegistration(input);
    } else {
        alert("Usuario no encontrado. Si eres nuevo, por favor introduce tu correo electrónico.");
    }
}

function startRegistration(email) {
    tempEmail = email;
    loginSection.style.display = 'none';
    registrationSection.style.display = 'block';
}

function handleRegistration() {
    const username = usernameInput.value.trim();
    if (!username) {
        alert("Por favor, elige un nombre de usuario.");
        return;
    }

    // Check if username is taken
    if (gameState.users.some(u => u.username.toLowerCase() === username.toLowerCase())) {
        alert("Este nombre de usuario ya está en uso. Por favor, elige otro.");
        return;
    }

    completeRegistration(tempEmail, username);
}

function completeRegistration(email, username) {
    const randomPlayer = playersDB[Math.floor(Math.random() * playersDB.length)];
    
    // Create new user entry
    gameState.users.push({
        email: email,
        username: username,
        assignedPlayerId: randomPlayer.id
    });
    
    gameState.currentUserEmail = email;
    saveGameState();

    // Show Reveal Animation
    registrationSection.style.display = 'none';
    displayReveal(randomPlayer);
}

function displayReveal(player) {
    gameSection.style.display = 'flex'; // Center flex
    
    playerNameEl.innerText = player.name;
    playerFullnameEl.innerText = player.fullName;
    playerDorsalEl.innerText = player.dorsal;
    playerPosEl.innerText = getPositionLabel(player.position);
}

function showDashboard() {
    loginSection.style.display = 'none';
    registrationSection.style.display = 'none';
    gameSection.style.display = 'none';
    adminSection.style.display = 'none';
    dashboardSection.style.display = 'block';

    renderLeaderboard();
}

function renderLeaderboard() {
    // Find current user stats to update header
    const currentUser = gameState.users.find(u => u.email === gameState.currentUserEmail);
    
    if (currentUser) {
        const currentBudget = calculateUserBudget(currentUser.assignedPlayerId);
        userBudgetEl.innerText = `${currentBudget} €`;
    }
    
    // Clear table
    leaderboardBody.innerHTML = '';

    // Sort users by budget desc
    const sortedUsers = [...gameState.users].sort((a, b) => {
        const budgetA = calculateUserBudget(a.assignedPlayerId);
        const budgetB = calculateUserBudget(b.assignedPlayerId);
        return budgetB - budgetA;
    });

    sortedUsers.forEach(user => {
        const player = playersDB.find(p => p.id === user.assignedPlayerId);
        const playerStats = gameState.playersState[player.id];
        
        const userBudget = calculateUserBudget(player.id);
        const playerValue = calculatePlayerValue(player.id);

        const row = document.createElement('tr');
        
        // Highlight current user
        if (user.email === gameState.currentUserEmail) {
            row.classList.add('current-user-row');
        }

        row.innerHTML = `
            <td>${user.username}</td>
            <td>${player.name} (${player.position})</td>
            <td>${playerStats.points}</td>
            <td>${playerValue} €</td>
            <td class="gold-text">${userBudget} €</td>
        `;
        
        leaderboardBody.appendChild(row);
    });
}

function calculatePlayerValue(playerId) {
    const points = gameState.playersState[playerId].points || 0;
    return INITIAL_PLAYER_VALUE + (points * PLAYER_VALUE_PER_POINT);
}

function calculateUserBudget(playerId) {
    const points = gameState.playersState[playerId].points || 0;
    return INITIAL_USER_BUDGET + (points * USER_VALUE_PER_POINT);
}

function simulateWeek() {
    playersDB.forEach(p => {
        const pointsToAdd = Math.floor(Math.random() * 6); // 0 to 5 points
        if (!gameState.playersState[p.id]) {
            gameState.playersState[p.id] = { points: 0 };
        }
        gameState.playersState[p.id].points += pointsToAdd;
    });

    saveGameState();
    renderLeaderboard();
}

// --- Admin / Referee Logic ---

function openAdminPanel() {
    const password = prompt("Introduce la contraseña de Árbitro:");
    if (password === "ADMIN") {
        dashboardSection.style.display = 'none';
        adminSection.style.display = 'block';
        renderAdminBoard();
    } else {
        alert("Acceso denegado.");
    }
}

function closeAdminPanel() {
    adminSection.style.display = 'none';
    dashboardSection.style.display = 'block';
    renderLeaderboard();
}

function renderAdminBoard() {
    adminBody.innerHTML = '';

    playersDB.forEach(player => {
        const playerStats = gameState.playersState[player.id] || { points: 0 };
        
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${player.name} (${player.position})</td>
            <td id="points-display-${player.id}">${playerStats.points}</td>
            <td>
                <input type="number" id="points-input-${player.id}" style="width: 60px; padding: 5px;" placeholder="0">
            </td>
            <td>
                <button class="athena-btn small" onclick="addPointsToPlayer(${player.id})">Añadir</button>
            </td>
        `;
        adminBody.appendChild(row);
    });
}

// Expose this to global scope so HTML onclick works
window.addPointsToPlayer = function(playerId) {
    const inputEl = document.getElementById(`points-input-${playerId}`);
    const pointsToAdd = parseInt(inputEl.value);

    if (isNaN(pointsToAdd)) {
        alert("Por favor, introduce un número válido.");
        return;
    }

    if (!gameState.playersState[playerId]) {
        gameState.playersState[playerId] = { points: 0 };
    }

    gameState.playersState[playerId].points += pointsToAdd;
    saveGameState();

    // Update display immediately
    const pointsDisplay = document.getElementById(`points-display-${playerId}`);
    pointsDisplay.innerText = gameState.playersState[playerId].points;
    inputEl.value = ''; // Clear input
};

function getPositionLabel(pos) {
    switch(pos) {
        case 'POR': return 'Portero';
        case 'DEF': return 'Defensa';
        case 'MED': return 'Centrocampista';
        case 'DEL': return 'Delantero';
        default: return pos;
    }
}

// Start
init();
