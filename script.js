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

// Team Metadata (Logos/Colors)
const teamMeta = {
    // Standardizing on names found in the schedule
    "AEGIS F.C": { logo: "AEG", color: "#0033A0", isAegis: true },
    "AEGIS FC": { logo: "AEG", color: "#0033A0", isAegis: true },
    
    "RAMONES": { logo: "RAM", color: "#333" },
    "EL CHIMBAZO F.C": { logo: "CHI", color: "#e30613" },
    "INTER AMÉRICA F.C": { logo: "INT", color: "#1c569a" },
    "WOLFY F.C": { logo: "WOL", color: "#555" },
    "ERSHIQUITETO": { logo: "ERS", color: "#f7901d" },
    "AERA 51 F.C": { logo: "AR5", color: "#000" }, // As seen in image
    "ÁREA51 F.C": { logo: "AR5", color: "#000" }, // As seen in standings
    "LAS PISTAS F.C": { logo: "PIS", color: "#009346" },
    "CERBEROS F.C": { logo: "CER", color: "#c00" },
    "EL COLUMPIO F.C": { logo: "COL", color: "#005d99" },
    "LAS JARRITAS DE LA ESQUINITA": { logo: "JAR", color: "#d4a017" },
    "TE CAMELO F.C": { logo: "TEC", color: "#800080" },

    // Normalizing variants for Standings
    "INTERAMERICA": { logo: "INT", color: "#1c569a" },
    "CERBEROS C.F.": { logo: "CER", color: "#c00" },
    "TE CAMELO C.F": { logo: "TEC", color: "#800080" },
    "WOLFY FC": { logo: "WOL", color: "#555" },
    "LAS PISTAS FC": { logo: "PIS", color: "#009346" },
    "EL COLUMPIO FC": { logo: "COL", color: "#005d99" },
    "ERSHIQUITETO FC": { logo: "ERS", color: "#f7901d" }
};

function getTeamMeta(name) {
    return teamMeta[name] || { logo: name.substring(0,3).toUpperCase(), color: "#999" };
}

