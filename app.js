// =====================================================================
// TRADUCTIONS (MULTILINGUE)
// =====================================================================
const TRANSLATIONS = {
    fr: {
        change_pp: "📷 Changer PP", login: "Connexion", register: "Inscription", logout: "Déconnexion",
        lang_label: "🌍 Langue :", nav_label: "📌 Navigation :", theme_label: "🎨 Thème d'accent :",
        tab_home: "🏠 Accueil", tab_eval: "⚡ Évaluation", tab_profile: "👤 Profil & Suivi",
        tab_nutrition: "🍎 Nutrition & Pas", tab_routine: "📋 Routine", tab_community: "🤝 Communauté",
        title_epreuves: "Épreuves Physiques (Standard Élite)",
        filter_skill: "🎯 Compétence", filter_body: "💪 Zone Ciblée", filter_search: "🔍 Recherche",
        select_exo: "Épreuve", btn_save_perf: "💾 Enregistrer la Performance", btn_calc: "🔄 Recalculer le Rang Élite Global",
        title_rank: "Rang & Compétences", current_rank: "Rang Actuel :", next_rank: "Prochain Rang :",
        title_scores: "Moyenne des Compétences",
        home_tips_title: "💡 Conseil du Coach", home_changelog_title: "🆕 Nouveautés", home_todo_title: "✅ Tâches du Jour",
        todo_placeholder: "Ajouter une tâche...", todo_add: "Ajouter", todo_empty: "Aucune tâche pour l'instant. Profitez-en pour vous entraîner 💪",
        nutrition_title: "Suivi d'Activité", steps_title: "🚶 Pas Quotidiens (Objectif 10 000)",
        steps_input_placeholder: "Ajouter des pas...", steps_add_btn: "Ajouter",
        map_title: "🗺️ Carte de Suivi", health_sync_title: "🔗 Synchronisation Santé",
        health_connect_note: "Connectez une application de santé externe pour importer vos données automatiquement.",
        routine_title: "Créer une Routine", routine_name_placeholder: "Nom de la routine (ex: Push Day)",
        routine_add_exo: "➕ Ajouter à la routine", routine_save_btn: "💾 Enregistrer la Routine",
        routine_list_title: "Mes Routines", session_title: "🔴 Séance en cours",
        session_log_set: "➕ Enregistrer la Série", session_end_btn: "⏹️ Terminer la Séance",
        report_title: "📊 Bilan du Mois", report_duration_label: "Durée totale", report_volume_label: "Charge totale soulevée",
        report_sets_label: "Séries totales", report_dist_label: "Répartition par groupe musculaire",
        report_muscle_pentagon: "Pentagone Musculaire du Mois",
        community_title: "Communauté", community_note: "Recherchez des athlètes à suivre. Cette fonctionnalité nécessite un compte relié à un serveur communautaire.",
        public_profile_label: "Rendre mon profil public", following_label: "Suivi(e)s :",
        btn_follow: "➕ Suivre", btn_unfollow: "➖ Ne plus suivre",
        community_search_placeholder: "🔍 Rechercher des athlètes par nom...",
        community_empty: "Aucun profil à afficher pour l'instant. La recherche de vrais athlètes nécessite un compte relié à un serveur communautaire, non disponible dans cette version 100% locale.",
        google_login: "Connexion rapide avec Google", theme_custom_label: "Personnalisé"
    },
    en: {
        change_pp: "📷 Change Pic", login: "Log In", register: "Sign Up", logout: "Log Out",
        lang_label: "🌍 Language:", nav_label: "📌 Navigation:", theme_label: "🎨 Accent theme:",
        tab_home: "🏠 Home", tab_eval: "⚡ Evaluation", tab_profile: "👤 Profile & Tracking",
        tab_nutrition: "🍎 Nutrition & Steps", tab_routine: "📋 Routine", tab_community: "🤝 Community",
        title_epreuves: "Physical Trials (Elite Standard)",
        filter_skill: "🎯 Skill", filter_body: "💪 Target Zone", filter_search: "🔍 Search",
        select_exo: "Trial", btn_save_perf: "💾 Save Performance", btn_calc: "🔄 Recalculate Global Rank",
        title_rank: "Rank & Skills", current_rank: "Current Rank:", next_rank: "Next Rank:",
        title_scores: "Skill Averages",
        home_tips_title: "💡 Coach Tip", home_changelog_title: "🆕 What's New", home_todo_title: "✅ Today's Tasks",
        todo_placeholder: "Add a task...", todo_add: "Add", todo_empty: "No tasks yet. Time to train instead 💪",
        nutrition_title: "Activity Tracking", steps_title: "🚶 Daily Steps (Goal 10,000)",
        steps_input_placeholder: "Add steps...", steps_add_btn: "Add",
        map_title: "🗺️ Tracking Map", health_sync_title: "🔗 Health Sync",
        health_connect_note: "Connect an external health app to import your data automatically.",
        routine_title: "Create a Routine", routine_name_placeholder: "Routine name (e.g. Push Day)",
        routine_add_exo: "➕ Add to routine", routine_save_btn: "💾 Save Routine",
        routine_list_title: "My Routines", session_title: "🔴 Live Session",
        session_log_set: "➕ Log Set", session_end_btn: "⏹️ End Session",
        report_title: "📊 Monthly Report", report_duration_label: "Total duration", report_volume_label: "Total volume lifted",
        report_sets_label: "Total sets", report_dist_label: "Breakdown by muscle group",
        report_muscle_pentagon: "Monthly Muscle Pentagon",
        community_title: "Community", community_note: "Search for athletes to follow. This feature requires an account connected to a community server.",
        public_profile_label: "Make my profile public", following_label: "Following:",
        btn_follow: "➕ Follow", btn_unfollow: "➖ Unfollow",
        community_search_placeholder: "🔍 Search athletes by name...",
        community_empty: "No profiles to show yet. Finding real athletes requires an account connected to a community server, which isn't available in this fully local version.",
        google_login: "Quick sign-in with Google", theme_custom_label: "Custom"
    },
    es: {
        change_pp: "📷 Cambiar Foto", login: "Iniciar Sesión", register: "Registrarse", logout: "Cerrar Sesión",
        lang_label: "🌍 Idioma:", nav_label: "📌 Navegación:", theme_label: "🎨 Tema de acento:",
        tab_home: "🏠 Inicio", tab_eval: "⚡ Evaluación", tab_profile: "👤 Perfil y Seguimiento",
        tab_nutrition: "🍎 Nutrición y Pasos", tab_routine: "📋 Rutina", tab_community: "🤝 Comunidad",
        title_epreuves: "Pruebas Físicas (Estándar Elite)",
        filter_skill: "🎯 Habilidad", filter_body: "💪 Zona Objetivo", filter_search: "🔍 Buscar",
        select_exo: "Prueba", btn_save_perf: "💾 Guardar Rendimiento", btn_calc: "🔄 Recalcular Rango Global",
        title_rank: "Rango y Habilidades", current_rank: "Rango Actual:", next_rank: "Siguiente Rango:",
        title_scores: "Promedio de Habilidades",
        home_tips_title: "💡 Consejo del Coach", home_changelog_title: "🆕 Novedades", home_todo_title: "✅ Tareas de Hoy",
        todo_placeholder: "Añadir una tarea...", todo_add: "Añadir", todo_empty: "Sin tareas por ahora. Aprovecha para entrenar 💪",
        nutrition_title: "Seguimiento de Actividad", steps_title: "🚶 Pasos Diarios (Meta 10.000)",
        steps_input_placeholder: "Añadir pasos...", steps_add_btn: "Añadir",
        map_title: "🗺️ Mapa de Seguimiento", health_sync_title: "🔗 Sincronización de Salud",
        health_connect_note: "Conecta una app de salud externa para importar tus datos automáticamente.",
        routine_title: "Crear una Rutina", routine_name_placeholder: "Nombre de la rutina (ej: Push Day)",
        routine_add_exo: "➕ Añadir a la rutina", routine_save_btn: "💾 Guardar Rutina",
        routine_list_title: "Mis Rutinas", session_title: "🔴 Sesión en vivo",
        session_log_set: "➕ Registrar Serie", session_end_btn: "⏹️ Terminar Sesión",
        report_title: "📊 Balance del Mes", report_duration_label: "Duración total", report_volume_label: "Carga total levantada",
        report_sets_label: "Series totales", report_dist_label: "Distribución por grupo muscular",
        report_muscle_pentagon: "Pentágono Muscular del Mes",
        community_title: "Comunidad", community_note: "Busca atletas para seguir. Esta función requiere una cuenta conectada a un servidor comunitario.",
        public_profile_label: "Hacer mi perfil público", following_label: "Siguiendo:",
        btn_follow: "➕ Seguir", btn_unfollow: "➖ Dejar de seguir",
        community_search_placeholder: "🔍 Buscar atletas por nombre...",
        community_empty: "Aún no hay perfiles para mostrar. Buscar atletas reales requiere una cuenta conectada a un servidor comunitario, no disponible en esta versión 100% local.",
        google_login: "Inicio de sesión rápido con Google", theme_custom_label: "Personalizado"
    }
};

