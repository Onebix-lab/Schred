// TRADUCTIONS (MULTILINGUE)
const TRANSLATIONS = {
    fr: {
        change_pp: "📷 Changer PP", login: "Connexion", register: "Inscription", logout: "Déconnexion",
        lang_label: "🌍 Langue :", nav_label: "📌 Navigation :", tab_eval: "⚡ Évaluation Élite Natty",
        tab_profile: "👤 Profil & Suivi", title_epreuves: "Épreuves Physiques (Standard Élite)",
        filter_skill: "🎯 Compétence", filter_body: "💪 Zone Ciblée", filter_search: "🔍 Recherche",
        select_exo: "Épreuve", btn_save_perf: "💾 Enregistrer la Performance", btn_calc: "🔄 Recalculer le Rang Élite Global",
        title_rank: "Rang & Compétences", current_rank: "Rang Actuel :", next_rank: "Prochain Rang :",
        title_scores: "Moyenne des Compétences"
    },
    en: {
        change_pp: "📷 Change Pic", login: "Log In", register: "Sign Up", logout: "Log Out",
        lang_label: "🌍 Language:", nav_label: "📌 Navigation:", tab_eval: "⚡ Elite Natty Eval",
        tab_profile: "👤 Profile & Tracking", title_epreuves: "Physical Trials (Elite Standard)",
        filter_skill: "🎯 Skill", filter_body: "💪 Target Zone", filter_search: "🔍 Search",
        select_exo: "Trial", btn_save_perf: "💾 Save Performance", btn_calc: "🔄 Recalculate Global Rank",
        title_rank: "Rank & Skills", current_rank: "Current Rank:", next_rank: "Next Rank:",
        title_scores: "Skill Averages"
    },
    es: {
        change_pp: "📷 Cambiar Foto", login: "Iniciar Sesión", register: "Registrarse", logout: "Cerrar Sesión",
        lang_label: "🌍 Idioma:", nav_label: "📌 Navegación:", tab_eval: "⚡ Evaluación Elite Natty",
        tab_profile: "👤 Perfil y Seguimiento", title_epreuves: "Pruebas Físicas (Estándar Elite)",
        filter_skill: "🎯 Habilidad", filter_body: "💪 Zona Objetivo", filter_search: "🔍 Buscar",
        select_exo: "Prueba", btn_save_perf: "💾 Guardar Rendimiento", btn_calc: "🔄 Recalcular Rango Global",
        title_rank: "Rango y Habilidades", current_rank: "Rango Actual:", next_rank: "Siguiente Rango:",
        title_scores: "Promedio de Habilidades"
    }
};

const RANKS = ["E-", "E", "E+", "D-", "D", "D+", "C-", "C", "C+", "B-", "B", "B+", "A-", "A", "A+", "S-", "S", "S+"];

let currentUser = null;
let radarChartInstance = null;
let doughnutInstances = {};
let savedScores = JSON.parse(localStorage.getItem('athlete_scores')) || {};

// BASE DE DONNÉES : 100 FORCE + 20 PAR AUTRE COMPÉTENCE
const EXERCISES_DB = [];

// Génération des 100 exercices de force
const bodyParts = ['pectoraux', 'dos', 'jambes', 'epaules', 'bras', 'core', 'fullbody'];
const forceTypes = ['Développé', 'Soulevé', 'Squat', 'Tirage', 'Curl', 'Extension', 'Press', 'Rowing'];
for (let i = 1; i <= 100; i++) {
    const bp = bodyParts[i % bodyParts.length];
    const type = forceTypes[i % forceTypes.length];
    EXERCISES_DB.push({ id: `f${i}`, name: `${type} Élite #${i}`, category: 'force', body: bp, unit: 'kg' });
}

// 20 Exercices Maîtrise
const maitriseList = [
    "Human Flag", "Front Lever", "Full Planche", "Handstand Push-ups Stricts", "Muscle-Up Stricte",
    "Pistol Squat Lent", "L-Sit to Handstand", "Dragon Flag", "Marche sur les mains", "Back Lever",
    "One Arm Chin-up", "V-Sit Isométrique", "Impossible Dips", "Mana Hold", "Ring Maltese",
    "HSPU en Profondeur", "Traction 1 Bras Assistée", "Planche Lean 30s", "Korean Dips", "Hephaestus"
];
maitriseList.forEach((name, idx) => {
    EXERCISES_DB.push({ id: `m${idx+1}`, name: name, category: 'maitrise', body: bodyParts[idx % bodyParts.length], unit: 'reps/sec' });
});

// 20 Exercices Vitesse
const vitesseList = [
    "Sprint 100m", "Sprint 60m", "Sprint 200m", "Navette Pro-Agility", "T-Test Agilité",
    "Sprint 40 Yards", "Vitesse de Frappe Sac", "Sprint 30m lancé", "Échelle de Rythme", "Sprint Vélo 250m",
    "Sprint Rameur 500m", "Suicide Sprints", "Sprint Hill Climb 50m", "Skater Jumps Vitesse", "Single Leg Bounds",
    "Sprint 400m", "Footwork Cone Drill", "Sprint 10m Réaction", "Navette Luc Léger Vitesse", "Sprint Assault Bike 10s"
];
vitesseList.forEach((name, idx) => {
    EXERCISES_DB.push({ id: `v${idx+1}`, name: name, category: 'vitesse', body: bodyParts[idx % bodyParts.length], unit: 'sec' });
});