// Full Match Schedule from Image
const matchSchedule = [
    // Jornada 1
    { date: "2025-09-27", time: "16:00", home: "RAMONES", away: "AEGIS F.C", score: "2-5", jornada: 1 },
    // Jornada 2
    { date: "2025-10-04", time: "15:00", home: "AEGIS F.C", away: "EL CHIMBAZO F.C", score: "6-2", jornada: 2 },
    // Jornada 3
    { date: "2025-10-18", time: "20:00", home: "INTER AMÉRICA F.C", away: "AEGIS F.C", score: "5-4", jornada: 3 },
    // Jornada 4
    { date: "2025-11-08", time: "20:00", home: "WOLFY F.C", away: "AEGIS F.C", score: "3-7", jornada: 4 },
    // Jornada 5
    { date: "2025-11-15", time: "16:00", home: "AEGIS F.C", away: "ERSHIQUITETO", score: "7-1", jornada: 5 },
    // Jornada 6
    { date: "2025-11-22", time: "15:00", home: "AERA 51 F.C", away: "AEGIS F.C", score: "0-3", jornada: 6 },
    // Jornada 7
    { date: "2025-12-14", time: "12:00", home: "AEGIS F.C", away: "LAS PISTAS F.C", score: null, jornada: 7 },
    // Jornada 8
    { date: "2025-12-20", time: "20:00", home: "CERBEROS F.C", away: "AEGIS F.C", score: null, jornada: 8 },
    // Jornada 9 (POR DEFINIR) - Sábado
    { date: "TBD", time: "20:00", home: "AEGIS F.C", away: "EL COLUMPIO F.C", score: null, jornada: 9, dayLabel: "Sábado" },
    // Jornada 10 - Domingo
    { date: "TBD", time: "9:00", home: "LAS JARRITAS DE LA ESQUINITA", away: "AEGIS F.C", score: null, jornada: 10, dayLabel: "Domingo" },
    // Jornada 11 - Domingo
    { date: "TBD", time: "12:00", home: "AEGIS F.C", away: "TE CAMELO F.C", score: null, jornada: 11, dayLabel: "Domingo" },
    // Jornada 12 - Sábado
    { date: "TBD", time: "16:00", home: "AEGIS F.C", away: "RAMONES", score: null, jornada: 12, dayLabel: "Sábado" },
    // Jornada 13 - Sábado
    { date: "TBD", time: "15:00", home: "EL CHIMBAZO F.C", away: "AEGIS F.C", score: null, jornada: 13, dayLabel: "Sábado" },
    // Jornada 14 - Domingo
    { date: "TBD", time: "12:00", home: "AEGIS F.C", away: "INTER AMÉRICA F.C", score: null, jornada: 14, dayLabel: "Domingo" },
    // Jornada 15 - Sábado
    { date: "TBD", time: "16:00", home: "AEGIS F.C", away: "WOLFY F.C", score: null, jornada: 15, dayLabel: "Sábado" },
    // Jornada 16 - Sábado
    { date: "TBD", time: "16:00", home: "ERSHIQUITETO", away: "AEGIS F.C", score: null, jornada: 16, dayLabel: "Sábado" },
    // Jornada 17 - Domingo
    { date: "TBD", time: "9:00", home: "AEGIS F.C", away: "AERA 51 F.C", score: null, jornada: 17, dayLabel: "Domingo" },
    // Jornada 18 - Domingo
    { date: "TBD", time: "9:00", home: "LAS PISTAS F.C", away: "AEGIS F.C", score: null, jornada: 18, dayLabel: "Domingo" },
    // Jornada 19 - Domingo
    { date: "TBD", time: "11:00", home: "AEGIS F.C", away: "CERBEROS F.C", score: null, jornada: 19, dayLabel: "Domingo" },
    // Jornada 20 - Sábado
    { date: "TBD", time: "20:00", home: "EL COLUMPIO F.C", away: "AEGIS F.C", score: null, jornada: 20, dayLabel: "Sábado" },
    // Jornada 21 - Domingo
    { date: "TBD", time: "9:00", home: "AEGIS F.C", away: "LAS JARRITAS DE LA ESQUINITA", score: null, jornada: 21, dayLabel: "Domingo" },
    // Jornada 22 - Sábado
    { date: "TBD", time: "20:00", home: "TE CAMELO F.C", away: "AEGIS F.C", score: null, jornada: 22, dayLabel: "Sábado" }
];

// Organize matches by date for calendar view
const matchesByDate = {};
matchSchedule.forEach(m => {
    if (m.date !== "TBD") {
        if (!matchesByDate[m.date]) matchesByDate[m.date] = [];
        matchesByDate[m.date].push(m);
    }
});

// Standings Data (Snapshot from Image)
const standingsData = [
    { team: "CERBEROS C.F.", played: 6, won: 5, drawn: 1, lost: 0, pts: 16 },
    { team: "AEGIS FC", played: 6, won: 5, drawn: 0, lost: 1, pts: 15 },
    { team: "ÁREA51 F.C", played: 6, won: 4, drawn: 0, lost: 2, pts: 12 },
    { team: "EL CHIMBAZO F.C", played: 6, won: 4, drawn: 0, lost: 2, pts: 12 },
    { team: "RAMONES", played: 6, won: 3, drawn: 1, lost: 2, pts: 10 },
    { team: "TE CAMELO C.F", played: 5, won: 3, drawn: 0, lost: 2, pts: 9 },
    { team: "INTERAMERICA", played: 5, won: 3, drawn: 0, lost: 2, pts: 9 },
    { team: "WOLFY FC", played: 6, won: 2, drawn: 1, lost: 3, pts: 7 },
    { team: "LAS PISTAS FC", played: 6, won: 2, drawn: 0, lost: 4, pts: 6 },
    { team: "EL COLUMPIO FC", played: 5, won: 1, drawn: 1, lost: 3, pts: 4 },
    { team: "ERSHIQUITETO FC", played: 5, won: 0, drawn: 0, lost: 5, pts: 0 },
    { team: "LAS JARRITAS DE LA ESQUINITA", played: 6, won: 0, drawn: 0, lost: 6, pts: 0 }
];