const RANKS = ["E-", "E", "E+", "D-", "D", "D+", "C-", "C", "C+", "B-", "B", "B+", "A-", "A", "A+", "S-", "S", "S+"];

// =====================================================================
// THÈMES D'ACCENT (base Noir & Blanc, accents dynamiques)
// =====================================================================
const THEMES = {
    blue:   { a1: '#00d9ff', a2: '#00ffaa', name: 'Bleu' },
    purple: { a1: '#b76bff', a2: '#7a2ee6', name: 'Violet' },
    orange: { a1: '#ff9a3c', a2: '#ff5f1f', name: 'Orange' },
    green:  { a1: '#39ff88', a2: '#0ad66b', name: 'Vert' },
    red:    { a1: '#ff4d6d', a2: '#c9184a', name: 'Rouge' }
};

function applyTheme(themeKey) {
    const t = THEMES[themeKey] || THEMES.blue;
    document.documentElement.style.setProperty('--neon-blue', t.a1);
    document.documentElement.style.setProperty('--neon-green', t.a2);
    localStorage.setItem('theme_choice', themeKey);
    document.querySelectorAll('.theme-swatch').forEach(s => {
        s.classList.toggle('active', s.dataset.theme === themeKey);
    });
    const wheel = document.getElementById('colorWheel');
    if (wheel) wheel.classList.remove('active');
}

// Cercle chromatique : clic n'importe où sur le disque pour choisir une teinte libre
function pickWheelColor(event) {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = event.clientX - rect.left - rect.width / 2;
    const y = event.clientY - rect.top - rect.height / 2;
    let angle = Math.atan2(y, x) * 180 / Math.PI; // 0° = droite, sens horaire (coords écran)
    let hue = (angle + 90 + 360) % 360; // aligne avec le conic-gradient (0° = haut)
    applyCustomHue(hue);
}