// 20 Exercices Endurance
const enduranceList = [
    "Test VMA Luc Léger", "Course 5 km", "Course 10 km", "Test Cooper 12min", "Rameur 2000m",
    "Triathlon Sprint", "100 Burpees Chrono", "Marathon", "Natation 1500m", "SkiErg 5000m",
    "Planche Ventrale Max", "Marche Farmer Carry 1km", "Assault Bike 100 Cal", "1000 Corde à sauter", "Course de Montagne 15km",
    "Natation 500m", "Rowing 5000m", "Trail 20km", "Murph Challenge", "Test Marche Kinesio 2km"
];
enduranceList.forEach((name, idx) => {
    EXERCISES_DB.push({ id: `e${idx+1}`, name: name, category: 'endurance', body: bodyParts[idx % bodyParts.length], unit: 'min' });
});

// 20 Exercices Explosion
const explosionList = [
    "Détente Verticale", "Broad Jump (Saut Longueur)", "Box Jump Max", "Lancer Medball Arrière", "Power Clean",
    "Power Snatch", "Push Press Explosif", "Triple Bond", "Pompes Claquées", "Kettlebell Swing Explosif",
    "Depth Jump", "Medicine Ball Slam", "Détente une jambe", "Squat Jump Lesté", "Tuck Jump 30s",
    "Saut Hauteur Haie", "Snatch Haltère Explosif", "Broad Jump Triple", "Saut départ à genoux", "Clean High Pull"
];
explosionList.forEach((name, idx) => {
    EXERCISES_DB.push({ id: `x${idx+1}`, name: name, category: 'explosion', body: bodyParts[idx % bodyParts.length], unit: 'cm/kg' });
});

// BASCULE DE LANGUE
function changeLanguage(lang) {
    const dict = TRANSLATIONS[lang] || TRANSLATIONS['fr'];
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (dict[key]) el.innerText = dict[key];
    });
}

// NAVIGATION
function toggleSidebar() {
    document.getElementById('sidebar').classList.toggle('closed');
    document.getElementById('mainContent').classList.toggle('expanded');
}

function switchTabFromSelect(tabId) {
    document.querySelectorAll('.tab-content').forEach(tab => tab.classList.remove('active'));
    document.getElementById(tabId).classList.add('active');
}

// AUTHENTIFICATION LOCAL/DEMO
function login() {
    const email = document.getElementById('authEmail').value || "athlete@elite.com";
    currentUser = { email: email };
    updateAuthUI();
}

function register() {
    login();
}

function logout() {
    currentUser = null;
    updateAuthUI();
}

function updateAuthUI() {
    if (currentUser) {
        document.getElementById('authForm').style.display = 'none';
        document.getElementById('userInfo').style.display = 'block';
        document.getElementById('userEmailDisplay').innerText = currentUser.email;
        document.getElementById('authStatus').innerText = "🟢 Connecté (Athlète)";
    } else {
        document.getElementById('authForm').style.display = 'block';
        document.getElementById('userInfo').style.display = 'none';
        document.getElementById('authStatus').innerText = "☁️ Mode hors-ligne (Stockage Local)";
    }
}

// FILTRAGE ET RECHERCHE
function filterExercises() {
    const selectedSkill = document.getElementById('skill-filter').value;
    const selectedBody = document.getElementById('body-filter').value;
    const searchQuery = document.getElementById('search-exo').value.toLowerCase();

    const filtered = EXERCISES_DB.filter(exo => {
        const matchSkill = exo.category === selectedSkill;
        const matchBody = selectedBody === 'all' || exo.body === selectedBody;
        const matchSearch = exo.name.toLowerCase().includes(searchQuery);
        return matchSkill && matchBody && matchSearch;
    });

    const selectEl = document.getElementById('exo-select');
    selectEl.innerHTML = '';

    filtered.forEach(exo => {
        const opt = document.createElement('option');
        opt.value = exo.id;
        opt.innerText = `[${exo.body.toUpperCase()}] ${exo.name}`;
        selectEl.appendChild(opt);
    });

    document.getElementById('exo-count').innerText = filtered.length;
    setupExoFields();
}

// MISE À JOUR DES CHAMPS & SCORE D'EXERCICE
function setupExoFields() {
    const selectEl = document.getElementById('exo-select');
    if (!selectEl.value) return;

    const exo = EXERCISES_DB.find(item => item.id === selectEl.value);
    
    // Charger le score déjà sauvegardé s'il existe
    const saved = savedScores[exo.id] || { target: 100, perf: 0, reps: 1, score: 0 };
    document.getElementById('val1').value = saved.target;
    document.getElementById('val2').value = saved.perf;
    document.getElementById('val3').value = saved.reps;

    updateExoScoreDisplay(saved.score);
}