// DOM Elements
const authModal = document.getElementById('auth-modal');
const loginSection = document.getElementById('login-section');
const registrationSection = document.getElementById('registration-section');

const gameSection = document.getElementById('game-section');
const dashboardSection = document.getElementById('dashboard-section');
const adminSection = document.getElementById('admin-section');

const tabBtnHome = document.getElementById('tab-btn-home');
const tabBtnFantasy = document.getElementById('tab-btn-fantasy');
const tabHome = document.getElementById('tab-home');
const tabFantasy = document.getElementById('tab-fantasy');
const homeTeamName = document.getElementById('home-team-name');

// League Tabs
const leagueTabMatches = document.getElementById('league-tab-matches');
const leagueTabStandings = document.getElementById('league-tab-standings');
const upcomingMatchesList = document.getElementById('upcoming-matches-list');
const leagueStandingsContainer = document.getElementById('league-standings-container');
const leagueStandingsBody = document.getElementById('league-standings-body');
const dateStripContainer = document.getElementById('date-strip-container');

const loginInput = document.getElementById('login-input');
const loginBtn = document.getElementById('login-btn');
const usernameInput = document.getElementById('username-input');
const registerBtn = document.getElementById('register-btn');
const simulateBtn = document.getElementById('simulate-btn');
const adminBtn = document.getElementById('admin-btn');
const closeAdminBtn = document.getElementById('close-admin-btn');
const adminBody = document.getElementById('admin-body');

const userBudgetEl = document.getElementById('user-budget');
const leaderboardBody = document.getElementById('leaderboard-body');

// Calendar Elements
const dateStripMonth = document.querySelector('.date-strip .month-name');
const dateStripYear = document.querySelector('.date-strip .year-num');
const daysScroll = document.querySelector('.date-strip .days-scroll');

// State
let gameState = {
    // Maps playerId -> { points: number }
    playersState: {}, 
    // List of users: { email, username, assignedPlayerId, lineup: [id, id...], formation: string }
    users: [],
    // List of Match Results
    matchHistory: [], 
    currentUserEmail: null
};

// Calendar State
// Set to date of latest known match from schedule + 1 day? Or just pick Nov 22 to show latest results.
// Let's set it to Nov 22, 2025 (latest match in list with score)
let currentDate = new Date(2025, 10, 22); // Nov 22, 2025

// Temporary storage for registration flow
let tempEmail = null;

function init() {
    loadGameState();
    
    loginBtn.addEventListener('click', handleLogin);
    registerBtn.addEventListener('click', handleRegistration);
    simulateBtn.addEventListener('click', simulateWeek);
    adminBtn.addEventListener('click', openAdminPanel);
    closeAdminBtn.addEventListener('click', closeAdminPanel);

    // Tabs
    tabBtnHome.addEventListener('click', () => switchTab('home'));
    tabBtnFantasy.addEventListener('click', () => switchTab('fantasy'));

    // League Tabs
    leagueTabMatches.addEventListener('click', () => switchLeagueTab('matches'));
    leagueTabStandings.addEventListener('click', () => switchLeagueTab('standings'));

    // Add Enter key support
    addEnterKeySupport(loginInput, handleLogin);
    addEnterKeySupport(usernameInput, handleRegistration);

    // Initialize Pitch Logic
    initPitchLogic();

    // Force Dashboard Visible (Guest Mode)
    dashboardSection.style.display = 'block';
    
    // Initial Render
    renderHomePage();
}

function addEnterKeySupport(inputElement, callback) {
    if (inputElement) {
        inputElement.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                callback();
            }
        });
    }
}