function applyCustomHue(hue) {
    const a1 = `hsl(${Math.round(hue)}, 90%, 58%)`;
    const a2 = `hsl(${Math.round((hue + 35) % 360)}, 90%, 45%)`;
    document.documentElement.style.setProperty('--neon-blue', a1);
    document.documentElement.style.setProperty('--neon-green', a2);
    localStorage.setItem('theme_choice', 'custom');
    localStorage.setItem('theme_custom_hue', hue);
    document.querySelectorAll('.theme-swatch').forEach(s => s.classList.remove('active'));
    const wheel = document.getElementById('colorWheel');
    if (wheel) wheel.classList.add('active');
}

let currentUser = null;
let radarChartInstance = null;
let muscleRadarInstance = null;
let doughnutInstances = {};
let savedScores = JSON.parse(localStorage.getItem('athlete_scores')) || {};

// =====================================================================
// BASE DE DONNÉES : 100 FORCE + 20 PAR AUTRE COMPÉTENCE
// =====================================================================
const EXERCISES_DB = [];

const bodyParts = ['pectoraux', 'dos', 'jambes', 'epaules', 'bras', 'core', 'fullbody'];
const forceTypes = ['Développé', 'Soulevé', 'Squat', 'Tirage', 'Curl', 'Extension', 'Press', 'Rowing'];
for (let i = 1; i <= 100; i++) {
    const bp = bodyParts[i % bodyParts.length];
    const type = forceTypes[i % forceTypes.length];
    EXERCISES_DB.push({ id: `f${i}`, name: `${type}`, category: 'force', body: bp, unit: 'kg' });
}

const maitriseList = [
    "Human Flag", "Front Lever", "Full Planche", "Handstand Push-ups Stricts", "Muscle-Up Stricte",
    "Pistol Squat Lent", "L-Sit to Handstand", "Dragon Flag", "Marche sur les mains", "Back Lever",
    "One Arm Chin-up", "V-Sit Isométrique", "Impossible Dips", "Mana Hold", "Ring Maltese",
    "HSPU en Profondeur", "Traction 1 Bras Assistée", "Planche Lean 30s", "Korean Dips", "Hephaestus"
];
maitriseList.forEach((name, idx) => {
    EXERCISES_DB.push({ id: `m${idx+1}`, name: name, category: 'maitrise', body: bodyParts[idx % bodyParts.length], unit: 'reps/sec' });
});

const vitesseList = [
    "Sprint 100m", "Sprint 60m", "Sprint 200m", "Navette Pro-Agility", "T-Test Agilité",
    "Sprint 40 Yards", "Vitesse de Frappe Sac", "Sprint 30m lancé", "Échelle de Rythme", "Sprint Vélo 250m",
    "Sprint Rameur 500m", "Suicide Sprints", "Sprint Hill Climb 50m", "Skater Jumps Vitesse", "Single Leg Bounds",
    "Sprint 400m", "Footwork Cone Drill", "Sprint 10m Réaction", "Navette Luc Léger Vitesse", "Sprint Assault Bike 10s"
];
vitesseList.forEach((name, idx) => {
    EXERCISES_DB.push({ id: `v${idx+1}`, name: name, category: 'vitesse', body: bodyParts[idx % bodyParts.length], unit: 'sec' });
});

const enduranceList = [
    "Test VMA Luc Léger", "Course 5 km", "Course 10 km", "Test Cooper 12min", "Rameur 2000m",
    "Triathlon Sprint", "100 Burpees Chrono", "Marathon", "Natation 1500m", "SkiErg 5000m",
    "Planche Ventrale Max", "Marche Farmer Carry 1km", "Assault Bike 100 Cal", "1000 Corde à sauter", "Course de Montagne 15km",
    "Natation 500m", "Rowing 5000m", "Trail 20km", "Murph Challenge", "Test Marche Kinesio 2km"
];
enduranceList.forEach((name, idx) => {
    EXERCISES_DB.push({ id: `e${idx+1}`, name: name, category: 'endurance', body: bodyParts[idx % bodyParts.length], unit: 'min' });
});

const explosionList = [
    "Détente Verticale", "Broad Jump (Saut Longueur)", "Box Jump Max", "Lancer Medball Arrière", "Power Clean",
    "Power Snatch", "Push Press Explosif", "Triple Bond", "Pompes Claquées", "Kettlebell Swing Explosif",
    "Depth Jump", "Medicine Ball Slam", "Détente une jambe", "Squat Jump Lesté", "Tuck Jump 30s",
    "Saut Hauteur Haie", "Snatch Haltère Explosif", "Broad Jump Triple", "Saut départ à genoux", "Clean High Pull"
];
explosionList.forEach((name, idx) => {
    EXERCISES_DB.push({ id: `x${idx+1}`, name: name, category: 'explosion', body: bodyParts[idx % bodyParts.length], unit: 'cm/kg' });
});

// =====================================================================
// LANGUE
// =====================================================================
function changeLanguage(lang) {
    const dict = TRANSLATIONS[lang] || TRANSLATIONS['fr'];
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (dict[key]) el.innerText = dict[key];
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
        const key = el.getAttribute('data-i18n-placeholder');
        if (dict[key]) el.placeholder = dict[key];
    });
    localStorage.setItem('lang_choice', lang);
    renderTip();
}

// =====================================================================
// NAVIGATION
// =====================================================================
function toggleSidebar() {
    document.getElementById('sidebar').classList.toggle('closed');
    document.getElementById('mainContent').classList.toggle('expanded');
}