function updateExoScoreDisplay(score) {
    document.getElementById('exo-score-val').innerText = `${score} / 100`;
    document.getElementById('exoProgressBar').style.width = `${score}%`;
}

// ENREGISTREMENT DE PERF EXERCICE
function sauvegarderPerfExo() {
    const exoId = document.getElementById('exo-select').value;
    if (!exoId) return;

    const target = parseFloat(document.getElementById('val1').value) || 1;
    const perf = parseFloat(document.getElementById('val2').value) || 0;
    
    // Calcul de ratio/score relatif 0-100
    let score = Math.min(100, Math.round((perf / target) * 100));
    if (isNaN(score) || score < 0) score = 0;

    savedScores[exoId] = {
        target: target,
        perf: perf,
        reps: parseFloat(document.getElementById('val3').value) || 1,
        score: score
    };

    localStorage.setItem('athlete_scores', JSON.stringify(savedScores));
    updateExoScoreDisplay(score);
    analyserProfilGlobal();
}

// ANALYSE GLOBALE (MOYENNES DE TOUTES LES COMPÉTENCES)
function analyserProfilGlobal() {
    const categories = ['maitrise', 'force', 'vitesse', 'endurance', 'explosion'];
    const averages = {};

    categories.forEach(cat => {
        const catExos = EXERCISES_DB.filter(e => e.category === cat);
        let totalScore = 0;
        let count = 0;

        catExos.forEach(exo => {
            if (savedScores[exo.id]) {
                totalScore += savedScores[exo.id].score;
                count++;
            }
        });

        // Moyenner les scores enregistrés ou donner une valeur par défaut de démarrage (50%)
        averages[cat] = count > 0 ? Math.round(totalScore / count) : 50;
    });

    const globalScore = Math.round((averages.maitrise + averages.force + averages.vitesse + averages.endurance + averages.explosion) / 5);

    renderRadarChart([averages.maitrise, averages.force, averages.vitesse, averages.endurance, averages.explosion]);
    updateRankAndProgress(globalScore);

    renderDoughnut('chartMaitrise', averages.maitrise, '#00d9ff');
    renderDoughnut('chartForce', averages.force, '#00ffaa');
    renderDoughnut('chartVitesse', averages.vitesse, '#ff007f');
    renderDoughnut('chartEndurance', averages.endurance, '#ffaa00');
    renderDoughnut('chartExplosion', averages.explosion, '#9d00ff');

    document.getElementById('valMaitrise').innerText = averages.maitrise + '%';
    document.getElementById('valForce').innerText = averages.force + '%';
    document.getElementById('valVitesse').innerText = averages.vitesse + '%';
    document.getElementById('valEndurance').innerText = averages.endurance + '%';
    document.getElementById('valExplosion').innerText = averages.explosion + '%';
}

function renderRadarChart(dataArr) {
    const ctx = document.getElementById('radarChart').getContext('2d');
    if (radarChartInstance) radarChartInstance.destroy();

    radarChartInstance = new Chart(ctx, {
        type: 'radar',
        data: {
            labels: ['MAÎTRISE', 'FORCE', 'VITESSE', 'ENDURANCE', 'EXPLOSION'],
            datasets: [{
                data: dataArr,
                backgroundColor: 'rgba(0, 217, 255, 0.25)',
                borderColor: '#00ffaa',
                borderWidth: 2,
                pointBackgroundColor: '#00d9ff'
            }]
        },
        options: {
            scales: { r: { min: 0, max: 100, ticks: { display: false } } },
            plugins: { legend: { display: false } }
        }
    });
}

function updateRankAndProgress(score) {
    const rankIndex = Math.min(RANKS.length - 1, Math.floor((score / 100) * RANKS.length));
    document.getElementById('currentRankDisplay').innerText = RANKS[rankIndex];
    document.getElementById('nextRankDisplay').innerText = RANKS[Math.min(RANKS.length - 1, rankIndex + 1)];
    
    const progressPercent = Math.round(((score % (100 / RANKS.length)) / (100 / RANKS.length)) * 100);
    document.getElementById('rankProgressBar').style.width = `${progressPercent}%`;
}

function renderDoughnut(canvasId, value, color) {
    const ctx = document.getElementById(canvasId).getContext('2d');
    if (doughnutInstances[canvasId]) doughnutInstances[canvasId].destroy();

    doughnutInstances[canvasId] = new Chart(ctx, {
        type: 'doughnut',
        data: {
            datasets: [{
                data: [value, 100 - value],
                backgroundColor: [color, 'rgba(255, 255, 255, 0.05)'],
                borderWidth: 0
            }]
        },
        options: { cutout: '75%', plugins: { legend: { display: false } } }
    });
}

function uploadAvatar(event) {
    const file = event.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = function(e) {
        document.getElementById('avatarPreview').src = e.target.result;
    };
    reader.readAsDataURL(file);
}

window.onload = () => {
    filterExercises();
    analyserProfilGlobal();
};