function loadGameState() {
    const storedState = localStorage.getItem('fantasyAegis_v3');
    if (storedState) {
        gameState = JSON.parse(storedState);
    } else {
        initializeMockData();
        saveGameState();
    }
}

function saveGameState() {
    localStorage.setItem('fantasyAegis_v3', JSON.stringify(gameState));
}

function initializeMockData() {
    playersDB.forEach(p => {
        gameState.playersState[p.id] = { points: 0 };
    });
    gameState.users = [];
}

/* --- Auth Logic --- */
function openAuthModal() {
    authModal.style.display = 'flex';
    loginSection.style.display = 'block';
    registrationSection.style.display = 'none';
}

function closeAuthModal() {
    authModal.style.display = 'none';
}

function handleLogin() {
    const input = loginInput.value.trim();
    if (!input) {
        alert("Por favor, introduce tu usuario o correo.");
        return;
    }

    // Existing User Check
    const userByUsername = gameState.users.find(u => u.username.toLowerCase() === input.toLowerCase());
    const userByEmail = gameState.users.find(u => u.email.toLowerCase() === input.toLowerCase());
    
    const user = userByUsername || userByEmail;

    if (user) {
        gameState.currentUserEmail = user.email;
        closeAuthModal();
        switchTab('fantasy'); // Redirect to fantasy tab on success
        return;
    }

    // New User Sequence
    if (input.includes('@')) {
        // Direct to registration
        tempEmail = input;
        loginSection.style.display = 'none';
        registrationSection.style.display = 'block';
    } else {
        alert("Usuario no encontrado. Si eres nuevo, introduce tu correo.");
    }
}

function handleRegistration() {
    const username = usernameInput.value.trim();
    if (!username) {
        alert("Elige un nombre de usuario.");
        return;
    }
    if (gameState.users.some(u => u.username.toLowerCase() === username.toLowerCase())) {
        alert("Nombre en uso.");
        return;
    }
    completeRegistration(tempEmail, username);
}

function completeRegistration(email, username) {
    gameState.users.push({
        email: email,
        username: username,
        assignedPlayerId: 1, 
        lineup: Array(7).fill(null),
        formation: "3-3"
    });
    
    gameState.currentUserEmail = email;
    saveGameState();

    closeAuthModal();
    switchTab('fantasy');
}

/* --- Dashboard Logic --- */

function switchTab(tabName) {
    if (tabName === 'home') {
        tabBtnHome.classList.add('active');
        tabBtnFantasy.classList.remove('active');
        tabHome.style.display = 'block';
        tabFantasy.style.display = 'none';
        renderHomePage();
    } else if (tabName === 'fantasy') {
        const currentUser = getCurrentUser();
        if (!currentUser) {
            openAuthModal();
            return;
        }

        tabBtnHome.classList.remove('active');
        tabBtnFantasy.classList.add('active');
        tabHome.style.display = 'none';
        tabFantasy.style.display = 'block';
        
        renderLeaderboard();
        renderPitch(); 
    }
}

function renderHomePage() {
    const currentUser = getCurrentUser();
    if (currentUser) {
        homeTeamName.innerText = currentUser.username;
    } else {
        homeTeamName.innerText = "Tu Equipo";
    }

    renderCalendar();
    renderUpcomingMatches();
    renderLeagueStandings();
}

/* --- League Tab Logic --- */
function switchLeagueTab(tab) {
    if (tab === 'matches') {
        leagueTabMatches.classList.add('active');
        leagueTabStandings.classList.remove('active');
        upcomingMatchesList.style.display = 'block';
        leagueStandingsContainer.style.display = 'none';
        dateStripContainer.style.display = 'flex'; // Show calendar for matches
        renderUpcomingMatches(); // Ensure we render based on current calendar state or full list
    } else {
        leagueTabMatches.classList.remove('active');
        leagueTabStandings.classList.add('active');
        upcomingMatchesList.style.display = 'none';
        leagueStandingsContainer.style.display = 'block';
        dateStripContainer.style.display = 'none'; // Hide calendar for standings
    }
}

