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
        community_search_placeholder: "🔍 Rechercher des athlètes par nom...", community_subnav_discover: "🔍 Découvrir", community_subnav_groups: "👥 Mes Groupes",
        community_empty: "Aucun profil à afficher pour l'instant. La recherche de vrais athlètes nécessite un compte relié à un serveur communautaire, non disponible dans cette version 100% locale.",
        google_login: "Connexion rapide avec Google", theme_accent1_label: "Accent 1", theme_accent2_label: "Accent 2"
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
        community_search_placeholder: "🔍 Search athletes by name...", community_subnav_discover: "🔍 Discover", community_subnav_groups: "👥 My Groups",
        community_empty: "No profiles to show yet. Finding real athletes requires an account connected to a community server, which isn't available in this fully local version.",
        google_login: "Quick sign-in with Google", theme_accent1_label: "Accent 1", theme_accent2_label: "Accent 2"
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
        community_search_placeholder: "🔍 Buscar atletas por nombre...", community_subnav_discover: "🔍 Descubrir", community_subnav_groups: "👥 Mis Grupos",
        community_empty: "Aún no hay perfiles para mostrar. Buscar atletas reales requiere una cuenta conectada a un servidor comunitario, no disponible en esta versión 100% local.",
        google_login: "Inicio de sesión rápido con Google", theme_accent1_label: "Acento 1", theme_accent2_label: "Acento 2"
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

// =====================================================
// ICÔNES PAR ZONE MUSCULAIRE
// Schémas illustratifs (silhouette + zone en surbrillance), pas des photos
// réelles de chaque exercice — l'app n'a pas d'accès réseau pour aller
// chercher de vraies images, donc une icône par zone reste honnête et légère.
// =====================================================
const BODY_ZONE_ICONS = {
    pectoraux: '<svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="17" fill="none" stroke="currentColor" stroke-opacity="0.35" stroke-width="1.5"/><path d="M12 14c2-3 5-3 8-1 3-2 6-2 8 1 1 4-1 8-8 12-7-4-9-8-8-12z" fill="currentColor" fill-opacity="0.85"/></svg>',
    dos: '<svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="17" fill="none" stroke="currentColor" stroke-opacity="0.35" stroke-width="1.5"/><path d="M20 8c5 3 7 6 7 12 0 5-2 9-7 12-5-3-7-7-7-12 0-6 2-9 7-12z" fill="none" stroke="currentColor" stroke-width="2.4"/><line x1="20" y1="8" x2="20" y2="32" stroke="currentColor" stroke-width="1.6"/></svg>',
    jambes: '<svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="17" fill="none" stroke="currentColor" stroke-opacity="0.35" stroke-width="1.5"/><path d="M15 8h4l1 12 2 12h-3l-2-10-2 10h-3l1-12z" fill="currentColor" fill-opacity="0.85" transform="translate(1,0)"/><path d="M21 8h4l2 12-1 12h-3l-1-10-2 10h-3l1-12z" fill="currentColor" fill-opacity="0.6" transform="translate(-1,0)"/></svg>',
    epaules: '<svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="17" fill="none" stroke="currentColor" stroke-opacity="0.35" stroke-width="1.5"/><circle cx="12" cy="16" r="5" fill="currentColor" fill-opacity="0.85"/><circle cx="28" cy="16" r="5" fill="currentColor" fill-opacity="0.85"/><rect x="14" y="18" width="12" height="6" rx="3" fill="currentColor" fill-opacity="0.5"/></svg>',
    bras: '<svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="17" fill="none" stroke="currentColor" stroke-opacity="0.35" stroke-width="1.5"/><path d="M14 10c4 0 5 3 5 6 3 1 5 3 5 7 0 4-3 7-6 7-1-3-1-6 0-9-2-1-4-3-4-7 0-2 0-3 0-4z" fill="currentColor" fill-opacity="0.85"/></svg>',
    core: '<svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="17" fill="none" stroke="currentColor" stroke-opacity="0.35" stroke-width="1.5"/><rect x="15" y="10" width="10" height="20" rx="3" fill="none" stroke="currentColor" stroke-width="2"/><line x1="15" y1="15" x2="25" y2="15" stroke="currentColor" stroke-width="1.4"/><line x1="15" y1="20" x2="25" y2="20" stroke="currentColor" stroke-width="1.4"/><line x1="15" y1="25" x2="25" y2="25" stroke="currentColor" stroke-width="1.4"/><line x1="20" y1="10" x2="20" y2="30" stroke="currentColor" stroke-width="1.4"/></svg>',
    fullbody: '<svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="17" fill="none" stroke="currentColor" stroke-opacity="0.35" stroke-width="1.5"/><circle cx="20" cy="10" r="3.2" fill="currentColor"/><line x1="20" y1="13" x2="20" y2="24" stroke="currentColor" stroke-width="2.2"/><line x1="20" y1="16" x2="12" y2="21" stroke="currentColor" stroke-width="2.2"/><line x1="20" y1="16" x2="28" y2="21" stroke="currentColor" stroke-width="2.2"/><line x1="20" y1="24" x2="14" y2="32" stroke="currentColor" stroke-width="2.2"/><line x1="20" y1="24" x2="26" y2="32" stroke="currentColor" stroke-width="2.2"/></svg>'
};
function bodyZoneIcon(zone) { return BODY_ZONE_ICONS[zone] || BODY_ZONE_ICONS.fullbody; }

// =====================================================
// BASE DE DONNÉES : 100 FORCE + 20 PAR AUTRE COMPÉTENCE
// Noms réalistes (mouvement + matériel + zone) plutôt que des libellés
// génériques numérotés.
// =====================================================
const EXERCISES_DB = [];
const bodyParts = ['pectoraux', 'dos', 'jambes', 'epaules', 'bras', 'core', 'fullbody'];

const FORCE_POOL = {
    pectoraux: [
        "Développé couché barre pecs", "Développé couché haltères pecs", "Développé incliné barre pecs",
        "Développé incliné haltères pecs", "Développé décliné haltères pecs", "Écarté couché haltères pecs",
        "Écarté poulie vis-à-vis pecs", "Pompes lestées pecs", "Développé machine convergente pecs",
        "Dips lestés pecs", "Développé Smith machine pecs", "Pull-over haltère pecs",
        "Écarté incliné haltères pecs", "Presse pecs assise",
        "Développé couché prise serrée pecs", "Développé couché prise large pecs", "Écarté couché câble pecs",
        "Pec deck machine pecs", "Développé haltères au sol pecs", "Pompes diamant pecs",
        "Pompes prise large pecs", "Développé guidé Hammer pecs", "Écarté décliné câble pecs",
        "Développé couché prise neutre pecs", "Écarté machine assis pecs"
    ],
    dos: [
        "Soulevé de terre barre dos", "Rowing barre dos", "Rowing haltère unilatéral dos",
        "Tirage horizontal poulie dos", "Tirage vertical prise large dos", "Tirage vertical prise serrée dos",
        "Traction pronation dos", "Traction supination dos", "Rowing T-bar dos",
        "Good morning barre dos", "Rowing poulie basse dos", "Tirage nuque poulie dos",
        "Soulevé de terre roumain dos", "Hyperextensions lestées dos",
        "Tirage horizontal prise neutre dos", "Rowing renversé dos", "Rowing Pendlay dos",
        "Rowing Yates dos", "Tirage vertical machine dos", "Shrugs barre dos",
        "Traction lestée dos", "Traction assistée machine dos", "Rowing haltères buste penché dos",
        "Soulevé de terre sumo dos", "Soulevé de terre déficit dos"
    ],
    jambes: [
        "Squat arrière barre jambes", "Squat avant barre jambes", "Presse à cuisses jambes",
        "Fentes haltères jambes", "Fentes bulgares jambes", "Leg curl allongé jambes",
        "Leg extension jambes", "Hip thrust barre jambes", "Mollets debout jambes",
        "Squat gobelet jambes", "Soulevé de terre jambes tendues jambes", "Presse unilatérale jambes",
        "Squat sumo haltère jambes", "Step-up banc jambes",
        "Squat bulgare haltères jambes", "Squat hack machine jambes", "Fentes marchées jambes",
        "Fentes arrière jambes", "Leg curl assis jambes", "Extension mollets assis jambes",
        "Squat pause jambes", "Good morning jambes tendues jambes", "Hip thrust machine jambes",
        "Adducteurs machine jambes", "Abducteurs machine jambes", "Box squat jambes",
        "Mollets presse à cuisses jambes"
    ],
    epaules: [
        "Développé militaire barre épaules", "Développé Arnold haltères épaules", "Élévations latérales haltères épaules",
        "Élévations frontales haltères épaules", "Oiseau élévations arrière épaules", "Rowing menton barre épaules",
        "Développé épaules machine", "Face pull poulie épaules", "Shrugs haltères épaules",
        "Développé assis haltères épaules", "Élévations latérales poulie épaules", "Développé Smith épaules",
        "Rotation externe poulie épaules", "Y-raise haltères épaules",
        "Développé nuque barre épaules", "Élévations latérales câble unilatéral épaules", "Rear delt fly machine épaules",
        "Landmine press épaules", "Cuban press épaules", "Élévations frontales barre épaules",
        "Push press épaules", "Développé Viking épaules", "Rotation interne poulie épaules"
    ],
    bras: [
        "Curl biceps barre bras", "Curl biceps haltères bras", "Curl marteau haltères bras",
        "Curl pupitre bras", "Extension triceps poulie bras", "Extension triceps barre EZ bras",
        "Dips triceps banc bras", "Kickback triceps haltère bras", "Curl concentration bras",
        "Extension triceps haltère nuque bras", "Curl poulie basse bras", "Extension triceps poulie corde bras",
        "Curl inversé barre bras", "Presse française barre bras",
        "Curl araignée bras", "Curl 21 bras", "Curl câble bras",
        "Extension triceps unilatérale bras", "Skull crusher bras", "Dips machine bras",
        "Curl incliné haltères bras", "Extension triceps haltère unilatérale bras", "Curl Zottman bras",
        "Presse à bras machine bras"
    ],
    core: [
        "Gainage planche core", "Crunch lesté core", "Relevé de jambes suspendu core",
        "Russian twist lesté core", "Ab wheel rollout core", "Crunch poulie haute core",
        "Gainage latéral core", "Mountain climbers core", "Hollow body hold core",
        "Sit-up lesté core", "Crunch machine core", "Relevé de genoux suspendu core",
        "Gainage dynamique core", "Twist poulie debout core",
        "Cable crunch core", "Dragon flag core", "Toes to bar core",
        "Gainage RKC core", "Pallof press core", "Windshield wipers core",
        "V-ups core", "Roue abdominale genoux core", "Crunch inversé core",
        "Gainage latéral rotation core"
    ],
    fullbody: [
        "Burpees fullbody", "Thrusters haltères fullbody", "Clean and press fullbody",
        "Kettlebell swing fullbody", "Wall balls fullbody", "Man makers fullbody",
        "Turkish get-up fullbody", "Snatch haltère fullbody", "Bear crawl fullbody",
        "Devil press fullbody", "Farmer carry lesté fullbody", "Sled push fullbody",
        "Complexe haltères fullbody", "Assault bike sprint fullbody", "Ski erg fullbody",
        "Battle rope fullbody", "Tire flip fullbody", "Yoke walk fullbody",
        "Prowler push fullbody", "Sandbag clean fullbody", "Zercher squat fullbody"
    ]
};

let forceCounter = 1;
const FORCE_CAP = 250;
bodyParts.forEach(bp => {
    FORCE_POOL[bp].forEach(name => {
        if (forceCounter > FORCE_CAP) return;
        EXERCISES_DB.push({ id: `f${forceCounter}`, name, category: 'force', body: bp, unit: 'kg' });
        forceCounter++;
    });
});
// Complète jusqu'au quota si le pool ci-dessus tombe un peu court, en recyclant des variantes.
let fillIdx = 0;
const allForceNames = bodyParts.flatMap(bp => FORCE_POOL[bp].map(name => ({ name: name + ' (variante)', body: bp })));
while (forceCounter <= FORCE_CAP) {
    const item = allForceNames[fillIdx % allForceNames.length];
    EXERCISES_DB.push({ id: `f${forceCounter}`, name: item.name, category: 'force', body: item.body, unit: 'kg' });
    forceCounter++;
    fillIdx++;
}

const maitriseList = [
    { name: "Human Flag", body: 'core' }, { name: "Front Lever", body: 'dos' }, { name: "Full Planche", body: 'epaules' },
    { name: "Handstand Push-ups Stricts", body: 'epaules' }, { name: "Muscle-Up Stricte", body: 'dos' },
    { name: "Pistol Squat Lent", body: 'jambes' }, { name: "L-Sit to Handstand", body: 'core' }, { name: "Dragon Flag", body: 'core' },
    { name: "Marche sur les mains", body: 'epaules' }, { name: "Back Lever", body: 'dos' },
    { name: "One Arm Chin-up", body: 'bras' }, { name: "V-Sit Isométrique", body: 'core' }, { name: "Impossible Dips", body: 'pectoraux' },
    { name: "Mana Hold", body: 'core' }, { name: "Ring Maltese", body: 'pectoraux' },
    { name: "HSPU en Profondeur", body: 'epaules' }, { name: "Traction 1 Bras Assistée", body: 'dos' }, { name: "Planche Lean 30s", body: 'core' },
    { name: "Korean Dips", body: 'pectoraux' }, { name: "Hephaestus", body: 'fullbody' },
    { name: "Tuck Planche", body: 'epaules' }, { name: "Advanced Tuck Planche", body: 'epaules' }, { name: "Straddle Planche", body: 'epaules' },
    { name: "Tuck Front Lever", body: 'dos' }, { name: "Advanced Tuck Front Lever", body: 'dos' }, { name: "Straddle Front Lever", body: 'dos' },
    { name: "Ring Support Hold", body: 'epaules' }, { name: "Ring Dips Stricts", body: 'pectoraux' }, { name: "Iron Cross Progression", body: 'pectoraux' },
    { name: "Pistol Squat sur Box", body: 'jambes' }, { name: "Shrimp Squat", body: 'jambes' }, { name: "Nordic Curl", body: 'jambes' },
    { name: "Elbow Lever", body: 'core' }, { name: "Superman Hold", body: 'dos' }, { name: "180° Pirouette Barre", body: 'core' },
    { name: "Typewriter Pull-up", body: 'dos' }, { name: "Archer Push-up", body: 'pectoraux' }, { name: "Handstand Freestanding 60s", body: 'epaules' },
    { name: "Skin the Cat", body: 'dos' }, { name: "Rings Muscle-up Lent", body: 'dos' }
];
maitriseList.forEach((item, idx) => {
    EXERCISES_DB.push({ id: `m${idx + 1}`, name: item.name, category: 'maitrise', body: item.body, unit: 'reps/sec' });
});

const vitesseList = [
    { name: "Sprint 100m", body: 'jambes' }, { name: "Sprint 60m", body: 'jambes' }, { name: "Sprint 200m", body: 'jambes' },
    { name: "Navette Pro-Agility", body: 'jambes' }, { name: "T-Test Agilité", body: 'jambes' },
    { name: "Sprint 40 Yards", body: 'jambes' }, { name: "Vitesse de Frappe Sac", body: 'bras' }, { name: "Sprint 30m lancé", body: 'jambes' },
    { name: "Échelle de Rythme", body: 'jambes' }, { name: "Sprint Vélo 250m", body: 'jambes' },
    { name: "Sprint Rameur 500m", body: 'dos' }, { name: "Suicide Sprints", body: 'jambes' }, { name: "Sprint Hill Climb 50m", body: 'jambes' },
    { name: "Skater Jumps Vitesse", body: 'jambes' }, { name: "Single Leg Bounds", body: 'jambes' },
    { name: "Sprint 400m", body: 'jambes' }, { name: "Footwork Cone Drill", body: 'jambes' }, { name: "Sprint 10m Réaction", body: 'jambes' },
    { name: "Navette Luc Léger Vitesse", body: 'jambes' }, { name: "Sprint Assault Bike 10s", body: 'fullbody' },
    { name: "Sprint 20m", body: 'jambes' }, { name: "Sprint 50m", body: 'jambes' }, { name: "Sprint 80m", body: 'jambes' },
    { name: "Navette 5-10-5", body: 'jambes' }, { name: "Illinois Agility Test", body: 'jambes' },
    { name: "Sprint Côte 30m", body: 'jambes' }, { name: "Sprint Sable 40m", body: 'jambes' }, { name: "Sprint Résisté Parachute", body: 'jambes' },
    { name: "Sprint Traîneau Léger", body: 'jambes' }, { name: "Réaction Départ Blocks", body: 'jambes' }
];
vitesseList.forEach((item, idx) => {
    EXERCISES_DB.push({ id: `v${idx + 1}`, name: item.name, category: 'vitesse', body: item.body, unit: 'sec' });
});

const enduranceList = [
    { name: "Test VMA Luc Léger", body: 'jambes' }, { name: "Course 5 km", body: 'jambes' }, { name: "Course 10 km", body: 'jambes' },
    { name: "Test Cooper 12min", body: 'jambes' }, { name: "Rameur 2000m", body: 'dos' },
    { name: "Triathlon Sprint", body: 'fullbody' }, { name: "100 Burpees Chrono", body: 'fullbody' }, { name: "Marathon", body: 'jambes' },
    { name: "Natation 1500m", body: 'fullbody' }, { name: "SkiErg 5000m", body: 'epaules' },
    { name: "Planche Ventrale Max", body: 'core' }, { name: "Marche Farmer Carry 1km", body: 'bras' }, { name: "Assault Bike 100 Cal", body: 'fullbody' },
    { name: "1000 Corde à sauter", body: 'jambes' }, { name: "Course de Montagne 15km", body: 'jambes' },
    { name: "Natation 500m", body: 'fullbody' }, { name: "Rowing 5000m", body: 'dos' }, { name: "Trail 20km", body: 'jambes' },
    { name: "Murph Challenge", body: 'fullbody' }, { name: "Test Marche Kinesio 2km", body: 'jambes' },
    { name: "Semi-Marathon 21km", body: 'jambes' }, { name: "Course 15 km", body: 'jambes' }, { name: "Vélo 40km", body: 'jambes' },
    { name: "Rameur 10000m", body: 'dos' }, { name: "Natation 3000m", body: 'fullbody' }, { name: "Trail 30km", body: 'jambes' },
    { name: "EMOM 30min Fullbody", body: 'fullbody' }, { name: "AMRAP 20min", body: 'fullbody' }, { name: "Marche Rucking 10km", body: 'jambes' },
    { name: "Ironman 70.3", body: 'fullbody' }
];
enduranceList.forEach((item, idx) => {
    EXERCISES_DB.push({ id: `e${idx + 1}`, name: item.name, category: 'endurance', body: item.body, unit: 'min' });
});