function switchTabFromSelect(tabId) {
    document.querySelectorAll('.tab-content').forEach(tab => tab.classList.remove('active'));
    document.getElementById(tabId).classList.add('active');
    if (tabId === 'nutritionTab') initMap();
    // auto-close sidebar on mobile after navigating
    if (window.innerWidth <= 900) {
        document.getElementById('sidebar').classList.add('closed');
        document.getElementById('mainContent').classList.add('expanded');
    }
}

// =====================================================================
// AUTHENTIFICATION LOCAL/DEMO
// =====================================================================
function login() {
    const email = document.getElementById('authEmail').value || "athlete@elite.com";
    currentUser = { email: email };
    updateAuthUI();
}

function register() {
    login();
}

// Connexion rapide "démo" — il n'y a pas de backend/OAuth réel ici, donc ce bouton
// simule ce que ferait un vrai flux Google Sign-In (un vrai OAuth nécessite un serveur).
function quickGoogleLogin() {
    currentUser = { email: 'athlete.google@gmail.com', provider: 'google' };
    updateAuthUI();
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
        document.getElementById('authStatus').innerText = currentUser.provider === 'google'
            ? "🟢 Connecté via Google (démo)"
            : "🟢 Connecté (Athlète)";
    } else {
        document.getElementById('authForm').style.display = 'block';
        document.getElementById('userInfo').style.display = 'none';
        document.getElementById('authStatus').innerText = "☁️ Mode hors-ligne (Stockage Local)";
    }
}

// =====================================================================
// RECHERCHE FLOUE (FUZZY) + FILTRAGE
// =====================================================================
function normalizeText(str) {
    return str.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
}

// Retourne un score de pertinence, ou -1 si aucune correspondance.
// Priorité : correspondance exacte de sous-chaîne (plus tôt = meilleur score),
// puis correspondance en "sous-séquence" (lettres dans l'ordre, ex: "bar" -> "Barre").
function fuzzyMatchScore(name, query) {
    if (!query) return 1000;
    const n = normalizeText(name);
    const q = normalizeText(query);
    const idx = n.indexOf(q);
    if (idx !== -1) return 500 - idx;

    let qi = 0;
    let firstMatch = -1;
    let lastMatch = -1;
    for (let i = 0; i < n.length && qi < q.length; i++) {
        if (n[i] === q[qi]) {
            if (firstMatch === -1) firstMatch = i;
            lastMatch = i;
            qi++;
        }
    }
    if (qi === q.length) {
        const spread = lastMatch - firstMatch;
        return 100 - spread;
    }
    return -1;
}

function filterExercises() {
    const selectedSkill = document.getElementById('skill-filter').value;
    const selectedBody = document.getElementById('body-filter').value;
    const searchQuery = document.getElementById('search-exo').value;

    const filtered = EXERCISES_DB
        .filter(exo => exo.category === selectedSkill)
        .filter(exo => selectedBody === 'all' || exo.body === selectedBody)
        .map(exo => ({ exo, score: fuzzyMatchScore(exo.name, searchQuery) }))
        .filter(item => item.score >= 0)
        .sort((a, b) => b.score - a.score)
        .map(item => item.exo);

    const selectEl = document.getElementById('exo-select');
    selectEl.innerHTML = '';

    filtered.forEach(exo => {
        const opt = document.createElement('option');
        opt.value = exo.id;
        opt.innerText = exo.name;
        selectEl.appendChild(opt);
    });

    document.getElementById('exo-count').innerText = filtered.length;
    setupExoFields();
}

// =====================================================================
// MISE À JOUR DES CHAMPS & SCORE D'EXERCICE
// =====================================================================
function setupExoFields() {
    const selectEl = document.getElementById('exo-select');
    if (!selectEl.value) return;

    const exo = EXERCISES_DB.find(item => item.id === selectEl.value);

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

function sauvegarderPerfExo() {
    const exoId = document.getElementById('exo-select').value;
    if (!exoId) return;

    const target = parseFloat(document.getElementById('val1').value) || 1;
    const perf = parseFloat(document.getElementById('val2').value) || 0;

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

// =====================================================================
// ANALYSE GLOBALE (MOYENNES DE TOUTES LES COMPÉTENCES)
// =====================================================================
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

        averages[cat] = count > 0 ? Math.round(totalScore / count) : 50;
    });

    const globalScore = Math.round((averages.maitrise + averages.force + averages.vitesse + averages.endurance + averages.explosion) / 5);

    renderRadarChart([averages.maitrise, averages.force, averages.vitesse, averages.endurance, averages.explosion]);
    updateRankAndProgress(globalScore);

    renderDoughnut('chartMaitrise', averages.maitrise, '#ffffff');
    renderDoughnut('chartForce', averages.force, '#ffffff');
    renderDoughnut('chartVitesse', averages.vitesse, '#ffffff');
    renderDoughnut('chartEndurance', averages.endurance, '#ffffff');
    renderDoughnut('chartExplosion', averages.explosion, '#ffffff');

    document.getElementById('valMaitrise').innerText = averages.maitrise + '%';
    document.getElementById('valForce').innerText = averages.force + '%';
    document.getElementById('valVitesse').innerText = averages.vitesse + '%';
    document.getElementById('valEndurance').innerText = averages.endurance + '%';
    document.getElementById('valExplosion').innerText = averages.explosion + '%';
}