/* --- Calendar Logic --- */
function renderCalendar() {
    const months = ["enero","febrero","marzo","abril","mayo","junio","julio","agosto","septiembre","octubre","noviembre","diciembre"];
    const days = ["dom", "lun", "mar", "mié", "jue", "vie", "sáb"];
    
    dateStripMonth.innerText = months[currentDate.getMonth()];
    dateStripYear.innerText = currentDate.getFullYear();
    
    daysScroll.innerHTML = '';

    // Left Arrow
    const leftBtn = document.createElement('button');
    leftBtn.className = 'nav-arrow';
    leftBtn.innerHTML = '<i class="fas fa-chevron-left"></i>';
    leftBtn.onclick = () => changeDate(-7);
    daysScroll.appendChild(leftBtn);

    // Render 5 days centered on current date
    for (let i = -2; i <= 2; i++) {
        const d = new Date(currentDate);
        d.setDate(currentDate.getDate() + i);
        
        const dayEl = document.createElement('div');
        dayEl.className = 'day-item';
        if (i === 0) dayEl.classList.add('active');
        
        // Check if there is a match on this day
        const dateKey = d.toISOString().split('T')[0];
        const hasMatch = matchesByDate[dateKey];
        if (hasMatch) {
            dayEl.style.color = "var(--primary-color)";
            dayEl.style.fontWeight = "bold";
        }

        dayEl.innerHTML = `
            <span class="day-name">${days[d.getDay()]}</span>
            <span class="day-num">${d.getDate().toString().padStart(2, '0')}</span>
        `;
        dayEl.onclick = () => {
             const diff = Math.round((d - currentDate) / (1000 * 60 * 60 * 24));
             changeDate(diff);
        };
        daysScroll.appendChild(dayEl);
    }

    // Right Arrow
    const rightBtn = document.createElement('button');
    rightBtn.className = 'nav-arrow';
    rightBtn.innerHTML = '<i class="fas fa-chevron-right"></i>';
    rightBtn.onclick = () => changeDate(7);
    daysScroll.appendChild(rightBtn);
    
    // Button for "TBD Matches"
    const tbdBtn = document.createElement('div');
    tbdBtn.className = 'day-item';
    tbdBtn.style.minWidth = '50px';
    tbdBtn.innerHTML = `<span class="day-name" style="font-size:0.7rem;">FUTURO</span><span class="day-num"><i class="fas fa-list"></i></span>`;
    tbdBtn.onclick = () => renderTBDMatches();
    daysScroll.appendChild(tbdBtn);
}

function changeDate(daysToAdd) {
    currentDate.setDate(currentDate.getDate() + daysToAdd);
    renderHomePage(); 
}

function renderTBDMatches() {
    if (!upcomingMatchesList) return;
    upcomingMatchesList.innerHTML = '';
    
    // Filter TBD matches
    const tbdMatches = matchSchedule.filter(m => m.date === "TBD");
    
    if (tbdMatches.length > 0) {
        tbdMatches.forEach(match => {
            renderMatchRow(match, true);
        });
    } else {
        upcomingMatchesList.innerHTML = `<div style="padding:2rem;text-align:center;color:#999;">No hay partidos por definir.</div>`;
    }
}

function renderUpcomingMatches() {
    if (!upcomingMatchesList) return;
    upcomingMatchesList.innerHTML = '';

    const dateKey = currentDate.toISOString().split('T')[0];
    const matches = matchesByDate[dateKey];

    if (matches && matches.length > 0) {
        matches.forEach(match => {
           renderMatchRow(match);
        });
    } else {
        upcomingMatchesList.innerHTML = `
            <div style="padding: 2rem; text-align: center; color: #999;">
                No hay partidos programados para esta fecha.
            </div>
        `;
    }
}