const explosionList = [
    { name: "Détente Verticale", body: 'jambes' }, { name: "Broad Jump (Saut Longueur)", body: 'jambes' }, { name: "Box Jump Max", body: 'jambes' },
    { name: "Lancer Medball Arrière", body: 'core' }, { name: "Power Clean", body: 'dos' },
    { name: "Power Snatch", body: 'epaules' }, { name: "Push Press Explosif", body: 'epaules' }, { name: "Triple Bond", body: 'jambes' },
    { name: "Pompes Claquées", body: 'pectoraux' }, { name: "Kettlebell Swing Explosif", body: 'fullbody' },
    { name: "Depth Jump", body: 'jambes' }, { name: "Medicine Ball Slam", body: 'core' }, { name: "Détente une jambe", body: 'jambes' },
    { name: "Squat Jump Lesté", body: 'jambes' }, { name: "Tuck Jump 30s", body: 'jambes' },
    { name: "Saut Hauteur Haie", body: 'jambes' }, { name: "Snatch Haltère Explosif", body: 'epaules' }, { name: "Broad Jump Triple", body: 'jambes' },
    { name: "Saut départ à genoux", body: 'jambes' }, { name: "Clean High Pull", body: 'dos' },
    { name: "Hang Clean", body: 'dos' }, { name: "Hang Snatch", body: 'epaules' }, { name: "Jerk Fendu", body: 'epaules' },
    { name: "Box Jump Series 5x", body: 'jambes' }, { name: "Lancer Medball Poitrine", body: 'pectoraux' }, { name: "Bond Latéral", body: 'jambes' },
    { name: "Pompes Explosives Claquées Hautes", body: 'pectoraux' }, { name: "Squat to Box Jump", body: 'jambes' }, { name: "Kettlebell Snatch Explosif", body: 'epaules' },
    { name: "Réactivité Plyo Ladder", body: 'jambes' }
];
explosionList.forEach((item, idx) => {
    EXERCISES_DB.push({ id: `x${idx + 1}`, name: item.name, category: 'explosion', body: item.body, unit: 'cm/kg' });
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
    const sidebar = document.getElementById('sidebar');
    const backdrop = document.getElementById('sidebarBackdrop');
    sidebar.classList.toggle('closed');
    document.getElementById('mainContent').classList.toggle('expanded');
    if (backdrop) backdrop.classList.toggle('visible', !sidebar.classList.contains('closed'));
}

function syncSidebarNavActive(tabId) {
    document.querySelectorAll('.sidebar-nav-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.tab === tabId);
    });
}

function switchTabFromSelect(tabId) {
    document.querySelectorAll('.tab-content').forEach(tab => tab.classList.remove('active'));
    document.getElementById(tabId).classList.add('active');
    syncSidebarNavActive(tabId);

    if (tabId === 'profileTab') {
        calculerIMC();
        renderWeightTable();
        renderWeightChart();
        calculerProgressionPoids();
        const fromEl = document.getElementById('profileRangeFrom');
        if (fromEl && fromEl.value) appliquerPeriodeBilan();
        else definirPeriodePreset('mois'); // période par défaut à la première ouverture
    } else if (tabId === 'nutritionTab') {
        calculerBMR();
        renderJournalCardio();
        renderJournalAliments();
        renderHydration();
        updateNutritionProgress();
    } else if (tabId === 'leaderboardTab') {
        filtrerEtTrierClassement();
    } else if (tabId === 'routineTab') {
        renderExoCardGrid();
        renderRoutinesList();
        renderMonthlyReport();
        initGpsMap();
    } else if (tabId === 'communityTab') {
        const pseudoInput = document.getElementById('p2pPseudoInput');
        if (pseudoInput && !pseudoInput.value && currentUser && currentUser.email) {
            pseudoInput.value = currentUser.email.split('@')[0];
        }
        renderCommunity();
        if (myPeer) { renderGroupList(); renderActiveChat(); }
    }

    // La sidebar se range automatiquement après un choix sur mobile
    // (reste ouverte sur desktop où l'espace ne manque pas).
    if (window.innerWidth <= 768) {
        const sidebar = document.getElementById('sidebar');
        if (sidebar && !sidebar.classList.contains('closed')) toggleSidebar();
    }
}

// Bascule entre les deux sous-onglets de Communauté : Découvrir / Mes Groupes
function switchCommunitySubTab(which) {
    const discover = document.getElementById('communityDiscoverPanel');
    const groups = document.getElementById('communityGroupsPanel');
    const discoverBtn = document.getElementById('subnavDiscoverBtn');
    const groupsBtn = document.getElementById('subnavGroupsBtn');
    if (which === 'groups') {
        discover.style.display = 'none';
        groups.style.display = 'block';
        discoverBtn.classList.remove('active');
        groupsBtn.classList.add('active');
        if (myPeer) { renderGroupList(); renderActiveChat(); }
    } else {
        discover.style.display = 'block';
        groups.style.display = 'none';
        discoverBtn.classList.add('active');
        groupsBtn.classList.remove('active');
        renderCommunity();
    }
}

// =====================================================
// AUTHENTIFICATION CLOUD (FIREBASE) + SAUVEGARDE
// =====================================================

function initFirebase() {
    if (!firebaseConfig.apiKey || firebaseConfig.apiKey.startsWith('REMPLACEZ')) {
        console.warn('⚠️ Firebase non configuré : mode local uniquement. Collez votre firebaseConfig en haut de app.js.');
        setCloudStatusMessage('⚠️ Compte cloud non configuré (mode local)');
        return;
    }

    // Les SDK Firebase sont chargés via des <script> CDN dans le <head>.
    // S'ils n'ont pas pu se charger (pas de connexion internet, CDN bloqué
    // par un bloqueur de pub/pare-feu, ou app ouverte en double-clic sur le
    // fichier sans serveur), l'objet global "firebase" n'existe pas.
    if (typeof firebase === 'undefined') {
        console.error('⚠️ Le SDK Firebase ne s\'est pas chargé (vérifiez votre connexion internet ou un bloqueur de script).');
        setCloudStatusMessage('⚠️ Service cloud injoignable (pas de connexion internet ?) — mode local');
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
        setCloudStatusMessage('⚠️ Erreur de connexion au service cloud (' + (e.code || e.message || 'inconnue') + ') — mode local');
    }
}

// Met à jour tous les indicateurs de statut cloud visibles dans l'UI
// (au lieu de laisser le texte par défaut du HTML figé indéfiniment).
function setCloudStatusMessage(msg) {
    const statusEl = document.getElementById('authStatus');
    if (statusEl) statusEl.innerText = msg;
    const lbEl = document.getElementById('leaderboardModeInfo');
    if (lbEl) lbEl.innerText = msg + ' — le classement et le profil restent visibles uniquement sur cet appareil.';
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

// Connexion rapide avec Google — utilise le vrai Firebase Auth déjà configuré.
// Sur le web/PWA : popup Google standard (signInWithPopup).
// Dans l'app native (APK/iOS via Capacitor) : la popup web est bloquée par Google
// dans les WebView natives, donc on passe par le plugin de connexion Google natif,
// puis on relie le résultat à Firebase Auth avec le token obtenu.
async function quickGoogleLogin() {
    const errEl = document.getElementById('authError');
    if (errEl) errEl.innerText = '';
    if (!firebaseReady) {
        if (errEl) errEl.innerText = "Compte cloud non configuré pour l'instant.";
        return;
    }

    if (isNativeApp() && window.Capacitor.Plugins.GoogleAuth) {
        try {
            const googleUser = await window.Capacitor.Plugins.GoogleAuth.signIn();
            const idToken = googleUser.authentication && googleUser.authentication.idToken;
            if (!idToken) throw new Error('Aucun token reçu de Google.');
            const credential = firebase.auth.GoogleAuthProvider.credential(idToken);
            await auth.signInWithCredential(credential);
        } catch (err) {
            console.error('Erreur connexion Google native :', err);
            if (errEl) errEl.innerText = "Connexion Google impossible (" + (err.message || 'erreur inconnue') + ").";
        }
        return;
    }

    const provider = new firebase.auth.GoogleAuthProvider();
    auth.signInWithPopup(provider).catch(err => {
        if (errEl) errEl.innerText = traduireErreurFirebase(err);
    });
}

// Initialise le plugin Google natif au démarrage (app empaquetée uniquement).
// Sans appel préalable à initialize(), signIn() échoue silencieusement.
function initGoogleAuthNative() {
    if (isNativeApp() && window.Capacitor.Plugins.GoogleAuth) {
        try { window.Capacitor.Plugins.GoogleAuth.initialize(); } catch (e) { console.warn('Init GoogleAuth natif :', e); }
    }
}

function updateAuthUI() {
    const statusEl = document.getElementById('authStatus');
    const lbEl = document.getElementById('leaderboardModeInfo');
    if (currentUser) {
        document.getElementById('authForm').style.display = 'none';
        document.getElementById('userInfo').style.display = 'block';
        document.getElementById('userEmailDisplay').innerText = currentUser.email;
        statusEl.innerText = '🟢 Connecté — progression synchronisée dans le cloud';
        document.getElementById('authPassword').value = '';
        document.getElementById('authError').innerText = '';
        if (lbEl) lbEl.innerText = '🟢 Connecté(e) : votre profil publié sera visible dans le classement mondial partagé.';
    } else {
        document.getElementById('authForm').style.display = 'block';
        document.getElementById('userInfo').style.display = 'none';
        statusEl.innerText = firebaseReady
            ? '☁️ Non connecté (progression sauvegardée sur cet appareil uniquement)'
            : '⚠️ Compte cloud non configuré (mode local)';
        if (lbEl) {
            lbEl.innerText = firebaseReady
                ? '☁️ Connectez-vous à votre compte pour publier votre profil dans le classement mondial partagé. En mode hors-ligne, seul votre appareil voit votre publication.'
                : '⚠️ Compte cloud non configuré (mode local) — le classement reste local à cet appareil.';
        }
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
            gpsTotalDistance: gpsTotalDistance,
            gpsStepsCountedInCalories: gpsStepsCountedInCalories
        },
        updatedAt: Date.now()
    };
}

function sauvegarderDonneesUtilisateur() {
    const data = collecterDonneesApp();
    try {
        localStorage.setItem('shred_save', JSON.stringify(data));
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
        if (typeof n.gpsStepsCountedInCalories === 'number') gpsStepsCountedInCalories = n.gpsStepsCountedInCalories;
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
        // Migration transparente depuis l'ancien nom de l'app (Élite Natty -> Shred) :
        // si une ancienne sauvegarde existe et qu'aucune nouvelle n'a encore été créée,
        // on la reprend telle quelle pour ne perdre aucune progression.
        let raw = localStorage.getItem('shred_save');
        if (!raw) {
            const legacy = localStorage.getItem('elite_natty_save');
            if (legacy) {
                raw = legacy;
                localStorage.setItem('shred_save', legacy);
            }
        }
        if (raw) appliquerDonneesApp(JSON.parse(raw));
    } catch (e) {
        console.warn('Erreur lecture sauvegarde locale :', e);
    }
}

// =====================================================
// ARCHIVAGE QUOTIDIEN AUTOMATIQUE (minuit, heure locale)
// =====================================================
// Comme un onglet/app fermé(e) ne peut pas exécuter de code, ce mécanisme
// vérifie le changement de jour à chaque ouverture/retour au premier plan
// ET programme un basculement en direct si l'app reste ouverte à minuit.

let dailyHistory = {};
let minuitTimeoutId = null;

function chargerHistoriqueQuotidien() {
    try {
        dailyHistory = JSON.parse(localStorage.getItem('daily_history')) || {};
    } catch (e) {
        dailyHistory = {};
    }
}

