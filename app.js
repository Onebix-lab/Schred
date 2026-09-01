// =====================================================
// 🔑 CONFIGURATION FIREBASE — REMPLACEZ PAR VOTRE PROPRE CONFIG
// (Console Firebase → Paramètres du projet → Vos applications → Config)
// =====================================================
const firebaseConfig = {
    apiKey: "AIzaSyBEMayBk4X2mUQmNF8jsJ3f0pQ9F_jb3kM",
    authDomain: "shredded-d2861.firebaseapp.com",
    projectId: "shredded-d2861",
    storageBucket: "shredded-d2861.firebasestorage.app",
    messagingSenderId: "953699005517",
    appId: "1:953699005517:web:61cf72d49d7ec9eb385804"
};

let firebaseReady = false;
let auth = null;
let db = null;
let saveDebounceTimer = null;

// TRADUCTIONS (MULTILINGUE)
const TRANSLATIONS = {
    fr: {
        change_pp: "📷 Changer PP", login: "Connexion", register: "Inscription", logout: "Déconnexion",
        lang_label: "🌍 Langue :", nav_label: "📌 Navigation :", theme_label: "🎨 Thème d'accent :",
        tab_home: "🏠 Accueil", tab_eval: "⚡ Évaluation",
        tab_profile: "👤 Profil & Suivi", tab_nutrition: "🍎 Nutrition & Énergie", tab_groups: "👥 Groupes",
        tab_leaderboard: "🏆 Classement En Ligne", tab_routine: "📋 Routine", tab_community: "🤝 Communauté",
        title_epreuves: "Épreuves Physiques (Standard Élite)",
        filter_skill: "🎯 Compétence", filter_body: "💪 Zone Ciblée", filter_search: "🔍 Recherche",
        select_exo: "Épreuve", btn_save_perf: "💾 Enregistrer la Performance", btn_calc: "🔄 Recalculer le Rang Élite Global",
        title_rank: "Rang & Compétences", current_rank: "Rang Actuel :", next_rank: "Prochain Rang :",
        title_scores: "Moyenne des Compétences",
        home_tips_title: "💡 Conseil du Coach", home_changelog_title: "🆕 Nouveautés", home_todo_title: "✅ Tâches du Jour",
        todo_placeholder: "Ajouter une tâche...", todo_add: "Ajouter", todo_empty: "Aucune tâche pour l'instant. Profitez-en pour vous entraîner 💪",
        map_title: "🗺️ Carte de Suivi GPS", health_sync_title: "🔗 Synchronisation Santé",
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
        tab_home: "🏠 Home", tab_eval: "⚡ Evaluation",
        tab_profile: "👤 Profile & Tracking", tab_nutrition: "🍎 Nutrition & Energy", tab_groups: "👥 Groups",
        tab_leaderboard: "🏆 Online Leaderboard", tab_routine: "📋 Routine", tab_community: "🤝 Community",
        title_epreuves: "Physical Trials (Elite Standard)",
        filter_skill: "🎯 Skill", filter_body: "💪 Target Zone", filter_search: "🔍 Search",
        select_exo: "Trial", btn_save_perf: "💾 Save Performance", btn_calc: "🔄 Recalculate Global Rank",
        title_rank: "Rank & Skills", current_rank: "Current Rank:", next_rank: "Next Rank:",
        title_scores: "Skill Averages",
        home_tips_title: "💡 Coach Tip", home_changelog_title: "🆕 What's New", home_todo_title: "✅ Today's Tasks",
        todo_placeholder: "Add a task...", todo_add: "Add", todo_empty: "No tasks yet. Time to train instead 💪",
        map_title: "🗺️ GPS Tracking Map", health_sync_title: "🔗 Health Sync",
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
        tab_home: "🏠 Inicio", tab_eval: "⚡ Evaluación",
        tab_profile: "👤 Perfil y Seguimiento", tab_nutrition: "🍎 Nutrición y Energía", tab_groups: "👥 Grupos",
        tab_leaderboard: "🏆 Ranking En Línea", tab_routine: "📋 Rutina", tab_community: "🤝 Comunidad",
        title_epreuves: "Pruebas Físicas (Estándar Elite)",
        filter_skill: "🎯 Habilidad", filter_body: "💪 Zona Objetivo", filter_search: "🔍 Buscar",
        select_exo: "Prueba", btn_save_perf: "💾 Guardar Rendimiento", btn_calc: "🔄 Recalcular Rango Global",
        title_rank: "Rango y Habilidades", current_rank: "Rango Actual:", next_rank: "Siguiente Rango:",
        title_scores: "Promedio de Habilidades",
        home_tips_title: "💡 Consejo del Coach", home_changelog_title: "🆕 Novedades", home_todo_title: "✅ Tareas de Hoy",
        todo_placeholder: "Añadir una tarea...", todo_add: "Añadir", todo_empty: "Sin tareas por ahora. Aprovecha para entrenar 💪",
        map_title: "🗺️ Mapa de Seguimiento GPS", health_sync_title: "🔗 Sincronización de Salud",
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

let currentUser = null;
let radarChartInstance = null;
let radarPulseRAF = null;
let weightChartInstance = null;
let doughnutInstances = {};
let savedScores = {};
let dernieresMoyennes = { maitrise: 50, force: 50, vitesse: 50, endurance: 50, explosion: 50 };
let dernierGlobalScore = 50;

// BASE DE DONNÉES : 100 FORCE + 20 PAR AUTRE COMPÉTENCE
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
    EXERCISES_DB.push({ id: `m${idx + 1}`, name: name, category: 'maitrise', body: bodyParts[idx % bodyParts.length], unit: 'reps/sec' });
});

const vitesseList = [
    "Sprint 100m", "Sprint 60m", "Sprint 200m", "Navette Pro-Agility", "T-Test Agilité",
    "Sprint 40 Yards", "Vitesse de Frappe Sac", "Sprint 30m lancé", "Échelle de Rythme", "Sprint Vélo 250m",
    "Sprint Rameur 500m", "Suicide Sprints", "Sprint Hill Climb 50m", "Skater Jumps Vitesse", "Single Leg Bounds",
    "Sprint 400m", "Footwork Cone Drill", "Sprint 10m Réaction", "Navette Luc Léger Vitesse", "Sprint Assault Bike 10s"
];
vitesseList.forEach((name, idx) => {
    EXERCISES_DB.push({ id: `v${idx + 1}`, name: name, category: 'vitesse', body: bodyParts[idx % bodyParts.length], unit: 'sec' });
});

const enduranceList = [
    "Test VMA Luc Léger", "Course 5 km", "Course 10 km", "Test Cooper 12min", "Rameur 2000m",
    "Triathlon Sprint", "100 Burpees Chrono", "Marathon", "Natation 1500m", "SkiErg 5000m",
    "Planche Ventrale Max", "Marche Farmer Carry 1km", "Assault Bike 100 Cal", "1000 Corde à sauter", "Course de Montagne 15km",
    "Natation 500m", "Rowing 5000m", "Trail 20km", "Murph Challenge", "Test Marche Kinesio 2km"
];
enduranceList.forEach((name, idx) => {
    EXERCISES_DB.push({ id: `e${idx + 1}`, name: name, category: 'endurance', body: bodyParts[idx % bodyParts.length], unit: 'min' });
});

const explosionList = [
    "Détente Verticale", "Broad Jump (Saut Longueur)", "Box Jump Max", "Lancer Medball Arrière", "Power Clean",
    "Power Snatch", "Push Press Explosif", "Triple Bond", "Pompes Claquées", "Kettlebell Swing Explosif",
    "Depth Jump", "Medicine Ball Slam", "Détente une jambe", "Squat Jump Lesté", "Tuck Jump 30s",
    "Saut Hauteur Haie", "Snatch Haltère Explosif", "Broad Jump Triple", "Saut départ à genoux", "Clean High Pull"
];
explosionList.forEach((name, idx) => {
    EXERCISES_DB.push({ id: `x${idx + 1}`, name: name, category: 'explosion', body: bodyParts[idx % bodyParts.length], unit: 'cm/kg' });
});

function escapeHtml(str) {
    const div = document.createElement('div');
    div.innerText = str == null ? '' : String(str);
    return div.innerHTML;
}

function genId() {
    return Date.now().toString(36) + Math.random().toString(36).substring(2, 7);
}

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

    if (tabId === 'profileTab') {
        calculerIMC();
        renderWeightTable();
        renderWeightChart();
        calculerProgressionPoids();
        renderMuscleRadar();
    } else if (tabId === 'nutritionTab') {
        calculerBMR();
        renderJournalCardio();
        renderJournalAliments();
        renderHydration();
        updateNutritionProgress();
        initGpsMap();
    } else if (tabId === 'groupTab') {
        const pseudoInput = document.getElementById('p2pPseudoInput');
        if (pseudoInput && !pseudoInput.value && currentUser && currentUser.email) {
            pseudoInput.value = currentUser.email.split('@')[0];
        }
    } else if (tabId === 'leaderboardTab') {
        filtrerEtTrierClassement();
    } else if (tabId === 'routineTab') {
        renderRoutinesList();
        renderMonthlyReport();
    } else if (tabId === 'communityTab') {
        renderCommunity();
    }
}

// =====================================================
// AUTHENTIFICATION CLOUD (FIREBASE) + SAUVEGARDE
// =====================================================

function initFirebase() {
    if (!firebaseConfig.apiKey || firebaseConfig.apiKey.startsWith('REMPLACEZ')) {
        console.warn('⚠️ Firebase non configuré : mode local uniquement. Collez votre firebaseConfig en haut de app.js.');
        const statusEl = document.getElementById('authStatus');
        if (statusEl) statusEl.innerText = '⚠️ Compte cloud non configuré (mode local)';
        return;
    }
    try {
        firebase.initializeApp(firebaseConfig);
        auth = firebase.auth();
        db = firebase.firestore();
        firebaseReady = true;
        auth.onAuthStateChanged(handleAuthStateChanged);
    } catch (e) {
        console.error('Erreur init Firebase :', e);
    }
}