function renderMatchRow(match, isTBD = false) {
    const homeMeta = getTeamMeta(match.home);
    const awayMeta = getTeamMeta(match.away);
    
    // Logo Handling: If team has isAegis property, use specific logic (placeholder for now)
    const homeLogoHtml = getLogoHtml(homeMeta);
    const awayLogoHtml = getLogoHtml(awayMeta);

    const row = document.createElement('div');
    row.className = 'match-row';

    // Score Display
    let scoreDisplay = match.time;
    if (isTBD) {
        scoreDisplay = `${match.dayLabel || 'Por Definir'}<br>${match.time}`;
    }
    
    if (match.score) {
        scoreDisplay = `<span style="font-size:1.8rem;">${match.score}</span><br><span style="font-size:0.8rem; color:#999;">Final</span>`;
    } else if (!isTBD) {
        scoreDisplay = `${match.time}<br><span style="font-size:0.8rem;color:#999;">Jornada ${match.jornada}</span>`;
    }

    row.innerHTML = `
        <div class="teams-col">
            <div class="team-entry">
                ${homeLogoHtml}
                <span class="team-name-text">${match.home}</span>
            </div>
            <div class="team-entry">
                ${awayLogoHtml}
                <span class="team-name-text">${match.away}</span>
            </div>
        </div>
        <div class="separator-col"></div>
        <div class="time-col">
            ${scoreDisplay}
        </div>
    `;
    upcomingMatchesList.appendChild(row);
}

function getLogoHtml(teamMeta) {
    if (teamMeta.isAegis) {
        // Placeholder for user provided logo
        // Using a shield emoji inside the circle if no image URL, or a shield icon if available.
        // Also styling it slightly differently to stand out.
        return `<div class="team-logo-mini" style="background:${teamMeta.color}; border: 2px solid #FFD700; display:flex; align-items:center; justify-content:center; font-size:1.2rem;">🛡️</div>`;
    } else {
        return `<div class="team-logo-mini" style="background:${teamMeta.color};">${teamMeta.logo}</div>`;
    }
}

function renderLeagueStandings() {
    if (!leagueStandingsBody) return;
    leagueStandingsBody.innerHTML = '';

    standingsData.forEach((teamData, index) => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${index + 1}</td>
            <td style="font-weight:bold;">${teamData.team}</td>
            <td>${teamData.played}</td>
            <td>${teamData.won}</td>
            <td>${teamData.drawn}</td>
            <td>${teamData.lost}</td>
            <td style="font-weight:bold; color:var(--primary-color);">${teamData.pts}</td>
        `;
        leagueStandingsBody.appendChild(row);
    });
}

function renderLeaderboard() {
    const currentUser = gameState.users.find(u => u.email === gameState.currentUserEmail);
    if (currentUser) {
        const currentBudget = calculateUserBudget(currentUser.assignedPlayerId);
        userBudgetEl.innerText = `${currentBudget} €`;
    }
    
    leaderboardBody.innerHTML = '';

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
        if (user.email === gameState.currentUserEmail) {
            row.classList.add('current-user-row');
        }

        row.innerHTML = `
            <td>${user.username}</td>
            <td>${player.name} (${player.position})</td>
            <td>${playerStats.points}</td>
            <td>${playerValue} €</td>
            <td class="text-gold" style="font-weight:bold;">${userBudget} €</td>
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
        const pointsToAdd = Math.floor(Math.random() * 6);
        if (!gameState.playersState[p.id]) gameState.playersState[p.id] = { points: 0 };
        gameState.playersState[p.id].points += pointsToAdd;
    });
    saveGameState();
    renderLeaderboard();
    alert("Jornada Simulada!");
}

/* --- Admin --- */
function openAdminPanel() {
    const password = prompt("Contraseña de Árbitro:");
    if (password === "ADMIN") {
        document.getElementById('admin-section').style.display = 'flex';
        renderAdminBoard();
    } else {
        alert("Acceso denegado.");
    }
}