function dateKeyLocale(d = new Date()) {
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const j = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${j}`;
}

function archiverEtReinitialiserJournee(cléDateAArchiver) {
    dailyHistory[cléDateAArchiver] = {
        calConsommees: nutritionConsumed.cal,
        calObjectif: nutritionGoals.cal,
        protConsommees: nutritionConsumed.prot,
        glucConsommes: nutritionConsumed.carbs,
        lipConsommes: nutritionConsumed.fat,
        nbAliments: journalAliments.length,
        nbCardio: journalCardio.length,
        calBrulees: journalCardio.reduce((s, i) => s + i.kcal, 0),
        verresHydratation: hydrationFilled.filter(Boolean).length,
        verresObjectif: hydrationFilled.length,
        pas: gpsTotalSteps,
        distanceKm: +(gpsTotalDistance / 1000).toFixed(2),
        archivéLe: Date.now()
    };
    try {
        localStorage.setItem('daily_history', JSON.stringify(dailyHistory));
    } catch (e) {
        console.warn('Erreur sauvegarde historique quotidien :', e);
    }

    // Réinitialisation pour la nouvelle journée
    journalCardio = [];
    journalAliments = [];
    nutritionConsumed = { cal: 0, prot: 0, carbs: 0, fat: 0 };
    hydrationFilled = Array(hydrationFilled.length || 15).fill(false);
    gpsTotalSteps = 0;
    gpsTotalDistance = 0;
    gpsStepsCountedInCalories = 0;
}

function verifierChangementDeJour() {
    const cléAujourdhui = dateKeyLocale();
    const dernièreClé = localStorage.getItem('last_active_date');

    if (dernièreClé && dernièreClé !== cléAujourdhui) {
        archiverEtReinitialiserJournee(dernièreClé);
        renderJournalCardio();
        renderJournalAliments();
        renderHydration();
        updateNutritionProgress();
        if (document.getElementById('stepsCountVal')) updateStepsUI();
        renderNutritionHistory();
        sauvegarderDonneesUtilisateur();
    }
    localStorage.setItem('last_active_date', cléAujourdhui);
    planifierProchainMinuit();
}

// Programme un basculement automatique à minuit pile si l'app reste ouverte
function planifierProchainMinuit() {
    if (minuitTimeoutId) clearTimeout(minuitTimeoutId);
    const maintenant = new Date();
    const prochainMinuit = new Date(maintenant.getFullYear(), maintenant.getMonth(), maintenant.getDate() + 1, 0, 0, 5, 0);
    const délai = prochainMinuit.getTime() - maintenant.getTime();
    // setTimeout est limité à ~24.8 jours max, largement suffisant ici (délai < 24h)
    minuitTimeoutId = setTimeout(() => {
        verifierChangementDeJour();
    }, délai);
}

// Recheck au retour au premier plan : si le téléphone a mis l'onglet en veille
// pendant la nuit, le setTimeout peut ne pas s'être déclenché — ce filet de
// sécurité rattrape le changement de jour dès que l'utilisateur rouvre l'app.
document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') verifierChangementDeJour();
});

function formatDateAffichage(clé) {
    const [y, m, j] = clé.split('-');
    return `${j}/${m}`;
}

function renderNutritionHistory() {
    const container = document.getElementById('nutritionHistoryList');
    if (!container) return;
    const clés = Object.keys(dailyHistory).sort().reverse().slice(0, 7);

    if (clés.length === 0) {
        container.innerHTML = `<p class="empty-note">Aucun historique pour le moment. Vos données du jour seront archivées ici automatiquement à minuit.</p>`;
        return;
    }

    container.innerHTML = clés.map(clé => {
        const j = dailyHistory[clé];
        const pct = j.calObjectif > 0 ? Math.min(100, Math.round((j.calConsommees / j.calObjectif) * 100)) : 0;
        return `
            <div class="history-day-row">
                <div class="history-day-date">${formatDateAffichage(clé)}</div>
                <div>
                    <div style="font-size:0.75rem; margin-bottom:4px;">${Math.round(j.calConsommees)} / ${j.calObjectif} kcal</div>
                    <div class="history-day-bar-bg"><div class="history-day-bar-fill" style="width:${pct}%;"></div></div>
                </div>
                <div class="history-day-steps">🚶 ${j.pas || 0}<br>${(j.distanceKm || 0).toFixed(2)} km</div>
            </div>
        `;
    }).join('');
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

// Zones et unités où une valeur plus BASSE est meilleure (temps)
const LOWER_IS_BETTER_UNITS = ['sec', 'min'];

function defaultTargetForUnit(unit) {
    switch (unit) {
        case 'kg': return 80;
        case 'sec': return 12;
        case 'min': return 20;
        case 'cm/kg': return 60;
        case 'reps/sec': return 20;
        default: return 100;
    }
}

function computeScoreFromTarget(unit, target, perf) {
    if (!target || target <= 0) return 0;
    let score;
    if (LOWER_IS_BETTER_UNITS.includes(unit)) {
        score = Math.min(100, Math.round((target / perf) * 100));
    } else {
        score = Math.min(100, Math.round((perf / target) * 100));
    }
    if (isNaN(score) || score < 0 || !isFinite(score)) score = 0;
    return score;
}

// Appelée à chaque série enregistrée dans Routine : met à jour le meilleur
// résultat connu pour cet exercice et recalcule son score (0-100) utilisé
// par l'Évaluation pour calculer le rang global.
function applyLoggedPerformance(exo, value) {
    if (!exo || !value || value <= 0) return;
    const existing = savedScores[exo.id];
    const target = existing && existing.target ? existing.target : defaultTargetForUnit(exo.unit);
    let perf = value;
    if (existing) {
        perf = LOWER_IS_BETTER_UNITS.includes(exo.unit)
            ? Math.min(existing.perf || Infinity, value)
            : Math.max(existing.perf || 0, value);
    }
    const score = computeScoreFromTarget(exo.unit, target, perf);
    savedScores[exo.id] = { target, perf, reps: 1, score };
}

// =====================================================
// BIBLIOTHÈQUE D'EXERCICES (déplacée dans Routine)
// Grille de cartes avec icône par zone musculaire, filtrable et cherchable.
// Sert à la fois à construire une routine et à sélectionner un exercice
// pour le journaliser en direct pendant une séance.
// =====================================================
function filterExercises() {
    renderExoCardGrid();
}

function getFilteredExercises() {
    const skillEl = document.getElementById('skill-filter');
    const bodyEl = document.getElementById('body-filter');
    const searchEl = document.getElementById('search-exo');
    if (!skillEl || !bodyEl || !searchEl) return [];

    const selectedSkill = skillEl.value;
    const selectedBody = bodyEl.value;
    const searchQuery = searchEl.value;

    return EXERCISES_DB
        .filter(exo => exo.category === selectedSkill)
        .filter(exo => selectedBody === 'all' || exo.body === selectedBody)
        .map(exo => ({ exo, score: fuzzyMatchScore(exo.name, searchQuery) }))
        .filter(item => item.score >= 0)
        .sort((a, b) => b.score - a.score)
        .map(item => item.exo);
}

function renderExoCardGrid() {
    const grid = document.getElementById('exoCardGrid');
    if (!grid) return;
    const filtered = getFilteredExercises();
    const countEl = document.getElementById('exo-count');
    if (countEl) countEl.innerText = filtered.length;

    grid.innerHTML = '';
    const visibles = filtered.slice(0, 60);
    visibles.forEach(exo => {
        const card = document.createElement('div');
        card.className = 'exo-card';
        const best = savedScores[exo.id];
        card.innerHTML = `
            <div class="exo-card-icon" id="exoIcon-${exo.id}">${bodyZoneIcon(exo.body)}</div>
            <div class="exo-card-body">
                <div class="exo-card-name">${escapeHtml(exo.name)}</div>
                <div class="exo-card-meta">${exo.body} · ${exo.unit}${best ? ` · record ${best.perf}${exo.unit === 'kg' ? 'kg' : ''}` : ''}</div>
            </div>
            <div class="exo-card-actions">
                <button class="action-btn small" onclick="addExoToDraftById('${exo.id}')" title="Ajouter à la routine">➕</button>
                <button class="action-btn small ${activeSession ? '' : 'disabled'}" onclick="selectExoForSessionById('${exo.id}')" title="Enregistrer une série">🎯</button>
            </div>
        `;
        grid.appendChild(card);
    });
    if (filtered.length > 60 && countEl) {
        countEl.innerText = `${filtered.length} (60 affichés, affinez la recherche)`;
    }

    // Charge en arrière-plan une vraie photo pour chaque exercice visible (si trouvée).
    // Ne remplace jamais l'icône par une image non confirmée : en cas d'échec/absence
    // de correspondance fiable, l'icône honnête reste affichée.
    visibles.forEach(exo => chargerImageExercice(exo));
}

// =====================================================
// RECHERCHE D'IMAGES RÉELLES D'EXERCICES (base wger.de, licence ouverte)
// =====================================================
let wgerImageCache = {};
try { wgerImageCache = JSON.parse(localStorage.getItem('wger_image_cache') || '{}'); } catch (e) { wgerImageCache = {}; }

// Petit lexique FR -> EN pour améliorer les correspondances avec la base wger
// (principalement anglophone/germanophone). Non exhaustif : les exercices sans
// équivalent connu gardent simplement leur icône honnête si aucune image n'est trouvée.
const WGER_FR_EN_HINTS = {
    'développé couché': 'bench press', 'développé incliné': 'incline bench press', 'développé décliné': 'decline bench press',
    'écarté': 'flyes', 'pompes': 'push up', 'dips': 'dips', 'soulevé de terre': 'deadlift',
    'rowing': 'row', 'traction': 'pull up', 'tirage': 'pulldown', 'squat arrière': 'squat',
    'squat avant': 'front squat', 'presse à cuisses': 'leg press', 'fentes': 'lunge',
    'leg curl': 'leg curl', 'leg extension': 'leg extension', 'hip thrust': 'hip thrust',
    'mollets': 'calf raise', 'développé militaire': 'overhead press', 'élévations latérales': 'lateral raise',
    'élévations frontales': 'front raise', 'oiseau': 'reverse fly', 'shrugs': 'shrug',
    'curl biceps': 'bicep curl', 'curl marteau': 'hammer curl', 'extension triceps': 'tricep extension',
    'crunch': 'crunch', 'planche': 'plank', 'burpees': 'burpee', 'thrusters': 'thruster',
    'kettlebell swing': 'kettlebell swing', 'clean': 'clean', 'snatch': 'snatch', 'jerk': 'jerk',
    'box jump': 'box jump', 'pistol squat': 'pistol squat', 'muscle-up': 'muscle up',
    'handstand': 'handstand push up', 'sprint': 'sprint', 'good morning': 'good morning'
};

function nettoyerNomPourWger(nomComplet) {
    let n = nomComplet.toLowerCase().replace(/\s*\(variante\)\s*$/, '');
    // Retire le suffixe de zone corporelle collé au nom (pecs, dos, jambes...)
    ['pecs', 'dos', 'jambes', 'épaules', 'epaules', 'bras', 'core', 'fullbody']
        .forEach(suffix => { n = n.replace(new RegExp('\\s+' + suffix + '$'), ''); });

    for (const [fr, en] of Object.entries(WGER_FR_EN_HINTS)) {
        if (n.includes(fr)) return en;
    }
    return n;
}

async function chargerImageExercice(exo) {
    const iconEl = document.getElementById(`exoIcon-${exo.id}`);
    if (!iconEl) return;

    if (wgerImageCache[exo.id] !== undefined) {
        appliquerImageExercice(iconEl, wgerImageCache[exo.id]);
        return;
    }

    const terme = nettoyerNomPourWger(exo.name);
    let imageUrl = null;
    try {
        const res = await fetch(`https://wger.de/api/v2/exercise/search/?term=${encodeURIComponent(terme)}&language=2&format=json`);
        if (res.ok) {
            const data = await res.json();
            const suggestions = data.suggestions || data.results || (Array.isArray(data) ? data : []);
            const first = suggestions[0];
            const baseId = first && (first.data ? (first.data.base_id || first.data.id) : (first.base_id || first.id));
            if (baseId) {
                const infoRes = await fetch(`https://wger.de/api/v2/exerciseinfo/${baseId}/?format=json`);
                if (infoRes.ok) {
                    const info = await infoRes.json();
                    const images = info.images || [];
                    if (images.length > 0) imageUrl = images[0].image;
                }
            }
        }
    } catch (e) {
        console.warn(`Recherche image wger pour "${exo.name}" indisponible :`, e);
    }

    wgerImageCache[exo.id] = imageUrl; // on garde aussi les échecs (null) pour ne pas re-chercher à chaque fois
    try { localStorage.setItem('wger_image_cache', JSON.stringify(wgerImageCache)); } catch (e) { /* cache plein, tant pis */ }

    appliquerImageExercice(iconEl, imageUrl);
}