// Pentagone en BLANC PUR
function renderRadarChart(dataArr) {
    const ctx = document.getElementById('radarChart').getContext('2d');
    if (radarChartInstance) radarChartInstance.destroy();

    radarChartInstance = new Chart(ctx, {
        type: 'radar',
        data: {
            labels: ['MAÎTRISE', 'FORCE', 'VITESSE', 'ENDURANCE', 'EXPLOSION'],
            datasets: [{
                data: dataArr,
                backgroundColor: 'rgba(255, 255, 255, 0.12)',
                borderColor: '#ffffff',
                borderWidth: 2,
                pointBackgroundColor: '#ffffff'
            }]
        },
        options: {
            scales: {
                r: {
                    min: 0, max: 100,
                    ticks: { display: false },
                    grid: { color: 'rgba(255, 255, 255, 0.15)' },
                    angleLines: { color: 'rgba(255, 255, 255, 0.2)' },
                    pointLabels: { color: 'var(--text-color)' }
                }
            },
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
    const el = document.getElementById(canvasId);
    if (!el) return;
    const ctx = el.getContext('2d');
    if (doughnutInstances[canvasId]) doughnutInstances[canvasId].destroy();

    doughnutInstances[canvasId] = new Chart(ctx, {
        type: 'doughnut',
        data: {
            datasets: [{
                data: [value, 100 - value],
                backgroundColor: [color, 'rgba(255, 255, 255, 0.08)'],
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

// =====================================================================
// ACCUEIL : CONSEILS DÉFILANTS
// =====================================================================
const TIPS = {
    fr: [
        "Échauffe-toi 10 minutes avant chaque séance pour réduire le risque de blessure.",
        "L'hydratation influence directement tes performances : bois régulièrement dans la journée.",
        "La progressivité de la charge prime sur l'intensité brute pour progresser durablement.",
        "Un sommeil de 7 à 9h est aussi important que l'entraînement pour la récupération.",
        "Varie les angles de travail pour un développement musculaire plus complet.",
        "Note tes performances : ce qui est mesuré est plus facile à progresser.",
        "Le repos entre les séries influe sur l'objectif : force = repos long, endurance = repos court."
    ],
    en: [
        "Warm up for 10 minutes before every session to reduce injury risk.",
        "Hydration directly affects performance: drink water regularly throughout the day.",
        "Progressive overload beats raw intensity for long-term gains.",
        "7-9 hours of sleep matters as much as training for recovery.",
        "Vary your angles of work for more complete muscle development.",
        "Track your performances: what gets measured gets improved.",
        "Rest between sets depends on your goal: strength = longer rest, endurance = shorter rest."
    ],
    es: [
        "Calienta 10 minutos antes de cada sesión para reducir el riesgo de lesión.",
        "La hidratación influye directamente en tu rendimiento: bebe agua regularmente.",
        "La progresión de la carga es más importante que la intensidad bruta.",
        "Dormir de 7 a 9 horas es tan importante como entrenar para la recuperación.",
        "Varía los ángulos de trabajo para un desarrollo muscular más completo.",
        "Anota tus resultados: lo que se mide es más fácil de mejorar.",
        "El descanso entre series depende del objetivo: fuerza = descanso largo, resistencia = corto."
    ]
};

const CHANGELOG = [
    { date: "2026-09-01", text_fr: "Ajout de l'onglet Accueil, du suivi nutrition/pas, des routines et de la communauté.", text_en: "Added Home tab, nutrition/steps tracking, routines and community.", text_es: "Se añadió la pestaña de Inicio, seguimiento de nutrición/pasos, rutinas y comunidad." },
    { date: "2026-08-15", text_fr: "Nouveau système de thèmes de couleurs personnalisables.", text_en: "New customizable color theme system.", text_es: "Nuevo sistema de temas de color personalizables." },
    { date: "2026-08-01", text_fr: "Recherche d'exercices plus flexible (recherche floue).", text_en: "More flexible exercise search (fuzzy search).", text_es: "Búsqueda de ejercicios más flexible (búsqueda difusa)." }
];

let tipIndex = 0;
let tipInterval = null;

function renderTip() {
    const lang = document.getElementById('langSelect').value;
    const list = TIPS[lang] || TIPS.fr;
    const el = document.getElementById('tipText');
    if (el) el.innerText = list[tipIndex % list.length];
}

function nextTip() {
    tipIndex = (tipIndex + 1) % 1000000;
    renderTip();
}

function prevTip() {
    tipIndex = (tipIndex - 1 + 1000000) % 1000000;
    renderTip();
}

function startTipCarousel() {
    renderTip();
    if (tipInterval) clearInterval(tipInterval);
    tipInterval = setInterval(nextTip, 6000);
}

function renderChangelog() {
    const lang = document.getElementById('langSelect').value;
    const container = document.getElementById('changelogList');
    if (!container) return;
    container.innerHTML = '';
    CHANGELOG.forEach(item => {
        const div = document.createElement('div');
        div.className = 'changelog-item';
        const text = item[`text_${lang}`] || item.text_fr;
        div.innerHTML = `<span class="changelog-date">${item.date}</span><p>${text}</p>`;
        container.appendChild(div);
    });
}

// =====================================================================
// ACCUEIL : TO-DO LIST PERSONNELLE
// =====================================================================
let todos = JSON.parse(localStorage.getItem('todo_items')) || [];

function addTodo() {
    const input = document.getElementById('todoInput');
    const text = input.value.trim();
    if (!text) return;
    todos.push({ id: Date.now(), text, done: false });
    input.value = '';
    saveTodos();
    renderTodos();
}

function toggleTodo(id) {
    const t = todos.find(t => t.id === id);
    if (t) t.done = !t.done;
    saveTodos();
    renderTodos();
}

function deleteTodo(id) {
    todos = todos.filter(t => t.id !== id);
    saveTodos();
    renderTodos();
}

function saveTodos() {
    localStorage.setItem('todo_items', JSON.stringify(todos));
}

function renderTodos() {
    const list = document.getElementById('todoList');
    if (!list) return;
    list.innerHTML = '';
    if (todos.length === 0) {
        const dict = TRANSLATIONS[document.getElementById('langSelect').value] || TRANSLATIONS.fr;
        list.innerHTML = `<li class="empty-note">${dict.todo_empty}</li>`;
        return;
    }
    todos.forEach(t => {
        const li = document.createElement('li');
        li.className = 'todo-item' + (t.done ? ' done' : '');
        li.innerHTML = `
            <label class="todo-check">
                <input type="checkbox" ${t.done ? 'checked' : ''} onchange="toggleTodo(${t.id})">
                <span>${t.text}</span>
            </label>
            <button class="todo-delete" onclick="deleteTodo(${t.id})">✕</button>
        `;
        list.appendChild(li);
    });
}

// =====================================================================
// NUTRITION & SUIVI D'ACTIVITÉ
// =====================================================================
let stepsLog = JSON.parse(localStorage.getItem('steps_log')) || {};
let leafletMap = null;

function getTodayKey() {
    return new Date().toISOString().slice(0, 10);
}

function addSteps() {
    const input = document.getElementById('stepsInput');
    const val = parseInt(input.value) || 0;
    if (val <= 0) return;
    const key = getTodayKey();
    stepsLog[key] = (stepsLog[key] || 0) + val;
    localStorage.setItem('steps_log', JSON.stringify(stepsLog));
    input.value = '';
    renderSteps();
}

function renderSteps() {
    const key = getTodayKey();
    const steps = stepsLog[key] || 0;
    const goal = 10000;
    const pct = Math.min(100, Math.round((steps / goal) * 100));
    const stepsTodayEl = document.getElementById('stepsToday');
    const barEl = document.getElementById('stepsGoalBar');
    const pctEl = document.getElementById('stepsPct');
    if (stepsTodayEl) stepsTodayEl.innerText = steps.toLocaleString();
    if (barEl) barEl.style.width = pct + '%';
    if (pctEl) pctEl.innerText = pct + '%';
}

function initMap() {
    if (leafletMap || typeof L === 'undefined') return;
    const mapEl = document.getElementById('stepsMap');
    if (!mapEl) return;
    leafletMap = L.map('stepsMap').setView([48.8566, 2.3522], 13);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; OpenStreetMap contributors',
        maxZoom: 19
    }).addTo(leafletMap);

    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
            pos => {
                const { latitude, longitude } = pos.coords;
                leafletMap.setView([latitude, longitude], 15);
                L.marker([latitude, longitude]).addTo(leafletMap).bindPopup('📍 Position actuelle').openPopup();
                setTimeout(() => leafletMap.invalidateSize(), 200);
            },
            () => { setTimeout(() => leafletMap.invalidateSize(), 200); },
            { timeout: 5000 }
        );
    } else {
        setTimeout(() => leafletMap.invalidateSize(), 200);
    }
}

function connectHealthApp(provider) {
    const box = document.getElementById('healthSyncStatus');
    if (!box) return;
    box.innerText = `⚠️ La connexion à ${provider} nécessite une application native avec accès aux permissions Santé du système d'exploitation — ce n'est pas possible depuis une PWA (application web). En attendant, utilisez la saisie manuelle des pas ci-dessus.`;
    box.classList.add('active-note');
}

// =====================================================================
// ROUTINES & SESSIONS EN DIRECT
// =====================================================================
let routines = JSON.parse(localStorage.getItem('routines')) || [];
let routineLogs = JSON.parse(localStorage.getItem('routine_logs')) || [];
let routineDraftExos = [];
let activeSession = null;
let sessionTimerInterval = null;

function populateRoutineExoSelect() {
    const select = document.getElementById('routineExoSelect');
    if (!select) return;
    select.innerHTML = '';
    EXERCISES_DB.forEach(exo => {
        const opt = document.createElement('option');
        opt.value = exo.id;
        opt.innerText = `[${exo.body.toUpperCase()}] ${exo.name}`;
        select.appendChild(opt);
    });
}

function addExoToDraft() {
    const select = document.getElementById('routineExoSelect');
    const id = select.value;
    if (!id || routineDraftExos.includes(id)) return;
    routineDraftExos.push(id);
    renderRoutineDraft();
}

function removeExoFromDraft(id) {
    routineDraftExos = routineDraftExos.filter(x => x !== id);
    renderRoutineDraft();
}

function renderRoutineDraft() {
    const list = document.getElementById('routineDraftList');
    if (!list) return;
    list.innerHTML = '';
    routineDraftExos.forEach(id => {
        const exo = EXERCISES_DB.find(e => e.id === id);
        if (!exo) return;
        const li = document.createElement('li');
        li.innerHTML = `<span>${exo.name}</span><button onclick="removeExoFromDraft('${id}')">✕</button>`;
        list.appendChild(li);
    });
}

function saveRoutine() {
    const nameInput = document.getElementById('routineNameInput');
    const name = nameInput.value.trim();
    if (!name || routineDraftExos.length === 0) return;
    routines.push({ id: 'r' + Date.now(), name, exercises: [...routineDraftExos] });
    localStorage.setItem('routines', JSON.stringify(routines));
    routineDraftExos = [];
    nameInput.value = '';
    renderRoutineDraft();
    renderRoutinesList();
}

function deleteRoutine(id) {
    routines = routines.filter(r => r.id !== id);
    localStorage.setItem('routines', JSON.stringify(routines));
    renderRoutinesList();
}

function renderRoutinesList() {
    const container = document.getElementById('routinesList');
    if (!container) return;
    container.innerHTML = '';
    if (routines.length === 0) {
        container.innerHTML = '<p class="empty-note">Aucune routine créée pour le moment.</p>';
        return;
    }
    routines.forEach(r => {
        const div = document.createElement('div');
        div.className = 'routine-card';
        div.innerHTML = `
            <div class="routine-card-info"><b>${r.name}</b><span>${r.exercises.length} exercice(s)</span></div>
            <div class="routine-card-actions">
                <button class="action-btn small" onclick="startSession('${r.id}')">▶️ Démarrer</button>
                <button class="action-btn small danger" onclick="deleteRoutine('${r.id}')">🗑️</button>
            </div>
        `;
        container.appendChild(div);
    });
}

function startSession(routineId) {
    const routine = routines.find(r => r.id === routineId);
    if (!routine) return;
    activeSession = { routineId, routineName: routine.name, startTime: Date.now(), sets: [] };
    document.getElementById('sessionPanel').style.display = 'block';
    document.getElementById('sessionRoutineName').innerText = routine.name;
    populateSessionExoSelect(routine.exercises);
    renderSessionSets();
    if (sessionTimerInterval) clearInterval(sessionTimerInterval);
    sessionTimerInterval = setInterval(updateSessionTimer, 1000);
    updateSessionTimer();
    document.getElementById('sessionPanel').scrollIntoView({ behavior: 'smooth' });
}

function updateSessionTimer() {
    if (!activeSession) return;
    const elapsed = Math.floor((Date.now() - activeSession.startTime) / 1000);
    const m = String(Math.floor(elapsed / 60)).padStart(2, '0');
    const s = String(elapsed % 60).padStart(2, '0');
    const el = document.getElementById('sessionTimer');
    if (el) el.innerText = `${m}:${s}`;
}

function populateSessionExoSelect(exoIds) {
    const select = document.getElementById('sessionExoSelect');
    select.innerHTML = '';
    exoIds.forEach(id => {
        const exo = EXERCISES_DB.find(e => e.id === id);
        if (!exo) return;
        const opt = document.createElement('option');
        opt.value = id;
        opt.innerText = exo.name;
        select.appendChild(opt);
    });
}

function logSet() {
    if (!activeSession) return;
    const exoId = document.getElementById('sessionExoSelect').value;
    const weight = parseFloat(document.getElementById('sessionWeight').value) || 0;
    const reps = parseFloat(document.getElementById('sessionReps').value) || 0;
    const exo = EXERCISES_DB.find(e => e.id === exoId);
    if (!exo) return;
    activeSession.sets.push({ exoId, body: exo.body, category: exo.category, weight, reps });
    renderSessionSets();
}

function renderSessionSets() {
    const list = document.getElementById('sessionSetsList');
    if (!list || !activeSession) return;
    list.innerHTML = '';
    activeSession.sets.forEach(s => {
        const exo = EXERCISES_DB.find(e => e.id === s.exoId);
        const li = document.createElement('li');
        li.innerText = `${exo ? exo.name : s.exoId} — ${s.weight}kg × ${s.reps}`;
        list.appendChild(li);
    });
    document.getElementById('sessionSetCount').innerText = activeSession.sets.length;
}

function endSession() {
    if (!activeSession) return;
    clearInterval(sessionTimerInterval);
    const durationSec = Math.floor((Date.now() - activeSession.startTime) / 1000);
    routineLogs.push({
        id: 's' + Date.now(),
        routineId: activeSession.routineId,
        routineName: activeSession.routineName,
        date: new Date().toISOString(),
        durationSec,
        sets: activeSession.sets
    });
    localStorage.setItem('routine_logs', JSON.stringify(routineLogs));
    activeSession = null;
    document.getElementById('sessionPanel').style.display = 'none';
    renderMonthlyReport();
}

function isSameMonth(dateStr) {
    const d = new Date(dateStr);
    const now = new Date();
    return d.getFullYear() === now.getFullYear() && d.getMonth() === now.getMonth();
}

function formatDuration(sec) {
    const h = Math.floor(sec / 3600);
    const m = Math.floor((sec % 3600) / 60);
    return h > 0 ? `${h}h ${m}min` : `${m}min`;
}

function renderMonthlyReport() {
    const monthLogs = routineLogs.filter(l => isSameMonth(l.date));
    const totalDuration = monthLogs.reduce((sum, l) => sum + l.durationSec, 0);
    let totalVolume = 0;
    let totalSets = 0;
    const bodyCount = {};

    monthLogs.forEach(l => {
        l.sets.forEach(s => {
            totalVolume += (s.weight || 0) * (s.reps || 0);
            bodyCount[s.body] = (bodyCount[s.body] || 0) + 1;
            totalSets++;
        });
    });

    const durationEl = document.getElementById('reportDuration');
    const volumeEl = document.getElementById('reportVolume');
    const setsEl = document.getElementById('reportSetsTotal');
    if (durationEl) durationEl.innerText = formatDuration(totalDuration);
    if (volumeEl) volumeEl.innerText = Math.round(totalVolume).toLocaleString() + ' kg';
    if (setsEl) setsEl.innerText = totalSets;

    const distContainer = document.getElementById('reportBodyDist');
    if (distContainer) {
        distContainer.innerHTML = '';
        const maxCount = Math.max(1, ...Object.values(bodyCount), 0);
        const entries = Object.entries(bodyCount).sort((a, b) => b[1] - a[1]);
        if (entries.length === 0) {
            distContainer.innerHTML = '<p class="empty-note">Aucune séance enregistrée ce mois-ci.</p>';
        } else {
            entries.forEach(([body, count]) => {
                const pct = Math.round((count / maxCount) * 100);
                const row = document.createElement('div');
                row.className = 'dist-row';
                row.innerHTML = `
                    <span class="dist-label">${body}</span>
                    <div class="dist-bar-bg"><div class="dist-bar-fill" style="width:${pct}%"></div></div>
                    <span class="dist-count">${count}</span>
                `;
                distContainer.appendChild(row);
            });
        }
    }

    renderMuscleRadar(bodyCount);
}

// =====================================================================
// PROFIL : PENTAGONE MUSCULAIRE DU MOIS
// =====================================================================
const MUSCLE_GROUPS_5 = {
    'Pectoraux': ['pectoraux', 'core'],
    'Dos': ['dos'],
    'Jambes': ['jambes'],
    'Épaules': ['epaules'],
    'Bras': ['bras', 'fullbody']
};

function renderMuscleRadar(bodyCount) {
    const ctxEl = document.getElementById('muscleRadarChart');
    if (!ctxEl) return;
    const labels = Object.keys(MUSCLE_GROUPS_5);
    const rawData = labels.map(label => MUSCLE_GROUPS_5[label].reduce((sum, z) => sum + (bodyCount[z] || 0), 0));
    const max = Math.max(1, ...rawData);
    const normalized = rawData.map(v => Math.round((v / max) * 100));

    if (muscleRadarInstance) muscleRadarInstance.destroy();
    muscleRadarInstance = new Chart(ctxEl.getContext('2d'), {
        type: 'radar',
        data: {
            labels,
            datasets: [{
                data: normalized,
                backgroundColor: 'rgba(255, 255, 255, 0.12)',
                borderColor: '#ffffff',
                borderWidth: 2,
                pointBackgroundColor: '#ffffff'
            }]
        },
        options: {
            scales: {
                r: {
                    min: 0, max: 100,
                    ticks: { display: false },
                    grid: { color: 'rgba(255, 255, 255, 0.15)' },
                    angleLines: { color: 'rgba(255, 255, 255, 0.2)' },
                    pointLabels: { color: 'var(--text-color)' }
                }
            },
            plugins: { legend: { display: false } }
        }
    });
}

// =====================================================================
// COMMUNAUTÉ — recherche de vrais athlètes
// Il n'y a pas de backend/serveur social dans cette app : il n'existe donc
// pas encore de vrai répertoire d'utilisateurs à interroger. On garde la
// logique de recherche/suivi prête à brancher sur une vraie API plus tard,
// mais sans profils inventés.
// =====================================================================
let communityDirectory = JSON.parse(localStorage.getItem('community_directory')) || [];
let following = JSON.parse(localStorage.getItem('following')) || [];
let communitySearchQuery = '';

function searchCommunity() {
    const input = document.getElementById('communitySearchInput');
    communitySearchQuery = input ? input.value : '';
    renderCommunity();
}

function toggleFollow(id) {
    if (following.includes(id)) following = following.filter(x => x !== id);
    else following.push(id);
    localStorage.setItem('following', JSON.stringify(following));
    renderCommunity();
}

function togglePublicProfile() {
    const checked = document.getElementById('publicProfileToggle').checked;
    localStorage.setItem('public_profile', checked);
}

function renderCommunity() {
    const container = document.getElementById('communityList');
    if (!container) return;
    container.innerHTML = '';
    const dict = TRANSLATIONS[document.getElementById('langSelect').value] || TRANSLATIONS.fr;

    const query = normalizeText(communitySearchQuery || '');
    const results = communityDirectory.filter(p => !query || normalizeText(p.name).includes(query));

    if (results.length === 0) {
        container.innerHTML = `<p class="empty-note">${dict.community_empty}</p>`;
    } else {
        results.forEach(p => {
            const isFollowing = following.includes(p.id);
            const div = document.createElement('div');
            div.className = 'community-card';
            div.innerHTML = `
                <div class="community-card-info">
                    <b>${p.name}</b> <span class="community-rank">${p.rank || ''}</span>
                    <p>${p.bio || ''}</p>
                </div>
                <button class="action-btn small ${isFollowing ? 'danger' : ''}" onclick="toggleFollow('${p.id}')">
                    ${isFollowing ? dict.btn_unfollow : dict.btn_follow}
                </button>
            `;
            container.appendChild(div);
        });
    }
    const countEl = document.getElementById('followingCount');
    if (countEl) countEl.innerText = following.length;
}

// =====================================================================
// INITIALISATION
// =====================================================================
window.onload = () => {
    // Thème
    const savedTheme = localStorage.getItem('theme_choice') || 'blue';
    if (savedTheme === 'custom') {
        const hue = parseFloat(localStorage.getItem('theme_custom_hue'));
        applyCustomHue(isNaN(hue) ? 200 : hue);
    } else {
        applyTheme(savedTheme);
    }

    // Langue
    const savedLang = localStorage.getItem('lang_choice') || 'fr';
    document.getElementById('langSelect').value = savedLang;
    changeLanguage(savedLang);

    // Évaluation & profil
    filterExercises();
    analyserProfilGlobal();

    // Accueil
    startTipCarousel();
    renderChangelog();
    renderTodos();

    // Nutrition
    renderSteps();

    // Routine
    populateRoutineExoSelect();
    renderRoutineDraft();
    renderRoutinesList();
    renderMonthlyReport();

    // Communauté
    const publicPref = localStorage.getItem('public_profile') !== 'false';
    const publicToggle = document.getElementById('publicProfileToggle');
    if (publicToggle) publicToggle.checked = publicPref;
    renderCommunity();

    updateAuthUI();
};