function traduireErreurFirebase(err) {
    const map = {
        'auth/email-already-in-use': 'Cet email est déjà utilisé.',
        'auth/invalid-email': 'Email invalide.',
        'auth/weak-password': 'Mot de passe trop faible (6 caractères min).',
        'auth/user-not-found': "Aucun compte n'existe avec cet email.",
        'auth/wrong-password': 'Mot de passe incorrect.',
        'auth/invalid-credential': 'Email ou mot de passe incorrect.',
        'auth/too-many-requests': 'Trop de tentatives, réessayez plus tard.'
    };
    return map[err.code] || ('Erreur : ' + err.message);
}

function register() {
    const errEl = document.getElementById('authError');
    errEl.innerText = '';
    if (!firebaseReady) { errEl.innerText = "Compte cloud non configuré pour l'instant."; return; }

    const email = document.getElementById('authEmail').value.trim();
    const password = document.getElementById('authPassword').value;
    if (!email || !password) { errEl.innerText = 'Email et mot de passe requis.'; return; }
    if (password.length < 6) { errEl.innerText = 'Le mot de passe doit faire au moins 6 caractères.'; return; }

    auth.createUserWithEmailAndPassword(email, password)
        .catch(err => { errEl.innerText = traduireErreurFirebase(err); });
}

function login() {
    const errEl = document.getElementById('authError');
    errEl.innerText = '';
    if (!firebaseReady) { errEl.innerText = "Compte cloud non configuré pour l'instant."; return; }

    const email = document.getElementById('authEmail').value.trim();
    const password = document.getElementById('authPassword').value;
    if (!email || !password) { errEl.innerText = 'Email et mot de passe requis.'; return; }

    auth.signInWithEmailAndPassword(email, password)
        .catch(err => { errEl.innerText = traduireErreurFirebase(err); });
}

function logout() {
    if (firebaseReady && auth.currentUser) {
        auth.signOut();
    } else {
        currentUser = null;
        updateAuthUI();
    }
}

// Connexion rapide avec Google — utilise le vrai Firebase Auth déjà configuré
// (popup Google réel, pas une démo, puisque firebase.auth() est disponible ici).
function quickGoogleLogin() {
    const errEl = document.getElementById('authError');
    if (errEl) errEl.innerText = '';
    if (!firebaseReady) {
        if (errEl) errEl.innerText = "Compte cloud non configuré pour l'instant.";
        return;
    }
    const provider = new firebase.auth.GoogleAuthProvider();
    auth.signInWithPopup(provider).catch(err => {
        if (errEl) errEl.innerText = traduireErreurFirebase(err);
    });
}

function updateAuthUI() {
    const statusEl = document.getElementById('authStatus');
    if (currentUser) {
        document.getElementById('authForm').style.display = 'none';
        document.getElementById('userInfo').style.display = 'block';
        document.getElementById('userEmailDisplay').innerText = currentUser.email;
        statusEl.innerText = '🟢 Connecté — progression synchronisée dans le cloud';
        document.getElementById('authPassword').value = '';
        document.getElementById('authError').innerText = '';
    } else {
        document.getElementById('authForm').style.display = 'block';
        document.getElementById('userInfo').style.display = 'none';
        statusEl.innerText = firebaseReady
            ? '☁️ Non connecté (progression sauvegardée sur cet appareil uniquement)'
            : '⚠️ Compte cloud non configuré (mode local)';
    }
}

function handleAuthStateChanged(user) {
    if (user) {
        currentUser = { uid: user.uid, email: user.email };
        updateAuthUI();
        chargerDepuisFirestore();
    } else {
        currentUser = null;
        updateAuthUI();
    }
}

// --- Sauvegarde unifiée (localStorage + Firestore si connecté) ---

function collecterDonneesApp() {
    const activityEl = document.getElementById('activity-level');
    return {
        profile: {
            nom: document.getElementById('nom').value,
            age: document.getElementById('age').value,
            taille: document.getElementById('taille').value,
            genre: document.getElementById('genreAthlete').value,
            trancheAge: document.getElementById('trancheAgeAthlete').value,
            poids: document.getElementById('poids').value,
            poidsObjectif: document.getElementById('poidsObjectif') ? document.getElementById('poidsObjectif').value : ''
        },
        savedScores: savedScores,
        historiquePesee: historiquePesee,
        avatarDataUrl: (document.getElementById('avatarPreview').src.startsWith('data:')) ? document.getElementById('avatarPreview').src : null,
        nutrition: {
            activityLevel: activityEl ? activityEl.value : 'sedentaire',
            journalCardio: journalCardio,
            journalAliments: journalAliments,
            nutritionGoals: nutritionGoals,
            hydrationFilled: hydrationFilled,
            gpsTotalSteps: gpsTotalSteps,
            gpsTotalDistance: gpsTotalDistance
        },
        updatedAt: Date.now()
    };
}

function sauvegarderDonneesUtilisateur() {
    const data = collecterDonneesApp();
    try {
        localStorage.setItem('elite_natty_save', JSON.stringify(data));
    } catch (e) {
        console.warn('localStorage indisponible :', e);
    }

    if (firebaseReady && auth && auth.currentUser && db) {
        clearTimeout(saveDebounceTimer);
        saveDebounceTimer = setTimeout(() => {
            db.collection('users').doc(auth.currentUser.uid).set(data, { merge: true })
                .catch(err => console.error('Erreur sauvegarde cloud :', err));
        }, 600);
    }
}

function appliquerDonneesApp(data) {
    if (!data) return;

    if (data.profile) {
        const p = data.profile;
        if (p.nom != null) document.getElementById('nom').value = p.nom;
        if (p.age != null) document.getElementById('age').value = p.age;
        if (p.taille != null) document.getElementById('taille').value = p.taille;
        if (p.genre != null) document.getElementById('genreAthlete').value = p.genre;
        if (p.trancheAge != null) document.getElementById('trancheAgeAthlete').value = p.trancheAge;
        if (p.poids != null) document.getElementById('poids').value = p.poids;
        if (p.poidsObjectif != null && document.getElementById('poidsObjectif')) document.getElementById('poidsObjectif').value = p.poidsObjectif;
    }
    if (data.savedScores) savedScores = data.savedScores;
    if (data.historiquePesee) historiquePesee = data.historiquePesee;
    if (data.avatarDataUrl) document.getElementById('avatarPreview').src = data.avatarDataUrl;

    if (data.nutrition) {
        const n = data.nutrition;
        const activityEl = document.getElementById('activity-level');
        if (n.activityLevel && activityEl) activityEl.value = n.activityLevel;
        if (n.journalCardio) journalCardio = n.journalCardio;
        if (n.journalAliments) journalAliments = n.journalAliments;
        if (n.nutritionGoals) {
            nutritionGoals = n.nutritionGoals;
            if (document.getElementById('goal-cal')) {
                document.getElementById('goal-cal').value = nutritionGoals.cal;
                document.getElementById('goal-prot').value = nutritionGoals.prot;
                document.getElementById('goal-carbs').value = nutritionGoals.carbs;
                document.getElementById('goal-fat').value = nutritionGoals.fat;
            }
        }
        if (n.hydrationFilled) hydrationFilled = n.hydrationFilled;
        if (typeof n.gpsTotalSteps === 'number') gpsTotalSteps = n.gpsTotalSteps;
        if (typeof n.gpsTotalDistance === 'number') gpsTotalDistance = n.gpsTotalDistance;
    }

    // Rafraîchir toute l'interface avec les données chargées
    filterExercises();
    analyserProfilGlobal();
    calculerIMC();
    renderWeightTable();
    renderWeightChart();
    calculerProgressionPoids();
    if (document.getElementById('bmrValue')) calculerBMR();
    renderJournalCardio();
    renderJournalAliments();
    renderHydration();
    if (document.getElementById('stepsCountVal')) updateStepsUI();
}

function chargerDepuisFirestore() {
    if (!(firebaseReady && auth.currentUser && db)) return;
    db.collection('users').doc(auth.currentUser.uid).get()
        .then(doc => {
            if (doc.exists) {
                appliquerDonneesApp(doc.data());
            } else {
                sauvegarderDonneesUtilisateur();
            }
        })
        .catch(err => console.error('Erreur chargement cloud :', err));
}

function chargerDepuisLocalStorage() {
    try {
        const raw = localStorage.getItem('elite_natty_save');
        if (raw) appliquerDonneesApp(JSON.parse(raw));
    } catch (e) {
        console.warn('Erreur lecture sauvegarde locale :', e);
    }
}

// =====================================================
// FILTRAGE ET RECHERCHE DES ÉPREUVES (recherche floue)
// =====================================================

function normalizeText(str) {
    return str.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
}

// Score de pertinence : sous-chaîne exacte (plus tôt = mieux), sinon
// correspondance en "sous-séquence" (lettres dans l'ordre, ex: "bar" -> "Barre").
function fuzzyMatchScore(name, query) {
    if (!query) return 1000;
    const n = normalizeText(name);
    const q = normalizeText(query);
    const idx = n.indexOf(q);
    if (idx !== -1) return 500 - idx;

    let qi = 0, firstMatch = -1, lastMatch = -1;
    for (let i = 0; i < n.length && qi < q.length; i++) {
        if (n[i] === q[qi]) {
            if (firstMatch === -1) firstMatch = i;
            lastMatch = i;
            qi++;
        }
    }
    if (qi === q.length) return 100 - (lastMatch - firstMatch);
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

    updateExoScoreDisplay(score);
    analyserProfilGlobal();
    sauvegarderDonneesUtilisateur();
}