function appliquerImageExercice(iconEl, imageUrl) {
    if (!imageUrl) return; // garde l'icône honnête si aucune image fiable n'a été trouvée
    const img = document.createElement('img');
    img.src = imageUrl;
    img.alt = '';
    img.loading = 'lazy';
    img.className = 'exo-card-real-image';
    img.onerror = () => { /* l'image a expiré côté wger : on laisse l'icône (déjà affichée) */ };
    iconEl.innerHTML = '';
    iconEl.appendChild(img);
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

// Résout une variable CSS (hex ou hsl) en triplet "r, g, b" utilisable dans rgba()
function getAccentRGB(varName, fallback) {
    const val = getComputedStyle(document.documentElement).getPropertyValue(varName).trim() || fallback;
    const tmp = document.createElement('div');
    tmp.style.color = val;
    document.body.appendChild(tmp);
    const rgb = getComputedStyle(tmp).color;
    document.body.removeChild(tmp);
    const match = rgb.match(/\d+/g);
    return match ? match.slice(0, 3).join(', ') : '0, 217, 255';
}

function renderRadarChart(dataArr) {
    const canvas = document.getElementById('radarChart');
    const ctx = canvas.getContext('2d');
    if (radarChartInstance) radarChartInstance.destroy();

    const a1 = getAccentRGB('--neon-blue', '#00d9ff');
    const a2 = getAccentRGB('--neon-green', '#00ffaa');

    const fillGradient = ctx.createRadialGradient(
        canvas.clientWidth / 2, canvas.clientHeight / 2, 0,
        canvas.clientWidth / 2, canvas.clientHeight / 2, canvas.clientWidth / 2
    );
    fillGradient.addColorStop(0, `rgba(${a2}, 0.38)`);
    fillGradient.addColorStop(0.55, `rgba(${a1}, 0.22)`);
    fillGradient.addColorStop(1, `rgba(${a1}, 0.03)`);

    const radarHudGridPlugin = {
        id: 'radarHudGrid',
        afterDraw(chart) {
            const { ctx, scales: { r } } = chart;
            if (!r) return;
            const cx = r.xCenter, cy = r.yCenter;
            ctx.save();
            const pulse = 0.5 + 0.5 * Math.sin(Date.now() / 500);
            const glow = ctx.createRadialGradient(cx, cy, 0, cx, cy, r.drawingArea * 0.18);
            glow.addColorStop(0, `rgba(${a2}, ${0.12 + pulse * 0.08})`);
            glow.addColorStop(1, `rgba(${a2}, 0)`);
            ctx.fillStyle = glow;
            ctx.beginPath();
            ctx.arc(cx, cy, r.drawingArea * 0.18, 0, Math.PI * 2);
            ctx.fill();

            ctx.font = '9px Arial';
            ctx.fillStyle = `rgba(${a1}, 0.75)`;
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
                borderColor: `rgb(${a2})`,
                borderWidth: 2.5,
                pointBackgroundColor: '#0a0a0a',
                pointBorderColor: `rgb(${a2})`,
                pointBorderWidth: 2,
                pointRadius: 5,
                pointHoverRadius: 7,
                pointHoverBackgroundColor: `rgb(${a2})`,
                pointHoverBorderColor: '#ffffff'
            }]
        },
        options: {
            responsive: true,
            animation: { duration: 900, easing: 'easeOutQuart' },
            scales: {
                r: {
                    angleLines: { color: `rgba(${a1}, 0.25)`, lineWidth: 1 },
                    grid: {
                        color: (gridCtx) => `rgba(${a1}, ${0.12 + (gridCtx.index ?? 0) * 0.09})`,
                        circular: false,
                        lineWidth: 1
                    },
                    pointLabels: { color: `rgb(${a1})`, font: { size: 11, weight: 'bold', family: 'Arial' }, padding: 10 },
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

let lastAnnouncedRankIndex = -1;

function updateRankAndProgress(score) {
    const rankIndex = Math.min(RANKS.length - 1, Math.floor((score / 100) * RANKS.length));
    const rankLabel = RANKS[rankIndex];
    document.getElementById('currentRankDisplay').innerText = rankLabel;
    document.getElementById('nextRankDisplay').innerText = RANKS[Math.min(RANKS.length - 1, rankIndex + 1)];

    const progressPercent = Math.round(((score % (100 / RANKS.length)) / (100 / RANKS.length)) * 100);
    document.getElementById('rankProgressBar').style.width = `${progressPercent}%`;

    if (lastAnnouncedRankIndex === -1) {
        lastAnnouncedRankIndex = rankIndex; // premier calcul : pas d'explosion, juste on mémorise
    } else if (rankIndex > lastAnnouncedRankIndex) {
        lastAnnouncedRankIndex = rankIndex;
        explodeRankParticles();
    }
}

// =====================================================
// ANIMATION : explosion de particules à la montée de rang
// =====================================================
function explodeRankParticles() {
    const canvas = document.getElementById('rankParticleCanvas');
    if (!canvas) return;
    const rect = canvas.parentElement.getBoundingClientRect();
    canvas.width = rect.width;
    canvas.height = rect.height;
    const ctx = canvas.getContext('2d');
    const cx = canvas.width / 2, cy = canvas.height / 2;

    const accent1 = getComputedStyle(document.documentElement).getPropertyValue('--neon-blue').trim() || '#00d9ff';
    const accent2 = getComputedStyle(document.documentElement).getPropertyValue('--neon-green').trim() || '#00ffaa';
    const colors = [accent1, accent2, '#ffffff'];

    const particles = [];
    const count = 60;
    for (let i = 0; i < count; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = 2 + Math.random() * 5;
        particles.push({
            x: cx, y: cy,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            size: 2 + Math.random() * 3,
            color: colors[Math.floor(Math.random() * colors.length)],
            life: 1
        });
    }

    let frame = 0;
    function animateParticles() {
        frame++;
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        let alive = false;
        particles.forEach(p => {
            if (p.life <= 0) return;
            alive = true;
            p.x += p.vx;
            p.y += p.vy;
            p.vy += 0.06;
            p.life -= 0.015;
            ctx.globalAlpha = Math.max(0, p.life);
            ctx.fillStyle = p.color;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            ctx.fill();
        });
        ctx.globalAlpha = 1;
        if (alive && frame < 150) {
            requestAnimationFrame(animateParticles);
        } else {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
        }
    }
    requestAnimationFrame(animateParticles);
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
        tbody.innerHTML = `<tr><td colspan="4" style="text-align:center; color:#9a9a9a; padding:15px;">Aucune donnée.</td></tr>`;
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
                x: { ticks: { color: '#9a9a9a' } }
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
let gpsStepsCountedInCalories = 0; // pas déjà comptabilisés dans le bilan calorique
let gpsSessionStartTime = null;
const STEP_LENGTH_M = 0.75;
const WALK_MIN_KMH = 1.5;
const WALK_MAX_KMH = 7;

// --- Résilience du suivi GPS en arrière-plan (au mieux : voir limites navigateur) ---
let gpsWakeLock = null;
let gpsUpdatesSinceLastSave = 0;

async function acquireGpsWakeLock() {
    try {
        if ('wakeLock' in navigator) {
            gpsWakeLock = await navigator.wakeLock.request('screen');
            gpsWakeLock.addEventListener('release', () => { gpsWakeLock = null; });
        }
    } catch (e) {
        console.warn('Wake Lock indisponible :', e);
    }
}

function releaseGpsWakeLock() {
    if (gpsWakeLock) {
        gpsWakeLock.release().catch(() => {});
        gpsWakeLock = null;
    }
}

// Si l'app redevient visible pendant un suivi actif, on ré-acquiert le wake lock
// (le système le libère automatiquement quand l'onglet passe en arrière-plan)
// et on informe l'utilisateur des limites de suivi hors-plan.
document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible' && gpsWatchId !== null) {
        acquireGpsWakeLock();
        const statusEl = document.getElementById('gpsStatus');
        if (statusEl) statusEl.innerText = '📡 Statut : Suivi repris (app au premier plan).';
    } else if (document.visibilityState === 'hidden' && gpsWatchId !== null) {
        const statusEl = document.getElementById('gpsStatus');
        if (statusEl) statusEl.innerText = '⏸️ Statut : App en arrière-plan — le suivi peut être ralenti ou coupé par le système (surtout sur iOS). Progression sauvegardée.';
        sauvegarderDonneesUtilisateur();
    }
    // Note : si nativeBgWatcherId !== null (app empaquetée via Capacitor), le plugin
    // BackgroundGeolocation continue de tourner nativement, ce bloc ne s'applique pas.
});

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

// Ajoute au bilan calorique les pas du jour trackés par le GPS (uniquement les
// nouveaux pas depuis le dernier ajout, pour éviter les doublons si on clique
// plusieurs fois dans la journée).
function ajouterPasAuBilanCalorique() {
    const nouveauxPas = gpsTotalSteps - gpsStepsCountedInCalories;
    if (nouveauxPas <= 0) {
        alert("Aucun nouveau pas à ajouter depuis le dernier ajout. Démarre le suivi GPS pour en enregistrer davantage.");
        return;
    }
    const poids = parseFloat(document.getElementById('poids').value) || 75;
    // Estimation standard : ~0,00057 kcal par pas et par kg de poids corporel
    const kcal = Math.round(nouveauxPas * poids * 0.00057);
    const dureeEstimee = Math.max(1, Math.round(nouveauxPas / 100)); // ~100 pas/minute en moyenne

    journalCardio.push({ type: `🚶 Marche (${nouveauxPas.toLocaleString('fr-FR')} pas GPS)`, duree: dureeEstimee, kcal });
    gpsStepsCountedInCalories = gpsTotalSteps;
    renderJournalCardio();
}

function renderJournalCardio() {
    const tbody = document.getElementById('tbodyCardio');
    if (!tbody) return;
    tbody.innerHTML = '';
    if (journalCardio.length === 0) {
        tbody.innerHTML = `<tr><td colspan="4" style="text-align:center; color:#9a9a9a; padding:10px;">Aucune activité enregistrée aujourd'hui.</td></tr>`;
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

// =====================================================
// RECHERCHE FLOUE D'ALIMENTS (base Open Food Facts, en direct)
// =====================================================
let foodSearchDebounceTimer = null;
let foodSearchCache = new Map(); // query -> résultats (évite de re-fetcher la même recherche)
let foodSearchResultsData = [];   // derniers résultats affichés (pour le clic)
let foodSelectedPer100 = null;    // {cal, prot, carbs, fat} pour 100g du produit sélectionné

function onFoodSearchInput() {
    const query = document.getElementById('foodSearchInput').value.trim();
    const statusEl = document.getElementById('foodSearchStatus');
    const resultsEl = document.getElementById('foodSearchResults');
    clearTimeout(foodSearchDebounceTimer);

    if (query.length < 2) {
        resultsEl.classList.remove('visible');
        statusEl.innerText = '';
        return;
    }
    statusEl.innerText = 'Recherche…';
    // Débounce (500ms) pour ne pas spammer l'API à chaque frappe
    foodSearchDebounceTimer = setTimeout(() => rechercherAliments(query), 500);
}

async function rechercherAliments(query) {
    const statusEl = document.getElementById('foodSearchStatus');
    const resultsEl = document.getElementById('foodSearchResults');

    if (foodSearchCache.has(query)) {
        afficherResultatsAliments(foodSearchCache.get(query));
        return;
    }

    let hits = [];
    try {
        // Moteur de recherche principal (Search-a-licious)
        const res = await fetch(`https://search.openfoodfacts.org/search?q=${encodeURIComponent(query)}&langs=fr,en&page_size=8&fields=code,product_name,product_name_fr,brands,nutriments`);
        if (res.ok) {
            const data = await res.json();
            hits = data.hits || [];
        }
    } catch (e) {
        console.warn('Recherche Open Food Facts (principale) indisponible :', e);
    }

    if (hits.length === 0) {
        try {
            // Repli sur l'ancien moteur de recherche si le premier échoue/est vide
            const res2 = await fetch(`https://world.openfoodfacts.org/cgi/search.pl?search_terms=${encodeURIComponent(query)}&search_simple=1&action=process&json=1&page_size=8`);
            if (res2.ok) {
                const data2 = await res2.json();
                hits = data2.products || [];
            }
        } catch (e2) {
            console.warn('Recherche Open Food Facts (repli) indisponible :', e2);
        }
    }

    if (hits.length === 0) {
        statusEl.innerText = "Aucun résultat, ou recherche indisponible (vérifie ta connexion). Tu peux saisir les valeurs manuellement ci-dessous.";
        resultsEl.classList.remove('visible');
        return;
    }

    foodSearchCache.set(query, hits);
    afficherResultatsAliments(hits);
}

function afficherResultatsAliments(hits) {
    foodSearchResultsData = hits;
    const resultsEl = document.getElementById('foodSearchResults');
    const statusEl = document.getElementById('foodSearchStatus');
    statusEl.innerText = `${hits.length} résultat(s) — source : Open Food Facts (base communautaire, vérifie l'étiquette si besoin)`;

    resultsEl.innerHTML = hits.map((p, idx) => {
        const nom = p.product_name_fr || p.product_name || 'Produit sans nom';
        const marque = p.brands ? escapeHtml(p.brands.split(',')[0]) : '';
        const n = extraireNutriments(p);
        const kcalTxt = n ? `${Math.round(n.cal)} kcal/100g` : '';
        return `
            <div class="food-search-result-item" onclick="selectionnerAlimentTrouve(${idx})">
                <div>
                    <div class="food-search-result-name">${escapeHtml(nom)}</div>
                    ${marque ? `<div class="food-search-result-brand">${marque}</div>` : ''}
                </div>
                <div class="food-search-result-kcal">${kcalTxt}</div>
            </div>
        `;
    }).join('');
    resultsEl.classList.add('visible');
}

// Extrait cal/prot/glucides/lipides pour 100g depuis un objet produit Open Food Facts,
// en gérant les variantes de noms de champs selon l'endpoint utilisé.
function extraireNutriments(p) {
    const n = p.nutriments;
    if (!n) return null;
    const cal = n['energy-kcal_100g'] ?? (n['energy_100g'] ? n['energy_100g'] / 4.184 : null);
    if (cal === null || cal === undefined) return null;
    return {
        cal: cal,
        prot: n['proteins_100g'] || 0,
        carbs: n['carbohydrates_100g'] || 0,
        fat: n['fat_100g'] || 0
    };
}

async function selectionnerAlimentTrouve(idx) {
    const p = foodSearchResultsData[idx];
    if (!p) return;
    const statusEl = document.getElementById('foodSearchStatus');
    let n = extraireNutriments(p);

    // Si les valeurs nutritionnelles ne sont pas incluses dans le résultat de recherche,
    // on va les chercher précisément via la fiche produit complète (par code-barres).
    if (!n && p.code) {
        statusEl.innerText = 'Chargement des valeurs nutritionnelles…';
        try {
            const res = await fetch(`https://world.openfoodfacts.org/api/v2/product/${p.code}.json?fields=product_name,nutriments`);
            const data = await res.json();
            if (data.product) n = extraireNutriments(data.product);
        } catch (e) {
            console.warn('Erreur chargement fiche produit :', e);
        }
    }

    if (!n) {
        statusEl.innerText = "Valeurs nutritionnelles indisponibles pour ce produit. Saisis-les manuellement ci-dessous.";
        return;
    }

    foodSelectedPer100 = n;
    const nom = p.product_name_fr || p.product_name || 'Aliment';
    document.getElementById('food-nom').value = nom;
    document.getElementById('foodPortionGroup').style.display = 'block';
    document.getElementById('food-portion-g').value = 100;
    recalculerPortionAliment();

    document.getElementById('foodSearchResults').classList.remove('visible');
    document.getElementById('foodSearchInput').value = nom;
    statusEl.innerText = `✅ Valeurs pour 100g chargées — ajuste la portion ci-dessous si besoin.`;
}

// Recalcule les champs calories/macros en fonction de la portion (grammes) saisie,
// à partir des valeurs pour 100g du produit sélectionné.
function recalculerPortionAliment() {
    if (!foodSelectedPer100) return;
    const portion = parseFloat(document.getElementById('food-portion-g').value) || 0;
    const ratio = portion / 100;
    document.getElementById('food-cal').value = Math.round(foodSelectedPer100.cal * ratio);
    document.getElementById('food-prot').value = Math.round(foodSelectedPer100.prot * ratio * 10) / 10;
    document.getElementById('food-carbs').value = Math.round(foodSelectedPer100.carbs * ratio * 10) / 10;
    document.getElementById('food-fat').value = Math.round(foodSelectedPer100.fat * ratio * 10) / 10;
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
    document.getElementById('foodSearchInput').value = '';
    document.getElementById('foodPortionGroup').style.display = 'none';
    document.getElementById('foodSearchStatus').innerText = '';
    foodSelectedPer100 = null;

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
        tbody.innerHTML = `<tr><td colspan="6" style="text-align:center; color:#9a9a9a; padding:10px;">Aucun aliment ajouté aujourd'hui.</td></tr>`;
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
    if (gpsWatchId === null && nativeBgWatcherId === null) startGPSTracking();
    else stopGPSTracking();
}

// Détecte si l'app tourne dans une coquille Capacitor (APK/IPA natif)
// plutôt que dans un navigateur/PWA classique.
function isNativeApp() {
    return typeof window !== 'undefined' && window.Capacitor && typeof window.Capacitor.isNativePlatform === 'function' && window.Capacitor.isNativePlatform();
}

let nativeBgWatcherId = null;

async function startGPSTracking() {
    document.getElementById('gpsToggleBtn').innerText = '⏹ Arrêter le Suivi GPS';
    document.getElementById('gpsStatus').innerText = '📡 Statut : Recherche du signal GPS...';
    gpsLastPosition = null;
    gpsSessionStartTime = Date.now();
    gpsPathPoints = [];
    const summaryEl = document.getElementById('gpsSessionSummary');
    if (summaryEl) summaryEl.style.display = 'none';

    // --- App native (Capacitor) : plugin de géolocalisation en arrière-plan réel ---
    if (isNativeApp() && window.BackgroundGeolocation) {
        try {
            nativeBgWatcherId = await window.BackgroundGeolocation.addWatcher({
                backgroundTitle: 'Shred',
                backgroundMessage: 'Suivi de votre marche en cours...',
                requestPermissions: true,
                stale: false,
                distanceFilter: 5
            }, (location, error) => {
                if (error) { handleGPSError(error); return; }
                handleGPSUpdate({
                    coords: {
                        latitude: location.latitude,
                        longitude: location.longitude,
                        speed: location.speed,
                        accuracy: location.accuracy
                    },
                    timestamp: Date.now()
                });
            });
            document.getElementById('gpsStatus').innerText = '📡 Statut : Suivi natif actif (fonctionne aussi app fermée).';
            return;
        } catch (e) {
            console.error('Erreur BackgroundGeolocation :', e);
            document.getElementById('gpsStatus').innerText = '⚠️ Statut : Permission de localisation refusée ou plugin indisponible.';
            return;
        }
    }

    // --- Navigateur / PWA classique : API Web standard (premier plan uniquement) ---
    if (!navigator.geolocation) {
        alert("La géolocalisation n'est pas supportée par ce navigateur.");
        return;
    }

    gpsWatchId = navigator.geolocation.watchPosition(handleGPSUpdate, handleGPSError, {
        enableHighAccuracy: true,
        maximumAge: 1000,
        timeout: 15000
    });

    // Empêche l'écran de se verrouiller pendant le suivi (tant que l'app reste au premier plan)
    acquireGpsWakeLock();
}

async function stopGPSTracking() {
    if (isNativeApp() && nativeBgWatcherId !== null && window.BackgroundGeolocation) {
        try {
            await window.BackgroundGeolocation.removeWatcher({ id: nativeBgWatcherId });
        } catch (e) {
            console.warn('Erreur arrêt BackgroundGeolocation :', e);
        }
        nativeBgWatcherId = null;
    }
    if (gpsWatchId !== null) {
        navigator.geolocation.clearWatch(gpsWatchId);
        gpsWatchId = null;
    }
    releaseGpsWakeLock();
    document.getElementById('gpsToggleBtn').innerText = '▶️ Démarrer le Suivi GPS';
    document.getElementById('gpsStatus').innerText = '📡 Statut : Suivi arrêté.';
    gpsLastPosition = null;
    showGpsSessionSummary();
    gpsSessionStartTime = null;
    sauvegarderDonneesUtilisateur();
}

// Résumé de séance façon Strava : distance, durée, allure, pas
function showGpsSessionSummary() {
    const box = document.getElementById('gpsSessionSummary');
    if (!box || !gpsSessionStartTime) return;
    const elapsedSec = Math.floor((Date.now() - gpsSessionStartTime) / 1000);
    const km = gpsTotalDistance / 1000;
    const paceMinPerKm = km > 0.01 ? (elapsedSec / 60) / km : 0;
    const paceMin = Math.floor(paceMinPerKm);
    const paceSec = Math.round((paceMinPerKm - paceMin) * 60);

    document.getElementById('summaryDistance').innerText = `${km.toFixed(2)} km`;
    document.getElementById('summaryDuration').innerText = formatDuration(elapsedSec);
    document.getElementById('summaryPace').innerText = km > 0.01 ? `${paceMin}:${String(paceSec).padStart(2, '0')} /km` : '—';
    document.getElementById('summarySteps').innerText = gpsTotalSteps;
    box.style.display = 'block';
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
                const paceEl = document.getElementById('gpsPaceVal');
                if (paceEl && gpsSessionStartTime) {
                    const elapsedMin = (Date.now() - gpsSessionStartTime) / 60000;
                    const km = gpsTotalDistance / 1000;
                    if (km > 0.01) {
                        const pace = elapsedMin / km;
                        const pMin = Math.floor(pace);
                        const pSec = Math.round((pace - pMin) * 60);
                        paceEl.innerText = `${pMin}:${String(pSec).padStart(2, '0')} /km`;
                    }
                }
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

    // Sauvegarde périodique (toutes les ~10 mises à jour) pour ne rien perdre
    // si l'app est interrompue par le système pendant le suivi.
    gpsUpdatesSinceLastSave++;
    if (gpsUpdatesSinceLastSave >= 10) {
        gpsUpdatesSinceLastSave = 0;
        sauvegarderDonneesUtilisateur();
    }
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
    gpsStepsCountedInCalories = 0;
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
        tbody.innerHTML = `<tr><td colspan="7" style="text-align:center; color:#9a9a9a; padding:20px;">Aucun athlète ne correspond aux filtres sélectionnés.</td></tr>`;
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

let hostedGroups = {};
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

    // Identifiant unique et persistant lié à ce profil (généré une seule fois,
    // réutilisé à chaque connexion — sert aussi d'identifiant Communauté).
    let deviceSuffix = localStorage.getItem('shredP2PSuffix') || localStorage.getItem('nattyP2PSuffix');
    if (!deviceSuffix) {
        deviceSuffix = Math.random().toString(36).substring(2, 8);
    }
    localStorage.setItem('shredP2PSuffix', deviceSuffix);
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
        const idEl = document.getElementById('communityIdDisplay');
        if (idEl) idEl.innerText = id;
        registerSelfInDirectory();
        restaurerGroupesEtReconnecter();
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

function copierCodeGroupe(roomCode) {
    navigator.clipboard.writeText(roomCode).then(() => {
        const statusEl = document.getElementById('p2pStatus');
        if (!statusEl) return;
        const original = statusEl.innerText;
        statusEl.innerText = '✅ Code du groupe copié !';
        setTimeout(() => { statusEl.innerText = original; }, 1500);
    }).catch(() => alert(`Code du groupe : ${roomCode}`));
}

// Chaque athlète peut désormais héberger PLUSIEURS groupes en parallèle.
// Le code d'invitation encode l'hôte (votre identifiant unique) + un suffixe
// de salon, ce qui permet à un même hôte de gérer plusieurs groupes distincts.
function creerGroupe() {
    const nom = document.getElementById('newGroupName').value.trim();
    if (!nom) return alert('Donnez un nom à votre groupe.');
    if (!myPeer || !myPeerId) return alert('Connectez-vous au réseau avant de créer un groupe.');

    const roomCode = `${myPeerId}::${genId().substring(0, 5)}`;
    hostedGroups[roomCode] = {
        name: nom,
        roomCode,
        connections: {},
        members: [{ id: myPeerId, pseudo: myPseudoP2P }],
        messages: []
    };
    activeGroupCode = roomCode;
    document.getElementById('newGroupName').value = '';
    hostedGroups[roomCode].messages.push({ type: 'system', id: genId(), timestamp: Date.now(), text: `Groupe "${nom}" créé. Partagez le code ${roomCode} pour inviter des athlètes.` });
    sauvegarderGroupes();
    renderGroupList();
    renderActiveChat();
}

function rejoindreGroupe() {
    const code = document.getElementById('joinGroupCode').value.trim();
    if (!code) return alert('Entrez un code de groupe valide.');
    if (!myPeer) return alert('Connectez-vous au réseau avant de rejoindre un groupe.');
    const hostPeerId = code.includes('::') ? code.split('::')[0] : code;
    if (hostPeerId === myPeerId && !code.includes('::')) return alert('Vous ne pouvez pas rejoindre votre propre identifiant.');
    if (joinedGroups[code] || hostedGroups[code]) return alert('Vous êtes déjà dans ce groupe.');

    document.getElementById('joinGroupCode').value = '';
    connecterAuGroupeHote(hostPeerId, code);
}

// Établit (ou rétablit) la connexion à un groupe hébergé ailleurs. Utilisé à
// la fois pour un "Rejoindre" manuel et pour la reconnexion automatique au
// démarrage (silencieux = ne bloque pas l'UI ni n'affiche d'alerte d'erreur).
function connecterAuGroupeHote(hostPeerId, code, silencieux) {
    const statusEl = document.getElementById('p2pStatus');
    if (statusEl && !silencieux) statusEl.innerText = `🔄 Connexion au groupe ${code}...`;

    const conn = myPeer.connect(hostPeerId, {
        reliable: true,
        metadata: { type: 'group-join', roomCode: code, pseudo: myPseudoP2P }
    });

    conn.on('open', () => {
        const ancien = joinedGroups[code]; // conserve nom/messages déjà connus le temps que l'hôte renvoie le roster
        joinedGroups[code] = { name: (ancien && ancien.name) || '(en attente...)', hostId: hostPeerId, conn, members: (ancien && ancien.members) || [], messages: (ancien && ancien.messages) || [] };
        activeGroupCode = activeGroupCode || code;
        if (statusEl) statusEl.innerText = '🟢 Connecté au réseau P2P.';
        sauvegarderGroupes();
        renderGroupList();
        renderActiveChat();
    });

    conn.on('data', (data) => handleGroupData(code, data, conn, false));

    conn.on('close', () => {
        if (joinedGroups[code]) {
            joinedGroups[code].messages.push({ type: 'system', id: genId(), timestamp: Date.now(), text: "Connexion à l'hôte du groupe perdue." });
            sauvegarderGroupes();
            renderGroupList();
            if (activeGroupCode === code) renderActiveChat();
        }
    });

    conn.on('error', (err) => {
        console.error(err);
        if (!silencieux) {
            alert("Impossible de rejoindre ce groupe. Vérifiez le code et que l'hôte est bien connecté.");
            if (statusEl) statusEl.innerText = '🟢 Connecté au réseau P2P.';
        }
    });
}

// =====================================================
// PERSISTANCE DES GROUPES (corrige le bug des groupes qui disparaissaient)
// =====================================================
// hostedGroups/joinedGroups ne vivaient qu'en mémoire : au moindre rechargement
// de l'app, tout était perdu. On sauvegarde maintenant un instantané léger
// (sans les connexions live, non sérialisables) et on reconnecte automatiquement
// au démarrage.
function sauvegarderGroupes() {
    try {
        const snapshot = {
            hosted: Object.fromEntries(Object.entries(hostedGroups).map(([code, g]) => [code, {
                name: g.name, roomCode: g.roomCode, members: g.members, messages: g.messages
            }])),
            joined: Object.fromEntries(Object.entries(joinedGroups).map(([code, g]) => [code, {
                name: g.name, hostId: g.hostId, members: g.members, messages: g.messages
            }]))
        };
        localStorage.setItem('shred_groups', JSON.stringify(snapshot));
    } catch (e) {
        console.warn('Erreur sauvegarde des groupes :', e);
    }
}

function restaurerGroupesEtReconnecter() {
    let snapshot;
    try {
        snapshot = JSON.parse(localStorage.getItem('shred_groups') || 'null');
    } catch (e) { snapshot = null; }
    if (!snapshot) return;

    // Groupes qu'on héberge : on restaure le nom/historique, prêts à ré-accepter
    // les membres qui se reconnecteront de leur côté.
    Object.entries(snapshot.hosted || {}).forEach(([code, g]) => {
        hostedGroups[code] = { name: g.name, roomCode: g.roomCode, connections: {}, members: g.members || [], messages: g.messages || [] };
    });

    // Groupes rejoints ailleurs : on tente une reconnexion automatique et silencieuse.
    Object.entries(snapshot.joined || {}).forEach(([code, g]) => {
        joinedGroups[code] = { name: g.name, hostId: g.hostId, conn: null, members: g.members || [], messages: g.messages || [] };
        connecterAuGroupeHote(g.hostId, code, true);
    });

    renderGroupList();
    renderActiveChat();
}

function handleIncomingConnection(conn) {
    conn.on('open', () => {
        const meta = conn.metadata || {};
        const grp = meta.type === 'group-join' ? hostedGroups[meta.roomCode] : null;
        if (grp) {
            grp.connections[conn.peer] = conn;
            grp.members.push({ id: conn.peer, pseudo: meta.pseudo || 'Athlète' });
            registerMemberInDirectory(conn.peer, meta.pseudo || 'Athlète');

            conn.send({ type: 'roster', name: grp.name, members: grp.members, history: grp.messages });

            const sysMsg = { type: 'system', id: genId(), timestamp: Date.now(), text: `${meta.pseudo || 'Un athlète'} a rejoint le groupe.` };
            grp.messages.push(sysMsg);
            broadcastToGroup(grp, { type: 'system', text: sysMsg.text, members: grp.members }, conn.peer);

            sauvegarderGroupes();
            renderGroupList();
            if (activeGroupCode === grp.roomCode) renderActiveChat();
        } else {
            conn.close();
        }
    });

    conn.on('data', (data) => {
        const grp = findHostedGroupByPeer(conn.peer);
        if (grp) handleGroupData(grp.roomCode, data, conn, true);
    });

    conn.on('close', () => {
        const grp = findHostedGroupByPeer(conn.peer);
        if (grp) {
            const member = grp.members.find(m => m.id === conn.peer);
            delete grp.connections[conn.peer];
            grp.members = grp.members.filter(m => m.id !== conn.peer);
            if (member) {
                const sysMsg = { type: 'system', id: genId(), timestamp: Date.now(), text: `${member.pseudo} a quitté le groupe.` };
                grp.messages.push(sysMsg);
                broadcastToGroup(grp, { type: 'system', text: sysMsg.text, members: grp.members });
            }
            sauvegarderGroupes();
            renderGroupList();
            if (activeGroupCode === grp.roomCode) renderActiveChat();
        }
    });
}

function findHostedGroupByPeer(peerId) {
    return Object.values(hostedGroups).find(g => g.connections[peerId]) || null;
}

function handleGroupData(groupCode, data, conn, isHost) {
    if (isHost) {
        const grp = hostedGroups[groupCode];
        if (!grp) return;
        if (data.type === 'chat') {
            grp.messages.push(data);
            broadcastToGroup(grp, data, conn.peer);
            notifierNouveauMessageSiBesoin(data, grp.roomCode);
            sauvegarderGroupes();
            renderGroupList();
            if (activeGroupCode === grp.roomCode) renderActiveChat();
        }
        return;
    }

    const grp = joinedGroups[groupCode];
    if (!grp) return;

    if (data.type === 'roster') {
        grp.name = data.name;
        grp.members = data.members;
        grp.messages = data.history || [];
        sauvegarderGroupes();
        renderGroupList();
        if (activeGroupCode === groupCode) renderActiveChat();
    } else if (data.type === 'system') {
        grp.messages.push({ type: 'system', id: genId(), timestamp: Date.now(), text: data.text });
        if (data.members) grp.members = data.members;
        sauvegarderGroupes();
        renderGroupList();
        if (activeGroupCode === groupCode) renderActiveChat();
    } else if (data.type === 'chat') {
        grp.messages.push(data);
        notifierNouveauMessageSiBesoin(data, groupCode);
        sauvegarderGroupes();
        renderGroupList();
        if (activeGroupCode === groupCode) renderActiveChat();
    }
}

function broadcastToGroup(group, data, excludePeerId) {
    Object.entries(group.connections).forEach(([peerId, conn]) => {
        if (peerId !== excludePeerId && conn.open) conn.send(data);
    });
}

// =====================================================
// NOTIFICATIONS LOCALES (appel entrant / message reçu)
// =====================================================
// Fonctionnent tant que le processus de l'app tourne (premier plan ou récent
// arrière-plan) — comme pour le GPS, une vraie notification "app totalement
// fermée" nécessiterait un vrai serveur de push (FCM), absent ici puisque
// tout le réseau social/chat est en pair-à-pair sans serveur central.
async function initLocalNotificationsNative() {
    if (isNativeApp() && window.Capacitor.Plugins.LocalNotifications) {
        try { await window.Capacitor.Plugins.LocalNotifications.requestPermissions(); }
        catch (e) { console.warn('Permission notifications locales refusée/indisponible :', e); }
    }
}

async function envoyerNotificationLocale(titre, corps) {
    if (!(isNativeApp() && window.Capacitor.Plugins.LocalNotifications)) return;
    try {
        await window.Capacitor.Plugins.LocalNotifications.schedule({
            notifications: [{
                title: titre,
                body: corps,
                id: Math.floor(Math.random() * 1000000),
                schedule: { at: new Date(Date.now() + 200) }
            }]
        });
    } catch (e) { console.warn('Envoi notification locale échoué :', e); }
}

// Notifie seulement si on n'est pas déjà en train de regarder cette conversation
// à l'écran (évite les notifications redondantes pendant une discussion active).
function notifierNouveauMessageSiBesoin(data, groupCode) {
    if (!data || data.pseudo === myPseudoP2P) return;
    const regardeDejaCetteConv = (document.visibilityState === 'visible') && (activeGroupCode === groupCode)
        && document.getElementById('communityTab') && document.getElementById('communityTab').classList.contains('active');
    if (regardeDejaCetteConv) return;
    const apercu = data.kind === 'text' ? data.text : (data.kind === 'image' ? '📷 Photo' : '🎬 Vidéo');
    envoyerNotificationLocale(`💬 ${data.pseudo || 'Quelqu\'un'}`, apercu || 'Nouveau message');
}

function getActiveGroupObj() {
    if (hostedGroups[activeGroupCode]) return hostedGroups[activeGroupCode];
    if (joinedGroups[activeGroupCode]) return joinedGroups[activeGroupCode];
    return null;
}

function sendGroupMessage(msg) {
    if (hostedGroups[activeGroupCode]) {
        const grp = hostedGroups[activeGroupCode];
        grp.messages.push(msg);
        broadcastToGroup(grp, msg);
        renderActiveChat();
        renderGroupList();
    } else if (joinedGroups[activeGroupCode]) {
        const grp = joinedGroups[activeGroupCode];
        grp.messages.push(msg);
        if (grp.conn.open) grp.conn.send(msg);
        renderActiveChat();
        renderGroupList();
    }
    sauvegarderGroupes();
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
    Object.values(hostedGroups).forEach(g => allGroups.push({ code: g.roomCode, name: g.name, members: g.members, isHost: true }));
    Object.entries(joinedGroups).forEach(([code, g]) => allGroups.push({ code, name: g.name, members: g.members, isHost: false }));

    if (allGroups.length === 0) {
        list.innerHTML = `<div style="text-align:center; color:#9a9a9a; padding:15px; font-size:0.85rem;">Aucun groupe. Créez-en un ou rejoignez-en un avec un code.</div>`;
        return;
    }

    allGroups.forEach(g => {
        const div = document.createElement('div');
        div.className = 'group-item' + (activeGroupCode === g.code ? ' active' : '');
        div.onclick = (e) => { if (e.target.closest('.copy-id-btn')) return; activeGroupCode = g.code; renderGroupList(); renderActiveChat(); };
        div.innerHTML = `
            <div class="group-item-name">${g.isHost ? '👑 ' : ''}${escapeHtml(g.name)}</div>
            <div class="group-item-meta">${g.members.length} membre(s) ${g.isHost ? `<button class="copy-id-btn" onclick="copierCodeGroupe('${g.code}')" title="Copier le code d'invitation">📋</button>` : ''}</div>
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

// Contrainte vidéo réaliste : 720p visée / 1080p max, 30 img/s.
// (Pas de 4K/60fps en P2P mobile : aucune connexion pair-à-pair mobile ne
// tiendrait ce débit correctement, même les grosses apps type Zoom plafonnent bien plus bas.)
const VIDEO_CALL_CONSTRAINTS = { width: { ideal: 1280, max: 1920 }, height: { ideal: 720, max: 1080 }, frameRate: { ideal: 30, max: 30 } };

function appelerMembre(peerId, pseudo, withVideo) {
    if (activeCall) return alert('Vous êtes déjà en appel.');

    navigator.mediaDevices.getUserMedia({ audio: true, video: withVideo ? VIDEO_CALL_CONSTRAINTS : false })
        .then(stream => {
            const call = myPeer.call(peerId, stream, { metadata: { pseudo: myPseudoP2P, video: withVideo } });
            startCallUI(call, stream, pseudo, withVideo, true);
            jouerSonnerie('appel');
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
    jouerSonnerie('sonnerie');
    envoyerNotificationLocale(`📞 ${meta.pseudo || 'Quelqu\'un'}`, wantsVideo ? 'Appel vidéo entrant' : 'Appel audio entrant');
}

function accepterAppel() {
    if (!pendingIncomingCall) return;
    const pending = pendingIncomingCall;
    document.getElementById('incomingCallModal').style.display = 'none';
    arreterSonnerie();

    navigator.mediaDevices.getUserMedia({ audio: true, video: pending.wantsVideo ? VIDEO_CALL_CONSTRAINTS : false })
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
    arreterSonnerie();
    if (pendingIncomingCall) pendingIncomingCall.call.close();
    pendingIncomingCall = null;
    document.getElementById('incomingCallModal').style.display = 'none';
}

// =====================================================
// SONNERIE D'APPEL (générée, aucun fichier audio nécessaire)
// =====================================================
let sonnerieAudioCtx = null;
let sonnerieIntervalId = null;

function jouerSonnerie(type) {
    arreterSonnerie();
    try {
        sonnerieAudioCtx = new (window.AudioContext || window.webkitAudioContext)();
        const jouerBip = () => {
            if (!sonnerieAudioCtx) return;
            const osc = sonnerieAudioCtx.createOscillator();
            const gain = sonnerieAudioCtx.createGain();
            osc.type = 'sine';
            osc.frequency.value = type === 'sonnerie' ? 880 : 440; // aigu pour "on vous appelle", grave pour "ça sonne chez l'autre"
            gain.gain.setValueAtTime(0.0001, sonnerieAudioCtx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.25, sonnerieAudioCtx.currentTime + 0.05);
            gain.gain.exponentialRampToValueAtTime(0.0001, sonnerieAudioCtx.currentTime + 0.4);
            osc.connect(gain).connect(sonnerieAudioCtx.destination);
            osc.start();
            osc.stop(sonnerieAudioCtx.currentTime + 0.45);
        };
        jouerBip();
        sonnerieIntervalId = setInterval(jouerBip, 1500);
    } catch (e) {
        console.warn('Sonnerie indisponible :', e);
    }
}

function arreterSonnerie() {
    if (sonnerieIntervalId) { clearInterval(sonnerieIntervalId); sonnerieIntervalId = null; }
    if (sonnerieAudioCtx) { try { sonnerieAudioCtx.close(); } catch (e) {} sonnerieAudioCtx = null; }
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
    const screenBtn = document.getElementById('toggleScreenShareBtn');
    // Le partage d'écran remplace la piste vidéo existante : impossible sur un
    // appel audio-only (aucune piste vidéo négociée dans la connexion à remplacer).
    if (screenBtn) { screenBtn.style.display = withVideo ? 'inline-block' : 'none'; screenBtn.innerText = '🖥️'; }

    call.on('stream', remoteStream => {
        activeCall.remoteStream = remoteStream;
        document.getElementById('remoteCallVideo').srcObject = remoteStream;
        document.getElementById('callStatusText').innerText = 'Connecté';
        arreterSonnerie();
    });

    call.on('close', endCall);
    call.on('error', endCall);
}

function raccrocher() {
    if (activeCall && activeCall.call) activeCall.call.close();
    endCall();
}

function endCall() {
    arreterSonnerie();
    if (activeCall && activeCall.localStream) {
        activeCall.localStream.getTracks().forEach(t => t.stop());
    }
    if (activeCall && activeCall.screenStream) {
        activeCall.screenStream.getTracks().forEach(t => t.stop());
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

// Partage d'écran : remplace la piste vidéo envoyée à l'autre personne par
// l'écran (sans recréer la connexion), plafonné à 1080p/30fps pour rester
// fluide sur une connexion P2P mobile. Redémarre la caméra automatiquement à
// l'arrêt (bouton, ou via le bouton natif "Arrêter le partage" du navigateur).
async function toggleScreenShare() {
    if (!activeCall || !activeCall.call || !activeCall.call.peerConnection) return;
    const btn = document.getElementById('toggleScreenShareBtn');

    if (activeCall.screenStream) {
        arreterPartageEcran();
        return;
    }

    try {
        const screenStream = await navigator.mediaDevices.getDisplayMedia({
            video: { width: { ideal: 1920, max: 1920 }, height: { ideal: 1080, max: 1080 }, frameRate: { ideal: 30, max: 30 } },
            audio: false
        });
        const screenTrack = screenStream.getVideoTracks()[0];
        const sender = activeCall.call.peerConnection.getSenders().find(s => s.track && s.track.kind === 'video');
        if (sender) await sender.replaceTrack(screenTrack);

        document.getElementById('localCallVideo').srcObject = screenStream;
        activeCall.screenStream = screenStream;
        if (btn) btn.innerText = '🛑';

        // Si l'utilisateur arrête le partage depuis le bouton natif du navigateur/OS
        screenTrack.onended = () => arreterPartageEcran();
    } catch (e) {
        console.warn('Partage d\'écran annulé ou indisponible :', e);
    }
}

function arreterPartageEcran() {
    if (!activeCall || !activeCall.screenStream) return;
    activeCall.screenStream.getTracks().forEach(t => t.stop());
    activeCall.screenStream = null;

    const camTrack = activeCall.localStream.getVideoTracks()[0];
    const sender = activeCall.call.peerConnection && activeCall.call.peerConnection.getSenders().find(s => s.track === null || (s.track && s.track.kind === 'video'));
    if (sender && camTrack) sender.replaceTrack(camTrack);

    document.getElementById('localCallVideo').srcObject = activeCall.localStream;
    const btn = document.getElementById('toggleScreenShareBtn');
    if (btn) btn.innerText = '🖥️';
}

// =====================================================
// THÈMES D'ACCENT : deux cercles chromatiques indépendants
// (un pour chaque couleur d'accent utilisée dans toute l'interface)
// =====================================================
function hueToColor(hue) { return `hsl(${Math.round(((hue % 360) + 360) % 360)}, 90%, 58%)`; }

function pickWheelColor1(event) { applyHue1(angleFromWheelClick(event)); }
function pickWheelColor2(event) { applyHue2(angleFromWheelClick(event)); }

function angleFromWheelClick(event) {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = event.clientX - rect.left - rect.width / 2;
    const y = event.clientY - rect.top - rect.height / 2;
    const angle = Math.atan2(y, x) * 180 / Math.PI;
    return (angle + 90 + 360) % 360;
}

function applyHue1(hue) {
    const color = hueToColor(hue);
    document.documentElement.style.setProperty('--neon-blue', color);
    localStorage.setItem('theme_hue1', hue);
    const marker = document.getElementById('wheel1Marker');
    if (marker) positionWheelMarker(marker, hue);
    if (document.getElementById('radarChart')) renderRadarChart(Object.values(dernieresMoyennes));
}

function applyHue2(hue) {
    const color = hueToColor(hue);
    document.documentElement.style.setProperty('--neon-green', color);
    localStorage.setItem('theme_hue2', hue);
    const marker = document.getElementById('wheel2Marker');
    if (marker) positionWheelMarker(marker, hue);
    if (document.getElementById('radarChart')) renderRadarChart(Object.values(dernieresMoyennes));
}

function positionWheelMarker(marker, hue) {
    const rad = (hue - 90) * Math.PI / 180;
    const radius = 42; // % du rayon du disque
    marker.style.left = `${50 + radius * Math.cos(rad)}%`;
    marker.style.top = `${50 + radius * Math.sin(rad)}%`;
}

function initThemeWheels() {
    const hue1 = parseFloat(localStorage.getItem('theme_hue1'));
    const hue2 = parseFloat(localStorage.getItem('theme_hue2'));
    applyHue1(isNaN(hue1) ? 187 : hue1);   // ~ cyan par défaut, comme l'ancien --neon-blue
    applyHue2(isNaN(hue2) ? 160 : hue2);   // ~ vert printemps par défaut, comme l'ancien --neon-green
}

// =====================================================
// ACCUEIL : CONSEILS DÉFILANTS, NOUVEAUTÉS, TÂCHES DU JOUR
// =====================================================
const TIPS = {
    fr: [
        // Échauffement & technique
        "Échauffe-toi 10 minutes avant chaque séance pour réduire le risque de blessure.",
        "Priorise toujours la technique avant la charge : une bonne exécution légère bat une mauvaise exécution lourde.",
        "Fais 2-3 séries d'approche légères avant ta série la plus lourde pour préparer articulations et système nerveux.",
        "Filme-toi de temps en temps pendant tes séries : on voit souvent des défauts qu'on ne sent pas sur le coup.",
        "Contrôle la phase négative (descente) du mouvement autant que la montée : c'est là que se construit le muscle.",
        "Respire en expirant à l'effort (montée) et en inspirant à la descente pour stabiliser le tronc.",
        "Un échauffement articulaire (chevilles, hanches, épaules) avant la charge réduit les compensations.",
        "Ne saute jamais l'échauffement les jours de charges lourdes, même si tu es pressé.",
        "Travaille l'amplitude complète du mouvement plutôt que de tricher avec des reps partielles.",
        "Garde le dos neutre sur les mouvements de tirage/soulevé pour protéger ta colonne vertébrale.",

        // Force & hypertrophie
        "La progressivité de la charge prime sur l'intensité brute pour progresser durablement.",
        "Varie les angles de travail pour un développement musculaire plus complet.",
        "Le repos entre les séries influe sur l'objectif : force = repos long (2-4min), hypertrophie = repos moyen (60-90s).",
        "Ne change pas de programme toutes les semaines : laisse 4-6 semaines à un cycle pour porter ses fruits.",
        "Travaille aussi les mouvements unilatéraux pour corriger les déséquilibres gauche/droite.",
        "La dernière répétition d'une série doit être difficile mais techniquement propre, pas dégradée.",
        "N'oublie pas les exercices polyarticulaires (squat, soulevé de terre, développé) : ils recrutent le plus de muscles.",
        "Un volume d'entraînement régulier bat un volume énorme mais irrégulier sur le long terme.",
        "Renforce aussi les muscles stabilisateurs (mollets, avant-bras, gainage) souvent négligés.",
        "Change l'ordre des exercices de temps en temps pour ne pas toujours arriver fatigué sur les mêmes zones.",
        "La surcharge progressive peut se faire par plus de charge, plus de reps, ou plus de séries : varie le levier.",
        "Un deload (semaine allégée) toutes les 6-8 semaines aide à prévenir le surentraînement.",

        // Cardio, endurance & pas GPS
        "10 000 pas par jour reste un excellent repère, mais la régularité compte plus que le chiffre exact.",
        "Alterne les allures pendant tes sorties cardio (fractionné) pour progresser plus vite qu'à allure constante.",
        "Un cardio léger les jours de repos actif favorise la récupération sans ajouter de fatigue.",
        "La marche rapide après un repas aide à la digestion et stabilise la glycémie.",
        "Le suivi GPS ne compte les pas qu'entre 1,5 et 7 km/h : pense à garder ce rythme pour un comptage fiable.",
        "Prends l'habitude de marcher pendant tes appels téléphoniques : les pas s'accumulent sans y penser.",
        "Le cardio à basse intensité (marche, vélo tranquille) brûle proportionnellement plus de graisses.",
        "Ajoute une sortie longue et lente par semaine à ton cardio pour développer ton endurance de fond.",
        "Ne néglige pas l'échauffement avant un cardio intense : les tendons ont aussi besoin de préparation.",
        "Le rameur et le ski erg sollicitent le haut du corps : idéal pour varier si tu cours déjà beaucoup.",

        // Nutrition
        "Vise environ 1,6 à 2,2g de protéines par kg de poids de corps si ton objectif est la prise de muscle.",
        "Répartis tes apports en protéines sur la journée plutôt qu'en un seul gros repas.",
        "Les glucides autour de l'entraînement (avant/après) optimisent l'énergie et la récupération.",
        "Ne diabolise pas les graisses : elles sont essentielles à la production hormonale, vise 20-30% des calories.",
        "Un déficit calorique trop agressif ralentit ton métabolisme et fait fondre du muscle, pas que du gras.",
        "Privilégie les aliments peu transformés 80% du temps, et savoure les 20% restants sans culpabiliser.",
        "Les fibres (légumes, légumineuses, céréales complètes) améliorent satiété et digestion.",
        "Manger lentement et sans écran aide à mieux percevoir la satiété.",
        "Un excédent calorique léger (+10-15%) suffit pour prendre du muscle sans trop de gras.",
        "Prépare tes repas à l'avance les jours chargés : c'est le meilleur rempart contre le grignotage.",
        "Les fruits entiers sont préférables aux jus : plus de fibres, moins de pic de glycémie.",
        "Une collation protéinée avant de dormir peut soutenir la récupération musculaire nocturne.",
        "Le sel n'est pas l'ennemi en soi : adapte tes apports à ta transpiration et ton activité.",
        "Pense micronutriments (fer, magnésium, vitamine D) : ils sont aussi importants que les macros.",
        "La régularité de tes apports caloriques semaine après semaine compte plus qu'un repas parfait isolé.",

        // Hydratation
        "L'hydratation influence directement tes performances : bois régulièrement dans la journée.",
        "Bois un grand verre d'eau au réveil pour compenser la déshydratation nocturne.",
        "La couleur de tes urines est un bon indicateur : jaune pâle = bien hydraté, foncé = bois davantage.",
        "En cas d'entraînement intense et prolongé, pense aux électrolytes en plus de l'eau.",
        "La sensation de faim est parfois de la soif déguisée : bois un verre d'eau avant de grignoter par réflexe.",
        "Bois un peu avant, pendant et après l'effort plutôt qu'une grande quantité d'un coup.",
        "Le café et le thé comptent aussi dans ton hydratation totale, contrairement à une idée reçue.",
        "Garde une bouteille d'eau visible sur ton bureau : on boit plus quand c'est à portée de main.",

        // Récupération & sommeil
        "Un sommeil de 7 à 9h est aussi important que l'entraînement pour la récupération.",
        "Une routine de coucher régulière améliore la qualité du sommeil plus que sa durée seule.",
        "Évite les écrans 30-60 minutes avant de dormir pour faciliter l'endormissement.",
        "Les jours de repos complet sont productifs : c'est là que le muscle se répare et se renforce.",
        "Les étirements légers ou le yoga doux les jours off favorisent la récupération active.",
        "Un bain chaud ou une douche froide en fin de séance peuvent aider selon tes préférences personnelles.",
        "Écoute les signaux de fatigue excessive : baisse de perf, irritabilité, sommeil perturbé = besoin de repos.",
        "La récupération n'est pas une perte de temps, c'est une partie de l'entraînement à part entière.",
        "Une sieste courte (20 min) en journée peut compenser une nuit un peu courte.",
        "Masser ou utiliser un rouleau de mobilité sur les zones tendues aide à réduire les courbatures.",

        // Mental, régularité & motivation
        "Note tes performances : ce qui est mesuré est plus facile à progresser.",
        "La régularité sur des mois bat l'intensité sur quelques semaines.",
        "Fixe-toi des objectifs de processus (ex : 3 séances/semaine) plutôt que seulement des objectifs de résultat.",
        "Célèbre les petites victoires : elles construisent la motivation sur le long terme.",
        "Une mauvaise séance ne défait pas des semaines de travail : reste concentré sur la moyenne, pas l'instant.",
        "Prépare tes affaires de sport la veille pour réduire les excuses du matin.",
        "Trouve un partenaire d'entraînement ou un groupe : la responsabilité sociale aide à tenir sur la durée.",
        "Varie tes objectifs (force, look, santé, performance) pour garder la motivation intacte dans la durée.",
        "Accepte les semaines plus faibles : la vie professionnelle et personnelle influence forcément l'énergie.",
        "Visualise ta séance avant de la commencer : ça améliore la concentration et la qualité d'exécution.",
        "Le calendrier de régularité de l'app est fait pour repérer les tendances, pas pour culpabiliser un jour raté.",
        "Un objectif écrit noir sur blanc a statistiquement plus de chances d'être atteint qu'un objectif juste pensé.",

        // Prévention des blessures & mobilité
        "Ne repousse jamais une douleur articulaire vive : elle est différente d'une simple courbature musculaire.",
        "Travaille ta mobilité de hanches et de chevilles : elles limitent souvent la profondeur du squat.",
        "Renforce la coiffe des rotateurs si tu fais beaucoup de développé/tirage pour protéger tes épaules.",
        "Augmente les charges progressivement : plus de 10% par semaine augmente le risque de blessure.",
        "Un gainage solide protège le bas du dos sur tous les mouvements debout chargés.",
        "N'ignore jamais une asymétrie de force marquée entre les deux côtés du corps sur la durée.",
        "Les étirements dynamiques avant, statiques après : c'est l'ordre le plus sûr pour la performance et la sécurité.",
        "Un échauffement spécifique au mouvement (ex : squats à vide) prépare mieux qu'un échauffement générique.",
        "Écoute la fatigue accumulée sur plusieurs séances : c'est souvent elle, pas une seule séance, qui blesse.",
        "Adapte ta technique aux exercices selon ta morphologie (longueur de fémurs, mobilité) plutôt qu'un modèle unique.",

        // Suivi & mesure de progrès
        "Pèse-toi toujours dans les mêmes conditions (à jeun, le matin) pour des données comparables.",
        "Le poids sur la balance fluctue avec l'eau et la digestion : regarde la tendance sur 2-3 semaines, pas un jour isolé.",
        "Les photos de progression sont souvent plus parlantes que le chiffre de la balance.",
        "Un tour de taille stable ou en baisse est un bon signe même si le poids stagne (recomposition corporelle).",
        "Note tes records personnels dans l'app : ils sont la preuve concrète de tes progrès sur les jours de doute.",
        "Compare-toi à toi-même d'il y a 3 mois, pas aux autres : chaque parcours est différent.",
        "Le pentagone de compétences aide à repérer les points faibles à travailler en priorité.",
        "Exporte ton bilan régulièrement : relire ses progrès passés est un excellent boost de motivation.",

        // Explosion, vitesse & plyométrie
        "Les mouvements explosifs (sauts, lancers) se travaillent frais, jamais en fin de séance fatiguée.",
        "Priorise la qualité sur la quantité pour la pliométrie : quelques sauts bien exécutés valent mieux que beaucoup de sauts fatigués.",
        "Un bon amorti à la réception est aussi important que la puissance du saut lui-même pour éviter les blessures.",
        "Le travail de vitesse pure demande une récupération complète entre les répétitions (walk-back, pas jogging).",
        "Renforce les mollets et les tendons d'Achille avant d'intensifier le travail pliométrique.",
        "La vitesse de départ (accélération) se travaille différemment de la vitesse de pointe (sprint lancé) : varie les distances.",
        "Un sol adapté (piste, herbe) réduit l'impact articulaire du travail explosif répété.",
        "La force maximale soutient l'explosivité : un bon programme allie les deux plutôt que de les opposer."
    ],
    en: [
        // Warm-up & technique
        "Warm up for 10 minutes before every session to reduce injury risk.",
        "Always prioritize technique over load: good light form beats bad heavy form.",
        "Do 2-3 light warm-up sets before your heaviest set to prep joints and nervous system.",
        "Film yourself occasionally during sets: you'll often spot flaws you can't feel in the moment.",
        "Control the negative (lowering) phase as much as the lift itself: that's where muscle is built.",
        "Exhale on effort (lifting) and inhale on the way down to stabilize your core.",
        "A joint warm-up (ankles, hips, shoulders) before loading reduces compensations.",
        "Never skip the warm-up on heavy-load days, even when short on time.",
        "Train full range of motion rather than cheating with partial reps.",
        "Keep a neutral spine on pulling/deadlifting movements to protect your back.",

        // Strength & hypertrophy
        "Progressive overload beats raw intensity for long-term gains.",
        "Vary your training angles for more complete muscle development.",
        "Rest between sets depends on your goal: strength = long rest (2-4min), hypertrophy = medium rest (60-90s).",
        "Don't switch programs every week: give a cycle 4-6 weeks to pay off.",
        "Train unilateral movements too, to correct left/right imbalances.",
        "The last rep of a set should be hard but technically clean, not sloppy.",
        "Don't neglect compound lifts (squat, deadlift, bench press): they recruit the most muscle.",
        "Consistent training volume beats a huge but irregular volume long-term.",
        "Strengthen stabilizer muscles too (calves, forearms, core), often neglected.",
        "Change exercise order occasionally so you don't always hit the same muscles tired.",
        "Progressive overload can come from more load, more reps, or more sets: vary the lever.",
        "A deload (lighter week) every 6-8 weeks helps prevent overtraining.",

        // Cardio, endurance & GPS steps
        "10,000 steps a day is a great benchmark, but consistency matters more than the exact number.",
        "Alternate paces during cardio sessions (intervals) to progress faster than at a steady pace.",
        "Light cardio on active recovery days boosts recovery without adding fatigue.",
        "A brisk walk after a meal aids digestion and stabilizes blood sugar.",
        "GPS tracking only counts steps between 1.5 and 7 km/h: keep that pace for reliable counting.",
        "Get in the habit of walking during phone calls: steps add up without you noticing.",
        "Low-intensity cardio (walking, easy cycling) burns proportionally more fat.",
        "Add one long, slow session a week to your cardio to build your aerobic base.",
        "Don't skip the warm-up before intense cardio: tendons need preparation too.",
        "Rowing and the ski erg work the upper body: great for variety if you already run a lot.",

        // Nutrition
        "Aim for about 1.6 to 2.2g of protein per kg of bodyweight if your goal is muscle gain.",
        "Spread your protein intake across the day rather than one big meal.",
        "Carbs around training (before/after) optimize energy and recovery.",
        "Don't demonize fats: they're essential for hormone production, aim for 20-30% of calories.",
        "Too aggressive a calorie deficit slows your metabolism and melts muscle, not just fat.",
        "Favor minimally processed foods 80% of the time, and enjoy the other 20% guilt-free.",
        "Fiber (vegetables, legumes, whole grains) improves satiety and digestion.",
        "Eating slowly and screen-free helps you better notice fullness.",
        "A light calorie surplus (+10-15%) is enough to build muscle without excess fat.",
        "Prep meals ahead on busy days: it's the best defense against impulsive snacking.",
        "Whole fruits are better than juice: more fiber, less of a blood sugar spike.",
        "A protein snack before bed can support overnight muscle recovery.",
        "Salt isn't the enemy by itself: adjust intake to your sweat rate and activity level.",
        "Think micronutrients too (iron, magnesium, vitamin D): they matter as much as macros.",
        "Consistency in calorie intake week after week matters more than one perfect isolated meal.",

        // Hydration
        "Hydration directly affects performance: drink water regularly throughout the day.",
        "Drink a big glass of water on waking to offset overnight dehydration.",
        "Urine color is a good indicator: pale yellow = well hydrated, dark = drink more.",
        "For intense, prolonged training, think electrolytes in addition to water.",
        "Hunger is sometimes disguised thirst: drink a glass of water before reflexively snacking.",
        "Sip before, during, and after effort rather than chugging a large amount at once.",
        "Coffee and tea count toward total hydration too, contrary to popular belief.",
        "Keep a water bottle visible on your desk: you drink more when it's within reach.",

        // Recovery & sleep
        "7-9 hours of sleep matters as much as training for recovery.",
        "A consistent bedtime routine improves sleep quality more than duration alone.",
        "Avoid screens 30-60 minutes before bed to fall asleep more easily.",
        "Full rest days are productive: that's when muscle repairs and grows stronger.",
        "Light stretching or gentle yoga on off days supports active recovery.",
        "A hot bath or cold shower after a session can help, depending on personal preference.",
        "Watch for signs of excess fatigue: performance drop, irritability, disrupted sleep = need for rest.",
        "Recovery isn't wasted time, it's a full part of training in its own right.",
        "A short nap (20 min) during the day can offset a slightly short night.",
        "Massaging or foam rolling tight areas helps reduce soreness.",

        // Mindset, consistency & motivation
        "Track your performances: what gets measured gets improved.",
        "Consistency over months beats intensity over a few weeks.",
        "Set process goals (e.g., 3 sessions/week) rather than only outcome goals.",
        "Celebrate small wins: they build long-term motivation.",
        "One bad session doesn't undo weeks of work: focus on the average, not the moment.",
        "Lay out your workout gear the night before to cut down on morning excuses.",
        "Find a training partner or a group: social accountability helps you stick with it.",
        "Vary your goals (strength, looks, health, performance) to keep motivation alive long-term.",
        "Accept weaker weeks: work and personal life will inevitably affect your energy.",
        "Visualize your session before starting it: it improves focus and execution quality.",
        "The app's consistency calendar is meant to spot trends, not to guilt-trip you over one missed day.",
        "A goal written down statistically has better odds of being reached than one just thought about.",

        // Injury prevention & mobility
        "Never push through a sharp joint pain: it's different from ordinary muscle soreness.",
        "Work on hip and ankle mobility: they often limit squat depth.",
        "Strengthen the rotator cuff if you do a lot of pressing/pulling to protect your shoulders.",
        "Increase loads gradually: more than 10% per week raises injury risk.",
        "Solid core bracing protects the lower back on all loaded standing movements.",
        "Never ignore a marked strength asymmetry between the two sides of your body over time.",
        "Dynamic stretches before, static ones after: the safest order for performance and safety.",
        "A movement-specific warm-up (e.g., bodyweight squats) prepares better than a generic one.",
        "Watch for fatigue built up over several sessions: it's often that, not one single session, that causes injury.",
        "Adapt your technique to your body proportions (femur length, mobility) rather than a one-size-fits-all model.",

        // Progress tracking
        "Weigh yourself under the same conditions (fasted, in the morning) for comparable data.",
        "Scale weight fluctuates with water and digestion: watch the 2-3 week trend, not a single day.",
        "Progress photos are often more telling than the number on the scale.",
        "A stable or shrinking waistline is a good sign even if weight stalls (body recomposition).",
        "Log your personal records in the app: they're concrete proof of progress on doubtful days.",
        "Compare yourself to who you were 3 months ago, not to others: everyone's journey differs.",
        "The skill pentagon helps spot weak points to prioritize.",
        "Export your report regularly: reviewing past progress is a great motivation boost.",

        // Explosiveness, speed & plyometrics
        "Explosive movements (jumps, throws) should be trained fresh, never at the end of a tired session.",
        "Prioritize quality over quantity for plyometrics: a few well-executed jumps beat many tired ones.",
        "Good landing mechanics matter as much as jump power itself to avoid injury.",
        "Pure speed work needs full recovery between reps (walk back, not jogging).",
        "Strengthen calves and Achilles tendons before ramping up plyometric work.",
        "Starting speed (acceleration) trains differently from top speed (flying sprint): vary the distances.",
        "Proper ground surface (track, grass) reduces joint impact from repeated explosive work.",
        "Maximal strength underpins explosiveness: a good program builds both rather than picking one."
    ],
    es: [
        // Calentamiento y técnica
        "Calienta 10 minutos antes de cada sesión para reducir el riesgo de lesión.",
        "Prioriza siempre la técnica sobre la carga: una buena ejecución ligera vence a una mala ejecución pesada.",
        "Haz 2-3 series de aproximación ligeras antes de tu serie más pesada para preparar articulaciones y sistema nervioso.",
        "Grábate de vez en cuando durante tus series: a menudo se ven fallos que no se sienten en el momento.",
        "Controla la fase negativa (bajada) tanto como la subida: ahí es donde se construye el músculo.",
        "Exhala en el esfuerzo (subida) e inhala en la bajada para estabilizar el tronco.",
        "Un calentamiento articular (tobillos, caderas, hombros) antes de cargar reduce las compensaciones.",
        "Nunca te saltes el calentamiento en días de cargas pesadas, aunque tengas prisa.",
        "Trabaja el rango de movimiento completo en vez de hacer trampa con repeticiones parciales.",
        "Mantén la espalda neutra en los movimientos de tirón/peso muerto para proteger tu columna.",

        // Fuerza e hipertrofia
        "La progresión de la carga es más importante que la intensidad bruta para progresar de forma duradera.",
        "Varía los ángulos de trabajo para un desarrollo muscular más completo.",
        "El descanso entre series depende del objetivo: fuerza = descanso largo (2-4min), hipertrofia = descanso medio (60-90s).",
        "No cambies de programa cada semana: dale 4-6 semanas a un ciclo para dar sus frutos.",
        "Trabaja también los movimientos unilaterales para corregir desequilibrios izquierda/derecha.",
        "La última repetición de una serie debe ser difícil pero técnicamente limpia, no degradada.",
        "No olvides los ejercicios poliarticulares (sentadilla, peso muerto, press): reclutan más músculo.",
        "Un volumen de entrenamiento constante vence a un volumen enorme pero irregular a largo plazo.",
        "Refuerza también los músculos estabilizadores (gemelos, antebrazos, core), a menudo descuidados.",
        "Cambia el orden de los ejercicios de vez en cuando para no llegar siempre cansado a las mismas zonas.",
        "La sobrecarga progresiva puede lograrse con más carga, más repeticiones o más series: varía la palanca.",
        "Una descarga (semana ligera) cada 6-8 semanas ayuda a prevenir el sobreentrenamiento.",

        // Cardio, resistencia y pasos GPS
        "10.000 pasos al día sigue siendo una buena referencia, pero la constancia importa más que la cifra exacta.",
        "Alterna ritmos durante tus sesiones de cardio (interválico) para progresar más rápido que a ritmo constante.",
        "Un cardio ligero los días de descanso activo favorece la recuperación sin añadir fatiga.",
        "Caminar rápido después de comer ayuda a la digestión y estabiliza la glucemia.",
        "El seguimiento GPS solo cuenta pasos entre 1,5 y 7 km/h: mantén ese ritmo para un conteo fiable.",
        "Acostúmbrate a caminar durante tus llamadas telefónicas: los pasos se acumulan sin darte cuenta.",
        "El cardio de baja intensidad (caminar, bici suave) quema proporcionalmente más grasa.",
        "Añade una salida larga y lenta a la semana para desarrollar tu resistencia de base.",
        "No descuides el calentamiento antes de un cardio intenso: los tendones también necesitan preparación.",
        "El remo y el ski erg trabajan la parte superior del cuerpo: ideal para variar si ya corres mucho.",

        // Nutrición
        "Apunta a unos 1,6 a 2,2g de proteína por kg de peso corporal si tu objetivo es ganar músculo.",
        "Reparte tu ingesta de proteína a lo largo del día en vez de en una sola comida grande.",
        "Los carbohidratos alrededor del entrenamiento (antes/después) optimizan la energía y la recuperación.",
        "No demonices las grasas: son esenciales para la producción hormonal, apunta al 20-30% de las calorías.",
        "Un déficit calórico demasiado agresivo ralentiza tu metabolismo y derrite músculo, no solo grasa.",
        "Prioriza alimentos poco procesados el 80% del tiempo, y disfruta el 20% restante sin culpa.",
        "La fibra (verduras, legumbres, cereales integrales) mejora la saciedad y la digestión.",
        "Comer despacio y sin pantallas ayuda a percibir mejor la saciedad.",
        "Un ligero superávit calórico (+10-15%) basta para ganar músculo sin demasiada grasa.",
        "Prepara tus comidas con antelación los días ocupados: es la mejor defensa contra los picoteos.",
        "La fruta entera es preferible a los zumos: más fibra, menos pico de glucemia.",
        "Un snack proteico antes de dormir puede apoyar la recuperación muscular nocturna.",
        "La sal no es el enemigo en sí: ajusta tu ingesta a tu sudoración y actividad.",
        "Piensa también en micronutrientes (hierro, magnesio, vitamina D): importan tanto como los macros.",
        "La constancia de tu ingesta calórica semana tras semana importa más que una comida perfecta aislada.",

        // Hidratación
        "La hidratación influye directamente en tu rendimiento: bebe agua regularmente durante el día.",
        "Bebe un buen vaso de agua al despertar para compensar la deshidratación nocturna.",
        "El color de tu orina es un buen indicador: amarillo pálido = bien hidratado, oscuro = bebe más.",
        "En entrenamientos intensos y prolongados, piensa en electrolitos además de agua.",
        "El hambre a veces es sed disfrazada: bebe un vaso de agua antes de picar por reflejo.",
        "Bebe un poco antes, durante y después del esfuerzo en vez de una gran cantidad de golpe.",
        "El café y el té también cuentan en tu hidratación total, al contrario de lo que se suele pensar.",
        "Mantén una botella de agua visible en tu escritorio: se bebe más cuando está a mano.",

        // Recuperación y sueño
        "Dormir de 7 a 9 horas es tan importante como entrenar para la recuperación.",
        "Una rutina de sueño regular mejora la calidad del descanso más que la duración por sí sola.",
        "Evita las pantallas 30-60 minutos antes de dormir para conciliar el sueño más fácilmente.",
        "Los días de descanso completo son productivos: ahí es cuando el músculo se repara y se fortalece.",
        "Los estiramientos suaves o el yoga ligero en días de descanso favorecen la recuperación activa.",
        "Un baño caliente o una ducha fría al final de la sesión pueden ayudar según tus preferencias.",
        "Escucha las señales de fatiga excesiva: bajón de rendimiento, irritabilidad, sueño alterado = necesitas descanso.",
        "La recuperación no es tiempo perdido, es una parte del entrenamiento por derecho propio.",
        "Una siesta corta (20 min) durante el día puede compensar una noche algo corta.",
        "Masajear o usar un rodillo de movilidad en zonas tensas ayuda a reducir las agujetas.",

        // Mentalidad, constancia y motivación
        "Anota tus resultados: lo que se mide es más fácil de mejorar.",
        "La constancia durante meses vence a la intensidad durante unas semanas.",
        "Fíjate objetivos de proceso (ej: 3 sesiones/semana) en vez de solo objetivos de resultado.",
        "Celebra las pequeñas victorias: construyen la motivación a largo plazo.",
        "Una mala sesión no deshace semanas de trabajo: concéntrate en el promedio, no en el momento.",
        "Prepara tu ropa de deporte la noche anterior para reducir las excusas matutinas.",
        "Busca un compañero de entrenamiento o un grupo: la responsabilidad social ayuda a mantener el ritmo.",
        "Varía tus objetivos (fuerza, estética, salud, rendimiento) para mantener la motivación intacta.",
        "Acepta las semanas más flojas: la vida laboral y personal siempre influye en la energía.",
        "Visualiza tu sesión antes de empezarla: mejora la concentración y la calidad de ejecución.",
        "El calendario de constancia de la app está para detectar tendencias, no para culpabilizarte por un día fallido.",
        "Un objetivo escrito tiene estadísticamente más probabilidades de cumplirse que uno solo pensado.",

        // Prevención de lesiones y movilidad
        "Nunca ignores un dolor articular agudo: es diferente de unas simples agujetas musculares.",
        "Trabaja la movilidad de caderas y tobillos: a menudo limitan la profundidad de la sentadilla.",
        "Refuerza el manguito rotador si haces mucho press/tirón para proteger tus hombros.",
        "Aumenta las cargas de forma gradual: más de un 10% semanal incrementa el riesgo de lesión.",
        "Un core sólido protege la zona lumbar en todos los movimientos de pie con carga.",
        "Nunca ignores una asimetría de fuerza marcada entre ambos lados del cuerpo con el tiempo.",
        "Estiramientos dinámicos antes, estáticos después: el orden más seguro para rendimiento y seguridad.",
        "Un calentamiento específico del movimiento (ej: sentadillas sin peso) prepara mejor que uno genérico.",
        "Presta atención a la fatiga acumulada en varias sesiones: suele ser ella, no una sola sesión, la que lesiona.",
        "Adapta tu técnica según tu morfología (longitud de fémures, movilidad) en vez de un modelo único.",

        // Seguimiento del progreso
        "Pésate siempre en las mismas condiciones (en ayunas, por la mañana) para datos comparables.",
        "El peso en la báscula fluctúa con el agua y la digestión: mira la tendencia de 2-3 semanas, no un día aislado.",
        "Las fotos de progreso suelen ser más reveladoras que la cifra de la báscula.",
        "Un contorno de cintura estable o en descenso es buena señal aunque el peso se estanque (recomposición corporal).",
        "Anota tus récords personales en la app: son la prueba concreta de tu progreso en los días de duda.",
        "Compárate contigo mismo de hace 3 meses, no con los demás: cada camino es diferente.",
        "El pentágono de habilidades ayuda a detectar los puntos débiles a priorizar.",
        "Exporta tu balance regularmente: repasar el progreso pasado es un gran impulso de motivación.",

        // Explosividad, velocidad y pliometría
        "Los movimientos explosivos (saltos, lanzamientos) se trabajan frescos, nunca al final de una sesión cansada.",
        "Prioriza la calidad sobre la cantidad en pliometría: pocos saltos bien ejecutados valen más que muchos saltos cansados.",
        "Una buena amortiguación en la recepción es tan importante como la potencia del salto para evitar lesiones.",
        "El trabajo de velocidad pura necesita recuperación completa entre repeticiones (vuelta caminando, no trotando).",
        "Refuerza los gemelos y tendones de Aquiles antes de intensificar el trabajo pliométrico.",
        "La velocidad de salida (aceleración) se trabaja diferente de la velocidad máxima (sprint lanzado): varía las distancias.",
        "Un suelo adecuado (pista, césped) reduce el impacto articular del trabajo explosivo repetido.",
        "La fuerza máxima sostiene la explosividad: un buen programa combina ambas en vez de oponerlas."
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

// Partage un résumé du parcours du jour (distance, pas, durée) via le partage
// natif du téléphone (Web Share API) quand disponible, sinon copie dans le
// presse-papiers. On ne tente pas de capturer la carte elle-même en image :
// les tuiles OpenStreetMap sont chargées depuis un serveur externe et ne
// peuvent pas être rendues fidèlement sur un <canvas> sans un vrai service
// de capture — le texte reste l'option fiable partout.
function partagerCarteDuJour() {
    const distanceKm = (gpsTotalDistance / 1000).toFixed(2);
    const texte = `🏃 Mon parcours du jour sur Shred\n📏 ${distanceKm} km parcourus\n🚶 ${gpsTotalSteps.toLocaleString('fr-FR')} pas\n📅 ${dateKeyLocale()}`;

    if (navigator.share) {
        navigator.share({ title: 'Mon parcours du jour — Shred', text: texte }).catch(() => {});
    } else if (navigator.clipboard) {
        navigator.clipboard.writeText(texte).then(() => alert('Résumé copié dans le presse-papiers ! Colle-le où tu veux le partager.'));
    } else {
        alert(texte);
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
// ROUTINES & SESSIONS EN DIRECT (façon Hevy)
// =====================================================
let routines = JSON.parse(localStorage.getItem('routines')) || [];
let routineLogs = JSON.parse(localStorage.getItem('routine_logs')) || [];
let routineDraftExos = [];
let activeSession = null;
let sessionTimerInterval = null;
let sessionCurrentExoId = null;
let restTimerInterval = null;
let restTimeRemaining = 0;

function addExoToDraftById(id) {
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
        container.innerHTML = '<p class="empty-note">Aucune routine créée pour le moment. Utilisez "Départ Rapide" pour vous entraîner sans routine.</p>';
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
    beginSession(routineId, routine.name);
}

function quickStartSession() {
    beginSession(null, 'Séance libre (Départ Rapide)');
}

function beginSession(routineId, name) {
    activeSession = { routineId, routineName: name, startTime: Date.now(), sets: [] };
    sessionCurrentExoId = null;
    document.getElementById('sessionPanel').style.display = 'block';
    document.getElementById('sessionRoutineName').innerText = name;
    renderSessionSets();
    renderCurrentExoPanel();
    if (sessionTimerInterval) clearInterval(sessionTimerInterval);
    sessionTimerInterval = setInterval(updateSessionTimer, 1000);
    updateSessionTimer();
    renderExoCardGrid();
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

// Choisir un exercice depuis la bibliothèque (bouton 🎯) pour le journaliser
function selectExoForSessionById(id) {
    if (!activeSession) {
        alert("Démarrez d'abord une séance (Départ Rapide ou une routine) avant de journaliser un exercice.");
        return;
    }
    sessionCurrentExoId = id;
    renderCurrentExoPanel();
    const panel = document.getElementById('currentExoPanel');
    if (panel) panel.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

// Mémoire de performance : préremplit avec la dernière fois que cet exercice a été journalisé
function findPreviousPerformance(exoId) {
    let best = null;
    routineLogs.forEach(log => {
        log.sets.forEach(s => {
            if (s.exoId === exoId && (!best || new Date(log.date) > new Date(best.date))) {
                best = { value: s.value, reps: s.reps, type: s.type, date: log.date };
            }
        });
    });
    return best;
}

function formatSetType(type) {
    return { warmup: 'Échauffement', working: 'Travail', dropset: 'Dégressive', failure: 'Échec' }[type] || 'Travail';
}

function renderCurrentExoPanel() {
    const panel = document.getElementById('currentExoPanel');
    if (!panel) return;
    if (!sessionCurrentExoId) { panel.style.display = 'none'; return; }
    const exo = EXERCISES_DB.find(e => e.id === sessionCurrentExoId);
    if (!exo) { panel.style.display = 'none'; return; }
    panel.style.display = 'block';

    document.getElementById('currentExoIcon').innerHTML = bodyZoneIcon(exo.body);
    document.getElementById('currentExoName').innerText = exo.name;
    document.getElementById('sessionValueLabel').innerText = `Valeur (${exo.unit})`;

    const prev = findPreviousPerformance(exo.id);
    const hintEl = document.getElementById('prevPerfHint');
    const valueInput = document.getElementById('sessionValue');
    const repsInput = document.getElementById('sessionReps');
    if (prev) {
        const unitLabel = exo.unit === 'kg' ? 'kg' : ` ${exo.unit}`;
        hintEl.innerText = `📊 Dernière fois : ${prev.value}${unitLabel} × ${prev.reps} (${formatSetType(prev.type)}) — ${new Date(prev.date).toLocaleDateString('fr-FR')}`;
        valueInput.value = prev.value;
        repsInput.value = prev.reps;
    } else {
        hintEl.innerText = '🆕 Première fois sur cet exercice.';
        valueInput.value = '';
        repsInput.value = '';
    }
}

function logSet() {
    if (!activeSession) return;
    if (!sessionCurrentExoId) {
        alert('Choisissez un exercice dans la bibliothèque (bouton 🎯) avant d\'enregistrer une série.');
        return;
    }
    const exo = EXERCISES_DB.find(e => e.id === sessionCurrentExoId);
    if (!exo) return;

    const value = parseFloat(document.getElementById('sessionValue').value) || 0;
    const reps = parseFloat(document.getElementById('sessionReps').value) || 0;
    const type = document.getElementById('sessionSetType').value;
    if (value <= 0) { alert('Entrez une valeur valide.'); return; }

    activeSession.sets.push({ exoId: exo.id, body: exo.body, category: exo.category, unit: exo.unit, value, reps, type, timestamp: Date.now() });

    // Les séries d'échauffement ne comptent pas pour le rang (comme dans Hevy, les PR ignorent le warm-up)
    if (type !== 'warmup') {
        applyLoggedPerformance(exo, value);
        analyserProfilGlobal();
    }

    renderSessionSets();
    renderCurrentExoPanel();
    startRestTimer(parseInt(document.getElementById('restDurationInput').value) || 90);
}

function renderSessionSets() {
    const list = document.getElementById('sessionSetsList');
    if (!list || !activeSession) return;
    list.innerHTML = '';
    let totalVolume = 0;
    let best1RM = 0;

    activeSession.sets.forEach(s => {
        const exo = EXERCISES_DB.find(e => e.id === s.exoId);
        const li = document.createElement('li');
        let extra = '';
        if (s.unit === 'kg') {
            totalVolume += s.value * s.reps;
            const rm = Math.round(s.value * (1 + s.reps / 30));
            if (rm > best1RM) best1RM = rm;
            extra = ` · 1RM est. ${rm}kg`;
        }
        li.innerHTML = `<span class="set-type-tag set-type-${s.type}">${formatSetType(s.type)}</span> ${exo ? escapeHtml(exo.name) : s.exoId} — ${s.value}${s.unit === 'kg' ? 'kg' : ' ' + s.unit} × ${s.reps}${extra}`;
        list.appendChild(li);
    });

    document.getElementById('sessionSetCount').innerText = activeSession.sets.length;
    const volEl = document.getElementById('sessionVolumeDisplay');
    if (volEl) volEl.innerText = Math.round(totalVolume).toLocaleString() + ' kg';
    const rmEl = document.getElementById('session1RMDisplay');
    if (rmEl) rmEl.innerText = best1RM > 0 ? best1RM + ' kg' : '—';
}

// --- Minuteur de repos automatique ---
function startRestTimer(seconds) {
    clearInterval(restTimerInterval);
    restTimeRemaining = seconds;
    updateRestTimerDisplay();
    const box = document.getElementById('restTimerBox');
    if (box) { box.style.display = 'flex'; box.classList.remove('rest-timer-done'); }
    restTimerInterval = setInterval(() => {
        restTimeRemaining--;
        updateRestTimerDisplay();
        if (restTimeRemaining <= 0) {
            clearInterval(restTimerInterval);
            playRestBeep();
            if (box) box.classList.add('rest-timer-done');
            setTimeout(() => { if (box) box.style.display = 'none'; }, 3000);
        }
    }, 1000);
}

function updateRestTimerDisplay() {
    const el = document.getElementById('restTimerValue');
    if (!el) return;
    const t = Math.max(0, restTimeRemaining);
    el.innerText = `${Math.floor(t / 60)}:${String(t % 60).padStart(2, '0')}`;
}

function skipRestTimer() {
    clearInterval(restTimerInterval);
    const box = document.getElementById('restTimerBox');
    if (box) box.style.display = 'none';
}

function playRestBeep() {
    try {
        const ctx = new (window.AudioContext || window.webkitAudioContext)();
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.frequency.value = 880;
        osc.connect(gain);
        gain.connect(ctx.destination);
        gain.gain.setValueAtTime(0.15, ctx.currentTime);
        osc.start();
        osc.stop(ctx.currentTime + 0.3);
    } catch (e) { /* silence si AudioContext indisponible */ }
}

function endSession() {
    if (!activeSession) return;
    clearInterval(sessionTimerInterval);
    skipRestTimer();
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
    sessionCurrentExoId = null;
    document.getElementById('sessionPanel').style.display = 'none';
    const panel = document.getElementById('currentExoPanel');
    if (panel) panel.style.display = 'none';
    renderMonthlyReport();
    renderMuscleRadar();
    renderExoCardGrid();
    sauvegarderDonneesUtilisateur();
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

function renderMonthlyReport(fromStr, toStr) {
    const monthLogs = (fromStr && toStr) ? getLogsInDateRange(fromStr, toStr) : routineLogs.filter(l => isSameMonth(l.date));
    const totalDuration = monthLogs.reduce((sum, l) => sum + l.durationSec, 0);
    let totalVolume = 0, totalSets = 0;
    const bodyCount = {};

    monthLogs.forEach(l => {
        l.sets.forEach(s => {
            if (s.unit === 'kg') totalVolume += (s.value || 0) * (s.reps || 0);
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
}

// =====================================================
// PROFIL : PENTAGONE MUSCULAIRE SUR PÉRIODE PERSONNALISABLE
// =====================================================
let muscleRadarInstance = null;
let lastMuscleRadarData = null;
const MUSCLE_GROUPS_5 = {
    'Pectoraux': ['pectoraux', 'core'],
    'Dos': ['dos'],
    'Jambes': ['jambes'],
    'Épaules': ['epaules'],
    'Bras': ['bras', 'fullbody']
};

function getLogsInDateRange(fromDateStr, toDateStr) {
    const from = fromDateStr ? new Date(fromDateStr + 'T00:00:00') : null;
    const to = toDateStr ? new Date(toDateStr + 'T23:59:59') : null;
    return routineLogs.filter(l => {
        const d = new Date(l.date);
        if (from && d < from) return false;
        if (to && d > to) return false;
        return true;
    });
}

function currentMonthRangeStrings() {
    const now = new Date();
    const from = new Date(now.getFullYear(), now.getMonth(), 1);
    const to = new Date(now.getFullYear(), now.getMonth() + 1, 0);
    const iso = d => d.toISOString().slice(0, 10);
    return { from: iso(from), to: iso(to) };
}

// Recalcule le pentagone + points forts/faibles pour la période choisie dans Profil
// Recalcule le pentagone musculaire pour la période choisie (dates personnalisées)
function applyProfileDateRange() {
    const fromEl = document.getElementById('profileRangeFrom');
    const toEl = document.getElementById('profileRangeTo');
    if (!fromEl || !toEl) return;
    const logs = getLogsInDateRange(fromEl.value, toEl.value);
    const bodyCount = {};
    logs.forEach(l => l.sets.forEach(s => { bodyCount[s.body] = (bodyCount[s.body] || 0) + 1; }));
    renderMuscleRadar(bodyCount);
}

// Recalcule pentagone musculaire + calendrier de régularité + bilan de séances
// pour la période choisie (boutons rapides ou dates personnalisées).
function appliquerPeriodeBilan() {
    applyProfileDateRange();
    const fromEl = document.getElementById('profileRangeFrom');
    const toEl = document.getElementById('profileRangeTo');
    if (!fromEl || !toEl || !fromEl.value || !toEl.value) return;
    renderRegularityCalendarAndBar(fromEl.value, toEl.value);
    renderMonthlyReport(fromEl.value, toEl.value);
}

function definirPeriodePreset(preset) {
    const now = new Date();
    let from, to;
    if (preset === 'jour') {
        from = new Date(now);
        to = new Date(now);
    } else if (preset === 'semaine') {
        const jourSemaine = (now.getDay() + 6) % 7; // lundi = 0
        from = new Date(now); from.setDate(now.getDate() - jourSemaine);
        to = new Date(from); to.setDate(from.getDate() + 6);
    } else if (preset === 'mois') {
        from = new Date(now.getFullYear(), now.getMonth(), 1);
        to = new Date(now.getFullYear(), now.getMonth() + 1, 0);
    } else if (preset === 'annee') {
        from = new Date(now.getFullYear(), 0, 1);
        to = new Date(now.getFullYear(), 11, 31);
    } else {
        return;
    }
    document.getElementById('profileRangeFrom').value = dateKeyLocale(from);
    document.getElementById('profileRangeTo').value = dateKeyLocale(to);
    appliquerPeriodeBilan();
}

// Un jour est "réussi" si les calories consommées sont restées dans une marge
// de ±15% de l'objectif nutritionnel de ce jour (hypothèse par défaut, la plus
// directement mesurable avec les données déjà suivies par l'app).
function estJourReussi(jourData) {
    if (!jourData.calObjectif || jourData.calObjectif <= 0) return jourData.calConsommees > 0;
    const ratio = jourData.calConsommees / jourData.calObjectif;
    return ratio >= 0.85 && ratio <= 1.15;
}

function renderRegularityCalendarAndBar(fromStr, toStr) {
    const calendarEl = document.getElementById('regularityCalendar');
    const barEl = document.getElementById('regularityBar');
    const statsEl = document.getElementById('regularityStats');
    if (!calendarEl || !barEl || !statsEl) return;

    const from = new Date(fromStr + 'T00:00:00');
    const to = new Date(toStr + 'T00:00:00');
    const todayKey = dateKeyLocale();
    const jours = [];
    for (let d = new Date(from); d <= to; d.setDate(d.getDate() + 1)) jours.push(dateKeyLocale(new Date(d)));

    let succes = 0, echecs = 0, sansDonnee = 0;
    const résultats = jours.map(clé => {
        const jourData = (clé === todayKey) ? { calConsommees: nutritionConsumed.cal, calObjectif: nutritionGoals.cal } : dailyHistory[clé];
        if (!jourData || !jourData.calConsommees) { sansDonnee++; return { clé, statut: 'empty' }; }
        const reussi = estJourReussi(jourData);
        if (reussi) succes++; else echecs++;
        return { clé, statut: reussi ? 'success' : 'fail' };
    });

    if (jours.length <= 31) {
        calendarEl.style.display = 'grid';
        const premierJourSemaine = (from.getDay() + 6) % 7;
        let html = '';
        for (let i = 0; i < premierJourSemaine; i++) html += `<div class="regularity-day empty"></div>`;
        résultats.forEach(r => {
            const jourNum = parseInt(r.clé.split('-')[2], 10);
            html += `<div class="regularity-day ${r.statut}" title="${r.clé}">${jourNum}</div>`;
        });
        calendarEl.innerHTML = html;
    } else {
        calendarEl.style.display = 'none';
        calendarEl.innerHTML = '';
    }

    const totalAvecDonnee = succes + echecs;
    if (totalAvecDonnee > 0) {
        const pctSucces = Math.round((succes / totalAvecDonnee) * 100);
        barEl.innerHTML = `
            <div class="regularity-bar-segment success" style="width:${pctSucces}%"></div>
            <div class="regularity-bar-segment fail" style="width:${100 - pctSucces}%"></div>
        `;
        statsEl.innerText = `${succes}/${totalAvecDonnee} jour(s) réussi(s) (${pctSucces}%)${sansDonnee ? ` · ${sansDonnee} jour(s) sans donnée` : ''}`;
    } else {
        barEl.innerHTML = '';
        statsEl.innerText = 'Aucune donnée nutritionnelle sur cette période pour le moment.';
    }
}

// Génère une image PNG partageable résumant le bilan de la période choisie
// (rang, 5 compétences, muscles travaillés, régularité) et déclenche le téléchargement.
function exporterBilan() {
    const fromEl = document.getElementById('profileRangeFrom');
    const toEl = document.getElementById('profileRangeTo');
    const periode = (fromEl && toEl && fromEl.value && toEl.value) ? `${fromEl.value} → ${toEl.value}` : 'Période actuelle';

    const canvas = document.createElement('canvas');
    canvas.width = 800;
    canvas.height = 1000;
    const ctx = canvas.getContext('2d');

    ctx.fillStyle = '#0a0a0a';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = '#00d9ff';
    ctx.font = 'bold 38px Segoe UI, sans-serif';
    ctx.fillText('SHRED — Bilan', 40, 60);
    ctx.fillStyle = '#9a9a9a';
    ctx.font = '18px Segoe UI, sans-serif';
    ctx.fillText(periode, 40, 92);

    const rankIndex = Math.min(RANKS.length - 1, Math.floor(((dernierGlobalScore || 0) / 100) * RANKS.length));
    ctx.fillStyle = '#f2f2f2';
    ctx.font = 'bold 26px Segoe UI, sans-serif';
    ctx.fillText(`Rang : ${RANKS[rankIndex] || '—'} (${dernierGlobalScore || 0}%)`, 40, 150);

    // 5 compétences
    const cats = [['Maîtrise', dernieresMoyennes ? dernieresMoyennes.maitrise : 0, '#00d9ff'],
                  ['Force', dernieresMoyennes ? dernieresMoyennes.force : 0, '#00ffaa'],
                  ['Vitesse', dernieresMoyennes ? dernieresMoyennes.vitesse : 0, '#ff007f'],
                  ['Endurance', dernieresMoyennes ? dernieresMoyennes.endurance : 0, '#ffaa00'],
                  ['Explosion', dernieresMoyennes ? dernieresMoyennes.explosion : 0, '#9d00ff']];
    let y = 200;
    ctx.font = '18px Segoe UI, sans-serif';
    cats.forEach(([label, val, color]) => {
        ctx.fillStyle = '#f2f2f2';
        ctx.fillText(`${label} — ${val}%`, 40, y);
        ctx.fillStyle = '#1c1c1c';
        ctx.fillRect(40, y + 8, 720, 14);
        ctx.fillStyle = color;
        ctx.fillRect(40, y + 8, 720 * (val / 100), 14);
        y += 50;
    });

    // Muscles travaillés (période)
    y += 20;
    ctx.fillStyle = '#00ffaa';
    ctx.font = 'bold 22px Segoe UI, sans-serif';
    ctx.fillText('Muscles travaillés', 40, y);
    y += 30;
    const logs = (fromEl && toEl) ? getLogsInDateRange(fromEl.value, toEl.value) : [];
    const bodyCount = {};
    logs.forEach(l => l.sets.forEach(s => { bodyCount[s.body] = (bodyCount[s.body] || 0) + 1; }));
    const maxCount = Math.max(1, ...Object.values(bodyCount), 0);
    ctx.font = '16px Segoe UI, sans-serif';
    Object.entries(bodyCount).sort((a, b) => b[1] - a[1]).forEach(([body, count]) => {
        ctx.fillStyle = '#f2f2f2';
        ctx.fillText(`${body} (${count})`, 40, y);
        ctx.fillStyle = '#1c1c1c';
        ctx.fillRect(220, y - 12, 540, 12);
        ctx.fillStyle = '#00d9ff';
        ctx.fillRect(220, y - 12, 540 * (count / maxCount), 12);
        y += 28;
    });
    if (Object.keys(bodyCount).length === 0) {
        ctx.fillStyle = '#9a9a9a';
        ctx.fillText('Aucune séance enregistrée sur cette période.', 40, y);
        y += 28;
    }

    // Régularité
    y += 20;
    ctx.fillStyle = '#00ffaa';
    ctx.font = 'bold 22px Segoe UI, sans-serif';
    ctx.fillText('Régularité nutrition', 40, y);
    y += 30;
    const statsTxt = document.getElementById('regularityStats');
    ctx.fillStyle = '#f2f2f2';
    ctx.font = '16px Segoe UI, sans-serif';
    ctx.fillText(statsTxt ? statsTxt.innerText : '—', 40, y);

    canvas.toBlob(blob => {
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `shred-bilan-${dateKeyLocale()}.png`;
        a.click();
        URL.revokeObjectURL(url);
    });
}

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
    lastMuscleRadarData = { labels, normalized, hasData: rawData.some(v => v > 0) };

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

    renderMuscleStrengthsWeaknesses();
}

// --- Points forts / points faibles + conseils défilants ciblés ---
const MUSCLE_ADVICE = {
    'Pectoraux': { tip: "Vos pectoraux progressent lentement ? Essayez de passer à 2 séances par semaine sur cette zone.", exercises: ["Développé couché barre pecs", "Écarté couché haltères pecs", "Dips lestés pecs"] },
    'Dos': { tip: "Un dos fort protège votre posture et soutient tous vos mouvements de tirage.", exercises: ["Tirage horizontal poulie dos", "Traction pronation dos", "Rowing haltère unilatéral dos"] },
    'Jambes': { tip: "Les jambes portent tout le reste : ne les négligez pas malgré la difficulté du jour de jambes.", exercises: ["Squat arrière barre jambes", "Presse à cuisses jambes", "Fentes bulgares jambes"] },
    'Épaules': { tip: "Des épaules stables améliorent la technique de tous vos mouvements de poussée.", exercises: ["Développé militaire barre épaules", "Élévations latérales haltères épaules", "Face pull poulie épaules"] },
    'Bras': { tip: "Les bras répondent bien à un volume modéré mais régulier, 2 à 3 fois par semaine.", exercises: ["Curl biceps haltères bras", "Extension triceps poulie bras", "Dips triceps banc bras"] }
};

let weakAdviceIndex = 0;
let weakAdviceInterval = null;

function renderMuscleStrengthsWeaknesses() {
    const box = document.getElementById('muscleStrengthsWeaknesses');
    if (!box || !lastMuscleRadarData) return;

    if (!lastMuscleRadarData.hasData) {
        box.innerHTML = '<p class="empty-note">Journalisez des séries dans Routine pour voir vos points forts et points faibles ici.</p>';
        const adviceBox = document.getElementById('weakPointAdvice');
        if (adviceBox) adviceBox.innerText = '';
        clearInterval(weakAdviceInterval);
        return;
    }

    const { labels, normalized } = lastMuscleRadarData;
    let maxIdx = 0, minIdx = 0;
    normalized.forEach((v, i) => {
        if (v > normalized[maxIdx]) maxIdx = i;
        if (v < normalized[minIdx]) minIdx = i;
    });
    const strong = labels[maxIdx], weak = labels[minIdx];

    box.innerHTML = `
        <div class="strength-weakness-row">
            <div class="sw-card sw-strong">💪 <b>Point fort</b><br>${escapeHtml(strong)} — ${normalized[maxIdx]}%</div>
            <div class="sw-card sw-weak">⚠️ <b>Point faible</b><br>${escapeHtml(weak)} — ${normalized[minIdx]}%</div>
        </div>
    `;
    startWeakPointAdviceCarousel(weak);
}

function startWeakPointAdviceCarousel(weakLabel) {
    clearInterval(weakAdviceInterval);
    const box = document.getElementById('weakPointAdvice');
    const advice = MUSCLE_ADVICE[weakLabel];
    if (!box || !advice) { if (box) box.innerText = ''; return; }

    const items = [advice.tip, ...advice.exercises.map(e => `🏋️ Exercice conseillé : ${e}`)];
    weakAdviceIndex = 0;
    const render = () => { box.innerText = items[weakAdviceIndex % items.length]; };
    render();
    weakAdviceInterval = setInterval(() => { weakAdviceIndex++; render(); }, 4500);
}

// =====================================================
// COMMUNAUTÉ — recherche de vrais athlètes
// Il n'existe pas de répertoire d'utilisateurs "découvrables" séparé du
// classement/groupes déjà en place : on garde la logique de recherche/suivi
// prête à interroger une vraie API plus tard, sans profils inventés.
// =====================================================
let communityDirectory = JSON.parse(localStorage.getItem('community_directory')) || [];

function saveCommunityDirectory() {
    localStorage.setItem('community_directory', JSON.stringify(communityDirectory));
}

// On ne peuple ce répertoire qu'avec de VRAIES personnes rencontrées via un
// groupe P2P (soi-même, ou un membre qui a rejoint/hébergé un groupe avec
// vous) — jamais de profils inventés.
function registerSelfInDirectory() {
    if (!myPeerId) return;
    const rankIndex = Math.min(RANKS.length - 1, Math.floor((dernierGlobalScore / 100) * RANKS.length));
    let entry = communityDirectory.find(p => p.id === myPeerId);
    if (!entry) {
        entry = { id: myPeerId, name: myPseudoP2P, bio: "C'est vous", rank: RANKS[rankIndex] };
        communityDirectory.push(entry);
    } else {
        entry.name = myPseudoP2P;
        entry.rank = RANKS[rankIndex];
    }
    saveCommunityDirectory();
}

function registerMemberInDirectory(peerId, pseudo) {
    if (!peerId) return;
    let entry = communityDirectory.find(p => p.id === peerId);
    if (!entry) {
        entry = { id: peerId, name: pseudo || 'Athlète', bio: 'Rencontré(e) via un groupe', rank: '' };
        communityDirectory.push(entry);
    } else if (pseudo) {
        entry.name = pseudo;
    }
    saveCommunityDirectory();
}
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
    initGoogleAuthNative();
    initLocalNotificationsNative();
    chargerDepuisLocalStorage();
    chargerHistoriqueQuotidien();
    verifierChangementDeJour();
    renderNutritionHistory();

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

    // Thème d'accent (deux cercles chromatiques indépendants)
    initThemeWheels();

    // Accueil
    startTipCarousel();
    renderChangelog();
    renderTodos();

    // Routine
    renderRoutineDraft();
    renderRoutinesList();
    renderMonthlyReport();

    // Profil : pentagone musculaire sur la période en cours par défaut
    const range = currentMonthRangeStrings();
    const fromEl = document.getElementById('profileRangeFrom');
    const toEl = document.getElementById('profileRangeTo');
    if (fromEl) fromEl.value = range.from;
    if (toEl) toEl.value = range.to;
    renderMuscleRadar();

    // Communauté
    const publicPref = localStorage.getItem('public_profile') !== 'false';
    const publicToggle = document.getElementById('publicProfileToggle');
    if (publicToggle) publicToggle.checked = publicPref;
    renderCommunity();
};