function closeAdminPanel() {
    document.getElementById('admin-section').style.display = 'none';
}

function renderAdminBoard() {
    adminBody.innerHTML = '';
    playersDB.forEach(player => {
        const playerStats = gameState.playersState[player.id] || { points: 0 };
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${player.name} (${player.position})</td>
            <td id="points-display-${player.id}">${playerStats.points}</td>
            <td><input type="number" id="points-input-${player.id}" style="width: 60px;"></td>
            <td><button class="modern-btn" onclick="addPointsToPlayer(${player.id})">Añadir</button></td>
        `;
        adminBody.appendChild(row);
    });
}

window.addPointsToPlayer = function(playerId) {
    const inputEl = document.getElementById(`points-input-${playerId}`);
    const pointsToAdd = parseInt(inputEl.value);
    if (isNaN(pointsToAdd)) return;

    if (!gameState.playersState[playerId]) gameState.playersState[playerId] = { points: 0 };
    gameState.playersState[playerId].points += pointsToAdd;
    saveGameState();

    document.getElementById(`points-display-${playerId}`).innerText = gameState.playersState[playerId].points;
    inputEl.value = '';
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

// Formations & Pitch Logic
const formations = {
    "3-3": [{ top: 90, left: 50, role: "POR" }, { top: 60, left: 20, role: "DEF" }, { top: 60, left: 50, role: "DEF" }, { top: 60, left: 80, role: "DEF" }, { top: 20, left: 20, role: "DEL" }, { top: 20, left: 50, role: "DEL" }, { top: 20, left: 80, role: "DEL" }],
    "2-3-1": [{ top: 90, left: 50, role: "POR" }, { top: 70, left: 30, role: "DEF" }, { top: 70, left: 70, role: "DEF" }, { top: 40, left: 20, role: "MED" }, { top: 40, left: 50, role: "MED" }, { top: 40, left: 80, role: "MED" }, { top: 15, left: 50, role: "DEL" }],
    "3-2-1": [{ top: 90, left: 50, role: "POR" }, { top: 65, left: 20, role: "DEF" }, { top: 65, left: 50, role: "DEF" }, { top: 65, left: 80, role: "DEF" }, { top: 40, left: 35, role: "MED" }, { top: 40, left: 65, role: "MED" }, { top: 15, left: 50, role: "DEL" }],
    "4-2": [{ top: 90, left: 50, role: "POR" }, { top: 60, left: 15, role: "DEF" }, { top: 60, left: 38, role: "DEF" }, { top: 60, left: 62, role: "DEF" }, { top: 60, left: 85, role: "DEF" }, { top: 20, left: 35, role: "DEL" }, { top: 20, left: 65, role: "DEL" }]
};

const pitchContainer = document.getElementById('pitch');
const formationSelect = document.getElementById('formation-select');
const playerModal = document.getElementById('player-modal');
const closeModalBtn = document.getElementById('close-modal');
const modalPlayerList = document.getElementById('modal-player-list');
let currentSlotIndex = null;

function initPitchLogic() {
    formationSelect.addEventListener('change', handleFormationChange);
    closeModalBtn.addEventListener('click', () => playerModal.style.display = 'none');
    window.onclick = function(event) { if (event.target == playerModal) playerModal.style.display = 'none'; }
}

function handleFormationChange() {
    const newFormation = formationSelect.value;
    const currentUser = getCurrentUser();
    if (currentUser) {
        currentUser.formation = newFormation;
        saveGameState();
        renderPitch();
    }
}

function renderPitch() {
    const currentUser = getCurrentUser();
    if (!currentUser) return;
    if (!currentUser.lineup || currentUser.lineup.length !== 7) currentUser.lineup = Array(7).fill(null);
    if (!currentUser.formation) currentUser.formation = "3-3";
    formationSelect.value = currentUser.formation;
    pitchContainer.innerHTML = '';
    const formationConfig = formations[currentUser.formation];

    formationConfig.forEach((pos, index) => {
        const slot = document.createElement('div');
        slot.className = 'player-slot';
        slot.style.top = pos.top + '%';
        slot.style.left = pos.left + '%';
        const playerId = currentUser.lineup[index];
        
        if (playerId) {
            const player = playersDB.find(p => p.id === playerId);
            slot.innerHTML = `<div class="slot-pos">${player.position}</div><div class="slot-name">${player.name}</div>`;
            slot.style.background = "#0033A0";
            slot.style.color = "#fff";
            slot.style.borderColor = "#DAA520";
        } else {
            slot.innerHTML = `<div class="slot-pos">${pos.role}</div>`;
            slot.style.background = "#ffffff";
            slot.style.color = "#0033A0";
            slot.style.borderColor = "#0033A0";
        }
        slot.onclick = () => openPlayerSelection(index);
        pitchContainer.appendChild(slot);
    });
}

function openPlayerSelection(slotIndex) {
    currentSlotIndex = slotIndex;
    playerModal.style.display = 'flex';
    
    // Determine the required role for this slot
    const currentUser = getCurrentUser();
    const currentFormation = currentUser.formation || "3-3";
    const formationConfig = formations[currentFormation];
    const requiredRole = formationConfig[slotIndex].role;

    // Update Modal Title
    const modalTitle = document.querySelector('#player-modal .modal-header h3');
    modalTitle.innerText = `Elige ${getPositionLabel(requiredRole)}`;

    renderPlayerList(requiredRole);
}

function renderPlayerList(requiredRole) {
    modalPlayerList.innerHTML = '';
    
    // Filter players by role
    let filteredPlayers = playersDB.filter(p => p.position === requiredRole);
    
    // Sort Alphabetically
    filteredPlayers.sort((a,b) => a.name.localeCompare(b.name));

    if (filteredPlayers.length === 0) {
        modalPlayerList.innerHTML = `<div style="padding:1rem; text-align:center;">No hay jugadores disponibles para esta posición.</div>`;
        return;
    }

    filteredPlayers.forEach(player => {
        const value = calculatePlayerValue(player.id);
        const points = gameState.playersState[player.id] ? gameState.playersState[player.id].points : 0;

        const row = document.createElement('div');
        row.className = 'player-list-row';
        row.innerHTML = `
            <div class="player-row-info">
                <div class="player-row-pos ${player.position}">${player.position}</div>
                <div class="player-row-details">
                    <span class="player-row-name">${player.name}</span>
                    <span class="player-row-team">Dorsal: ${player.dorsal}</span>
                </div>
            </div>
            <div class="player-row-stats">
                <div class="stat-box">
                    <span class="stat-label">Pts</span>
                    <span class="stat-val">${points}</span>
                </div>
                <div class="stat-box">
                    <span class="stat-label">Valor</span>
                    <span class="stat-val">${value} €</span>
                </div>
            </div>
            <button class="player-select-btn" onclick="selectPlayerForSlot(${player.id})">
                <i class="fas fa-plus"></i>
            </button>
        `;
        modalPlayerList.appendChild(row);
    });
}

function selectPlayerForSlot(playerId) {
    const currentUser = getCurrentUser();
    if (currentUser && currentSlotIndex !== null) {
        // Remove player if already in another slot? (Optional logic, currently just overwrites)
        // Check if player is already in lineup at DIFFERENT slot
        const existingIndex = currentUser.lineup.indexOf(playerId);
        if (existingIndex !== -1 && existingIndex !== currentSlotIndex) {
            currentUser.lineup[existingIndex] = null; // Remove from old slot
        }
        
        currentUser.lineup[currentSlotIndex] = playerId;
        saveGameState();
        renderPitch();
        playerModal.style.display = 'none';
    }
}

function getCurrentUser() {
    return gameState.users.find(u => u.email === gameState.currentUserEmail);
}

// Start
init();