// =====================================================
// ANALYSE GLOBALE (MOYENNES DE TOUTES LES COMPÉTENCES)
// =====================================================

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
    dernieresMoyennes = averages;
    dernierGlobalScore = globalScore;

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

    // Statistiques rapides du profil (si l'onglet est présent)
    const bestRankEl = document.getElementById('bestRank');
    const topStatEl = document.getElementById('topStat');
    const weakStatEl = document.getElementById('weakStat');
    if (bestRankEl && topStatEl && weakStatEl) {
        const labels = { maitrise: 'MAÎTRISE', force: 'FORCE', vitesse: 'VITESSE', endurance: 'ENDURANCE', explosion: 'EXPLOSION' };
        let bestCat = 'force', worstCat = 'force';
        categories.forEach(cat => {
            if (averages[cat] > averages[bestCat]) bestCat = cat;
            if (averages[cat] < averages[worstCat]) worstCat = cat;
        });
        const rankIndex = Math.min(RANKS.length - 1, Math.floor((globalScore / 100) * RANKS.length));
        bestRankEl.innerText = RANKS[rankIndex];
        topStatEl.innerText = labels[bestCat];
        weakStatEl.innerText = labels[worstCat];
    }
}

// --- Radar HUD futuriste (dégradé + grille graduée + halo) ---

function renderRadarChart(dataArr) {
    const canvas = document.getElementById('radarChart');
    const ctx = canvas.getContext('2d');
    if (radarChartInstance) radarChartInstance.destroy();

    const fillGradient = ctx.createRadialGradient(
        canvas.clientWidth / 2, canvas.clientHeight / 2, 0,
        canvas.clientWidth / 2, canvas.clientHeight / 2, canvas.clientWidth / 2
    );
    fillGradient.addColorStop(0, 'rgba(0, 255, 170, 0.38)');
    fillGradient.addColorStop(0.55, 'rgba(0, 217, 255, 0.22)');
    fillGradient.addColorStop(1, 'rgba(0, 217, 255, 0.03)');

    const radarHudGridPlugin = {
        id: 'radarHudGrid',
        afterDraw(chart) {
            const { ctx, scales: { r } } = chart;
            if (!r) return;
            const cx = r.xCenter, cy = r.yCenter;
            ctx.save();
            const pulse = 0.5 + 0.5 * Math.sin(Date.now() / 500);
            const glow = ctx.createRadialGradient(cx, cy, 0, cx, cy, r.drawingArea * 0.18);
            glow.addColorStop(0, `rgba(0, 255, 170, ${0.12 + pulse * 0.08})`);
            glow.addColorStop(1, 'rgba(0, 255, 170, 0)');
            ctx.fillStyle = glow;
            ctx.beginPath();
            ctx.arc(cx, cy, r.drawingArea * 0.18, 0, Math.PI * 2);
            ctx.fill();

            ctx.font = '9px Arial';
            ctx.fillStyle = 'rgba(0, 217, 255, 0.75)';
            ctx.textAlign = 'left';
            [20, 40, 60, 80, 100].forEach(val => {
                const dist = r.getDistanceFromCenterForValue(val);
                ctx.fillText(val, cx + 4, cy - dist + 3);
            });
            ctx.restore();
        }
    };

    radarChartInstance = new Chart(ctx, {
        type: 'radar',
        data: {
            labels: ['MAÎTRISE', 'FORCE', 'VITESSE', 'ENDURANCE', 'EXPLOSION'],
            datasets: [{
                data: dataArr,
                backgroundColor: fillGradient,
                borderColor: '#00ffaa',
                borderWidth: 2.5,
                pointBackgroundColor: '#0a0f1d',
                pointBorderColor: '#00ffaa',
                pointBorderWidth: 2,
                pointRadius: 5,
                pointHoverRadius: 7,
                pointHoverBackgroundColor: '#00ffaa',
                pointHoverBorderColor: '#ffffff'
            }]
        },
        options: {
            responsive: true,
            animation: { duration: 900, easing: 'easeOutQuart' },
            scales: {
                r: {
                    angleLines: { color: 'rgba(0, 217, 255, 0.25)', lineWidth: 1 },
                    grid: {
                        color: (gridCtx) => `rgba(0, 217, 255, ${0.12 + (gridCtx.index ?? 0) * 0.09})`,
                        circular: false,
                        lineWidth: 1
                    },
                    pointLabels: { color: '#00d9ff', font: { size: 11, weight: 'bold', family: 'Arial' }, padding: 10 },
                    ticks: { display: false, stepSize: 20 },
                    min: 0,
                    max: 100
                }
            },
            plugins: { legend: { display: false } }
        },
        plugins: [radarHudGridPlugin]
    });

    if (radarPulseRAF) cancelAnimationFrame(radarPulseRAF);
    function pulseLoop() {
        if (!radarChartInstance) return;
        radarChartInstance.draw();
        radarPulseRAF = requestAnimationFrame(pulseLoop);
    }
    radarPulseRAF = requestAnimationFrame(pulseLoop);
}

function updateRankAndProgress(score) {
    const rankIndex = Math.min(RANKS.length - 1, Math.floor((score / 100) * RANKS.length));
    const rankLabel = RANKS[rankIndex];
    document.getElementById('currentRankDisplay').innerText = rankLabel;
    document.getElementById('nextRankDisplay').innerText = RANKS[Math.min(RANKS.length - 1, rankIndex + 1)];

    const rankOverlayVal = document.querySelector('#rankDisplay .rank-overlay-value');
    if (rankOverlayVal) rankOverlayVal.innerText = rankLabel;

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
        sauvegarderDonneesUtilisateur();
    };
    reader.readAsDataURL(file);
}

// =====================================================
// PROFIL & SUIVI (IMC, PESÉES, OBJECTIF DE POIDS, PHOTOS)
// =====================================================

let historiquePesee = [];

function synchroniserProfilActuel() {
    sauvegarderDonneesUtilisateur();
}

function calculerIMC() {
    const tailleM = (parseFloat(document.getElementById('taille').value) || 175) / 100;
    const poids = parseFloat(document.getElementById('poids') ? document.getElementById('poids').value : 75) || 75;
    const imc = (poids / (tailleM * tailleM)).toFixed(1);
    const imcEl = document.getElementById('imcValue');
    if (imcEl) imcEl.innerText = imc;
    calculerProgressionPoids();
    return imc;
}

function enregistrerPesee() {
    const dateInput = document.getElementById('datePesee').value;
    const poids = parseFloat(document.getElementById('poids').value) || 0;
    if (!dateInput || poids <= 0) return alert('Veuillez renseigner une date et un poids valides.');

    const rawDate = dateInput;
    const dateFormatted = new Date(dateInput + 'T00:00:00').toLocaleDateString('fr-FR');
    const tailleM = (parseFloat(document.getElementById('taille').value) || 175) / 100;
    const imc = (poids / (tailleM * tailleM)).toFixed(1);

    historiquePesee.push({ rawDate: rawDate, date: dateFormatted, poids: poids, imc: imc });
    historiquePesee.sort((a, b) => new Date(a.rawDate) - new Date(b.rawDate));

    renderWeightTable();
    renderWeightChart();
    calculerProgressionPoids();
    sauvegarderDonneesUtilisateur();
}

function supprimerPesee(index) {
    historiquePesee.splice(index, 1);
    renderWeightTable();
    renderWeightChart();
    calculerProgressionPoids();
    sauvegarderDonneesUtilisateur();
}

function renderWeightTable() {
    const tbody = document.getElementById('tbodyPesee');
    if (!tbody) return;
    tbody.innerHTML = '';
    if (historiquePesee.length === 0) {
        tbody.innerHTML = `<tr><td colspan="4" style="text-align:center; color:#8ab4f8; padding:15px;">Aucune donnée.</td></tr>`;
        return;
    }
    historiquePesee.forEach((item, index) => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${item.date}</td>
            <td>${item.poids} kg</td>
            <td>${item.imc}</td>
            <td style="text-align:center;"><button class="btn-delete" onclick="supprimerPesee(${index})">❌</button></td>
        `;
        tbody.appendChild(tr);
    });
}

function renderWeightChart() {
    const canvasEl = document.getElementById('weightChart');
    if (!canvasEl) return;
    const ctx = canvasEl.getContext('2d');
    if (weightChartInstance) weightChartInstance.destroy();

    weightChartInstance = new Chart(ctx, {
        data: {
            labels: historiquePesee.map(h => h.date),
            datasets: [
                {
                    type: 'line',
                    label: 'Poids (kg)',
                    data: historiquePesee.map(h => h.poids),
                    borderColor: '#00d9ff',
                    backgroundColor: 'rgba(0, 217, 255, 0.15)',
                    yAxisID: 'y',
                    tension: 0.3,
                    fill: true
                },
                {
                    type: 'line',
                    label: 'IMC',
                    data: historiquePesee.map(h => h.imc),
                    borderColor: '#00ffaa',
                    yAxisID: 'y1',
                    tension: 0.3,
                    borderDash: [5, 5]
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            interaction: { mode: 'index', intersect: false },
            scales: {
                y: { type: 'linear', position: 'left', ticks: { color: '#00d9ff' } },
                y1: { type: 'linear', position: 'right', grid: { drawOnChartArea: false }, ticks: { color: '#00ffaa' } },
                x: { ticks: { color: '#8ab4f8' } }
            },
            plugins: { legend: { labels: { color: '#e0f7fc' } } }
        }
    });
}

function calculerProgressionPoids() {
    const objEl = document.getElementById('poidsObjectif');
    const fill = document.getElementById('poidsGoal-progress-fill');
    const pctEl = document.getElementById('poidsGoalPct');
    const summaryEl = document.getElementById('poidsGoalSummary');
    if (!objEl || !fill || !pctEl || !summaryEl) return;

    const poidsObjectif = parseFloat(objEl.value);
    const poidsActuel = parseFloat(document.getElementById('poids').value) || 0;

    if (!poidsObjectif || poidsObjectif <= 0 || !poidsActuel) {
        fill.style.width = '0%';
        fill.classList.remove('success');
        pctEl.innerText = '--%';
        summaryEl.innerText = 'Renseignez un poids actuel et un poids objectif valides.';
        sauvegarderDonneesUtilisateur();
        return;
    }

    const poidsDepart = historiquePesee.length > 0 ? historiquePesee[0].poids : poidsActuel;
    const totalAParcourir = Math.abs(poidsDepart - poidsObjectif);
    const dejaParcouru = Math.abs(poidsDepart - poidsActuel);
    let pct = totalAParcourir > 0 ? (dejaParcouru / totalAParcourir) * 100 : 100;
    pct = Math.max(0, Math.min(pct, 100));

    fill.style.width = pct + '%';
    pctEl.innerText = Math.round(pct) + '%';

    const restant = Math.abs(poidsObjectif - poidsActuel).toFixed(1);
    const sens = poidsObjectif < poidsDepart ? 'perte' : 'prise';

    if (Math.abs(poidsActuel - poidsObjectif) < 0.05) {
        fill.classList.add('success');
        summaryEl.innerText = `🎉 Objectif de poids atteint ! (${poidsActuel} kg)`;
    } else {
        fill.classList.remove('success');
        summaryEl.innerText = `Progression : ${dejaParcouru.toFixed(1)} kg sur ${totalAParcourir.toFixed(1)} kg visés (${sens}). Il reste ${restant} kg.`;
    }

    sauvegarderDonneesUtilisateur();
}

function chargerImage(event, boxId) {
    const file = event.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = function(e) {
            document.getElementById(boxId).innerHTML = `<img src="${e.target.result}" style="width:100%; height:100%; object-fit:cover;">`;
        };
        reader.readAsDataURL(file);
    }
}

// =====================================================
// NUTRITION & ÉNERGIE
// =====================================================

const activityFactors = { sedentaire: 1.2, leger: 1.375, modere: 1.55, intense: 1.725, tresIntense: 1.9 };
const metValues = {
    marche: 3.5, marcheRapide: 4.5, course: 8, courseRapide: 11.5,
    velo: 7.5, natation: 7, corde: 10, rameur: 7, hiit: 9, elliptique: 6
};
let journalCardio = [];
let journalAliments = [];
let nutritionGoals = { cal: 2200, prot: 150, carbs: 250, fat: 70 };
let nutritionConsumed = { cal: 0, prot: 0, carbs: 0, fat: 0 };

let hydrationFilled = Array(15).fill(false);

let gpsWatchId = null;
let gpsLastPosition = null;
let gpsTotalSteps = 0;
let gpsTotalDistance = 0;
const STEP_LENGTH_M = 0.75;
const WALK_MIN_KMH = 1.5;
const WALK_MAX_KMH = 7;

function calculerBMR() {
    const poids = parseFloat(document.getElementById('poids').value) || 75;
    const taille = parseFloat(document.getElementById('taille').value) || 175;
    const age = parseFloat(document.getElementById('age').value) || 20;
    const genre = document.getElementById('genreAthlete').value;

    let bmr = 10 * poids + 6.25 * taille - 5 * age + (genre === 'Masculin' ? 5 : -161);
    bmr = Math.max(0, Math.round(bmr));

    const activitySelect = document.getElementById('activity-level');
    const factor = activityFactors[activitySelect ? activitySelect.value : 'sedentaire'] || 1.2;
    const tdee = Math.round(bmr * factor);

    const bmrEl = document.getElementById('bmrValue');
    const tdeeEl = document.getElementById('tdeeValue');
    if (bmrEl) bmrEl.innerText = `${bmr} kcal`;
    if (tdeeEl) tdeeEl.innerText = `${tdee} kcal`;

    updateDepenseTotale();
    return { bmr, tdee };
}

function cardioLabel(type) {
    const labels = {
        marche: 'Marche', marcheRapide: 'Marche Rapide', course: 'Course à pied',
        courseRapide: 'Course Rapide', velo: 'Vélo', natation: 'Natation',
        corde: 'Corde à Sauter', rameur: 'Rameur', hiit: 'HIIT', elliptique: 'Elliptique'
    };
    return labels[type] || type;
}

function ajouterCardio() {
    const type = document.getElementById('cardio-type').value;
    const duree = parseFloat(document.getElementById('cardio-duree').value) || 0;
    if (duree <= 0) return alert('Durée invalide.');

    const poids = parseFloat(document.getElementById('poids').value) || 75;
    const met = metValues[type] || 5;
    const kcal = Math.round((met * 3.5 * poids / 200) * duree);

    journalCardio.push({ type: cardioLabel(type), duree, kcal });
    document.getElementById('cardio-duree').value = '';
    renderJournalCardio();
}

function supprimerCardio(index) {
    journalCardio.splice(index, 1);
    renderJournalCardio();
}

function renderJournalCardio() {
    const tbody = document.getElementById('tbodyCardio');
    if (!tbody) return;
    tbody.innerHTML = '';
    if (journalCardio.length === 0) {
        tbody.innerHTML = `<tr><td colspan="4" style="text-align:center; color:#8ab4f8; padding:10px;">Aucune activité enregistrée aujourd'hui.</td></tr>`;
    } else {
        journalCardio.forEach((item, idx) => {
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td>${escapeHtml(item.type)}</td>
                <td>${item.duree} min</td>
                <td style="color: var(--neon-green); font-weight: bold;">${item.kcal} kcal</td>
                <td style="text-align:center;"><button class="btn-delete" onclick="supprimerCardio(${idx})">❌</button></td>
            `;
            tbody.appendChild(tr);
        });
    }
    const totalKcal = journalCardio.reduce((s, i) => s + i.kcal, 0);
    document.getElementById('cardioTotalVal').innerText = `${totalKcal} kcal`;
    updateDepenseTotale();
    sauvegarderDonneesUtilisateur();
}

function updateDepenseTotale() {
    const tdeeEl = document.getElementById('tdeeValue');
    const tdee = tdeeEl ? (parseFloat(tdeeEl.innerText) || 0) : 0;
    const cardioTotal = journalCardio.reduce((s, i) => s + i.kcal, 0);
    const depenseEl = document.getElementById('depenseTotaleVal');
    if (depenseEl) depenseEl.innerText = `${Math.round(tdee + cardioTotal)} kcal`;
}

function updateNutritionGoals() {
    nutritionGoals.cal = parseFloat(document.getElementById('goal-cal').value) || 0;
    nutritionGoals.prot = parseFloat(document.getElementById('goal-prot').value) || 0;
    nutritionGoals.carbs = parseFloat(document.getElementById('goal-carbs').value) || 0;
    nutritionGoals.fat = parseFloat(document.getElementById('goal-fat').value) || 0;
    updateNutritionProgress();
    sauvegarderDonneesUtilisateur();
}

function ajouterAliment() {
    const nom = document.getElementById('food-nom').value || 'Aliment';
    const cal = parseFloat(document.getElementById('food-cal').value) || 0;
    const prot = parseFloat(document.getElementById('food-prot').value) || 0;
    const carbs = parseFloat(document.getElementById('food-carbs').value) || 0;
    const fat = parseFloat(document.getElementById('food-fat').value) || 0;

    journalAliments.push({ nom, cal, prot, carbs, fat });

    document.getElementById('food-nom').value = '';
    document.getElementById('food-cal').value = '';
    document.getElementById('food-prot').value = '';
    document.getElementById('food-carbs').value = '';
    document.getElementById('food-fat').value = '';

    renderJournalAliments();
}

function supprimerAliment(index) {
    journalAliments.splice(index, 1);
    renderJournalAliments();
}

function renderJournalAliments() {
    const tbody = document.getElementById('tbodyAliments');
    if (!tbody) return;
    tbody.innerHTML = '';
    if (journalAliments.length === 0) {
        tbody.innerHTML = `<tr><td colspan="6" style="text-align:center; color:#8ab4f8; padding:10px;">Aucun aliment ajouté aujourd'hui.</td></tr>`;
    } else {
        journalAliments.forEach((item, idx) => {
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td>${escapeHtml(item.nom)}</td>
                <td>${item.cal} kcal</td>
                <td>${item.prot} g</td>
                <td>${item.carbs} g</td>
                <td>${item.fat} g</td>
                <td style="text-align:center;"><button class="btn-delete" onclick="supprimerAliment(${idx})">❌</button></td>
            `;
            tbody.appendChild(tr);
        });
    }

    nutritionConsumed.cal = journalAliments.reduce((s, i) => s + i.cal, 0);
    nutritionConsumed.prot = journalAliments.reduce((s, i) => s + i.prot, 0);
    nutritionConsumed.carbs = journalAliments.reduce((s, i) => s + i.carbs, 0);
    nutritionConsumed.fat = journalAliments.reduce((s, i) => s + i.fat, 0);

    updateNutritionProgress();
    sauvegarderDonneesUtilisateur();
}

function updateNutritionProgress() {
    setMacroProgress('cal', nutritionConsumed.cal, nutritionGoals.cal, 'kcal');
    setMacroProgress('prot', nutritionConsumed.prot, nutritionGoals.prot, 'g');
    setMacroProgress('carbs', nutritionConsumed.carbs, nutritionGoals.carbs, 'g');
    setMacroProgress('fat', nutritionConsumed.fat, nutritionGoals.fat, 'g');
}

function setMacroProgress(cat, val, goal, unit) {
    const pct = goal > 0 ? (val / goal) * 100 : 0;
    const fill = document.getElementById(`${cat}-progress-fill`);
    const display = document.getElementById(`${cat}-pct-display`);
    if (display) display.innerText = `${Math.round(val)} / ${goal} ${unit} (${Math.min(Math.round(pct), 999)}%)`;
    if (fill) {
        fill.style.width = Math.min(pct, 100) + '%';
        if (pct >= 100) fill.classList.add('success'); else fill.classList.remove('success');
    }
}

function renderHydration() {
    const grid = document.getElementById('hydrationGrid');
    if (!grid) return;
    grid.innerHTML = '';
    hydrationFilled.forEach((filled, i) => {
        const div = document.createElement('div');
        div.className = 'glass' + (filled ? ' filled' : '');
        div.onclick = () => toggleGlass(i);
        div.innerHTML = '<div class="glass-water"></div>';
        grid.appendChild(div);
    });

    const count = hydrationFilled.filter(Boolean).length;
    document.getElementById('hydrationCountVal').innerText = `${count} / 15 verres`;
    const pct = (count / 15) * 100;
    const fill = document.getElementById('hydration-progress-fill');
    const display = document.getElementById('hydration-pct-display');
    const victory = document.getElementById('hydration-victory');
    fill.style.width = Math.min(pct, 100) + '%';
    display.innerText = `${Math.round(pct)}% de l'objectif`;

    if (count >= 15) {
        fill.classList.add('success');
        victory.classList.add('active');
    } else {
        fill.classList.remove('success');
        victory.classList.remove('active');
    }
}

function toggleGlass(i) {
    hydrationFilled[i] = !hydrationFilled[i];
    renderHydration();
    sauvegarderDonneesUtilisateur();
}

function toggleGPSTracking() {
    if (gpsWatchId === null) startGPSTracking();
    else stopGPSTracking();
}

function startGPSTracking() {
    if (!navigator.geolocation) {
        alert("La géolocalisation n'est pas supportée par ce navigateur.");
        return;
    }
    document.getElementById('gpsToggleBtn').innerText = '⏹ Arrêter le Suivi GPS';
    document.getElementById('gpsStatus').innerText = '📡 Statut : Recherche du signal GPS...';
    gpsLastPosition = null;

    gpsWatchId = navigator.geolocation.watchPosition(handleGPSUpdate, handleGPSError, {
        enableHighAccuracy: true,
        maximumAge: 1000,
        timeout: 15000
    });
}

function stopGPSTracking() {
    if (gpsWatchId !== null) {
        navigator.geolocation.clearWatch(gpsWatchId);
        gpsWatchId = null;
    }
    document.getElementById('gpsToggleBtn').innerText = '▶️ Démarrer le Suivi GPS';
    document.getElementById('gpsStatus').innerText = '📡 Statut : Suivi arrêté.';
    gpsLastPosition = null;
}

function handleGPSError(err) {
    document.getElementById('gpsStatus').innerText = `⚠️ Statut : Erreur GPS (${err.message})`;
}

function haversineDistance(lat1, lon1, lat2, lon2) {
    const R = 6371000;
    const toRad = deg => deg * Math.PI / 180;
    const dLat = toRad(lat2 - lat1);
    const dLon = toRad(lon2 - lon1);
    const a = Math.sin(dLat / 2) ** 2 + Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
}

function handleGPSUpdate(position) {
    const { latitude, longitude, speed, accuracy } = position.coords;
    const now = position.timestamp;
    const statusEl = document.getElementById('gpsStatus');

    updateGpsMapPosition(latitude, longitude);

    if (gpsLastPosition && accuracy < 30) {
        const distMeters = haversineDistance(gpsLastPosition.lat, gpsLastPosition.lon, latitude, longitude);
        const dtSec = (now - gpsLastPosition.time) / 1000;

        if (dtSec > 0 && distMeters < 300) {
            let speedKmh;
            if (typeof speed === 'number' && speed !== null && !isNaN(speed)) {
                speedKmh = speed * 3.6;
            } else {
                speedKmh = (distMeters / dtSec) * 3.6;
            }
            document.getElementById('gpsSpeedVal').innerText = `${speedKmh.toFixed(1)} km/h`;

            if (distMeters < 2) {
                statusEl.innerText = '🧍 Statut : Immobile.';
            } else if (speedKmh >= WALK_MIN_KMH && speedKmh <= WALK_MAX_KMH) {
                gpsTotalDistance += distMeters;
                gpsTotalSteps += Math.round(distMeters / STEP_LENGTH_M);
                statusEl.innerText = '🚶 Statut : Marche détectée, pas comptabilisés.';
                updateStepsUI();
            } else if (speedKmh > WALK_MAX_KMH) {
                statusEl.innerText = '🚗 Statut : Déplacement rapide détecté (vélo/trottinette/véhicule) — pas ignorés.';
            } else {
                statusEl.innerText = '🧍 Statut : Mouvement trop lent pour être compté.';
            }
        }
    } else {
        statusEl.innerText = '📡 Statut : Signal GPS acquis, suivi en cours...';
    }

    gpsLastPosition = { lat: latitude, lon: longitude, time: now };
}

function updateStepsUI() {
    document.getElementById('stepsCountVal').innerText = gpsTotalSteps;
    document.getElementById('walkDistVal').innerText = `${(gpsTotalDistance / 1000).toFixed(2)} km`;

    const pct = Math.min((gpsTotalSteps / 10000) * 100, 100);
    const fill = document.getElementById('steps-progress-fill');
    const display = document.getElementById('steps-pct-display');
    const victory = document.getElementById('steps-victory');

    fill.style.width = pct + '%';
    display.innerText = `${Math.round(pct)}% de l'objectif (10 000 pas)`;

    if (gpsTotalSteps >= 10000) {
        fill.classList.add('success');
        victory.classList.add('active');
    } else {
        fill.classList.remove('success');
        victory.classList.remove('active');
    }

    sauvegarderDonneesUtilisateur();
}

function resetStepsGPS() {
    gpsTotalSteps = 0;
    gpsTotalDistance = 0;
    updateStepsUI();
}

// =====================================================
// CLASSEMENT EN LIGNE
// =====================================================

let classementAthletes = [];

function determinerCategoriePoids(poids) {
    if (poids < 60) return 'light';
    if (poids <= 70) return 'medium';
    if (poids <= 80) return 'heavy';
    if (poids <= 90) return 'superheavy';
    return 'ultra';
}

function getPointFortActuel() {
    let best = 'force', bestVal = -1;
    Object.entries(dernieresMoyennes).forEach(([k, v]) => { if (v > bestVal) { bestVal = v; best = k; } });
    return best;
}

function ajouterAthleteActuelAuClassement() {
    const nom = document.getElementById('nom').value || 'Athlète Anonyme';
    const genre = document.getElementById('genreAthlete').value;
    const trancheAge = document.getElementById('trancheAgeAthlete').value;
    const poids = parseFloat(document.getElementById('poids').value) || 75;

    const entry = {
        id: (firebaseReady && auth.currentUser) ? auth.currentUser.uid : ('local-' + genId()),
        nom: nom,
        genre: genre,
        trancheAge: trancheAge,
        poids: poids,
        catPoids: determinerCategoriePoids(poids),
        pointFort: getPointFortActuel(),
        noteGlobale: document.getElementById('currentRankDisplay').innerText,
        moyenne: dernierGlobalScore,
        updatedAt: Date.now()
    };

    if (firebaseReady && auth.currentUser && db) {
        db.collection('leaderboard').doc(auth.currentUser.uid).set(entry)
            .then(() => chargerClassementFirestore())
            .catch(err => alert('Erreur de publication : ' + err.message));
    } else {
        classementAthletes = classementAthletes.filter(a => a.nom !== entry.nom);
        classementAthletes.push(entry);
        filtrerEtTrierClassement();
    }
}

function chargerClassementFirestore() {
    if (!(firebaseReady && db)) return;
    db.collection('leaderboard').orderBy('moyenne', 'desc').limit(100).get()
        .then(snap => {
            classementAthletes = snap.docs.map(d => d.data());
            filtrerEtTrierClassement();
        })
        .catch(err => console.error('Erreur chargement classement :', err));
}

function filtrerEtTrierClassement() {
    const infoEl = document.getElementById('leaderboardModeInfo');
    if (infoEl) {
        infoEl.innerText = (firebaseReady && currentUser)
            ? '☁️ Classement mondial partagé — visible par tous les athlètes connectés.'
            : '⚠️ Mode local : votre publication ne sera visible que sur cet appareil (connectez-vous pour un classement partagé).';
    }

    const fAge = document.getElementById('filterAge').value;
    const fWeight = document.getElementById('filterWeight').value;
    const fGender = document.getElementById('filterGender').value;
    const fSpec = document.getElementById('filterSpecialty').value;

    const filtered = classementAthletes.filter(a =>
        (fAge === 'ALL' || a.trancheAge === fAge) &&
        (fWeight === 'ALL' || a.catPoids === fWeight) &&
        (fGender === 'ALL' || a.genre === fGender) &&
        (fSpec === 'ALL' || a.pointFort === fSpec)
    );
    filtered.sort((a, b) => b.moyenne - a.moyenne);

    const tbody = document.getElementById('tbodyLeaderboard');
    tbody.innerHTML = '';
    if (filtered.length === 0) {
        tbody.innerHTML = `<tr><td colspan="7" style="text-align:center; color:#8ab4f8; padding:20px;">Aucun athlète ne correspond aux filtres sélectionnés.</td></tr>`;
        return;
    }

    const specialtyLabels = { force: 'FORCE', vitesse: 'VITESSE', endurance: 'ENDURANCE', explosion: 'EXPLOSION', maitrise: 'MAÎTRISE' };
    filtered.forEach((a, idx) => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>#${idx + 1}</td>
            <td>${escapeHtml(a.nom)}</td>
            <td>${escapeHtml(a.genre)} / ${escapeHtml(a.trancheAge)}</td>
            <td>${escapeHtml(a.catPoids)}</td>
            <td>${specialtyLabels[a.pointFort] || escapeHtml(a.pointFort)}</td>
            <td style="color: var(--neon-green); font-weight: bold;">${escapeHtml(a.noteGlobale)}</td>
            <td>${a.moyenne}/100</td>
        `;
        tbody.appendChild(tr);
    });
}

// =====================================================
// GROUPES & MESSAGERIE P2P (WebRTC via PeerJS)
// =====================================================

let myPeer = null;
let myPeerId = '';
let myPseudoP2P = '';

let hostedGroup = null;
let joinedGroups = {};
let activeGroupCode = null;
let activeCall = null;
let pendingIncomingCall = null;

function connecterAuReseau() {
    const pseudoInput = document.getElementById('p2pPseudoInput').value.trim();
    if (!pseudoInput) return alert('Choisissez un pseudo.');
    if (typeof Peer === 'undefined') {
        document.getElementById('p2pSetupStatus').innerText = '⚠️ Impossible de charger le module réseau (vérifiez votre connexion internet).';
        return;
    }

    myPseudoP2P = pseudoInput;

    let deviceSuffix = localStorage.getItem('nattyP2PSuffix');
    if (!deviceSuffix) {
        deviceSuffix = Math.random().toString(36).substring(2, 8);
        localStorage.setItem('nattyP2PSuffix', deviceSuffix);
    }
    const sanitized = pseudoInput.replace(/[^a-zA-Z0-9]/g, '').substring(0, 20) || 'Athlete';
    myPeerId = `${sanitized}-${deviceSuffix}`;

    document.getElementById('p2pSetupStatus').innerText = '🔄 Connexion en cours...';

    if (myPeer) { try { myPeer.destroy(); } catch (e) {} }

    myPeer = new Peer(myPeerId);

    myPeer.on('open', (id) => {
        myPeerId = id;
        document.getElementById('myPeerIdDisplay').innerText = id;
        document.getElementById('p2pStatus').innerText = '🟢 Connecté au réseau P2P.';
        document.getElementById('p2pSetupPanel').style.display = 'none';
        document.getElementById('p2pMainPanel').style.display = 'block';
        renderGroupList();
        renderActiveChat();
    });

    myPeer.on('connection', handleIncomingConnection);
    myPeer.on('call', handleIncomingCall);

    myPeer.on('error', (err) => {
        console.error('PeerJS error:', err);
        if (err.type === 'unavailable-id') {
            document.getElementById('p2pSetupStatus').innerText = '⚠️ Ce pseudo est déjà utilisé sur ce réseau. Essayez-en un autre.';
        } else {
            const statusEl = document.getElementById('p2pStatus');
            if (statusEl) statusEl.innerText = `⚠️ Erreur réseau : ${err.type}`;
            else document.getElementById('p2pSetupStatus').innerText = `⚠️ Erreur réseau : ${err.type}`;
        }
    });

    myPeer.on('disconnected', () => {
        const statusEl = document.getElementById('p2pStatus');
        if (statusEl) statusEl.innerText = '🟡 Déconnecté, reconnexion...';
        try { myPeer.reconnect(); } catch (e) {}
    });
}

function copierMonId() {
    if (!myPeerId) return;
    navigator.clipboard.writeText(myPeerId).then(() => {
        const statusEl = document.getElementById('p2pStatus');
        const original = statusEl.innerText;
        statusEl.innerText = '✅ Identifiant copié !';
        setTimeout(() => { statusEl.innerText = original; }, 1500);
    }).catch(() => alert(`Votre identifiant : ${myPeerId}`));
}

function creerGroupe() {
    const nom = document.getElementById('newGroupName').value.trim();
    if (!nom) return alert('Donnez un nom à votre groupe.');
    if (hostedGroup) return alert("Vous hébergez déjà un groupe. Un seul groupe hébergé à la fois pour l'instant. Vous pouvez en revanche rejoindre autant de groupes que vous voulez.");

    hostedGroup = {
        name: nom,
        roomCode: myPeerId,
        connections: {},
        members: [{ id: myPeerId, pseudo: myPseudoP2P }],
        messages: []
    };
    activeGroupCode = myPeerId;
    document.getElementById('newGroupName').value = '';
    hostedGroup.messages.push({ type: 'system', id: genId(), timestamp: Date.now(), text: `Groupe "${nom}" créé. Partagez le code ${myPeerId} pour inviter des athlètes.` });
    renderGroupList();
    renderActiveChat();
}

function rejoindreGroupe() {
    const code = document.getElementById('joinGroupCode').value.trim();
    if (!code) return alert('Entrez un code de groupe valide.');
    if (!myPeer) return alert('Connectez-vous au réseau avant de rejoindre un groupe.');
    if (code === myPeerId) return alert('Vous ne pouvez pas rejoindre votre propre identifiant.');
    if (joinedGroups[code] || (hostedGroup && hostedGroup.roomCode === code)) return alert('Vous êtes déjà dans ce groupe.');

    document.getElementById('p2pStatus').innerText = `🔄 Connexion au groupe ${code}...`;

    const conn = myPeer.connect(code, {
        reliable: true,
        metadata: { type: 'group-join', pseudo: myPseudoP2P }
    });

    conn.on('open', () => {
        joinedGroups[code] = { name: '(en attente...)', hostId: code, conn, members: [], messages: [] };
        activeGroupCode = code;
        document.getElementById('joinGroupCode').value = '';
        document.getElementById('p2pStatus').innerText = '🟢 Connecté au réseau P2P.';
        renderGroupList();
        renderActiveChat();
    });

    conn.on('data', (data) => handleGroupData(code, data, conn, false));

    conn.on('close', () => {
        if (joinedGroups[code]) {
            joinedGroups[code].messages.push({ type: 'system', id: genId(), timestamp: Date.now(), text: "Connexion à l'hôte du groupe perdue." });
            renderGroupList();
            if (activeGroupCode === code) renderActiveChat();
        }
    });

    conn.on('error', (err) => {
        console.error(err);
        alert("Impossible de rejoindre ce groupe. Vérifiez le code et que l'hôte est bien connecté.");
        document.getElementById('p2pStatus').innerText = '🟢 Connecté au réseau P2P.';
    });
}

function handleIncomingConnection(conn) {
    conn.on('open', () => {
        const meta = conn.metadata || {};
        if (meta.type === 'group-join' && hostedGroup) {
            hostedGroup.connections[conn.peer] = conn;
            hostedGroup.members.push({ id: conn.peer, pseudo: meta.pseudo || 'Athlète' });

            conn.send({ type: 'roster', name: hostedGroup.name, members: hostedGroup.members, history: hostedGroup.messages });

            const sysMsg = { type: 'system', id: genId(), timestamp: Date.now(), text: `${meta.pseudo || 'Un athlète'} a rejoint le groupe.` };
            hostedGroup.messages.push(sysMsg);
            broadcastToGroup(hostedGroup, { type: 'system', text: sysMsg.text, members: hostedGroup.members }, conn.peer);

            renderGroupList();
            if (activeGroupCode === hostedGroup.roomCode) renderActiveChat();
        } else {
            conn.close();
        }
    });

    conn.on('data', (data) => {
        if (hostedGroup && hostedGroup.connections[conn.peer]) {
            handleGroupData(hostedGroup.roomCode, data, conn, true);
        }
    });

    conn.on('close', () => {
        if (hostedGroup && hostedGroup.connections[conn.peer]) {
            const member = hostedGroup.members.find(m => m.id === conn.peer);
            delete hostedGroup.connections[conn.peer];
            hostedGroup.members = hostedGroup.members.filter(m => m.id !== conn.peer);
            if (member) {
                const sysMsg = { type: 'system', id: genId(), timestamp: Date.now(), text: `${member.pseudo} a quitté le groupe.` };
                hostedGroup.messages.push(sysMsg);
                broadcastToGroup(hostedGroup, { type: 'system', text: sysMsg.text, members: hostedGroup.members });
            }
            renderGroupList();
            if (activeGroupCode === hostedGroup.roomCode) renderActiveChat();
        }
    });
}

function handleGroupData(groupCode, data, conn, isHost) {
    if (isHost && hostedGroup) {
        if (data.type === 'chat') {
            hostedGroup.messages.push(data);
            broadcastToGroup(hostedGroup, data, conn.peer);
            renderGroupList();
            if (activeGroupCode === hostedGroup.roomCode) renderActiveChat();
        }
        return;
    }

    const grp = joinedGroups[groupCode];
    if (!grp) return;

    if (data.type === 'roster') {
        grp.name = data.name;
        grp.members = data.members;
        grp.messages = data.history || [];
        renderGroupList();
        if (activeGroupCode === groupCode) renderActiveChat();
    } else if (data.type === 'system') {
        grp.messages.push({ type: 'system', id: genId(), timestamp: Date.now(), text: data.text });
        if (data.members) grp.members = data.members;
        renderGroupList();
        if (activeGroupCode === groupCode) renderActiveChat();
    } else if (data.type === 'chat') {
        grp.messages.push(data);
        renderGroupList();
        if (activeGroupCode === groupCode) renderActiveChat();
    }
}

function broadcastToGroup(group, data, excludePeerId) {
    Object.entries(group.connections).forEach(([peerId, conn]) => {
        if (peerId !== excludePeerId && conn.open) conn.send(data);
    });
}

function getActiveGroupObj() {
    if (hostedGroup && activeGroupCode === hostedGroup.roomCode) return hostedGroup;
    if (joinedGroups[activeGroupCode]) return joinedGroups[activeGroupCode];
    return null;
}

function sendGroupMessage(msg) {
    if (hostedGroup && activeGroupCode === hostedGroup.roomCode) {
        hostedGroup.messages.push(msg);
        broadcastToGroup(hostedGroup, msg);
        renderActiveChat();
        renderGroupList();
    } else if (joinedGroups[activeGroupCode]) {
        const grp = joinedGroups[activeGroupCode];
        grp.messages.push(msg);
        if (grp.conn.open) grp.conn.send(msg);
        renderActiveChat();
        renderGroupList();
    }
}

function envoyerMessageGroupe() {
    if (!activeGroupCode) return;
    const input = document.getElementById('groupMessageInput');
    const text = input.value.trim();
    if (!text) return;

    sendGroupMessage({ type: 'chat', kind: 'text', text, pseudo: myPseudoP2P, senderId: myPeerId, timestamp: Date.now(), id: genId() });
    input.value = '';
}

function declencherAjoutMedia(kind) {
    if (!activeGroupCode) return alert("Sélectionnez d'abord un groupe.");
    const input = document.getElementById('mediaInputHidden');
    input.accept = kind === 'image' ? 'image/*' : 'video/*';
    input.dataset.kind = kind;
    input.click();
}

function handleMediaSelected(event) {
    const file = event.target.files[0];
    const kind = event.target.dataset.kind;
    event.target.value = '';
    if (!file || !activeGroupCode) return;

    const maxSize = kind === 'image' ? 15 * 1024 * 1024 : 25 * 1024 * 1024;
    if (file.size > maxSize) {
        alert(`Fichier trop volumineux (max ${Math.round(maxSize / (1024 * 1024))} Mo).`);
        return;
    }

    sendGroupMessage({ type: 'chat', kind, file, name: file.name, mime: file.type, pseudo: myPseudoP2P, senderId: myPeerId, timestamp: Date.now(), id: genId() });
}

function renderGroupList() {
    const list = document.getElementById('groupList');
    if (!list) return;
    list.innerHTML = '';

    const allGroups = [];
    if (hostedGroup) allGroups.push({ code: hostedGroup.roomCode, name: hostedGroup.name, members: hostedGroup.members, isHost: true });
    Object.entries(joinedGroups).forEach(([code, g]) => allGroups.push({ code, name: g.name, members: g.members, isHost: false }));

    if (allGroups.length === 0) {
        list.innerHTML = `<div style="text-align:center; color:#8ab4f8; padding:15px; font-size:0.85rem;">Aucun groupe. Créez-en un ou rejoignez-en un avec un code.</div>`;
        return;
    }

    allGroups.forEach(g => {
        const div = document.createElement('div');
        div.className = 'group-item' + (activeGroupCode === g.code ? ' active' : '');
        div.onclick = () => { activeGroupCode = g.code; renderGroupList(); renderActiveChat(); };
        div.innerHTML = `
            <div class="group-item-name">${g.isHost ? '👑 ' : ''}${escapeHtml(g.name)}</div>
            <div class="group-item-meta">${g.members.length} membre(s)</div>
        `;
        list.appendChild(div);
    });
}

function renderActiveChat() {
    const grp = getActiveGroupObj();
    const chatArea = document.getElementById('chatMessages');
    const header = document.getElementById('chatHeader');
    const membersBar = document.getElementById('chatMembersBar');
    const inputRow = document.getElementById('chatInputRow');
    if (!chatArea) return;

    if (!grp) {
        chatArea.innerHTML = `<div class="chat-empty-state">👈 Sélectionnez ou créez un groupe pour commencer à discuter.</div>`;
        header.innerText = '';
        membersBar.innerHTML = '';
        inputRow.style.display = 'none';
        return;
    }

    inputRow.style.display = 'flex';
    header.innerText = grp.name;

    membersBar.innerHTML = grp.members.map(m => `
        <div class="member-chip">
            <span class="member-dot"></span> ${escapeHtml(m.pseudo)}
            ${m.id !== myPeerId ? `<button class="call-mini-btn" onclick="appelerMembre('${m.id}', '${escapeHtml(m.pseudo)}', false)" title="Appel audio">📞</button><button class="call-mini-btn" onclick="appelerMembre('${m.id}', '${escapeHtml(m.pseudo)}', true)" title="Appel vidéo">🎥</button>` : ''}
        </div>
    `).join('');

    chatArea.innerHTML = grp.messages.map(renderMessageBubble).join('');
    chatArea.scrollTop = chatArea.scrollHeight;
}

function renderMessageBubble(msg) {
    if (msg.type === 'system') {
        return `<div class="chat-system-msg">${escapeHtml(msg.text)}</div>`;
    }
    const mine = msg.senderId === myPeerId;
    const time = new Date(msg.timestamp).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
    let content = '';
    if (msg.kind === 'text') {
        content = `<div class="bubble-text">${escapeHtml(msg.text)}</div>`;
    } else if (msg.kind === 'image' && msg.file) {
        const url = URL.createObjectURL(msg.file);
        content = `<img class="bubble-media" src="${url}" alt="${escapeHtml(msg.name || 'photo')}">`;
    } else if (msg.kind === 'video' && msg.file) {
        const url = URL.createObjectURL(msg.file);
        content = `<video class="bubble-media" src="${url}" controls></video>`;
    }
    return `
        <div class="chat-bubble-row ${mine ? 'mine' : ''}">
            <div class="chat-bubble">
                ${!mine ? `<div class="bubble-sender">${escapeHtml(msg.pseudo)}</div>` : ''}
                ${content}
                <div class="bubble-time">${time}</div>
            </div>
        </div>
    `;
}

function appelerMembre(peerId, pseudo, withVideo) {
    if (activeCall) return alert('Vous êtes déjà en appel.');

    navigator.mediaDevices.getUserMedia({ audio: true, video: withVideo })
        .then(stream => {
            const call = myPeer.call(peerId, stream, { metadata: { pseudo: myPseudoP2P, video: withVideo } });
            startCallUI(call, stream, pseudo, withVideo, true);
        })
        .catch(err => {
            alert("Impossible d'accéder au micro/caméra : " + err.message);
        });
}

function handleIncomingCall(call) {
    if (activeCall) { call.close(); return; }
    const meta = call.metadata || {};
    const wantsVideo = !!meta.video;

    document.getElementById('incomingCallName').innerText = meta.pseudo || 'Athlète';
    document.getElementById('incomingCallType').innerText = wantsVideo ? 'Appel vidéo entrant' : 'Appel audio entrant';
    document.getElementById('incomingCallModal').style.display = 'flex';

    pendingIncomingCall = { call, wantsVideo, pseudo: meta.pseudo || 'Athlète' };
}

function accepterAppel() {
    if (!pendingIncomingCall) return;
    const pending = pendingIncomingCall;
    document.getElementById('incomingCallModal').style.display = 'none';

    navigator.mediaDevices.getUserMedia({ audio: true, video: pending.wantsVideo })
        .then(stream => {
            pending.call.answer(stream);
            startCallUI(pending.call, stream, pending.pseudo, pending.wantsVideo, false);
        })
        .catch(err => {
            alert("Impossible d'accéder au micro/caméra : " + err.message);
            pending.call.close();
        });
    pendingIncomingCall = null;
}

function refuserAppel() {
    if (pendingIncomingCall) pendingIncomingCall.call.close();
    pendingIncomingCall = null;
    document.getElementById('incomingCallModal').style.display = 'none';
}

function startCallUI(call, localStream, pseudo, withVideo, isCaller) {
    activeCall = { call, localStream, remoteStream: null, withVideo, pseudo };

    document.getElementById('callScreen').style.display = 'flex';
    document.getElementById('callPeerName').innerText = pseudo;
    document.getElementById('callStatusText').innerText = isCaller ? 'Appel en cours...' : 'Connexion...';

    const localVideo = document.getElementById('localCallVideo');
    localVideo.srcObject = localStream;
    localVideo.muted = true;
    localVideo.style.display = withVideo ? 'block' : 'none';

    document.getElementById('toggleCamBtn').style.display = withVideo ? 'inline-block' : 'none';
    document.getElementById('toggleMuteBtn').innerText = '🎤';

    call.on('stream', remoteStream => {
        activeCall.remoteStream = remoteStream;
        document.getElementById('remoteCallVideo').srcObject = remoteStream;
        document.getElementById('callStatusText').innerText = 'Connecté';
    });

    call.on('close', endCall);
    call.on('error', endCall);
}

function raccrocher() {
    if (activeCall && activeCall.call) activeCall.call.close();
    endCall();
}

function endCall() {
    if (activeCall && activeCall.localStream) {
        activeCall.localStream.getTracks().forEach(t => t.stop());
    }
    activeCall = null;
    document.getElementById('callScreen').style.display = 'none';
    document.getElementById('localCallVideo').srcObject = null;
    document.getElementById('remoteCallVideo').srcObject = null;
}

function toggleMute() {
    if (!activeCall) return;
    const audioTrack = activeCall.localStream.getAudioTracks()[0];
    if (audioTrack) {
        audioTrack.enabled = !audioTrack.enabled;
        document.getElementById('toggleMuteBtn').innerText = audioTrack.enabled ? '🎤' : '🔇';
    }
}

function toggleCam() {
    if (!activeCall) return;
    const videoTrack = activeCall.localStream.getVideoTracks()[0];
    if (videoTrack) {
        videoTrack.enabled = !videoTrack.enabled;
        document.getElementById('toggleCamBtn').innerText = videoTrack.enabled ? '🎥' : '📷';
    }
}

// =====================================================
// THÈMES D'ACCENT PERSONNALISABLES
// =====================================================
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
    document.querySelectorAll('.theme-swatch').forEach(s => s.classList.toggle('active', s.dataset.theme === themeKey));
    const wheel = document.getElementById('colorWheel');
    if (wheel) wheel.classList.remove('active');
}

// Cercle chromatique : clic n'importe où sur le disque pour une teinte libre
function pickWheelColor(event) {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = event.clientX - rect.left - rect.width / 2;
    const y = event.clientY - rect.top - rect.height / 2;
    let angle = Math.atan2(y, x) * 180 / Math.PI;
    let hue = (angle + 90 + 360) % 360;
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

// =====================================================
// ACCUEIL : CONSEILS DÉFILANTS, NOUVEAUTÉS, TÂCHES DU JOUR
// =====================================================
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
    { date: "2026-09-01", text_fr: "Ajout de l'onglet Accueil, des routines avec séances en direct, d'une communauté et des thèmes de couleur personnalisables.", text_en: "Added Home tab, live workout routines, a community section and customizable color themes.", text_es: "Se añadió la pestaña de Inicio, rutinas con sesiones en vivo, una comunidad y temas de color personalizables." },
    { date: "2026-08-15", text_fr: "Connexion rapide avec Google et carte GPS en direct dans l'onglet Nutrition.", text_en: "Quick Google sign-in and a live GPS map in the Nutrition tab.", text_es: "Inicio de sesión rápido con Google y mapa GPS en vivo en la pestaña de Nutrición." },
    { date: "2026-08-01", text_fr: "Recherche d'exercices plus flexible (recherche floue).", text_en: "More flexible exercise search (fuzzy search).", text_es: "Búsqueda de ejercicios más flexible (búsqueda difusa)." }
];

let tipIndex = 0;
let tipInterval = null;

function renderTip() {
    const langEl = document.getElementById('langSelect');
    const lang = langEl ? langEl.value : 'fr';
    const list = TIPS[lang] || TIPS.fr;
    const el = document.getElementById('tipText');
    if (el) el.innerText = list[tipIndex % list.length];
}

function nextTip() { tipIndex = (tipIndex + 1) % 1000000; renderTip(); }
function prevTip() { tipIndex = (tipIndex - 1 + 1000000) % 1000000; renderTip(); }

function startTipCarousel() {
    renderTip();
    if (tipInterval) clearInterval(tipInterval);
    tipInterval = setInterval(nextTip, 6000);
}

function renderChangelog() {
    const langEl = document.getElementById('langSelect');
    const lang = langEl ? langEl.value : 'fr';
    const container = document.getElementById('changelogList');
    if (!container) return;
    container.innerHTML = '';
    CHANGELOG.forEach(item => {
        const div = document.createElement('div');
        div.className = 'changelog-item';
        const text = item[`text_${lang}`] || item.text_fr;
        div.innerHTML = `<span class="changelog-date">${item.date}</span><p>${escapeHtml(text)}</p>`;
        container.appendChild(div);
    });
}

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
        const langEl = document.getElementById('langSelect');
        const dict = TRANSLATIONS[langEl ? langEl.value : 'fr'] || TRANSLATIONS.fr;
        list.innerHTML = `<li class="empty-note">${dict.todo_empty}</li>`;
        return;
    }
    todos.forEach(t => {
        const li = document.createElement('li');
        li.className = 'todo-item' + (t.done ? ' done' : '');
        li.innerHTML = `
            <label class="todo-check">
                <input type="checkbox" ${t.done ? 'checked' : ''} onchange="toggleTodo(${t.id})">
                <span>${escapeHtml(t.text)}</span>
            </label>
            <button class="todo-delete" onclick="deleteTodo(${t.id})">✕</button>
        `;
        list.appendChild(li);
    });
}

// =====================================================
// CARTE GPS EN DIRECT (complète le suivi GPS existant)
// =====================================================
let gpsLeafletMap = null;
let gpsLeafletMarker = null;
let gpsLeafletPath = null;
let gpsPathPoints = [];

function initGpsMap() {
    if (gpsLeafletMap || typeof L === 'undefined') return;
    const mapEl = document.getElementById('gpsMap');
    if (!mapEl) return;
    gpsLeafletMap = L.map('gpsMap').setView([48.8566, 2.3522], 14);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; OpenStreetMap contributors',
        maxZoom: 19
    }).addTo(gpsLeafletMap);
    gpsLeafletPath = L.polyline([], { color: '#00ffaa' }).addTo(gpsLeafletMap);

    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
            pos => {
                gpsLeafletMap.setView([pos.coords.latitude, pos.coords.longitude], 16);
                setTimeout(() => gpsLeafletMap.invalidateSize(), 200);
            },
            () => { setTimeout(() => gpsLeafletMap.invalidateSize(), 200); },
            { timeout: 5000 }
        );
    } else {
        setTimeout(() => gpsLeafletMap.invalidateSize(), 200);
    }
}

// Appelé depuis handleGPSUpdate() pour afficher la position sur la carte en direct
function updateGpsMapPosition(lat, lon) {
    if (!gpsLeafletMap) return;
    if (!gpsLeafletMarker) {
        gpsLeafletMarker = L.marker([lat, lon]).addTo(gpsLeafletMap);
    } else {
        gpsLeafletMarker.setLatLng([lat, lon]);
    }
    gpsPathPoints.push([lat, lon]);
    if (gpsLeafletPath) gpsLeafletPath.setLatLngs(gpsPathPoints);
    gpsLeafletMap.panTo([lat, lon]);
}

function connectHealthApp(provider) {
    const box = document.getElementById('healthSyncStatus');
    if (!box) return;
    box.innerText = `⚠️ La connexion à ${provider} nécessite une application native avec accès aux permissions Santé du système d'exploitation — ce n'est pas possible depuis une PWA (application web). Le suivi GPS ci-dessus reste le moyen le plus précis dans cette version.`;
    box.classList.add('active-note');
}

// =====================================================
// ROUTINES & SESSIONS EN DIRECT
// =====================================================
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
        li.innerHTML = `<span>${escapeHtml(exo.name)}</span><button onclick="removeExoFromDraft('${id}')">✕</button>`;
        list.appendChild(li);
    });
}

function saveRoutine() {
    const nameInput = document.getElementById('routineNameInput');
    const name = nameInput.value.trim();
    if (!name || routineDraftExos.length === 0) return;
    routines.push({ id: 'r' + genId(), name, exercises: [...routineDraftExos] });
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
            <div class="routine-card-info"><b>${escapeHtml(r.name)}</b><span>${r.exercises.length} exercice(s)</span></div>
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
        id: 's' + genId(),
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
    let totalVolume = 0, totalSets = 0;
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
                    <span class="dist-label">${escapeHtml(body)}</span>
                    <div class="dist-bar-bg"><div class="dist-bar-fill" style="width:${pct}%"></div></div>
                    <span class="dist-count">${count}</span>
                `;
                distContainer.appendChild(row);
            });
        }
    }

    renderMuscleRadar(bodyCount);
}

// =====================================================
// PROFIL : PENTAGONE MUSCULAIRE DU MOIS (issu des routines)
// =====================================================
let muscleRadarInstance = null;
const MUSCLE_GROUPS_5 = {
    'Pectoraux': ['pectoraux', 'core'],
    'Dos': ['dos'],
    'Jambes': ['jambes'],
    'Épaules': ['epaules'],
    'Bras': ['bras', 'fullbody']
};

function renderMuscleRadar(bodyCountArg) {
    const ctxEl = document.getElementById('muscleRadarChart');
    if (!ctxEl) return;

    let bodyCount = bodyCountArg;
    if (!bodyCount) {
        bodyCount = {};
        routineLogs.filter(l => isSameMonth(l.date)).forEach(l => {
            l.sets.forEach(s => { bodyCount[s.body] = (bodyCount[s.body] || 0) + 1; });
        });
    }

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

// =====================================================
// COMMUNAUTÉ — recherche de vrais athlètes
// Il n'existe pas de répertoire d'utilisateurs "découvrables" séparé du
// classement/groupes déjà en place : on garde la logique de recherche/suivi
// prête à interroger une vraie API plus tard, sans profils inventés.
// =====================================================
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
    const langEl = document.getElementById('langSelect');
    const dict = TRANSLATIONS[langEl ? langEl.value : 'fr'] || TRANSLATIONS.fr;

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
                    <b>${escapeHtml(p.name)}</b> <span class="community-rank">${escapeHtml(p.rank || '')}</span>
                    <p>${escapeHtml(p.bio || '')}</p>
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

// =====================================================
// INITIALISATION
// =====================================================

window.onload = () => {
    const dateEl = document.getElementById('datePesee');
    if (dateEl) dateEl.valueAsDate = new Date();

    initFirebase();
    chargerDepuisLocalStorage();

    filterExercises();
    analyserProfilGlobal();
    calculerIMC();
    renderWeightTable();
    renderWeightChart();
    calculerProgressionPoids();
    calculerBMR();
    renderJournalCardio();
    renderJournalAliments();
    renderHydration();
    updateNutritionProgress();
    filtrerEtTrierClassement();

    // Thème d'accent
    const savedTheme = localStorage.getItem('theme_choice') || 'blue';
    if (savedTheme === 'custom') {
        const hue = parseFloat(localStorage.getItem('theme_custom_hue'));
        applyCustomHue(isNaN(hue) ? 200 : hue);
    } else {
        applyTheme(savedTheme);
    }

    // Accueil
    startTipCarousel();
    renderChangelog();
    renderTodos();

    // Routine
    populateRoutineExoSelect();
    renderRoutineDraft();
    renderRoutinesList();
    renderMonthlyReport();
    renderMuscleRadar();

    // Communauté
    const publicPref = localStorage.getItem('public_profile') !== 'false';
    const publicToggle = document.getElementById('publicProfileToggle');
    if (publicToggle) publicToggle.checked = publicPref;
    renderCommunity();
};
