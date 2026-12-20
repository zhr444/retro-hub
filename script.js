// =========================================================================
// 1. i18n — 10 LANGUAGES
// =========================================================================
const LANGS = [
  { code: 'ru', flag: '🇷🇺', name: 'Русский' },
  { code: 'en', flag: '🇺🇸', name: 'English' },
  { code: 'es', flag: '🇪🇸', name: 'Español' },
  { code: 'fr', flag: '🇫🇷', name: 'Français' },
  { code: 'zh-CN', flag: '🇨🇳', name: '简体中文' },
  { code: 'zh-TW', flag: '🇹🇼', name: '繁體中文' },
  { code: 'kk', flag: '🇰🇿', name: 'Қазақша' },
  { code: 'be', flag: '🇧🇾', name: 'Беларуская' },
  { code: 'uk', flag: '🇺🇦', name: 'Українська' },
  { code: 'uz', flag: '🇺🇿', name: 'Oʻzbekcha' }
];

const translations = {
  ru: {
    subtitle: 'Obsidian Bento • 10 ретро-игр',
    filterAll: 'Все игры (10)', filterFav: 'Избранное ⭐', filterArcade: 'Аркады', filterBoard: 'Настольные',
    searchPlaceholder: 'Поиск игры...', backToHub: 'В хаб', play: 'Играть',
    leaderboardTitle: '🏆 Таблица рекордов', resetScores: 'Сбросить рекорды', noScores: 'Пока нет рекордов. Сыграйте партию!',
    newGame: 'Новая игра', score: 'Счёт', level: 'Уровень', wins: 'Побед', losses: 'Поражений', draws: 'Ничьих',
    rules: 'Правила игры', gameOver: 'Игра окончена!', victory: 'Победа!', nextLevel: 'Следующий уровень',
    easy: 'Легко', hard: 'Сложно (Minimax)', local2p: '2 игрока', yourTurn: 'Ваш ход (X)', pcTurn: 'Ход ПК (O)',
    p1Turn: 'Ход X', p2Turn: 'Ход O', winX: 'Победил X!', winO: 'Победил O!', draw: 'Ничья!',
    rock: 'Камень', paper: 'Ножницы', scissors: 'Бумага', rpsPrompt: 'Выберите жест',
    minesLeft: 'Мины', flagMode: 'Флаг 🚩', classicTheme: 'Классика', mcTheme: 'Майнкрафт',
    rotationMode: 'Вращение фигур', pause: 'Пауза', resume: 'Продолжить',
    dealNew: 'Раздать заново', deadlock: 'Ходов больше нет (тупик)!', foundation: 'Дом',
    nextKeg: 'Следующий бочонок', autoMark: 'Автоотметка', speed: 'Скорость', slow: 'Медленно', normal: 'Обычно', fast: 'Быстро', manual: 'Вручную',
    lottoWinLine: 'Линия закрыта!', lottoWinFull: 'Полный билет! Победа!', botWin: 'Бот закрыл билет первым!',
    lottoGoal: 'Цель', goal1: '1 строка', goal2: '2 строки', goal3: 'Весь билет',
    g_tictactoe: 'Крестики-нолики', d_tictactoe: 'Против ПК (Minimax) или 2 игрока на одном экране.',
    g_rps: 'Камень-Ножницы-Бумага', d_rps: 'Быстрые дуэли против ПК со статистикой серии.',
    g_minesweeper: 'Сапёр 9×9', d_minesweeper: '10 мин, флажки и переключение темы Классика / Майнкрафт.',
    g_snake: 'Неоновая Змейка', d_snake: 'Классический Canvas-геймплей с управлением и тряской.',
    g_tetris: 'Тетрис', d_tetris: 'Псевдо-3D блоки, тень фигуры и режим с отключением поворотов.',
    g_solitaire: 'Пасьянс Косынка', d_solitaire: 'Двойной клик в Дом, тема Майнкрафт и детектор тупика.',
    g_tanks: 'Танчики 1985', d_tanks: 'Кирпич, сталь, орёл, уровни и взаимное уничтожение пуль.',
    g_lotto: 'Русское Лото', d_lotto: 'Билеты 3×9, бочонки 1–90, боты и стеклянный интерфейс.',
    r_tictactoe: 'Соберите 3 своих символа в ряд по горизонтали, вертикали или диагонали.',
    r_rps: 'Камень бьёт ножницы, ножницы режут бумагу, бумага накрывает камень.',
    r_minesweeper: 'Откройте все безопасные клетки. ПКМ или кнопка «Флаг» ставят флажок.',
    r_snake: 'Стрелки или WASD управляют змейкой. Собирайте энергию и не врезайтесь в стены и себя.',
    r_tetris: 'Стрелки двигают фигуру, ↑ поворачивает (если включён режим вращения), Пробел — сброс.',
    r_solitaire: 'Клик выбирает карту, повторный клик переносит. Двойной клик отправляет карту в Дом.',
    r_tanks: 'Защитите орла внизу и уничтожьте вражеские танки. Стрелки/WASD + Пробел для выстрела.',
    r_lotto: 'Бочонки 1–90 выпадают из мешочка. Закрывайте числа в билете 3×9 быстрее ботов!',
    g_mortalkombat: 'Mortal Kombat', d_mortalkombat: 'Файтинг: 4 бойца, 3 арены, комбо, X-Ray и Fatality.', r_mortalkombat: 'P1: WASD движение, F/G удары, S+F апперкот, S+G подсечка, H блок, R/T спецприёмы, Y X-Ray/Fatality. P2: Стрелки + J/K/L/U/I/O.', mk_roster: 'Бойцы', mk_start: '🔥 В БОЙ!', mk_1p: '1P vs ИИ', mk_2p: '2 Игрока', mk_practice: 'Тренировка', mk_pit: 'Мост Ямы', mk_temple: 'Храм Богов', mk_nether: 'Преисподняя', mk_punch: '👊 Рука', mk_kick: '🦶 Нога', mk_block: '🛡️ Блок', mk_s1: '⚡ Спец 1', mk_s2: '🔥 Спец 2', mk_xray: '💀 X-RAY', mk_ready: 'Готовность к бою! WASD + F/G/H/R/T/Y или кнопки ниже.', mk_pick1: 'Игрок 1', mk_pick2: 'Соперник',
    g_roulette: 'Русская Рулетка', d_roulette: '6-зарядный барабан, 1–5 патронов, режимы Solo / ИИ Дилер / 2P и живой расчёт риска.', r_roulette: 'Выберите число патронов (1–5) и режим. Крутите барабан или спускайте курок — пустая камора даёт серию, боевой патрон завершает раунд.', rr_solo: 'Одиночный', rr_bot: 'Против Дилера (ИИ)', rr_pvp: '2 Игрока', rr_bullets: 'Патронов', rr_risk: 'Риск выстрела', rr_spin: '🔄 Крутить барабан', rr_fire: '💥 Спустить курок', rr_ready: 'Барабан заряжен. Крутите или стреляйте.', rr_safe: 'Щелчок! Камора пуста — вы выжили!', rr_boom: 'ВЫСТРЕЛ! Боевой патрон!', rr_clear: 'Все пустые каморы пройдены! Победа!', rr_log: 'Журнал событий', rr_pin: 'БОЁК', rr_streak: 'Серия', rr_best: 'Рекорд'
  },
  en: {
    subtitle: 'Obsidian Bento • 10 Retro Games',
    filterAll: 'All Games (10)', filterFav: 'Favorites ⭐', filterArcade: 'Arcade', filterBoard: 'Board & Cards',
    searchPlaceholder: 'Search games...', backToHub: 'Back to Hub', play: 'Play',
    leaderboardTitle: '🏆 Leaderboard', resetScores: 'Reset Scores', noScores: 'No high scores yet. Play a round!',
    newGame: 'New Game', score: 'Score', level: 'Level', wins: 'Wins', losses: 'Losses', draws: 'Draws',
    rules: 'Game Rules', gameOver: 'Game Over!', victory: 'Victory!', nextLevel: 'Next Level',
    easy: 'Easy', hard: 'Hard (Minimax)', local2p: '2 Players', yourTurn: 'Your Turn (X)', pcTurn: 'PC Turn (O)',
    p1Turn: 'X Turn', p2Turn: 'O Turn', winX: 'X Wins!', winO: 'O Wins!', draw: 'Draw!',
    rock: 'Rock', paper: 'Scissors', scissors: 'Paper', rpsPrompt: 'Choose your move',
    minesLeft: 'Mines', flagMode: 'Flag 🚩', classicTheme: 'Classic', mcTheme: 'Minecraft',
    rotationMode: 'Piece Rotation', pause: 'Pause', resume: 'Resume',
    dealNew: 'Deal Again', deadlock: 'No moves left (Deadlock)!', foundation: 'Home',
    nextKeg: 'Next Number', autoMark: 'Auto-Mark', speed: 'Speed', slow: 'Slow', normal: 'Normal', fast: 'Fast', manual: 'Manual',
    lottoWinLine: 'Line Completed!', lottoWinFull: 'Full Ticket! You Win!', botWin: 'A bot completed the ticket first!',
    lottoGoal: 'Goal', goal1: '1 Row', goal2: '2 Rows', goal3: 'Full Card',
    g_tictactoe: 'Tic-Tac-Toe', d_tictactoe: 'Play vs AI (Minimax) or local 2-player mode.',
    g_rps: 'Rock Paper Scissors', d_rps: 'Fast duels against AI with win/loss stats.',
    g_minesweeper: 'Minesweeper 9×9', d_minesweeper: '10 mines, flags, and Classic / Minecraft themes.',
    g_snake: 'Neon Snake', d_snake: 'Classic Canvas snake with keyboard & touch D-pad.',
    g_tetris: 'Tetris', d_tetris: 'Pseudo-3D blocks, ghost piece, and rotation toggle.',
    g_solitaire: 'Klondike Solitaire', d_solitaire: 'Double-click to Home, Minecraft deck & deadlock detector.',
    g_tanks: 'Battle City 1985', d_tanks: 'Brick, steel, eagle base, levels & bullet collisions.',
    g_lotto: 'Classic Lotto', d_lotto: '3×9 tickets, numbers 1–90, AI bots & Liquid Glass UI.',
    r_tictactoe: 'Align 3 of your marks horizontally, vertically, or diagonally.',
    r_rps: 'Rock crushes scissors, scissors cut paper, paper covers rock.',
    r_minesweeper: 'Reveal all safe tiles. Right-click or use Flag mode to mark mines.',
    r_snake: 'Use Arrow keys or WASD to steer. Eat orbs and avoid walls and your tail.',
    r_tetris: 'Arrows move, Up rotates (when Rotation is enabled), Space hard-drops.',
    r_solitaire: 'Click to select/move cards. Double-click sends an eligible card to Home.',
    r_tanks: 'Protect the eagle base and destroy enemy tanks. Arrows/WASD + Space to shoot.',
    r_lotto: 'Numbers 1–90 are drawn sequentially. Complete your 3×9 ticket before the bots!',
    g_mortalkombat: 'Mortal Kombat', d_mortalkombat: '2D Fighter: 4 fighters, 3 arenas, combos, X-Ray & Fatality.', r_mortalkombat: 'P1: WASD move, F/G punch/kick, S+F uppercut, S+G sweep, H block, R/T specials, Y X-Ray/Fatality. P2: Arrows + J/K/L/U/I/O.', mk_roster: 'Fighters', mk_start: '🔥 FIGHT!', mk_1p: '1P vs AI', mk_2p: '2 Players', mk_practice: 'Practice', mk_pit: 'The Pit', mk_temple: 'Elder Temple', mk_nether: 'Netherrealm', mk_punch: '👊 Punch', mk_kick: '🦶 Kick', mk_block: '🛡️ Block', mk_s1: '⚡ Spec 1', mk_s2: '🔥 Spec 2', mk_xray: '💀 X-RAY', mk_ready: 'Ready to fight! Use WASD + F/G/H/R/T/Y or buttons below.', mk_pick1: 'Player 1', mk_pick2: 'Opponent',
    g_roulette: 'Russian Roulette', d_roulette: '6-chamber revolver, 1–5 bullets, Solo / AI Dealer / 2P modes & live risk meter.', r_roulette: 'Choose 1–5 bullets and a mode. Spin the cylinder or pull the trigger — empty chambers build your streak, live rounds end the round.', rr_solo: 'Solo', rr_bot: 'vs Dealer (AI)', rr_pvp: '2 Players', rr_bullets: 'Bullets', rr_risk: 'Shot Risk', rr_spin: '🔄 Spin Cylinder', rr_fire: '💥 Pull Trigger', rr_ready: 'Cylinder loaded. Spin or pull the trigger.', rr_safe: 'Click! Empty chamber — you survived!', rr_boom: 'BANG! Live round fired!', rr_clear: 'All safe chambers cleared! Victory!', rr_log: 'Action Log', rr_pin: 'PIN', rr_streak: 'Streak', rr_best: 'Best'
  },
  es: {
    subtitle: 'Obsidian Bento • 10 Juegos Retro',
    filterAll: 'Todos (10)', filterFav: 'Favoritos ⭐', filterArcade: 'Arcade', filterBoard: 'Mesa',
    searchPlaceholder: 'Buscar juego...', backToHub: 'Al Hub', play: 'Jugar',
    leaderboardTitle: '🏆 Clasificación', resetScores: 'Reiniciar', noScores: 'Sin récords aún.',
    newGame: 'Nuevo juego', score: 'Puntos', level: 'Nivel', wins: 'Victorias', losses: 'Derrotas', draws: 'Empates',
    rules: 'Reglas', gameOver: '¡Fin del juego!', victory: '¡Victoria!', nextLevel: 'Siguiente nivel',
    easy: 'Fácil', hard: 'Difícil (Minimax)', local2p: '2 Jugadores', yourTurn: 'Tu turno (X)', pcTurn: 'Turno PC (O)',
    p1Turn: 'Turno X', p2Turn: 'Turno O', winX: '¡Gana X!', winO: '¡Gana O!', draw: '¡Empate!',
    rock: 'Piedra', paper: 'Tijera', scissors: 'Papel', rpsPrompt: 'Elige jugada',
    minesLeft: 'Minas', flagMode: 'Bandera 🚩', classicTheme: 'Clásico', mcTheme: 'Minecraft',
    rotationMode: 'Rotación', pause: 'Pausa', resume: 'Reanudar',
    dealNew: 'Repartir', deadlock: '¡Sin movimientos!', foundation: 'Casa',
    nextKeg: 'Siguiente bola', autoMark: 'Auto-marcar', speed: 'Velocidad', slow: 'Lento', normal: 'Normal', fast: 'Rápido', manual: 'Manual',
    lottoWinLine: '¡Línea completada!', lottoWinFull: '¡Cartón lleno! ¡Ganaste!', botWin: '¡Un bot ganó primero!',
    lottoGoal: 'Meta', goal1: '1 Fila', goal2: '2 Filas', goal3: 'Cartón lleno',
    g_tictactoe: 'Tres en Raya', d_tictactoe: 'Contra IA (Minimax) o 2 jugadores.',
    g_rps: 'Piedra, Papel o Tijera', d_rps: 'Duelos rápidos contra la IA.',
    g_minesweeper: 'Buscaminas 9×9', d_minesweeper: '10 minas y tema Clásico / Minecraft.',
    g_snake: 'Serpiente Neón', d_snake: 'Canvas clásico con controles táctiles.',
    g_tetris: 'Tetris', d_tetris: 'Bloques 3D, pieza fantasma y opción de rotación.',
    g_solitaire: 'Solitario Klondike', d_solitaire: 'Doble clic a Casa y detector de bloqueo.',
    g_tanks: 'Tanques 1985', d_tanks: 'Ladrillo, acero, base águila y niveles.',
    g_lotto: 'Loto Clásico', d_lotto: 'Cartones 3×9, bolas 1–90 y bots.',
    r_tictactoe: 'Alinea 3 símbolos iguales.', r_rps: 'Piedra vence tijera, tijera papel, papel piedra.',
    r_minesweeper: 'Abre las casillas seguras.', r_snake: 'Usa flechas o WASD.',
    r_tetris: 'Flechas mueven, ↑ rota, Espacio cae.', r_solitaire: 'Clic para mover, doble clic a Casa.',
    r_tanks: 'Protege el águila y dispara con Espacio.', r_lotto: 'Marca los números 1–90 antes que los bots.',
    g_mortalkombat: 'Mortal Kombat', d_mortalkombat: 'Lucha 2D: 4 luchadores, 3 arenas, combos, X-Ray y Fatality.', r_mortalkombat: 'P1: WASD mover, F/G golpes, S+F gancho, H bloqueo, R/T especiales, Y X-Ray/Fatality.', mk_roster: 'Luchadores', mk_start: '🔥 ¡LUCHAR!', mk_1p: '1P vs IA', mk_2p: '2 Jugadores', mk_practice: 'Práctica', mk_pit: 'El Pozo', mk_temple: 'Templo', mk_nether: 'Inframundo', mk_punch: '👊 Puño', mk_kick: '🦶 Patada', mk_block: '🛡️ Bloqueo', mk_s1: '⚡ Esp 1', mk_s2: '🔥 Esp 2', mk_xray: '💀 X-RAY', mk_ready: '¡Listo para luchar! Usa WASD + F/G/H/R/T/Y o los botones.', mk_pick1: 'Jugador 1', mk_pick2: 'Rival',
    g_roulette: 'Ruleta Rusa', d_roulette: 'Tambor de 6 recámaras, 1–5 balas, Solo / Crupier IA / 2P y medidor de riesgo.', r_roulette: 'Elige 1–5 balas y modo. Gira el tambor o aprieta el gatillo.', rr_solo: 'Solitario', rr_bot: 'vs Crupier (IA)', rr_pvp: '2 Jugadores', rr_bullets: 'Balas', rr_risk: 'Riesgo', rr_spin: '🔄 Girar tambor', rr_fire: '💥 Disparar', rr_ready: 'Tambor cargado. Gira o dispara.', rr_safe: '¡Clic! Recámara vacía.', rr_boom: '¡BANG! Bala real.', rr_clear: '¡Todas las vacías superadas!', rr_log: 'Registro', rr_pin: 'PERCUTOR', rr_streak: 'Racha', rr_best: 'Récord'
  },
  fr: {
    subtitle: 'Obsidian Bento • 10 Jeux Rétro',
    filterAll: 'Tous (10)', filterFav: 'Favoris ⭐', filterArcade: 'Arcade', filterBoard: 'Plateau',
    searchPlaceholder: 'Rechercher...', backToHub: 'Accueil', play: 'Jouer',
    leaderboardTitle: '🏆 Classement', resetScores: 'Réinitialiser', noScores: 'Aucun score.',
    newGame: 'Nouvelle partie', score: 'Score', level: 'Niveau', wins: 'Victoires', losses: 'Défaites', draws: 'Nuls',
    rules: 'Règles', gameOver: 'Partie terminée !', victory: 'Victoire !', nextLevel: 'Niveau suivant',
    easy: 'Facile', hard: 'Difficile', local2p: '2 Joueurs', yourTurn: 'À vous (X)', pcTurn: 'IA (O)',
    p1Turn: 'Tour X', p2Turn: 'Tour O', winX: 'X gagne !', winO: 'O gagne !', draw: 'Égalité !',
    rock: 'Pierre', paper: 'Ciseaux', scissors: 'Feuille', rpsPrompt: 'Choisissez',
    minesLeft: 'Mines', flagMode: 'Drapeau 🚩', classicTheme: 'Classique', mcTheme: 'Minecraft',
    rotationMode: 'Rotation', pause: 'Pause', resume: 'Reprendre',
    dealNew: 'Redistribuer', deadlock: 'Aucun coup possible !', foundation: 'Maison',
    nextKeg: 'Numéro suivant', autoMark: 'Auto-cocher', speed: 'Vitesse', slow: 'Lent', normal: 'Normal', fast: 'Rapide', manual: 'Manuel',
    lottoWinLine: 'Ligne complète !', lottoWinFull: 'Carton plein ! Victoire !', botWin: 'Un bot a gagné !',
    lottoGoal: 'Objectif', goal1: '1 Ligne', goal2: '2 Lignes', goal3: 'Carton plein',
    g_tictactoe: 'Morpion', d_tictactoe: 'Contre IA (Minimax) ou 2 joueurs.',
    g_rps: 'Pierre-Feuille-Ciseaux', d_rps: 'Duels rapides contre l’IA.',
    g_minesweeper: 'Démineur 9×9', d_minesweeper: '10 mines, thème Classique / Minecraft.',
    g_snake: 'Snake Néon', d_snake: 'Jeu Canvas avec croix directionnelle.',
    g_tetris: 'Tetris', d_tetris: 'Blocs 3D, ombre et option rotation.',
    g_solitaire: 'Solitaire', d_solitaire: 'Double-clic vers Maison et détection de blocage.',
    g_tanks: 'Chars 1985', d_tanks: 'Brique, acier, aigle et niveaux.',
    g_lotto: 'Loto Classique', d_lotto: 'Grilles 3×9, numéros 1–90 et bots.',
    r_tictactoe: 'Alignez 3 symboles.', r_rps: 'Règles classiques.', r_minesweeper: 'Évitez les mines.',
    r_snake: 'Flèches ou WASD.', r_tetris: 'Flèches + Espace.', r_solitaire: 'Clic pour déplacer.',
    r_tanks: 'Protégez l’aigle, Espace pour tirer.', r_lotto: 'Complétez votre grille 3×9 avant les bots.',
    g_mortalkombat: 'Mortal Kombat', d_mortalkombat: 'Combat 2D : 4 combattants, 3 arènes, combos, X-Ray et Fatality.', r_mortalkombat: 'J1 : WASD bouger, F/G coups, S+F uppercut, H garde, R/T spéciaux, Y X-Ray/Fatality.', mk_roster: 'Combattants', mk_start: '🔥 COMBATTRE !', mk_1p: '1J vs IA', mk_2p: '2 Joueurs', mk_practice: 'Entraînement', mk_pit: 'La Fosse', mk_temple: 'Temple', mk_nether: 'Nether', mk_punch: '👊 Poing', mk_kick: '🦶 Pied', mk_block: '🛡️ Garde', mk_s1: '⚡ Spéc 1', mk_s2: '🔥 Spéc 2', mk_xray: '💀 X-RAY', mk_ready: 'Prêt au combat ! WASD + F/G/H/R/T/Y ou boutons ci-dessous.', mk_pick1: 'Joueur 1', mk_pick2: 'Adversaire',
    g_roulette: 'Roulette Russe', d_roulette: 'Barillet 6 coups, 1–5 balles, Solo / Croupier IA / 2J et jauge de risque.', r_roulette: 'Choisissez 1–5 balles et un mode. Tournez le barillet ou appuyez sur la détente.', rr_solo: 'Solo', rr_bot: 'vs Croupier (IA)', rr_pvp: '2 Joueurs', rr_bullets: 'Balles', rr_risk: 'Risque', rr_spin: '🔄 Tourner', rr_fire: '💥 Tirer', rr_ready: 'Barillet chargé. Tournez ou tirez.', rr_safe: 'Clic ! Chambre vide.', rr_boom: 'BANG ! Balle réelle.', rr_clear: 'Toutes les chambres vides passées !', rr_log: 'Journal', rr_pin: 'PERCUTEUR', rr_streak: 'Série', rr_best: 'Record'
  },
  'zh-CN': {
    subtitle: 'Obsidian Bento • 10款复古游戏',
    filterAll: '全部游戏 (10)', filterFav: '收藏 ⭐', filterArcade: '街机', filterBoard: '桌面棋牌',
    searchPlaceholder: '搜索游戏...', backToHub: '返回大厅', play: '开始',
    leaderboardTitle: '🏆 排行榜', resetScores: '重置记录', noScores: '暂无记录',
    newGame: '新游戏', score: '得分', level: '关卡', wins: '胜', losses: '负', draws: '平',
    rules: '游戏规则', gameOver: '游戏结束！', victory: '胜利！', nextLevel: '下一关',
    easy: '简单', hard: '困难 (Minimax)', local2p: '双人对战', yourTurn: '轮到你 (X)', pcTurn: '电脑 (O)',
    p1Turn: 'X 回合', p2Turn: 'O 回合', winX: 'X 获胜！', winO: 'O 获胜！', draw: '平局！',
    rock: '石头', paper: '剪刀', scissors: '布', rpsPrompt: '请出拳',
    minesLeft: '地雷', flagMode: '插旗 🚩', classicTheme: '经典', mcTheme: '我的世界',
    rotationMode: '允许旋转', pause: '暂停', resume: '继续',
    dealNew: '重新发牌', deadlock: '无路可走！', foundation: '归位',
    nextKeg: '下一个号码', autoMark: '自动标记', speed: '速度', slow: '慢', normal: '中', fast: '快', manual: '手动',
    lottoWinLine: '完成一行！', lottoWinFull: '满卡获胜！', botWin: '电脑先完成了！',
    lottoGoal: '目标', goal1: '1行', goal2: '2行', goal3: '满卡',
    g_tictactoe: '井字棋', d_tictactoe: '人机对战或本地双人。', g_rps: '石头剪刀布', d_rps: '快速人机对决。',
    g_minesweeper: '扫雷 9×9', d_minesweeper: '10颗雷，支持我的世界主题。', g_snake: '霓虹贪吃蛇', d_snake: '经典画布与屏幕按键。',
    g_tetris: '俄罗斯方块', d_tetris: '拟真3D方块与旋转开关。', g_solitaire: '纸牌接龙', d_solitaire: '双击归位与死局检测。',
    g_tanks: '坦克大战 1985', d_tanks: '砖墙、钢板、老鹰基地与关卡。', g_lotto: '经典乐透', d_lotto: '3×9彩票，1–90号球与机器人。',
    r_tictactoe: '连成三子即胜。', r_rps: '石头胜剪刀，剪刀胜布，布胜石头。', r_minesweeper: '避开地雷。',
    r_snake: '方向键或WASD移动。', r_tetris: '方向键移动，空格硬降。', r_solitaire: '点击移动，双击归位。',
    r_tanks: '保护基地，空格射击。', r_lotto: '比机器人更快填满3×9卡片！',
    g_mortalkombat: '真人快打', d_mortalkombat: '2D格斗：4名战士、3个场地、连招、X-Ray与终结技。', r_mortalkombat: '1P：WASD移动，F/G拳脚，S+F上勾拳，H防御，R/T必杀，Y X-Ray/终结技。', mk_roster: '角色', mk_start: '🔥 开战！', mk_1p: '1P vs AI', mk_2p: '双人', mk_practice: '训练', mk_pit: '深渊桥', mk_temple: '古神殿', mk_nether: '地狱界', mk_punch: '👊 拳', mk_kick: '🦶 脚', mk_block: '🛡️ 防', mk_s1: '⚡ 必杀1', mk_s2: '🔥 必杀2', mk_xray: '💀 X-RAY', mk_ready: '准备战斗！使用 WASD + F/G/H/R/T/Y 或屏幕按键。', mk_pick1: '玩家 1', mk_pick2: '对手',
    g_roulette: '俄罗斯轮盘', d_roulette: '六发左轮弹巢、1–5发子弹、单人/AI庄家/双人模式与实时风险条。', r_roulette: '选择1–5发子弹与模式，旋转弹巢或扣动扳机。', rr_solo: '单人', rr_bot: '对战AI庄家', rr_pvp: '双人', rr_bullets: '子弹数', rr_risk: '当前风险', rr_spin: '🔄 旋转弹巢', rr_fire: '💥 扣动扳机', rr_ready: '弹巢已装填，旋转或开火。', rr_safe: '咔哒！空弹仓，幸存！', rr_boom: '砰！实弹击发！', rr_clear: '所有空仓已通关！胜利！', rr_log: '事件日志', rr_pin: '击针', rr_streak: '连胜', rr_best: '最佳'
  },
  'zh-TW': {
    subtitle: 'Obsidian Bento • 10款復古遊戲',
    filterAll: '全部遊戲 (10)', filterFav: '收藏 ⭐', filterArcade: '街機', filterBoard: '桌面棋牌',
    searchPlaceholder: '搜尋遊戲...', backToHub: '返回大廳', play: '開始',
    leaderboardTitle: '🏆 排行榜', resetScores: '重置紀錄', noScores: '尚無紀錄',
    newGame: '新遊戲', score: '得分', level: '關卡', wins: '勝', losses: '負', draws: '平',
    rules: '遊戲規則', gameOver: '遊戲結束！', victory: '勝利！', nextLevel: '下一關',
    easy: '簡單', hard: '困難', local2p: '雙人', yourTurn: '輪到你 (X)', pcTurn: '電腦 (O)',
    p1Turn: 'X 回合', p2Turn: 'O 回合', winX: 'X 獲勝！', winO: 'O 獲勝！', draw: '平手！',
    rock: '石頭', paper: '剪刀', scissors: '布', rpsPrompt: '請出拳',
    minesLeft: '地雷', flagMode: '插旗 🚩', classicTheme: '經典', mcTheme: '當個創世神',
    rotationMode: '允許旋轉', pause: '暫停', resume: '繼續',
    dealNew: '重新發牌', deadlock: '無路可走！', foundation: '歸位',
    nextKeg: '下一個號碼', autoMark: '自動標記', speed: '速度', slow: '慢', normal: '中', fast: '快', manual: '手動',
    lottoWinLine: '完成一行！', lottoWinFull: '滿卡獲勝！', botWin: '電腦先完成了！',
    lottoGoal: '目標', goal1: '1行', goal2: '2行', goal3: '滿卡',
    g_tictactoe: '井字棋', d_tictactoe: '人機對戰或雙人。', g_rps: '剪刀石頭布', d_rps: '快速對決。',
    g_minesweeper: '踩地雷 9×9', d_minesweeper: '10顆雷與雙主題。', g_snake: '霓虹貪食蛇', d_snake: '經典畫布與觸控鍵。',
    g_tetris: '俄羅斯方塊', d_tetris: '3D方塊與旋轉開關。', g_solitaire: '接龍紙牌', d_solitaire: '雙擊歸位與死局偵測。',
    g_tanks: '坦克大戰 1985', d_tanks: '磚牆、鋼板與基地關卡。', g_lotto: '經典樂透', d_lotto: '3×9卡片、1–90號球與機器人。',
    r_tictactoe: '連成三子即勝。', r_rps: '經典規則。', r_minesweeper: '避開地雷。',
    r_snake: '方向鍵或WASD。', r_tetris: '方向鍵與空白鍵。', r_solitaire: '點擊移動，雙擊歸位。',
    r_tanks: '保護老鷹，空白鍵射擊。', r_lotto: '比機器人更快完成3×9卡片！',
    g_mortalkombat: '真人快打', d_mortalkombat: '2D格鬥：4名戰士、3個場地、連招、X-Ray與終結技。', r_mortalkombat: '1P：WASD移動，F/G拳腳，S+F上勾拳，H防禦，R/T必殺，Y X-Ray/終結技。', mk_roster: '角色', mk_start: '🔥 開戰！', mk_1p: '1P vs AI', mk_2p: '雙人', mk_practice: '訓練', mk_pit: '深淵橋', mk_temple: '古神殿', mk_nether: '地獄界', mk_punch: '👊 拳', mk_kick: '🦶 腳', mk_block: '🛡️ 防', mk_s1: '⚡ 必殺1', mk_s2: '🔥 必殺2', mk_xray: '💀 X-RAY', mk_ready: '準備戰鬥！使用 WASD + F/G/H/R/T/Y 或螢幕按鍵。', mk_pick1: '玩家 1', mk_pick2: '對手',
    g_roulette: '俄羅斯輪盤', d_roulette: '六發左輪彈巢、1–5發子彈、單人/AI莊家/雙人模式與即時風險條。', r_roulette: '選擇1–5發子彈與模式，旋轉彈巢或扣動扳機。', rr_solo: '單人', rr_bot: '對戰AI莊家', rr_pvp: '雙人', rr_bullets: '子彈數', rr_risk: '目前風險', rr_spin: '🔄 旋轉彈巢', rr_fire: '💥 扣動扳機', rr_ready: '彈巢已裝填，旋轉或開火。', rr_safe: '喀噠！空彈倉，倖存！', rr_boom: '砰！實彈擊發！', rr_clear: '所有空倉已通關！勝利！', rr_log: '事件日誌', rr_pin: '擊針', rr_streak: '連勝', rr_best: '最佳'
  },
  kk: {
    subtitle: 'Obsidian Bento • 10 ретро ойын',
    filterAll: 'Барлығы (10)', filterFav: 'Таңдаулы ⭐', filterArcade: 'Аркада', filterBoard: 'Үстел',
    searchPlaceholder: 'Ойын іздеу...', backToHub: 'Хабқа', play: 'Ойнау',
    leaderboardTitle: '🏆 Рекордтар', resetScores: 'Тазалау', noScores: 'Рекордтар жоқ.',
    newGame: 'Жаңа ойын', score: 'Ұпай', level: 'Деңгей', wins: 'Жеңіс', losses: 'Жеңіліс', draws: 'Тең',
    rules: 'Ережелер', gameOver: 'Ойын аяқталды!', victory: 'Жеңіс!', nextLevel: 'Келесі деңгей',
    easy: 'Оңай', hard: 'Қиын', local2p: '2 ойыншы', yourTurn: 'Сіздің кезегіңіз (X)', pcTurn: 'ПК (O)',
    p1Turn: 'X кезегі', p2Turn: 'O кезегі', winX: 'X жеңді!', winO: 'O жеңді!', draw: 'Тең ойын!',
    rock: 'Тас', paper: 'Қайшы', scissors: 'Қағаз', rpsPrompt: 'Таңдаңыз',
    minesLeft: 'Мина', flagMode: 'Жалау 🚩', classicTheme: 'Классика', mcTheme: 'Майнкрафт',
    rotationMode: 'Айналдыру', pause: 'Кідіріс', resume: 'Жалғастыру',
    dealNew: 'Қайта тарату', deadlock: 'Жүріс жоқ!', foundation: 'Үй',
    nextKeg: 'Келесі бөшке', autoMark: 'Автобелгі', speed: 'Жылдамдық', slow: 'Баяу', normal: 'Қалыпты', fast: 'Жылдам', manual: 'Қолмен',
    lottoWinLine: 'Қатар жабылды!', lottoWinFull: 'Толық билет! Жеңіс!', botWin: 'Бот бірінші бітірді!',
    lottoGoal: 'Мақсат', goal1: '1 қатар', goal2: '2 қатар', goal3: 'Толық билет',
    g_tictactoe: 'Крестик-нөлдік', d_tictactoe: 'ПК (Minimax) немесе 2 ойыншы.', g_rps: 'Тас-Қайшы-Қағаз', d_rps: 'ПК-мен жылдам дуэль.',
    g_minesweeper: 'Сапёр 9×9', d_minesweeper: '10 мина және Майнкрафт тақырыбы.', g_snake: 'Неон Жылан', d_snake: 'Canvas және экран батырмалары.',
    g_tetris: 'Тетрис', d_tetris: '3D блоктар және айналу режимі.', g_solitaire: 'Пасьянс Косынка', d_solitaire: 'Қос шерту және тығырық детекторы.',
    g_tanks: 'Танкілер 1985', d_tanks: 'Кірпіш, болат, бүркіт және деңгейлер.', g_lotto: 'Орыс Лотосы', d_lotto: '3×9 билет, 1–90 бөшке және боттар.',
    r_tictactoe: 'Қатарға 3 белгі жинаңыз.', r_rps: 'Классикалық ереже.', r_minesweeper: 'Миналарды айналып өтіңіз.',
    r_snake: 'Көрсеткілер немесе WASD.', r_tetris: 'Көрсеткілер + Бос орын.', r_solitaire: 'Үйге жіберу үшін қос шертіңіз.',
    r_tanks: 'Бүркітті қорғаңыз, ату — Бос орын.', r_lotto: 'Боттардан бұрын 3×9 билетті жабыңыз!',
    g_mortalkombat: 'Mortal Kombat', d_mortalkombat: '2D файтинг: 4 жауынгер, 3 арена, комбо, X-Ray және Fatality.', r_mortalkombat: 'P1: WASD қозғалыс, F/G соққы, S+F апперкот, H блок, R/T арнайы, Y X-Ray/Fatality.', mk_roster: 'Жауынгерлер', mk_start: '🔥 ҰРЫСҚА!', mk_1p: '1P vs ЖИ', mk_2p: '2 Ойыншы', mk_practice: 'Жаттығу', mk_pit: 'Шұңқыр көпірі', mk_temple: 'Ғибадатхана', mk_nether: 'Тозақ', mk_punch: '👊 Қол', mk_kick: '🦶 Аяқ', mk_block: '🛡️ Блок', mk_s1: '⚡ Арн. 1', mk_s2: '🔥 Арн. 2', mk_xray: '💀 X-RAY', mk_ready: 'Ұрысқа дайын! WASD + F/G/H/R/T/Y немесе төмендегі батырмалар.', mk_pick1: 'Ойыншы 1', mk_pick2: 'Қарсылас',
    g_roulette: 'Орыс Рулеткасы', d_roulette: '6 оқтық барабан, 1–5 оқ, Solo / Дилер ЖИ / 2P және тәуекел шкаласы.', r_roulette: '1–5 оқ пен режимді таңдаңыз. Барабанды айналдырыңыз немесе шүріппені басыңыз.', rr_solo: 'Жеке', rr_bot: 'Дилерге қарсы (ЖИ)', rr_pvp: '2 Ойыншы', rr_bullets: 'Оқ саны', rr_risk: 'Атылу қаупі', rr_spin: '🔄 Айналдыру', rr_fire: '💥 Шүріппе', rr_ready: 'Барабан оқталды.', rr_safe: 'Сырт! Ұяшық бос — аман қалдыңыз!', rr_boom: 'АТЫС! Нағыз оқ!', rr_clear: 'Барлық бос ұяшықтар өтілді!', rr_log: 'Журнал', rr_pin: 'СОҚҚЫШ', rr_streak: 'Серия', rr_best: 'Рекорд'
  },
  be: {
    subtitle: 'Obsidian Bento • 10 рэтра-гульняў',
    filterAll: 'Усе гульні (10)', filterFav: 'Абранае ⭐', filterArcade: 'Аркады', filterBoard: 'Настольныя',
    searchPlaceholder: 'Пошук гульні...', backToHub: 'У хаб', play: 'Гуляць',
    leaderboardTitle: '🏆 Рэкорды', resetScores: 'Скінуць', noScores: 'Пакуль няма рэкордаў.',
    newGame: 'Новая гульня', score: 'Лік', level: 'Узровень', wins: 'Перамогі', losses: 'Паразы', draws: 'Нічыі',
    rules: 'Правілы', gameOver: 'Гульня скончана!', victory: 'Перамога!', nextLevel: 'Наступны ўзровень',
    easy: 'Лёгка', hard: 'Складана', local2p: '2 гульцы', yourTurn: 'Ваш ход (X)', pcTurn: 'ПК (O)',
    p1Turn: 'Ход X', p2Turn: 'Ход O', winX: 'Перамог X!', winO: 'Перамог O!', draw: 'Нічыя!',
    rock: 'Камень', paper: 'Нажніцы', scissors: 'Папера', rpsPrompt: 'Абярыце жэст',
    minesLeft: 'Міны', flagMode: 'Сцяг 🚩', classicTheme: 'Класіка', mcTheme: 'Майнкрафт',
    rotationMode: 'Паварот фігур', pause: 'Паўза', resume: 'Працягнуць',
    dealNew: 'Раздаць зноў', deadlock: 'Хадоў больш няма!', foundation: 'Дом',
    nextKeg: 'Наступны бочак', autoMark: 'Аўтаадзнака', speed: 'Хуткасць', slow: 'Павольна', normal: 'Звычайна', fast: 'Хутка', manual: 'Уручную',
    lottoWinLine: 'Радок закрыты!', lottoWinFull: 'Поўны білет! Перамога!', botWin: 'Бот закрыў першым!',
    lottoGoal: 'Мэта', goal1: '1 радок', goal2: '2 радкі', goal3: 'Увесь білет',
    g_tictactoe: 'Крыжыкі-нулікі', d_tictactoe: 'Супраць ПК (Minimax) ці 2 гульцы.', g_rps: 'Камень-Нажніцы-Папера', d_rps: 'Хуткія дуэлі.',
    g_minesweeper: 'Сапёр 9×9', d_minesweeper: '10 мін і тэма Майнкрафт.', g_snake: 'Неонавая Змейка', d_snake: 'Canvas і экранныя кнопкі.',
    g_tetris: 'Тэтрыс', d_tetris: '3D блокі і рэжым павароту.', g_solitaire: 'Пасьянс Касынка', d_solitaire: 'Двайны клік у Дом і тупік.',
    g_tanks: 'Танкі 1985', d_tanks: 'Цэгла, сталь, арол і ўзроўні.', g_lotto: 'Лато', d_lotto: 'Білеты 3×9, бочкі 1–90 і боты.',
    r_tictactoe: 'Збярыце 3 у шэраг.', r_rps: 'Класічныя правілы.', r_minesweeper: 'Адкрыйце бяспечныя клеткі.',
    r_snake: 'Стрэлкі або WASD.', r_tetris: 'Стрэлкі + Прабел.', r_solitaire: 'Двайны клік адпраўляе ў Дом.',
    r_tanks: 'Абараніце арла, стрэл — Прабел.', r_lotto: 'Закрыйце білет 3×9 хутчэй за ботаў!',
    g_mortalkombat: 'Mortal Kombat', d_mortalkombat: 'Файтынг: 4 байцы, 3 арэны, комба, X-Ray і Fatality.', r_mortalkombat: 'P1: WASD рух, F/G удары, S+F аперкот, H блок, R/T спецпрыёмы, Y X-Ray/Fatality.', mk_roster: 'Байцы', mk_start: '🔥 У БОЙ!', mk_1p: '1P vs ШІ', mk_2p: '2 Гульцы', mk_practice: 'Трэніроўка', mk_pit: 'Мост Ямы', mk_temple: 'Храм Багоў', mk_nether: 'Пекла', mk_punch: '👊 Рука', mk_kick: '🦶 Нага', mk_block: '🛡️ Блок', mk_s1: '⚡ Спец 1', mk_s2: '🔥 Спец 2', mk_xray: '💀 X-RAY', mk_ready: 'Гатоўнасць да бою! WASD + F/G/H/R/T/Y або кнопкі ніжэй.', mk_pick1: 'Гулец 1', mk_pick2: 'Супернік',
    g_roulette: 'Руская Рулетка', d_roulette: '6-зарадны барабан, 1–5 патронаў, Solo / Дылер ШІ / 2P і шкала рызыкі.', r_roulette: 'Абярыце 1–5 патронаў і рэжым. Круціце барабан або спускайце курок.', rr_solo: 'Адзіночны', rr_bot: 'Супраць Дылера (ШІ)', rr_pvp: '2 Гульцы', rr_bullets: 'Патронаў', rr_risk: 'Рызыка стрэлу', rr_spin: '🔄 Круціць барабан', rr_fire: '💥 Спусціць курок', rr_ready: 'Барабан зараджаны.', rr_safe: 'Пстрычка! Камора пустая!', rr_boom: 'СТРЭЛ! Баявы патрон!', rr_clear: 'Усе пустыя каморы пройдзены!', rr_log: 'Часопіс', rr_pin: 'БАЁК', rr_streak: 'Серыя', rr_best: 'Рэкорд'
  },
  uk: {
    subtitle: 'Obsidian Bento • 10 ретро-ігор',
    filterAll: 'Усі ігри (10)', filterFav: 'Обране ⭐', filterArcade: 'Аркади', filterBoard: 'Настільні',
    searchPlaceholder: 'Пошук гри...', backToHub: 'До хабу', play: 'Грати',
    leaderboardTitle: '🏆 Рекорди', resetScores: 'Скинути', noScores: 'Поки немає рекордів.',
    newGame: 'Нова гра', score: 'Рахунок', level: 'Рівень', wins: 'Перемоги', losses: 'Поразки', draws: 'Нічиї',
    rules: 'Правила гри', gameOver: 'Гру закінчено!', victory: 'Перемога!', nextLevel: 'Наступний рівень',
    easy: 'Легко', hard: 'Складно (Minimax)', local2p: '2 гравці', yourTurn: 'Ваш хід (X)', pcTurn: 'Хід ПК (O)',
    p1Turn: 'Хід X', p2Turn: 'Хід O', winX: 'Переміг X!', winO: 'Переміг O!', draw: 'Нічия!',
    rock: 'Камінь', paper: 'Ножиці', scissors: 'Папір', rpsPrompt: 'Оберіть жест',
    minesLeft: 'Міни', flagMode: 'Прапор 🚩', classicTheme: 'Класика', mcTheme: 'Майнкрафт',
    rotationMode: 'Обертання фігур', pause: 'Пауза', resume: 'Продовжити',
    dealNew: 'Роздати знову', deadlock: 'Ходів більше немає!', foundation: 'Дім',
    nextKeg: 'Наступна діжка', autoMark: 'Автопозначка', speed: 'Швидкість', slow: 'Повільно', normal: 'Звичайно', fast: 'Швидко', manual: 'Вручну',
    lottoWinLine: 'Рядок закрито!', lottoWinFull: 'Повний квиток! Перемога!', botWin: 'Бот закрив першим!',
    lottoGoal: 'Мета', goal1: '1 рядок', goal2: '2 рядки', goal3: 'Весь квиток',
    g_tictactoe: 'Хрестики-нулики', d_tictactoe: 'Проти ПК (Minimax) або 2 гравці.', g_rps: 'Камінь-Ножиці-Папір', d_rps: 'Швидкі дуелі проти ПК.',
    g_minesweeper: 'Сапер 9×9', d_minesweeper: '10 мін і тема Майнкрафт.', g_snake: 'Неонова Змійка', d_snake: 'Canvas та екранні кнопки.',
    g_tetris: 'Тетріс', d_tetris: '3D блоки та режим обертання.', g_solitaire: 'Пасьянс Косинка', d_solitaire: 'Подвійний клік у Дім і тупик.',
    g_tanks: 'Танчики 1985', d_tanks: 'Цегла, сталь, орел і рівні.', g_lotto: 'Лото', d_lotto: 'Квитки 3×9, діжки 1–90 і боти.',
    r_tictactoe: 'Зберіть 3 символи в ряд.', r_rps: 'Класичні правила.', r_minesweeper: 'Відкрийте безпечні клітинки.',
    r_snake: 'Стрілки або WASD.', r_tetris: 'Стрілки + Пробіл.', r_solitaire: 'Подвійний клік відправляє в Дім.',
    r_tanks: 'Захистіть орла, постріл — Пробіл.', r_lotto: 'Закрийте квиток 3×9 швидше за ботів!',
    g_mortalkombat: 'Mortal Kombat', d_mortalkombat: 'Файтинг: 4 бійці, 3 арени, комбо, X-Ray та Fatality.', r_mortalkombat: 'P1: WASD рух, F/G удари, S+F аперкот, H блок, R/T спецприйоми, Y X-Ray/Fatality.', mk_roster: 'Бійці', mk_start: '🔥 У БІЙ!', mk_1p: '1P vs ШІ', mk_2p: '2 Гравці', mk_practice: 'Тренування', mk_pit: 'Міст Ями', mk_temple: 'Храм Богів', mk_nether: 'Пекло', mk_punch: '👊 Рука', mk_kick: '🦶 Нога', mk_block: '🛡️ Блок', mk_s1: '⚡ Спец 1', mk_s2: '🔥 Спец 2', mk_xray: '💀 X-RAY', mk_ready: 'Готовність до бою! WASD + F/G/H/R/T/Y або кнопки нижче.', mk_pick1: 'Гравець 1', mk_pick2: 'Суперник',
    g_roulette: 'Російська Рулетка', d_roulette: '6-зарядний барабан, 1–5 набоїв, Solo / Дилер ШІ / 2P та шкала ризику.', r_roulette: 'Оберіть 1–5 набоїв і режим. Крутіть барабан або тисніть на курок.', rr_solo: 'Одиночний', rr_bot: 'Проти Дилера (ШІ)', rr_pvp: '2 Гравці', rr_bullets: 'Набоїв', rr_risk: 'Ризик пострілу', rr_spin: '🔄 Крутити барабан', rr_fire: '💥 Натиснути курок', rr_ready: 'Барабан заряджено.', rr_safe: 'Клацання! Камора порожня!', rr_boom: 'ПОСТРІЛ! Бойовий набій!', rr_clear: 'Усі порожні камори пройдено!', rr_log: 'Журнал', rr_pin: 'БОЙОК', rr_streak: 'Серія', rr_best: 'Рекорд'
  },
  uz: {
    subtitle: 'Obsidian Bento • 10 ta retro oʻyin',
    filterAll: 'Barcha oʻyinlar (10)', filterFav: 'Sevimli ⭐', filterArcade: 'Arkada', filterBoard: 'Stol oʻyinlari',
    searchPlaceholder: 'Qidirish...', backToHub: 'Xabga', play: 'Oʻynash',
    leaderboardTitle: '🏆 Rekordlar', resetScores: 'Tozalash', noScores: 'Hali rekordlar yoʻq.',
    newGame: 'Yangi oʻyin', score: 'Hisob', level: 'Bosqich', wins: 'Gʻalaba', losses: 'Magʻlubiyat', draws: 'Durang',
    rules: 'Qoidalar', gameOver: 'Oʻyin tugadi!', victory: 'Gʻalaba!', nextLevel: 'Keyingi bosqich',
    easy: 'Oson', hard: 'Qiyin', local2p: '2 oʻyinchi', yourTurn: 'Sizning navbatingiz (X)', pcTurn: 'PK (O)',
    p1Turn: 'X navbati', p2Turn: 'O navbati', winX: 'X yutdi!', winO: 'O yutdi!', draw: 'Durang!',
    rock: 'Tosh', paper: 'Qaychi', scissors: 'Qogʻoz', rpsPrompt: 'Tanlang',
    minesLeft: 'Minalar', flagMode: 'Bayroq 🚩', classicTheme: 'Klassika', mcTheme: 'Minecraft',
    rotationMode: 'Aylantirish', pause: 'Pauza', resume: 'Davom etish',
    dealNew: 'Qayta tarqatish', deadlock: 'Yurish qolmadi!', foundation: 'Uy',
    nextKeg: 'Keyingi raqam', autoMark: 'Avto-belgi', speed: 'Tezlik', slow: 'Sekin', normal: 'Oʻrta', fast: 'Tez', manual: 'Qoʻlda',
    lottoWinLine: 'Qator yopildi!', lottoWinFull: 'Toʻliq bilet! Gʻalaba!', botWin: 'Bot birinchi yopdi!',
    lottoGoal: 'Maqsad', goal1: '1 qator', goal2: '2 qator', goal3: 'Toʻliq bilet',
    g_tictactoe: 'X-O oʻyini', d_tictactoe: 'PK (Minimax) yoki 2 oʻyinchi.', g_rps: 'Tosh-Qaychi-Qogʻoz', d_rps: 'PK bilan tezkor duel.',
    g_minesweeper: 'Sapyor 9×9', d_minesweeper: '10 ta mina va Minecraft mavzusi.', g_snake: 'Neon Ilon', d_snake: 'Canvas va ekran tugmalari.',
    g_tetris: 'Tetris', d_tetris: '3D bloklar va aylantirish rejimi.', g_solitaire: 'Karta Soliter', d_solitaire: 'Ikki marta bosish va tupik detektori.',
    g_tanks: 'Tanklar 1985', d_tanks: 'Gʻisht, poʻlat, burgut va bosqichlar.', g_lotto: 'Loto', d_lotto: '3×9 bilet, 1–90 raqamlar va botlar.',
    r_tictactoe: '3 ta belgini bir qatorga tizing.', r_rps: 'Klassik qoidalar.', r_minesweeper: 'Minalardan saqlaning.',
    r_snake: 'Strelkalar yoki WASD.', r_tetris: 'Strelkalar + Probel.', r_solitaire: 'Uyga yuborish uchun ikki marta bosing.',
    r_tanks: 'Burgutni himoya qiling, otish — Probel.', r_lotto: 'Botlardan tezroq 3×9 biletni yoping!',
    g_mortalkombat: 'Mortal Kombat', d_mortalkombat: '2D jang: 4 jangchi, 3 arena, kombo, X-Ray va Fatality.', r_mortalkombat: 'P1: WASD harakat, F/G zarba, S+F apperkot, H blok, R/T maxsus, Y X-Ray/Fatality.', mk_roster: 'Jangchilar', mk_start: '🔥 JANGGA!', mk_1p: '1P vs SI', mk_2p: '2 Oʻyinchi', mk_practice: 'Mashq', mk_pit: 'Chuqur koʻprigi', mk_temple: 'Ibodatxona', mk_nether: 'Doʻzax', mk_punch: '👊 Musht', mk_kick: '🦶 Tepki', mk_block: '🛡️ Blok', mk_s1: '⚡ Maxsus 1', mk_s2: '🔥 Maxsus 2', mk_xray: '💀 X-RAY', mk_ready: 'Jangga tayyor! WASD + F/G/H/R/T/Y yoki quyidagi tugmalar.', mk_pick1: 'Oʻyinchi 1', mk_pick2: 'Raqib',
    g_roulette: 'Rus Ruletkasi', d_roulette: '6 oʻqli baraban, 1–5 patron, Solo / Diler SI / 2P va xavf koʻrsatkichi.', r_roulette: '1–5 patron va rejimni tanlang. Barabanni aylantiring yoki tepkini bosing.', rr_solo: 'Yakka', rr_bot: 'Dilerga qarshi (SI)', rr_pvp: '2 Oʻyinchi', rr_bullets: 'Patronlar', rr_risk: 'Otish xavfi', rr_spin: '🔄 Aylantirish', rr_fire: '💥 Tepkini bosish', rr_ready: 'Baraban oʻqlandi.', rr_safe: 'Chiq! Boʻsh uyacha — omon qoldingiz!', rr_boom: 'OTISH! Haqiqiy oʻq!', rr_clear: 'Barcha boʻsh uyachalar oʻtildi!', rr_log: 'Jurnal', rr_pin: 'ZARBA', rr_streak: 'Seriya', rr_best: 'Rekord'
  }
};

let currentLang = 'ru';
function t(key) {
  return (translations[currentLang] && translations[currentLang][key]) || translations.en[key] || key;
}

// =========================================================================
// 2. AUDIO ENGINE (Web Audio API SFX + 8-bit BGM)
// =========================================================================
const AudioEngine = {
  ctx: null,
  sfxEnabled: true,
  bgmEnabled: false,
  bgmTimer: null,
  bgmStep: 0,
  melody: [261.63, 329.63, 392.00, 523.25, 392.00, 329.63, 293.66, 349.23, 440.00, 349.23, 293.66, 246.94],
  init() {
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) this.ctx = new AC();
    }
    if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume();
  },
  tone(freq, dur = 0.08, type = 'square', vol = 0.07) {
    if (!this.sfxEnabled) return;
    this.init();
    if (!this.ctx) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, this.ctx.currentTime);
    gain.gain.setValueAtTime(vol, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + dur);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start();
    osc.stop(this.ctx.currentTime + dur);
  },
  click() { this.tone(540, 0.05, 'triangle', 0.06); },
  win() {
    [523, 659, 784, 1046].forEach((f, i) => setTimeout(() => this.tone(f, 0.12, 'square', 0.07), i * 85));
  },
  lose() {
    [300, 240, 180].forEach((f, i) => setTimeout(() => this.tone(f, 0.14, 'sawtooth', 0.07), i * 100));
  },
  boom() { this.tone(110, 0.18, 'sawtooth', 0.09); },
  toggleBgm() {
    this.bgmEnabled = !this.bgmEnabled;
    if (this.bgmEnabled) {
      this.init();
      this.bgmTimer = setInterval(() => {
        if (!this.bgmEnabled || !this.ctx) return;
        const freq = this.melody[this.bgmStep % this.melody.length];
        this.bgmStep++;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'square';
        osc.frequency.setValueAtTime(freq, this.ctx.currentTime);
        gain.gain.setValueAtTime(0.025, this.ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.16);
        osc.connect(gain); gain.connect(this.ctx.destination);
        osc.start(); osc.stop(this.ctx.currentTime + 0.17);
      }, 230);
    } else {
      clearInterval(this.bgmTimer);
      this.bgmTimer = null;
    }
    return this.bgmEnabled;
  }
};

// =========================================================================
// 3. STATE, STORAGE, LEADERBOARD & HELPERS
// =========================================================================
const GAMES_META = [
  { id: 'roulette', icon: '🎲', cat: 'board', badge: '6-Chamber' },
  { id: 'mortalkombat', icon: '⚔️', cat: 'arcade', badge: '2D Fighting' },
  { id: 'lotto', icon: '🎱', cat: 'board', badge: '3×9 • 1–90' },
  { id: 'tanks', icon: '🛡️', cat: 'arcade', badge: '1985' },
  { id: 'solitaire', icon: '🃏', cat: 'board', badge: 'Cards' },
  { id: 'tetris', icon: '🧱', cat: 'arcade', badge: '3D + Ghost' },
  { id: 'snake', icon: '🐍', cat: 'arcade', badge: 'Neon' },
  { id: 'minesweeper', icon: '💣', cat: 'board', badge: '9×9' },
  { id: 'tictactoe', icon: '❌', cat: 'board', badge: 'Minimax' },
  { id: 'rps', icon: '✊', cat: 'board', badge: 'Arcade' }
];

const ACCENTS = [
  { id: 'cyan', color: '#22d3ee' }, { id: 'purple', color: '#a855f7' },
  { id: 'emerald', color: '#10b981' }, { id: 'rose', color: '#f43f5e' },
  { id: 'amber', color: '#f59e0b' }, { id: 'blue', color: '#3b82f6' },
  { id: 'indigo', color: '#6366f1' }, { id: 'lime', color: '#84cc16' }
];

function safeGet(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch { return fallback; }
}
function safeSet(key, val) {
  try { localStorage.setItem(key, JSON.stringify(val)); } catch {}
}

let favorites = safeGet('rgh_favs', []);
let gameOrder = safeGet('rgh_order', GAMES_META.map(g => g.id));
let leaderboard = safeGet('rgh_lb', {});
let activeFilter = 'all';
let activeGame = null;
let activeCleanup = null;
let animationsEnabled = true;

function recordScore(gameId, scoreVal, label) {
  if (!leaderboard[gameId]) leaderboard[gameId] = [];
  leaderboard[gameId].push({
    score: scoreVal,
    label: label || String(scoreVal),
    date: new Date().toLocaleDateString()
  });
  leaderboard[gameId].sort((a, b) => b.score - a.score);
  leaderboard[gameId] = leaderboard[gameId].slice(0, 8);
  safeSet('rgh_lb', leaderboard);
}

function showToast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(el._t);
  el._t = setTimeout(() => el.classList.remove('show'), 2200);
}

function applyShake(el) {
  if (!animationsEnabled || !el) return;
  el.classList.remove('shake-active');
  void el.offsetWidth;
  el.classList.add('shake-active');
}

// =========================================================================
// 4. HUB RENDERING, CLOCK, THEME, ACCENTS, DND
// =========================================================================
function updateClock() {
  const now = new Date();
  document.getElementById('clockTime').textContent = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  document.getElementById('clockDate').textContent = now.toLocaleDateString(currentLang === 'zh-CN' ? 'zh-CN' : currentLang, { weekday: 'short', day: 'numeric', month: 'short' });
}

function applyI18n() {
  document.querySelectorAll('[data-i18n]').forEach(el => {
    el.textContent = t(el.getAttribute('data-i18n'));
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    el.placeholder = t(el.getAttribute('data-i18n-placeholder'));
  });
  document.getElementById('curLangCode').textContent = currentLang.toUpperCase();
  renderHub();
  if (activeGame) {
    document.getElementById('stageTitle').textContent = t('g_' + activeGame);
  }
  updateClock();
}

let dragSrcId = null;
function renderHub() {
  const grid = document.getElementById('gamesGrid');
  const query = document.getElementById('gameSearch').value.trim().toLowerCase();
  const ordered = gameOrder
    .map(id => GAMES_META.find(g => g.id === id))
    .filter(Boolean);
  GAMES_META.forEach(g => { if (!ordered.some(o => o.id === g.id)) ordered.push(g); });

  grid.innerHTML = '';
  ordered.forEach(g => {
    const isFav = favorites.includes(g.id);
    if (activeFilter === 'fav' && !isFav) return;
    if (activeFilter === 'arcade' && g.cat !== 'arcade') return;
    if (activeFilter === 'board' && g.cat !== 'board') return;
    const title = t('g_' + g.id);
    const desc = t('d_' + g.id);
    if (query && !title.toLowerCase().includes(query) && !desc.toLowerCase().includes(query)) return;

    const card = document.createElement('article');
    card.className = 'game-card';
    card.draggable = true;
    card.dataset.id = g.id;
    card.innerHTML = `
      <div class="card-top">
        <div class="card-icon">${g.icon}</div>
        <button class="fav-btn ${isFav ? 'active' : ''}" data-fav="${g.id}" title="Favorite">${isFav ? '★' : '☆'}</button>
      </div>
      <div class="card-title">${title}</div>
      <div class="card-desc">${desc}</div>
      <div class="card-footer">
        <span class="card-badge">${g.badge}</span>
        <button class="play-btn" data-play="${g.id}">${t('play')}</button>
      </div>
    `;

    card.addEventListener('dragstart', e => {
      dragSrcId = g.id;
      card.classList.add('dragging');
      e.dataTransfer.effectAllowed = 'move';
    });
    card.addEventListener('dragend', () => {
      card.classList.remove('dragging');
      document.querySelectorAll('.game-card').forEach(c => c.classList.remove('drag-over'));
    });
    card.addEventListener('dragover', e => {
      e.preventDefault();
      if (dragSrcId && dragSrcId !== g.id) card.classList.add('drag-over');
    });
    card.addEventListener('dragleave', () => card.classList.remove('drag-over'));
    card.addEventListener('drop', e => {
      e.preventDefault();
      if (!dragSrcId || dragSrcId === g.id) return;
      const fromIdx = gameOrder.indexOf(dragSrcId);
      const toIdx = gameOrder.indexOf(g.id);
      if (fromIdx > -1 && toIdx > -1) {
        gameOrder.splice(fromIdx, 1);
        gameOrder.splice(toIdx, 0, dragSrcId);
        safeSet('rgh_order', gameOrder);
        renderHub();
      }
    });

    card.querySelector('[data-fav]').addEventListener('click', e => {
      e.stopPropagation();
      AudioEngine.click();
      if (favorites.includes(g.id)) favorites = favorites.filter(x => x !== g.id);
      else favorites.push(g.id);
      safeSet('rgh_favs', favorites);
      renderHub();
    });

    card.querySelector('[data-play]').addEventListener('click', () => {
      AudioEngine.click();
      openGame(g.id);
    });

    grid.appendChild(card);
  });
}

function openGame(id) {
  if (activeCleanup) { activeCleanup(); activeCleanup = null; }
  activeGame = id;
  document.getElementById('hubView').classList.add('hidden');
  document.getElementById('gameStage').classList.add('active');
  document.getElementById('stageTitle').textContent = t('g_' + id);
  document.getElementById('stageControls').innerHTML = '';
  document.getElementById('gameBody').innerHTML = '';

  const runners = {
    tictactoe: initTicTacToe,
    rps: initRPS,
    minesweeper: initMinesweeper,
    snake: initSnake,
    tetris: initTetris,
    solitaire: initSolitaire,
    tanks: initTanks,
    lotto: initLotto,
    mortalkombat: initMortalKombat,
    roulette: initRoulette
  };
  if (runners[id]) activeCleanup = runners[id]() || null;
}

function backToHub() {
  if (activeCleanup) { activeCleanup(); activeCleanup = null; }
  activeGame = null;
  document.getElementById('gameStage').classList.remove('active');
  document.getElementById('hubView').classList.remove('hidden');
}

// =========================================================================
// GAME 1: TIC-TAC-TOE (Minimax + 2P)
// =========================================================================
function initTicTacToe() {
  const ctrl = document.getElementById('stageControls');
  const body = document.getElementById('gameBody');
  let mode = 'hard';
  let board = Array(10).fill('');
  let turn = 'X';
  let over = false;
  let winLine = [];

  ctrl.innerHTML = `
    <select class="glass-select" id="tttMode">
      <option value="hard">${t('hard')}</option>
      <option value="easy">${t('easy')}</option>
      <option value="2p">${t('local2p')}</option>
    </select>
    <button class="btn-primary" id="tttReset">${t('newGame')}</button>
  `;
  body.innerHTML = `
    <div class="status-bar" id="tttStatus">${t('yourTurn')}</div>
    <div class="ttt-board" id="tttBoard"></div>
    <details class="rules-box"><summary>${t('rules')}</summary><p>${t('r_tictactoe')}</p></details>
  `;

  const wins = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
  function checkWin(b) {
    for (const w of wins) {
      if (b[w[0]] && b[w[0]] === b[w[1]] && b[w[1]] === b[w[2]]) return { winner: b[w[0]], line: w };
    }
    return b.every(Boolean) ? { winner: 'D', line: [] } : null;
  }

  function minimax(b, isMax) {
    const res = checkWin(b);
    if (res) return res.winner === 'O' ? 10 : res.winner === 'X' ? -10 : 0;
    let best = isMax ? -Infinity : Infinity;
    for (let i = 0; i < 9; i++) {
      if (!b[i]) {
        b[i] = isMax ? 'O' : 'X';
        const val = minimax(b, !isMax);
        b[i] = '';
        best = isMax ? Math.max(best, val) : Math.min(best, val);
      }
    }
    return best;
  }

  function aiMove() {
    if (over) return;
    const empty = board.map((v, i) => v ? -1 : i).filter(i => i !== -1);
    if (!empty.length) return;
    let move = empty[Math.floor(Math.random() * empty.length)];
    if (mode === 'hard') {
      let bestVal = -Infinity;
      for (const i of empty) {
        board[i] = 'O';
        const val = minimax(board, false);
        board[i] = '';
        if (val > bestVal) { bestVal = val; move = i; }
      }
    }
    makeMove(move, 'O');
  }

  function makeMove(idx, sym) {
    if (board[idx] || over) return;
    board[idx] = sym;
    AudioEngine.click();
    const res = checkWin(board);
    if (res) {
      over = true;
      winLine = res.line;
      const st = document.getElementById('tttStatus');
      if (res.winner === 'X') {
        st.textContent = t('winX'); AudioEngine.win(); recordScore('tictactoe', 100, t('winX'));
      } else if (res.winner === 'O') {
        st.textContent = t('winO'); AudioEngine.lose();
      } else {
        st.textContent = t('draw');
      }
    } else {
      turn = sym === 'X' ? 'O' : 'X';
      document.getElementById('tttStatus').textContent =
        mode === '2p' ? (turn === 'X' ? t('p1Turn') : t('p2Turn')) : (turn === 'X' ? t('yourTurn') : t('pcTurn'));
    }
    render();
    if (!over && mode !== '2p' && turn === 'O') setTimeout(aiMove, 260);
  }

  function render() {
    const el = document.getElementById('tttBoard');
    el.innerHTML = '';
    board.forEach((v, i) => {
      const btn = document.createElement('button');
      btn.className = 'ttt-cell' + (winLine.includes(i) ? ' win' : '');
      btn.textContent = v;
      btn.style.color = v === 'X' ? 'var(--accent)' : '#f472b6';
      btn.onclick = () => {
        if (mode !== '2p' && turn === 'O') return;
        makeMove(i, turn);
      };
      el.appendChild(btn);
    });
  }

  function reset() {
    board = Array(10).fill(''); turn = 'X'; over = false; winLine = [];
    document.getElementById('tttStatus').textContent = mode === '2p' ? t('p1Turn') : t('yourTurn');
    render();
  }

  document.getElementById('tttMode').onchange = e => { mode = e.target.value; reset(); };
  document.getElementById('tttReset').onclick = reset;
  render();
}

// =========================================================================
// GAME 2: ROCK PAPER SCISSORS
// =========================================================================
function initRPS() {
  const body = document.getElementById('gameBody');
  let w = 0, l = 0, d = 0;
  const icons = { r: '🪨', p: '✂️', s: '📄' };
  body.innerHTML = `
    <div class="status-bar" id="rpsStats">${t('wins')}: 0 | ${t('losses')}: 0 | ${t('draws')}: 0</div>
    <div class="rps-arena"><span id="rpsPlayer">❔</span><span style="font-size:1.2rem;opacity:.6">VS</span><span id="rpsAi">❔</span></div>
    <div class="status-bar" id="rpsMsg">${t('rpsPrompt')}</div>
    <div class="rps-choices">
      <button class="rps-btn" data-m="r">🪨<span class="lbl">${t('rock')}</span></button>
      <button class="rps-btn" data-m="p">✂️<span class="lbl">${t('paper')}</span></button>
      <button class="rps-btn" data-m="s">📄<span class="lbl">${t('scissors')}</span></button>
    </div>
    <details class="rules-box"><summary>${t('rules')}</summary><p>${t('r_rps')}</p></details>
  `;
  body.querySelectorAll('.rps-btn').forEach(b => {
    b.onclick = () => {
      const pm = b.dataset.m;
      const opts = ['r', 'p', 's'];
      const am = opts[Math.floor(Math.random() * 3)];
      document.getElementById('rpsPlayer').textContent = icons[pm];
      document.getElementById('rpsAi').textContent = icons[am];
      const msg = document.getElementById('rpsMsg');
      if (pm === am) { d++; msg.textContent = t('draw'); AudioEngine.click(); }
      else if ((pm==='r'&&am==='p')||(pm==='p'&&am==='s')||(pm==='s'&&am==='r')) {
        w++; msg.textContent = t('victory'); AudioEngine.win(); recordScore('rps', w, `${w} ${t('wins')}`);
      } else {
        l++; msg.textContent = t('gameOver'); AudioEngine.lose();
      }
      document.getElementById('rpsStats').textContent = `${t('wins')}: ${w} | ${t('losses')}: ${l} | ${t('draws')}: ${d}`;
    };
  });
}

// =========================================================================
// GAME 3: MINESWEEPER (9x9, 10 mines, Classic & Minecraft theme)
// =========================================================================
function initMinesweeper() {
  const ctrl = document.getElementById('stageControls');
  const body = document.getElementById('gameBody');
  const SIZE = 9, MINES = 10;
  let grid = [], first = true, over = false, flagMode = false, mcTheme = false, flags = 0;

  ctrl.innerHTML = `
    <button class="btn-secondary" id="msFlagBtn">${t('flagMode')}</button>
    <button class="btn-secondary" id="msThemeBtn">${t('classicTheme')}</button>
    <button class="btn-primary" id="msReset">${t('newGame')}</button>
  `;
  body.innerHTML = `
    <div class="status-bar" id="msStatus">${t('minesLeft')}: ${MINES}</div>
    <div class="ms-grid" id="msGrid"></div>
    <details class="rules-box"><summary>${t('rules')}</summary><p>${t('r_minesweeper')}</p></details>
  `;

  function setup() {
    grid = Array.from({ length: SIZE * SIZE }, () => ({ mine: false, rev: false, flag: false, adj: 0 }));
    first = true; over = false; flags = 0;
    document.getElementById('msStatus').textContent = `${t('minesLeft')}: ${MINES}`;
    render();
  }

  function placeMines(safeIdx) {
    let placed = 0;
    while (placed < MINES) {
      const i = Math.floor(Math.random() * SIZE * SIZE);
      if (i !== safeIdx && !grid[i].mine) { grid[i].mine = true; placed++; }
    }
    for (let r = 0; r < SIZE; r++) {
      for (let c = 0; c < SIZE; c++) {
        const idx = r * SIZE + c;
        if (grid[idx].mine) continue;
        let cnt = 0;
        for (let dr = -1; dr <= 1; dr++) for (let dc = -1; dc <= 1; dc++) {
          const nr = r + dr, nc = c + dc;
          if (nr >= 0 && nr < SIZE && nc >= 0 && nc < SIZE && grid[nr * SIZE + nc].mine) cnt++;
        }
        grid[idx].adj = cnt;
      }
    }
  }

  function reveal(idx) {
    if (over || grid[idx].rev || grid[idx].flag) return;
    if (first) { placeMines(idx); first = false; }
    grid[idx].rev = true;
    if (grid[idx].mine) {
      over = true;
      grid.forEach(c => { if (c.mine) c.rev = true; });
      AudioEngine.boom();
      applyShake(document.getElementById('msGrid'));
      document.getElementById('msStatus').textContent = t('gameOver');
      render();
      return;
    }
    AudioEngine.click();
    if (grid[idx].adj === 0) {
      const r = Math.floor(idx / SIZE), c = idx % SIZE;
      for (let dr = -1; dr <= 1; dr++) for (let dc = -1; dc <= 1; dc++) {
        const nr = r + dr, nc = c + dc;
        if (nr >= 0 && nr < SIZE && nc >= 0 && nc < SIZE) reveal(nr * SIZE + nc);
      }
    }
    if (grid.filter(c => !c.mine && !c.rev).length === 0) {
      over = true;
      AudioEngine.win();
      document.getElementById('msStatus').textContent = t('victory');
      recordScore('minesweeper', 100, t('victory'));
    }
    render();
  }

  function toggleFlag(idx) {
    if (over || grid[idx].rev) return;
    grid[idx].flag = !grid[idx].flag;
    flags += grid[idx].flag ? 1 : -1;
    AudioEngine.click();
    document.getElementById('msStatus').textContent = `${t('minesLeft')}: ${MINES - flags}`;
    render();
  }

  function render() {
    const el = document.getElementById('msGrid');
    el.className = 'ms-grid' + (mcTheme ? ' mc-theme' : '');
    el.innerHTML = '';
    grid.forEach((cell, idx) => {
      const b = document.createElement('button');
      b.className = 'ms-cell' + (cell.rev ? ' revealed' : '');
      if (cell.rev) {
        b.textContent = cell.mine ? (mcTheme ? '🧨' : '💣') : (cell.adj || '');
      } else if (cell.flag) {
        b.textContent = '🚩';
      }
      b.onclick = () => flagMode ? toggleFlag(idx) : reveal(idx);
      b.oncontextmenu = e => { e.preventDefault(); toggleFlag(idx); };
      el.appendChild(b);
    });
  }

  document.getElementById('msFlagBtn').onclick = e => {
    flagMode = !flagMode;
    e.target.classList.toggle('active', flagMode);
  };
  document.getElementById('msThemeBtn').onclick = e => {
    mcTheme = !mcTheme;
    e.target.textContent = mcTheme ? t('mcTheme') : t('classicTheme');
    render();
  };
  document.getElementById('msReset').onclick = setup;
  setup();
}

// =========================================================================
// GAME 4: NEON SNAKE (Canvas + D-pad + Shake)
// =========================================================================
function initSnake() {
  const ctrl = document.getElementById('stageControls');
  const body = document.getElementById('gameBody');
  ctrl.innerHTML = `<button class="btn-primary" id="snReset">${t('newGame')}</button>`;
  body.innerHTML = `
    <div class="status-bar" id="snScore">${t('score')}: 0</div>
    <div class="canvas-wrap" id="snWrap">
      <canvas id="snCanvas" width="360" height="360"></canvas>
      <div class="canvas-overlay" id="snOver">
        <h3>${t('gameOver')}</h3>
        <button class="btn-primary" id="snOverBtn">${t('newGame')}</button>
      </div>
    </div>
    <div class="dpad">
      <div></div><button data-dir="U">▲</button><div></div>
      <button data-dir="L">◀</button><button data-dir="D">▼</button><button data-dir="R">▶</button>
    </div>
    <details class="rules-box"><summary>${t('rules')}</summary><p>${t('r_snake')}</p></details>
  `;

  const ctx = document.getElementById('snCanvas').getContext('2d');
  const G = 18, CELL = 20;
  let snake, dir, nextDir, food, score, dead, timer;

  function start() {
    snake = [{x:9,y:9},{x:8,y:9},{x:7,y:9}];
    dir = {x:1,y:0}; nextDir = {x:1,y:0};
    score = 0; dead = false;
    spawnFood();
    document.getElementById('snOver').classList.remove('show');
    document.getElementById('snScore').textContent = `${t('score')}: 0`;
    clearInterval(timer);
    timer = setInterval(tick, 120);
    draw();
  }

  function spawnFood() {
    do {
      food = { x: Math.floor(Math.random()*G), y: Math.floor(Math.random()*G) };
    } while (snake.some(s => s.x === food.x && s.y === food.y));
  }

  function tick() {
    if (dead) return;
    dir = nextDir;
    const head = { x: snake[0].x + dir.x, y: snake[0].y + dir.y };
    if (head.x < 0 || head.x >= G || head.y < 0 || head.y >= G || snake.some(s => s.x === head.x && s.y === head.y)) {
      dead = true; clearInterval(timer);
      AudioEngine.boom();
      applyShake(document.getElementById('snWrap'));
      document.getElementById('snOver').classList.add('show');
      if (score > 0) recordScore('snake', score, `${score}`);
      return;
    }
    snake.unshift(head);
    if (head.x === food.x && head.y === food.y) {
      score += 10;
      AudioEngine.tone(720, 0.06, 'sine', 0.08);
      document.getElementById('snScore').textContent = `${t('score')}: ${score}`;
      spawnFood();
    } else snake.pop();
    draw();
  }

  function draw() {
    ctx.fillStyle = '#060a14';
    ctx.fillRect(0, 0, 360, 360);
    ctx.strokeStyle = 'rgba(255,255,255,0.04)';
    for (let i = 0; i <= G; i++) {
      ctx.beginPath(); ctx.moveTo(i*CELL, 0); ctx.lineTo(i*CELL, 360); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(0, i*CELL); ctx.lineTo(360, i*CELL); ctx.stroke();
    }
    ctx.fillStyle = '#f43f5e';
    ctx.beginPath();
    ctx.arc(food.x*CELL + CELL/2, food.y*CELL + CELL/2, 7, 0, Math.PI*2);
    ctx.fill();

    snake.forEach((s, idx) => {
      ctx.fillStyle = idx === 0 ? '#22d3ee' : '#0891b2';
      ctx.fillRect(s.x*CELL + 2, s.y*CELL + 2, CELL - 4, CELL - 4);
    });
  }

  function setDir(d) {
    if (d === 'U' && dir.y !== 1) nextDir = {x:0,y:-1};
    if (d === 'D' && dir.y !== -1) nextDir = {x:0,y:1};
    if (d === 'L' && dir.x !== 1) nextDir = {x:-1,y:0};
    if (d === 'R' && dir.x !== -1) nextDir = {x:1,y:0};
  }

  const onKey = e => {
    const map = { ArrowUp:'U', KeyW:'U', ArrowDown:'D', KeyS:'D', ArrowLeft:'L', KeyA:'L', ArrowRight:'R', KeyD:'R' };
    if (map[e.code]) { e.preventDefault(); setDir(map[e.code]); }
  };
  window.addEventListener('keydown', onKey);
  body.querySelectorAll('[data-dir]').forEach(b => b.onclick = () => setDir(b.dataset.dir));
  document.getElementById('snReset').onclick = start;
  document.getElementById('snOverBtn').onclick = start;
  start();
  return () => { clearInterval(timer); window.removeEventListener('keydown', onKey); };
}

// =========================================================================
// GAME 5: TETRIS (3D blocks, Ghost piece, Rotation toggle, Shake)
// =========================================================================
function initTetris() {
  const ctrl = document.getElementById('stageControls');
  const body = document.getElementById('gameBody');
  let allowRotation = true;
  ctrl.innerHTML = `
    <label style="display:flex;align-items:center;gap:6px;font-size:.85rem;font-weight:600;cursor:pointer;">
      <input type="checkbox" id="tetRot" checked /> ${t('rotationMode')}
    </label>
    <button class="btn-primary" id="tetReset">${t('newGame')}</button>
  `;
  body.innerHTML = `
    <div class="status-bar" id="tetScore">${t('score')}: 0</div>
    <div class="canvas-wrap" id="tetWrap">
      <canvas id="tetCanvas" width="240" height="440"></canvas>
      <div class="canvas-overlay" id="tetOver">
        <h3>${t('gameOver')}</h3>
        <button class="btn-primary" id="tetOverBtn">${t('newGame')}</button>
      </div>
    </div>
    <div style="display:flex;gap:8px;">
      <button class="btn-secondary" id="tetL">◀</button>
      <button class="btn-secondary" id="tetU">⟳</button>
      <button class="btn-secondary" id="tetD">▼</button>
      <button class="btn-secondary" id="tetR">▶</button>
      <button class="btn-primary" id="tetDrop">⤓</button>
    </div>
    <details class="rules-box"><summary>${t('rules')}</summary><p>${t('r_tetris')}</p></details>
  `;

  const ctx = document.getElementById('tetCanvas').getContext('2d');
  const COLS = 10, ROWS = 20, BS = 22;
  ctx.canvas.width = COLS * BS; ctx.canvas.height = ROWS * BS;
  const SHAPES = [
    [[1,1,1,1]], [[1,1],[1,1]], [[0,1,0],[1,1,1]], [[1,0,0],[1,1,1]],
    [[0,0,1],[1,1,1]], [[1,1,0],[0,1,1]], [[0,1,1],[1,1,0]]
  ];
  const COLORS = ['#22d3ee','#facc15','#a855f7','#3b82f6','#f97316','#10b981','#f43f5e'];
  let board, piece, score, dead, timer;

  function newPiece() {
    const i = Math.floor(Math.random() * SHAPES.length);
    return { m: SHAPES[i].map(r => [...r]), c: COLORS[i], x: 3, y: 0 };
  }
  function collide(p, ox = 0, oy = 0, mat = p.m) {
    for (let r = 0; r < mat.length; r++) for (let c = 0; c < mat[r].length; c++) {
      if (!mat[r][c]) continue;
      const nx = p.x + c + ox, ny = p.y + r + oy;
      if (nx < 0 || nx >= COLS || ny >= ROWS || (ny >= 0 && board[ny][nx])) return true;
    }
    return false;
  }
  function merge() {
    piece.m.forEach((row, r) => row.forEach((v, c) => {
      if (v && piece.y + r >= 0) board[piece.y + r][piece.x + c] = piece.c;
    }));
  }
  function clearLines() {
    let cleared = 0;
    board = board.filter(row => {
      if (row.every(Boolean)) { cleared++; return false; }
      return true;
    });
    while (board.length < ROWS) board.unshift(Array(COLS).fill(null));
    if (cleared > 0) {
      score += cleared * 100;
      AudioEngine.win();
      applyShake(document.getElementById('tetWrap'));
      document.getElementById('tetScore').textContent = `${t('score')}: ${score}`;
    }
  }
  function rotate() {
    if (!allowRotation || dead) return;
    const m = piece.m[0].map((_, i) => piece.m.map(r => r[i]).reverse());
    if (!collide(piece, 0, 0, m)) { piece.m = m; AudioEngine.click(); draw(); }
  }
  function step() {
    if (dead) return;
    if (!collide(piece, 0, 1)) piece.y++;
    else {
      merge(); clearLines();
      piece = newPiece();
      if (collide(piece, 0, 0)) {
        dead = true; clearInterval(timer);
        AudioEngine.lose();
        document.getElementById('tetOver').classList.add('show');
        if (score > 0) recordScore('tetris', score, `${score}`);
      }
    }
    draw();
  }
  function drawBlock(x, y, color, ghost = false) {
    ctx.save();
    if (ghost) ctx.globalAlpha = 0.22;
    ctx.fillStyle = color;
    ctx.fillRect(x * BS + 1, y * BS + 1, BS - 2, BS - 2);
    ctx.fillStyle = 'rgba(255,255,255,0.3)';
    ctx.fillRect(x * BS + 1, y * BS + 1, BS - 2, 4);
    ctx.restore();
  }
  function draw() {
    ctx.fillStyle = '#060a14'; ctx.fillRect(0, 0, COLS * BS, ROWS * BS);
    ctx.strokeStyle = 'rgba(255,255,255,0.05)';
    for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) {
      ctx.strokeRect(c * BS, r * BS, BS, BS);
      if (board[r][c]) drawBlock(c, r, board[r][c]);
    }
    if (piece) {
      let gy = 0;
      while (!collide(piece, 0, gy + 1)) gy++;
      piece.m.forEach((row, r) => row.forEach((v, c) => { if (v) drawBlock(piece.x + c, piece.y + r + gy, piece.c, true); }));
      piece.m.forEach((row, r) => row.forEach((v, c) => { if (v) drawBlock(piece.x + c, piece.y + r, piece.c); }));
    }
  }
  function start() {
    board = Array.from({ length: ROWS }, () => Array(COLS).fill(null));
    score = 0; dead = false; piece = newPiece();
    document.getElementById('tetOver').classList.remove('show');
    document.getElementById('tetScore').textContent = `${t('score')}: 0`;
    clearInterval(timer);
    timer = setInterval(step, 520);
    draw();
  }

  const onKey = e => {
    if (dead) return;
    if (e.code === 'ArrowLeft') { if (!collide(piece,-1,0)) piece.x--; draw(); }
    else if (e.code === 'ArrowRight') { if (!collide(piece,1,0)) piece.x++; draw(); }
    else if (e.code === 'ArrowDown') { step(); }
    else if (e.code === 'ArrowUp') { e.preventDefault(); rotate(); }
    else if (e.code === 'Space') { e.preventDefault(); while (!collide(piece,0,1)) piece.y++; step(); }
  };
  window.addEventListener('keydown', onKey);
  document.getElementById('tetRot').onchange = e => { allowRotation = e.target.checked; };
  document.getElementById('tetReset').onclick = start;
  document.getElementById('tetOverBtn').onclick = start;
  document.getElementById('tetL').onclick = () => { if (!dead && !collide(piece,-1,0)) { piece.x--; draw(); } };
  document.getElementById('tetR').onclick = () => { if (!dead && !collide(piece,1,0)) { piece.x++; draw(); } };
  document.getElementById('tetD').onclick = step;
  document.getElementById('tetU').onclick = rotate;
  document.getElementById('tetDrop').onclick = () => { if (!dead) { while (!collide(piece,0,1)) piece.y++; step(); } };
  start();
  return () => { clearInterval(timer); window.removeEventListener('keydown', onKey); };
}

// =========================================================================
// GAME 6: KLONDIKE SOLITAIRE (Click + Double-Click, Cyrillic ranks, MC theme, Deadlock)
// =========================================================================
function initSolitaire() {
  const ctrl = document.getElementById('stageControls');
  const body = document.getElementById('gameBody');
  let mcMode = false;
  ctrl.innerHTML = `
    <button class="btn-secondary" id="solThemeBtn">${t('classicTheme')}</button>
    <button class="btn-primary" id="solReset">${t('dealNew')}</button>
  `;
  body.innerHTML = `
    <div class="status-bar" id="solStatus">${t('score')}: 0</div>
    <div class="sol-top-row">
      <div class="sol-group" id="solStockWrap"></div>
      <div class="sol-group" id="solFoundWrap"></div>
    </div>
    <div class="sol-tableau" id="solTab"></div>
    <details class="rules-box"><summary>${t('rules')}</summary><p>${t('r_solitaire')}</p></details>
  `;

  const SUITS = ['♠', '♥', '♣', '♦'];
  let stock = [], waste = [], found = [[],[],[],[]], tab = [[],[],[],[],[],[],[]], sel = null, score = 0;

  function rankLabel(r) {
    const cyr = ['ru','kk','be','uk'].includes(currentLang);
    if (r === 1) return cyr ? 'Т' : 'A';
    if (r === 11) return cyr ? 'В' : 'J';
    if (r === 12) return cyr ? 'Д' : 'Q';
    if (r === 13) return cyr ? 'К' : 'K';
    return String(r);
  }
  function isRed(s) { return s === '♥' || s === '♦'; }
  function suitIcon(s) {
    if (!mcMode) return s;
    return { '♠':'🧟', '♥':'🐷', '♣':'🐉', '♦':'💎' }[s];
  }

  function deal() {
    const deck = [];
    for (const s of SUITS) for (let r = 1; r <= 13; r++) deck.push({ s, r, up: false });
    for (let i = deck.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [deck[i], deck[j]] = [deck[j], deck[i]];
    }
    tab = Array.from({ length: 7 }, () => []);
    for (let c = 0; c < 7; c++) {
      for (let r = 0; r <= c; r++) {
        const card = deck.pop();
        card.up = (r === c);
        tab[c].push(card);
      }
    }
    stock = deck; waste = []; found = [[],[],[],[]]; sel = null; score = 0;
    render();
  }

  function canPlaceOnTab(card, pile) {
    if (!pile.length) return card.r === 13;
    const top = pile[pile.length - 1];
    return top.up && isRed(card.s) !== isRed(top.s) && card.r === top.r - 1;
  }

  function sendToHome(card, fromType, fromPile, fromIdx) {
    for (let f = 0; f < 4; f++) {
      const fp = found[f];
      const ok = fp.length === 0 ? card.r === 1 : (fp[fp.length - 1].s === card.s && card.r === fp[fp.length - 1].r + 1);
      if (ok) {
        if (fromType === 'waste') waste.pop();
        else if (fromType === 'tab') {
          tab[fromPile].pop();
          if (tab[fromPile].length) tab[fromPile][tab[fromPile].length - 1].up = true;
        }
        fp.push(card);
        score += 15;
        sel = null;
        AudioEngine.tone(660, 0.08, 'triangle', 0.07);
        checkVictoryOrDeadlock();
        render();
        return true;
      }
    }
    return false;
  }

  function checkVictoryOrDeadlock() {
    if (found.every(f => f.length === 13)) {
      AudioEngine.win();
      document.getElementById('solStatus').textContent = t('victory');
      recordScore('solitaire', score, `${score}`);
      return;
    }
    // Simple deadlock check when stock & waste can't help
    if (stock.length === 0 && waste.length === 0) {
      let hasMove = false;
      for (let i = 0; i < 7; i++) {
        const p = tab[i];
        if (!p.length) continue;
        const top = p[p.length - 1];
        for (let f = 0; f < 4; f++) {
          const fp = found[f];
          if ((fp.length === 0 && top.r === 1) || (fp.length && fp[fp.length-1].s === top.s && top.r === fp[fp.length-1].r + 1)) hasMove = true;
        }
        for (let k = 0; k < p.length; k++) {
          if (!p[k].up) continue;
          for (let j = 0; j < 7; j++) {
            if (i !== j && canPlaceOnTab(p[k], tab[j]) && !(k === 0 && tab[j].length === 0)) hasMove = true;
          }
        }
      }
      if (!hasMove) showToast(t('deadlock'));
    }
  }

  function render() {
    document.getElementById('solStatus').textContent = `${t('score')}: ${score}`;
    const sw = document.getElementById('solStockWrap');
    sw.innerHTML = '';
    const stBtn = document.createElement('div');
    stBtn.className = stock.length ? `sol-card facedown ${mcMode?'mc-back':''}` : 'sol-slot';
    stBtn.textContent = stock.length ? '' : '↻';
    stBtn.onclick = () => {
      sel = null;
      if (stock.length) { const c = stock.pop(); c.up = true; waste.push(c); }
      else { stock = waste.reverse().map(c => ({...c, up: false})); waste = []; }
      AudioEngine.click();
      render();
    };
    sw.appendChild(stBtn);

    const wEl = document.createElement('div');
    if (waste.length) {
      const top = waste[waste.length - 1];
      wEl.className = `sol-card ${isRed(top.s)?'red':''} ${sel && sel.type==='waste'?'selected':''}`;
      wEl.innerHTML = `<span>${rankLabel(top.r)}${suitIcon(top.s)}</span><span style="align-self:flex-end">${suitIcon(top.s)}</span>`;
      wEl.onclick = () => { sel = (sel && sel.type==='waste') ? null : { type:'waste', card: top }; render(); };
      wEl.ondblclick = () => sendToHome(top, 'waste');
    } else {
      wEl.className = 'sol-slot';
    }
    sw.appendChild(wEl);

    const fw = document.getElementById('solFoundWrap');
    fw.innerHTML = '';
    found.forEach((fp, fi) => {
      const el = document.createElement('div');
      if (fp.length) {
        const top = fp[fp.length - 1];
        el.className = `sol-card ${isRed(top.s)?'red':''}`;
        el.innerHTML = `<span>${rankLabel(top.r)}${suitIcon(top.s)}</span><span style="align-self:flex-end">${suitIcon(top.s)}</span>`;
      } else {
        el.className = 'sol-slot';
        el.textContent = '🏠';
      }
      el.onclick = () => {
        if (!sel) return;
        if (sel.type === 'waste') sendToHome(sel.card, 'waste');
        else if (sel.type === 'tab' && sel.idx === tab[sel.pile].length - 1) sendToHome(sel.card, 'tab', sel.pile, sel.idx);
      };
      fw.appendChild(el);
    });

    const tw = document.getElementById('solTab');
    tw.innerHTML = '';
    tab.forEach((pile, pi) => {
      const col = document.createElement('div');
      col.className = 'sol-pile';
      if (!pile.length) {
        const emp = document.createElement('div');
        emp.className = 'sol-slot';
        emp.textContent = 'K';
        emp.onclick = () => {
          if (!sel) return;
          if (canPlaceOnTab(sel.card, pile)) {
            if (sel.type === 'waste') pile.push(waste.pop());
            else {
              const moved = tab[sel.pile].splice(sel.idx);
              pile.push(...moved);
              if (tab[sel.pile].length) tab[sel.pile][tab[sel.pile].length - 1].up = true;
            }
            sel = null; score += 5; AudioEngine.click(); render();
          }
        };
        col.appendChild(emp);
      } else {
        pile.forEach((card, ci) => {
          const el = document.createElement('div');
          el.style.top = (ci * 22) + 'px';
          if (!card.up) {
            el.className = `sol-card facedown ${mcMode?'mc-back':''}`;
          } else {
            const isSel = sel && sel.type==='tab' && sel.pile===pi && ci >= sel.idx;
            el.className = `sol-card ${isRed(card.s)?'red':''} ${isSel?'selected':''}`;
            el.innerHTML = `<span>${rankLabel(card.r)}${suitIcon(card.s)}</span><span style="align-self:flex-end">${suitIcon(card.s)}</span>`;
            el.onclick = () => {
              if (!sel) { sel = { type:'tab', pile: pi, idx: ci, card }; render(); return; }
              if (sel.type==='tab' && sel.pile===pi && sel.idx===ci) { sel = null; render(); return; }
              if (ci === pile.length - 1 && canPlaceOnTab(sel.card, pile)) {
                if (sel.type === 'waste') pile.push(waste.pop());
                else {
                  const moved = tab[sel.pile].splice(sel.idx);
                  pile.push(...moved);
                  if (tab[sel.pile].length) tab[sel.pile][tab[sel.pile].length - 1].up = true;
                }
                sel = null; score += 5; AudioEngine.click(); checkVictoryOrDeadlock(); render();
              } else {
                sel = { type:'tab', pile: pi, idx: ci, card }; render();
              }
            };
            if (ci === pile.length - 1) el.ondblclick = () => sendToHome(card, 'tab', pi, ci);
          }
          col.appendChild(el);
        });
      }
      tw.appendChild(col);
    });
  }

  document.getElementById('solThemeBtn').onclick = e => {
    mcMode = !mcMode;
    e.target.textContent = mcMode ? t('mcTheme') : t('classicTheme');
    render();
  };
  document.getElementById('solReset').onclick = deal;
  deal();
}

// =========================================================================
// GAME 7: BATTLE CITY 1985 (Levels, Brick/Steel, Eagle, Mutual Bullet Cancel)
// =========================================================================
function initTanks() {
  const ctrl = document.getElementById('stageControls');
  const body = document.getElementById('gameBody');
  ctrl.innerHTML = `<button class="btn-primary" id="tkReset">${t('newGame')}</button>`;
  body.innerHTML = `
    <div class="status-bar" id="tkStatus">${t('level')}: 1 | ${t('score')}: 0</div>
    <div class="canvas-wrap" id="tkWrap">
      <canvas id="tkCanvas" width="360" height="360"></canvas>
      <div class="canvas-overlay" id="tkOver">
        <h3 id="tkOverTitle">${t('gameOver')}</h3>
        <button class="btn-primary" id="tkOverBtn">${t('newGame')}</button>
      </div>
    </div>
    <div style="display:flex;align-items:center;gap:16px;">
      <div class="dpad">
        <div></div><button data-tdir="0">▲</button><div></div>
        <button data-tdir="3">◀</button><button data-tdir="2">▼</button><button data-tdir="1">▶</button>
      </div>
      <button class="btn-primary" id="tkFire" style="height:56px;padding:0 22px;">🔥 FIRE</button>
    </div>
    <details class="rules-box"><summary>${t('rules')}</summary><p>${t('r_tanks')}</p></details>
  `;

  const ctx = document.getElementById('tkCanvas').getContext('2d');
  const CELL = 24, COLS = 15, ROWS = 15;
  let level = 1, score = 0, map = [], player, enemies = [], bullets = [], over = false, victory = false, raf;
  const dirs = [{x:0,y:-1},{x:1,y:0},{x:0,y:1},{x:-1,y:0}];
  const keys = {};

  function buildLevel(lvl) {
    map = Array.from({ length: ROWS }, () => Array(COLS).fill(0));
    for (let r = 2; r < ROWS - 2; r += 2) {
      for (let c = 1; c < COLS - 1; c += 2) {
        map[r][c] = (r === 6 && (c === 3 || c === 11)) ? 2 : 1; // 1=brick, 2=steel
      }
    }
    // Eagle base at (14, 7)
    map[14][7] = 3;
    map[14][6] = 1; map[14][8] = 1; map[13][6] = 1; map[13][7] = 1; map[13][8] = 1;

    player = { x: 5 * CELL, y: 14 * CELL, d: 0, cd: 0 };
    enemies = [];
    const cnt = Math.min(3 + lvl, 8);
    for (let i = 0; i < cnt; i++) {
      enemies.push({ x: (i % 3) * 6 * CELL + CELL, y: 0, d: 2, cd: 40 + i * 20, spd: 1 + lvl * 0.15 });
    }
    bullets = [];
    over = false; victory = false;
    document.getElementById('tkOver').classList.remove('show');
    document.getElementById('tkStatus').textContent = `${t('level')}: ${level} | ${t('score')}: ${score}`;
  }

  function rectHitMap(x, y, size) {
    const c1 = Math.floor(x / CELL), c2 = Math.floor((x + size - 1) / CELL);
    const r1 = Math.floor(y / CELL), r2 = Math.floor((y + size - 1) / CELL);
    if (c1 < 0 || c2 >= COLS || r1 < 0 || r2 >= ROWS) return true;
    for (let r = r1; r <= r2; r++) for (let c = c1; c <= c2; c++) {
      if (map[r][c] !== 0) return true;
    }
    return false;
  }

  function fire(ent, isPlayer) {
    const d = dirs[ent.d];
    bullets.push({ x: ent.x + 10, y: ent.y + 10, dx: d.x * 4.2, dy: d.y * 4.2, isPlayer });
    if (isPlayer) AudioEngine.tone(420, 0.05, 'square', 0.05);
  }

  function loop() {
    if (!over && !victory) {
      let md = -1;
      if (keys.ArrowUp || keys.KeyW) md = 0;
      else if (keys.ArrowRight || keys.KeyD) md = 1;
      else if (keys.ArrowDown || keys.KeyS) md = 2;
      else if (keys.ArrowLeft || keys.KeyA) md = 3;
      if (md !== -1) {
        player.d = md;
        const nx = player.x + dirs[md].x * 2, ny = player.y + dirs[md].y * 2;
        if (!rectHitMap(nx, ny, 20)) { player.x = nx; player.y = ny; }
      }
      if (player.cd > 0) player.cd--;
      if (keys.Space && player.cd === 0) { fire(player, true); player.cd = 18; }

      enemies.forEach(en => {
        const nx = en.x + dirs[en.d].x * en.spd, ny = en.y + dirs[en.d].y * en.spd;
        if (!rectHitMap(nx, ny, 20) && Math.random() > 0.015) { en.x = nx; en.y = ny; }
        else en.d = Math.floor(Math.random() * 4);
        if (--en.cd <= 0) { fire(en, false); en.cd = 55 + Math.floor(Math.random() * 40); }
      });

      // Bullets + Mutual destruction
      for (let i = bullets.length - 1; i >= 0; i--) {
        const b = bullets[i];
        b.x += b.dx; b.y += b.dy;
        if (b.x < 0 || b.x >= 360 || b.y < 0 || b.y >= 360) { bullets.splice(i, 1); continue; }

        let hit = false;
        // Bullet vs Bullet
        for (let j = i - 1; j >= 0; j--) {
          const b2 = bullets[j];
          if (b.isPlayer !== b2.isPlayer && Math.hypot(b.x - b2.x, b.y - b2.y) < 8) {
            bullets.splice(i, 1); bullets.splice(j, 1); i--; hit = true; break;
          }
        }
        if (hit) continue;

        const c = Math.floor(b.x / CELL), r = Math.floor(b.y / CELL);
        if (map[r] && map[r][c]) {
          if (map[r][c] === 1) { map[r][c] = 0; AudioEngine.click(); }
          else if (map[r][c] === 3) {
            map[r][c] = 0; over = true; AudioEngine.boom();
            applyShake(document.getElementById('tkWrap'));
            document.getElementById('tkOverTitle').textContent = t('gameOver');
            document.getElementById('tkOverBtn').textContent = t('newGame');
            document.getElementById('tkOver').classList.add('show');
          }
          bullets.splice(i, 1); continue;
        }

        if (b.isPlayer) {
          const ei = enemies.findIndex(e => b.x > e.x && b.x < e.x + 20 && b.y > e.y && b.y < e.y + 20);
          if (ei !== -1) {
            enemies.splice(ei, 1); bullets.splice(i, 1);
            score += 100; AudioEngine.boom(); applyShake(document.getElementById('tkWrap'));
            document.getElementById('tkStatus').textContent = `${t('level')}: ${level} | ${t('score')}: ${score}`;
            if (enemies.length === 0) {
              victory = true; AudioEngine.win(); recordScore('tanks', score, `${t('level')} ${level} (${score})`);
              document.getElementById('tkOverTitle').textContent = t('victory');
              document.getElementById('tkOverBtn').textContent = t('nextLevel');
              document.getElementById('tkOver').classList.add('show');
            }
          }
        } else if (b.x > player.x && b.x < player.x + 20 && b.y > player.y && b.y < player.y + 20) {
          over = true; bullets.splice(i, 1); AudioEngine.boom();
          applyShake(document.getElementById('tkWrap'));
          document.getElementById('tkOverTitle').textContent = t('gameOver');
          document.getElementById('tkOverBtn').textContent = t('newGame');
          document.getElementById('tkOver').classList.add('show');
        }
      }
    }

    // Render
    ctx.fillStyle = '#050811'; ctx.fillRect(0, 0, 360, 360);
    for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) {
      if (map[r][c] === 1) { ctx.fillStyle = '#b45309'; ctx.fillRect(c*CELL+1, r*CELL+1, CELL-2, CELL-2); }
      if (map[r][c] === 2) { ctx.fillStyle = '#94a3b8'; ctx.fillRect(c*CELL+1, r*CELL+1, CELL-2, CELL-2); }
      if (map[r][c] === 3) { ctx.fillStyle = '#facc15'; ctx.font = '18px sans-serif'; ctx.fillText('🦅', c*CELL+2, r*CELL+19); }
    }
    const drawTank = (tk, col) => {
      ctx.fillStyle = col; ctx.fillRect(tk.x, tk.y, 20, 20);
      ctx.fillStyle = '#fff';
      const d = dirs[tk.d]; ctx.fillRect(tk.x + 8 + d.x*7, tk.y + 8 + d.y*7, 4, 4);
    };
    drawTank(player, '#22d3ee');
    enemies.forEach(e => drawTank(e, '#f43f5e'));
    ctx.fillStyle = '#fde047';
    bullets.forEach(b => { ctx.beginPath(); ctx.arc(b.x, b.y, 3, 0, Math.PI*2); ctx.fill(); });
    raf = requestAnimationFrame(loop);
  }

  const kd = e => { if (['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Space'].includes(e.code)) e.preventDefault(); keys[e.code] = true; };
  const ku = e => { keys[e.code] = false; };
  window.addEventListener('keydown', kd); window.addEventListener('keyup', ku);
  body.querySelectorAll('[data-tdir]').forEach(b => {
    const dMap = ['ArrowUp','ArrowRight','ArrowDown','ArrowLeft'];
    const code = dMap[Number(b.dataset.tdir)];
    b.onmousedown = b.ontouchstart = e => { e.preventDefault(); keys[code] = true; };
    b.onmouseup = b.ontouchend = b.onmouseleave = () => { keys[code] = false; };
  });
  document.getElementById('tkFire').onclick = () => { if (!over && !victory && player.cd === 0) { fire(player, true); player.cd = 18; } };
  document.getElementById('tkReset').onclick = () => { level = 1; score = 0; buildLevel(1); };
  document.getElementById('tkOverBtn').onclick = () => {
    if (victory) { level++; buildLevel(level); }
    else { level = 1; score = 0; buildLevel(1); }
  };
  buildLevel(1);
  raf = requestAnimationFrame(loop);
  return () => { cancelAnimationFrame(raf); window.removeEventListener('keydown', kd); window.removeEventListener('keyup', ku); };
}

// =========================================================================
// GAME 8: RUSSIAN LOTTO (3x9 Tickets, Kegs 1-90, Bots, Liquid Glass)
// =========================================================================
function initLotto() {
  const ctrl = document.getElementById('stageControls');
  const body = document.getElementById('gameBody');
  let autoMark = false, speedMs = 2000, goalMode = 3;
  let playerTicket, bots = [], bag = [], drawn = new Set(), history = [], timer = null, over = false;

  ctrl.innerHTML = `
    <select class="glass-select" id="lotGoal">
      <option value="1">${t('lottoGoal')}: ${t('goal1')}</option>
      <option value="2">${t('lottoGoal')}: ${t('goal2')}</option>
      <option value="3" selected>${t('lottoGoal')}: ${t('goal3')}</option>
    </select>
    <select class="glass-select" id="lotSpeed">
      <option value="3200">${t('slow')}</option>
      <option value="2000" selected>${t('normal')}</option>
      <option value="950">${t('fast')}</option>
      <option value="0">${t('manual')}</option>
    </select>
    <label style="display:flex;align-items:center;gap:6px;font-size:.85rem;font-weight:600;cursor:pointer;">
      <input type="checkbox" id="lotAuto" /> ${t('autoMark')}
    </label>
    <button class="btn-primary" id="lotReset">${t('newGame')}</button>
  `;

  body.innerHTML = `
    <div class="lotto-layout">
      <div class="status-bar" id="lotStatus">1–90</div>
      <div class="lotto-caller">
        <div class="lotto-keg" id="lotKeg">--</div>
        <div style="display:flex;flex-direction:column;gap:8px;align-items:flex-start;">
          <button class="btn-primary" id="lotNextBtn">${t('nextKeg')}</button>
          <div class="lotto-history" id="lotHist"></div>
        </div>
      </div>
      <div class="lotto-ticket" id="lotTicket"></div>
      <div class="lotto-bots" id="lotBots"></div>
      <details class="rules-box"><summary>${t('rules')}</summary><p>${t('r_lotto')}</p></details>
    </div>
  `;

  function generateTicket() {
    // Classic 3x9: 3 rows, 5 numbers per row, 1-3 per column
    const grid = Array.from({ length: 3 }, () => Array(10).fill(null));
    const colCounts = Array(10).fill(0);
    for (let r = 0; r < 3; r++) {
      const cols = [0,1,2,3,4,5,6,7,8].sort(() => Math.random() - 0.5).slice(0, 5);
      cols.forEach(c => { grid[r][c] = -1; colCounts[c]++; });
    }
    // Ensure no column is completely empty if possible, or fill valid ranges
    for (let c = 0; c < 9; c++) {
      const min = c === 0 ? 1 : c * 10;
      const max = c === 8 ? 90 : c * 10 + 9;
      const pool = [];
      for (let n = min; n <= max; n++) pool.push(n);
      pool.sort(() => Math.random() - 0.5);
      const rowsWithNum = [];
      for (let r = 0; r < 3; r++) if (grid[r][c] === -1) rowsWithNum.push(r);
      const picked = pool.slice(0, rowsWithNum.length).sort((a, b) => a - b);
      rowsWithNum.forEach((r, idx) => { grid[r][c] = { num: picked[idx], marked: false }; });
    }
    return grid;
  }

  function countClosedRows(ticket) {
    return ticket.filter(row => row.every(cell => !cell || cell.marked)).length;
  }

  function drawKeg() {
    if (over || bag.length === 0) return;
    const n = bag.pop();
    drawn.add(n);
    history.unshift(n);
    document.getElementById('lotKeg').textContent = n;
    AudioEngine.tone(580, 0.06, 'triangle', 0.07);

    if (autoMark) {
      playerTicket.forEach(row => row.forEach(cell => { if (cell && cell.num === n) cell.marked = true; }));
    }
    bots.forEach(b => {
      b.ticket.forEach(row => row.forEach(cell => { if (cell && cell.num === n) cell.marked = true; }));
    });

    checkWinners();
    render();
  }

  function checkWinners() {
    const pRows = countClosedRows(playerTicket);
    if (pRows >= goalMode) {
      over = true; clearInterval(timer);
      AudioEngine.win();
      document.getElementById('lotStatus').textContent = goalMode === 3 ? t('lottoWinFull') : t('lottoWinLine');
      recordScore('lotto', 91 - history.length, `${history.length} kegs`);
      return;
    }
    for (const b of bots) {
      if (countClosedRows(b.ticket) >= goalMode) {
        over = true; clearInterval(timer);
        AudioEngine.lose();
        document.getElementById('lotStatus').textContent = t('botWin');
        return;
      }
    }
  }

  function startTimer() {
    clearInterval(timer);
    if (speedMs > 0 && !over) timer = setInterval(drawKeg, speedMs);
  }

  function start() {
    playerTicket = generateTicket();
    bots = [
      { name: '🤖 Bot Alpha', ticket: generateTicket() },
      { name: '🤖 Bot Nova', ticket: generateTicket() }
    ];
    bag = Array.from({ length: 90 }, (_, i) => i + 1).sort(() => Math.random() - 0.5);
    drawn = new Set(); history = []; over = false;
    document.getElementById('lotKeg').textContent = '--';
    document.getElementById('lotStatus').textContent = `${t('lottoGoal')}: ${t('goal' + goalMode)}`;
    render();
    startTimer();
  }

  function render() {
    const histEl = document.getElementById('lotHist');
    histEl.innerHTML = history.slice(0, 12).map((n, i) => `<span class="lotto-chip ${i===0?'latest':''}">${n}</span>`).join('');

    const tkEl = document.getElementById('lotTicket');
    tkEl.innerHTML = '';
    playerTicket.forEach(row => row.forEach(cell => {
      const div = document.createElement('div');
      if (!cell) { div.className = 'lotto-cell empty'; }
      else {
        const isDrawn = drawn.has(cell.num);
        div.className = 'lotto-cell' + (cell.marked ? ' marked' : (isDrawn && !autoMark ? ' drawn-hint' : ''));
        div.textContent = cell.num;
        div.onclick = () => {
          if (over || cell.marked) return;
          if (drawn.has(cell.num)) {
            cell.marked = true;
            AudioEngine.tone(740, 0.06, 'sine', 0.07);
            checkWinners();
            render();
          } else {
            AudioEngine.lose();
            applyShake(tkEl);
          }
        };
      }
      tkEl.appendChild(div);
    }));

    const botsEl = document.getElementById('lotBots');
    botsEl.innerHTML = bots.map(b => {
      const markedCount = b.ticket.flat().filter(c => c && c.marked).length;
      return `<div class="lotto-bot-card"><span>${b.name}</span><strong>${markedCount}/15</strong></div>`;
    }).join('');
  }

  document.getElementById('lotNextBtn').onclick = drawKeg;
  document.getElementById('lotReset').onclick = start;
  document.getElementById('lotAuto').onchange = e => { autoMark = e.target.checked; };
  document.getElementById('lotSpeed').onchange = e => { speedMs = Number(e.target.value); startTimer(); };
  document.getElementById('lotGoal').onchange = e => { goalMode = Number(e.target.value); start(); };
  start();
  return () => clearInterval(timer);
}


// =========================================================================
// GAME 9: MORTAL KOMBAT — SHADOW TOURNAMENT (macOS 27 Liquid Glass Edition)
// =========================================================================
function initMortalKombat() {
  const ctrl = document.getElementById('stageControls');
  const body = document.getElementById('gameBody');

  const FIGHTERS = {
    scorpion: { id: 'scorpion', name: 'SCORPION', primary: '#f59e0b', secondary: '#b45309', skin: '#eab676', speed: 5.4, power: 1.05, quote: 'GET OVER HERE!', s1: 'Kunai Spear', s2: 'Hellfire', fat: 'Dragon Breath' },
    subzero:  { id: 'subzero',  name: 'SUB-ZERO', primary: '#06b6d4', secondary: '#1d4ed8', skin: '#e5b887', speed: 5.2, power: 1.0,  quote: 'FEEL THE CHILL!', s1: 'Ice Ball', s2: 'Ice Slide', fat: 'Absolute Zero' },
    raiden:   { id: 'raiden',   name: 'RAIDEN',   primary: '#3b82f6', secondary: '#f8fafc', skin: '#f1c27d', speed: 5.3, power: 1.05, quote: 'THUNDER TAKE YOU!', s1: 'Lightning', s2: 'Thunder Fly', fat: 'Wrath of Heavens' },
    kitana:   { id: 'kitana',   name: 'KITANA',   primary: '#d946ef', secondary: '#6b21a8', skin: '#ecc19c', speed: 5.9, power: 0.98, quote: 'LEARN RESPECT!', s1: 'Steel Fan', s2: 'Shadow Strike', fat: 'Blade Vortex' }
  };

  ctrl.innerHTML = `
    <button class="btn-secondary" id="mkBtnRoster">⚔️ ${t('mk_roster')}</button>
    <button class="btn-secondary" id="mkBtnPause">⏸ ${t('pause')}</button>
    <button class="btn-primary" id="mkBtnRestart">${t('newGame')}</button>
  `;

  body.innerHTML = `
    <div class="mk-embed-wrap">
      <div class="mk-embed-bar">
        <div class="mk-embed-group">
          <div class="mk-seg">
            <button id="mkMode1P" class="active">${t('mk_1p')}</button>
            <button id="mkMode2P">${t('mk_2p')}</button>
            <button id="mkModePrac">${t('mk_practice')}</button>
          </div>
          <select id="mkAiDiff" class="glass-select">
            <option value="easy">${t('easy')}</option>
            <option value="normal" selected>${t('normal')}</option>
            <option value="hard">${t('hard')}</option>
          </select>
        </div>
        <div class="mk-embed-group">
          <select id="mkArenaSel" class="glass-select">
            <option value="pit">${t('mk_pit')}</option>
            <option value="temple">${t('mk_temple')}</option>
            <option value="nether">${t('mk_nether')}</option>
          </select>
          <span class="card-badge">${t('wins')}: <strong id="mkStreak">0</strong></span>
        </div>
      </div>

      <div class="mk-stage-box" id="mkStageWrap">
        <canvas id="mkCanvas" width="960" height="540"></canvas>
        <div class="mk-overlay" id="mkRosterModal">
          <div style="text-align:center;">
            <h3 style="font-family:'Russo One',sans-serif;color:var(--accent);font-size:1.25rem;">MORTAL KOMBAT</h3>
            <div style="display:flex;justify-content:center;gap:8px;margin-top:8px;">
              <button class="btn-secondary" id="mkSlot1">${t('mk_pick1')}: <strong id="mkSel1">SCORPION</strong></button>
              <button class="btn-secondary" id="mkSlot2">${t('mk_pick2')}: <strong id="mkSel2">SUB-ZERO</strong></button>
            </div>
          </div>
          <div class="mk-roster-grid" id="mkRosterGrid"></div>
          <div style="display:flex;justify-content:center;">
            <button class="btn-primary" id="mkStartBtn" style="padding:10px 26px;font-size:0.95rem;">${t('mk_start')}</button>
          </div>
        </div>
      </div>

      <div class="mk-controls-bar">
        <div style="display:flex;align-items:center;gap:5px;">
          <button class="mk-touch-btn" data-mkact="left">◀<kbd>A</kbd></button>
          <div style="display:flex;flex-direction:column;gap:4px;">
            <button class="mk-touch-btn" data-mkact="up">▲<kbd>W</kbd></button>
            <button class="mk-touch-btn" data-mkact="down">▼<kbd>S</kbd></button>
          </div>
          <button class="mk-touch-btn" data-mkact="right">▶<kbd>D</kbd></button>
        </div>
        <div class="mk-hint-pill" id="mkHint">${t('mk_ready')}</div>
        <div style="display:flex;flex-wrap:wrap;gap:5px;justify-content:center;">
          <button class="mk-touch-btn" data-mkact="punch">${t('mk_punch')}<kbd>[F]</kbd></button>
          <button class="mk-touch-btn" data-mkact="kick">${t('mk_kick')}<kbd>[G]</kbd></button>
          <button class="mk-touch-btn" data-mkact="block">${t('mk_block')}<kbd>[H]</kbd></button>
          <button class="mk-touch-btn" data-mkact="spec1">${t('mk_s1')}<kbd>[R]</kbd></button>
          <button class="mk-touch-btn" data-mkact="spec2">${t('mk_s2')}<kbd>[T]</kbd></button>
          <button class="mk-touch-btn" data-mkact="xray" style="border-color:#ef4444;">${t('mk_xray')}<kbd>[Y]</kbd></button>
        </div>
      </div>

      <details class="rules-box"><summary>${t('rules')}</summary><p>${t('r_mortalkombat')}</p></details>
    </div>
  `;

  const W = 960, H = 540, GROUND_Y = 455;
  const ctx = document.getElementById('mkCanvas').getContext('2d');
  let gameMode = '1p', aiDifficulty = 'normal', currentArena = 'pit';
  let choosingSlot = 'p1', selectedP1 = 'scorpion', selectedP2 = 'subzero', winStreak = 0;
  let gameState = 'menu', roundNumber = 1, roundTimer = 99, lastTimerTick = 0, stateTimer = 0;
  let screenShake = 0, xrayFlash = 0, fatalityText = '', bannerMain = '', bannerColor = '#f59e0b', bannerTimer = 0;
  let particles = [], projectiles = [], hazards = [], rafId = null;
  const keys = {}, touchActions = { left: false, right: false, up: false, down: false, block: false };
  const torches = [180, 480, 780];

  function playMkSfx(type) {
    if (!AudioEngine.sfxEnabled) return;
    if (type === 'hit') AudioEngine.tone(150, 0.09, 'triangle', 0.1);
    else if (type === 'heavy') AudioEngine.tone(95, 0.18, 'sawtooth', 0.12);
    else if (type === 'block') AudioEngine.tone(480, 0.06, 'square', 0.06);
    else if (type === 'special') AudioEngine.tone(540, 0.14, 'sine', 0.09);
    else if (type === 'gong') AudioEngine.win();
    else if (type === 'fatality') AudioEngine.lose();
  }

  function setHint(msg) { const el = document.getElementById('mkHint'); if (el) el.textContent = msg; }
  function showBanner(txt, col = '#f59e0b', dur = 60) { bannerMain = txt; bannerColor = col; bannerTimer = dur; }
  function spawnParticles(x, y, color, count = 12) {
    for (let i = 0; i < count; i++) {
      const a = Math.random() * Math.PI * 2, s = 1.5 + Math.random() * 6.5;
      particles.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s - 2, size: 3 + Math.random() * 4, color, life: 20 + Math.floor(Math.random() * 14), maxLife: 34 });
    }
  }

  class Fighter {
    constructor(cfg, isP1) { this.cfg = cfg; this.isP1 = isP1; this.roundsWon = 0; this.reset(); }
    reset() {
      this.x = this.isP1 ? 240 : 720; this.y = GROUND_Y; this.vx = 0; this.vy = 0;
      this.facing = this.isP1 ? 1 : -1; this.hp = 100; this.displayHp = 100;
      this.energy = gameMode === 'practice' ? 100 : 25;
      this.state = 'idle'; this.stateTicks = 0; this.attackType = null; this.attackHasHit = false;
      this.comboCount = 0; this.comboTimer = 0; this.frozenTicks = 0;
      this.blocking = false; this.crouching = false; this.animPhase = Math.random() * 10;
    }
    canAct() { return ['idle', 'walk', 'crouch', 'jump'].includes(this.state) && this.frozenTicks <= 0; }
    startAttack(type, opp) {
      if (!this.canAct()) return;
      if (type === 'spec1') { if (this.energy < 25) return; this.energy -= 25; }
      else if (type === 'spec2') { if (this.energy < 30) return; this.energy -= 30; }
      else if (type === 'xray') {
        if (gameState === 'finish_him' && opp.state === 'dizzy') { triggerFatality(this, opp); return; }
        if (this.energy < 100 && this.hp > 30) return;
        this.energy = 0; xrayFlash = 18;
      }
      this.state = 'attack'; this.attackType = type; this.stateTicks = 0; this.attackHasHit = false;
      playMkSfx(type === 'punch' || type === 'kick' ? 'hit' : (type === 'spec1' || type === 'spec2' ? 'special' : 'heavy'));
      if (type === 'spec1') spawnSpec1(this);
      else if (type === 'spec2') spawnSpec2(this, opp);
    }
    update(opp) {
      this.animPhase += 0.14;
      if (this.displayHp > this.hp) this.displayHp = Math.max(this.hp, this.displayHp - 0.6);
      if (gameMode === 'practice') { this.energy = 100; if (this.hp < 100 && this.state === 'idle') this.hp = Math.min(100, this.hp + 0.4); }
      else this.energy = Math.min(100, this.energy + 0.045);
      if (this.comboTimer > 0 && --this.comboTimer === 0) this.comboCount = 0;
      if (this.frozenTicks > 0) { this.frozenTicks--; this.vx = 0; if (this.frozenTicks === 0 && this.state === 'frozen') this.state = 'idle'; return; }
      if (this.y < GROUND_Y || this.vy < 0) {
        this.y += this.vy; this.vy += 0.85;
        if (this.y >= GROUND_Y) { this.y = GROUND_Y; this.vy = 0; if (this.state === 'jump') this.state = 'idle'; }
      }
      this.stateTicks++;
      if (this.state === 'hit') { this.vx *= 0.82; if (this.stateTicks > 16) this.state = 'idle'; }
      else if (this.state === 'knockdown') { this.vx *= 0.86; if (this.stateTicks > 42) this.state = (this.hp <= 0 && gameState !== 'finish_him') ? 'dead' : 'idle'; }
      else if (this.state === 'dizzy') this.vx = 0;
      else if (this.state === 'attack') {
        const durs = { punch: 16, kick: 22, uppercut: 28, sweep: 24, spec1: 26, spec2: 28, xray: 34 };
        const maxT = durs[this.attackType] || 20;
        if (this.attackType === 'spec2' && (this.cfg.id === 'subzero' || this.cfg.id === 'raiden')) this.vx = this.facing * 11.5;
        else if (this.attackType === 'xray') this.vx = this.stateTicks < 12 ? this.facing * 8 : 0;
        else this.vx *= 0.7;
        if (!this.attackHasHit && this.stateTicks >= 6 && this.stateTicks <= maxT - 6 && this.attackType !== 'spec1') checkMelee(this, opp);
        if (this.stateTicks >= maxT) { this.state = this.y < GROUND_Y ? 'jump' : 'idle'; this.attackType = null; this.vx = 0; }
      }
      this.x = Math.max(48, Math.min(W - 48, this.x + this.vx));
      const dx = opp.x - this.x;
      if (Math.abs(dx) < 52 && Math.abs(this.y - opp.y) < 70) {
        const push = (52 - Math.abs(dx)) * 0.5;
        if (dx >= 0) { this.x = Math.max(48, this.x - push); opp.x = Math.min(W - 48, opp.x + push); }
        else { this.x = Math.min(W - 48, this.x + push); opp.x = Math.max(48, opp.x - push); }
      }
      if (['idle', 'walk', 'crouch'].includes(this.state)) this.facing = opp.x >= this.x ? 1 : -1;
    }
  }

  let p1, p2;
  function spawnSpec1(att) {
    const sx = att.x + att.facing * 42, sy = att.y - 72;
    const map = {
      scorpion: { type: 'spear', vx: att.facing * 15, radius: 14, damage: 11, color: '#f59e0b', life: 42 },
      subzero:  { type: 'iceball', vx: att.facing * 11.5, radius: 16, damage: 8, color: '#38bdf8', life: 60 },
      raiden:   { type: 'lightning', vx: att.facing * 14, radius: 15, damage: 12, color: '#60a5fa', life: 55 },
      kitana:   { type: 'fan', vx: att.facing * 13.5, radius: 16, damage: 12, color: '#e879f9', angle: 0, life: 58 }
    };
    projectiles.push({ owner: att, x: sx, y: sy, ...map[att.cfg.id] });
    if (att.cfg.id === 'scorpion') showBanner(att.cfg.quote, '#f59e0b', 45);
  }
  function spawnSpec2(att, def) {
    if (att.cfg.id === 'scorpion') {
      hazards.push({ owner: att, x: def.x, width: 66, ticks: 0, maxTicks: 34, hasHit: false, damage: 15 });
      spawnParticles(def.x, GROUND_Y - 20, '#f97316', 20);
    } else if (att.cfg.id === 'kitana') {
      spawnParticles(att.x, att.y - 60, '#d946ef', 18);
      att.x = Math.max(65, Math.min(W - 65, def.x - att.facing * 55));
      att.y = GROUND_Y - 95; att.vy = 4; att.facing = def.x >= att.x ? 1 : -1;
    }
  }
  function checkMelee(att, def) {
    if (['dead', 'charred', 'shattered'].includes(def.state)) return;
    const reach = { punch: 76, kick: 94, uppercut: 82, sweep: 96, spec2: 88, xray: 105 }[att.attackType] || 80;
    const dx = (def.x - att.x) * att.facing;
    if (dx >= -15 && dx <= reach && Math.abs(def.y - att.y) < 88) {
      att.attackHasHit = true;
      const dmg = ({ punch: 6, kick: 9, uppercut: 14, sweep: 10, spec2: 14, xray: 28 }[att.attackType] || 8) * att.cfg.power;
      const knockup = att.attackType === 'uppercut' || att.attackType === 'xray';
      const knockdown = att.attackType === 'sweep' || att.attackType === 'spec2' || knockup;
      applyDamage(att, def, dmg, { knockdown, knockup, isXray: att.attackType === 'xray' });
      if (att.attackType === 'xray' && !def.blocking) showBanner('💀 X-RAY CRUSH! 💀', '#ef4444', 55);
    }
  }
  function applyDamage(att, def, amount, opts = {}) {
    if (gameState !== 'fight' && gameState !== 'finish_him') return;
    if (gameState === 'finish_him') { def.hp = 0; def.state = 'dead'; spawnParticles(def.x, def.y - 65, '#dc2626', 30); endRound(att); return; }
    const blk = def.blocking;
    def.hp = Math.max(0, def.hp - (blk ? Math.max(1, amount * 0.2) : amount));
    att.energy = Math.min(100, att.energy + (blk ? 4 : 9)); def.energy = Math.min(100, def.energy + 6);
    if (blk) { playMkSfx('block'); def.vx = att.facing * 4.5; spawnParticles(def.x, def.y - 70, '#cbd5e1', 8); }
    else {
      playMkSfx(opts.knockup || opts.isXray ? 'heavy' : 'hit');
      att.comboCount++; att.comboTimer = 55;
      screenShake = opts.isXray ? 16 : (opts.knockdown ? 9 : 4);
      spawnParticles(def.x, def.y - 75, '#dc2626', opts.isXray ? 30 : 14);
      if (opts.freeze) { def.frozenTicks = 95; def.state = 'frozen'; spawnParticles(def.x, def.y - 60, '#38bdf8', 20); }
      else if (opts.pull) { def.x = att.x + att.facing * 62; def.state = 'hit'; def.stateTicks = -18; }
      else if (opts.knockup) { def.state = 'knockdown'; def.stateTicks = 0; def.vy = -12.5; def.vx = att.facing * 6.5; }
      else if (opts.knockdown) { def.state = 'knockdown'; def.stateTicks = 0; def.vy = -6; def.vx = att.facing * 7.5; }
      else { def.state = 'hit'; def.stateTicks = 0; def.vx = att.facing * 4.5; }
    }
    if (def.hp <= 0) {
      if (gameMode === 'practice') { def.hp = 100; return; }
      if (att.roundsWon + 1 >= 2 && gameState === 'fight') {
        gameState = 'finish_him'; stateTimer = 330; def.hp = 1; def.state = 'dizzy'; def.frozenTicks = 0;
        playMkSfx('fatality'); showBanner('FINISH HIM!', '#dc2626', 180);
        setHint(`💀 FINISH HIM! [Y] → ${att.cfg.fat}`);
      } else { def.state = 'dead'; endRound(att); }
    }
  }
  function triggerFatality(win, lose) {
    gameState = 'fatality_anim'; stateTimer = 160; screenShake = 22; playMkSfx('fatality');
    fatalityText = `FATALITY! ${win.cfg.fat}`; showBanner('FATALITY!', '#dc2626', 160);
    lose.state = (win.cfg.id === 'scorpion' || win.cfg.id === 'raiden') ? 'charred' : 'shattered';
    spawnParticles(lose.x, lose.y - 60, win.cfg.primary, 50); lose.hp = 0;
  }
  function endRound(win) {
    win.roundsWon++; win.state = 'victory';
    if (win.roundsWon >= 2) {
      gameState = 'match_over'; stateTimer = 180;
      if (win.isP1) {
        winStreak++;
        document.getElementById('mkStreak').textContent = String(winStreak);
        recordScore('mortalkombat', winStreak, `${win.cfg.name} (${winStreak} ${t('wins')})`);
      } else if (gameMode === '1p') { winStreak = 0; document.getElementById('mkStreak').textContent = '0'; }
      showBanner(`${win.cfg.name} WINS!`, win.cfg.primary, 180);
    } else { gameState = 'round_over'; stateTimer = 110; showBanner(`${win.cfg.name}!`, win.cfg.primary, 100); }
  }
  function startNewMatch() { p1 = new Fighter(FIGHTERS[selectedP1], true); p2 = new Fighter(FIGHTERS[selectedP2], false); roundNumber = 1; fatalityText = ''; startRound(); }
  function startRound() {
    p1.reset(); p2.reset(); projectiles = []; hazards = []; particles = [];
    roundTimer = 99; lastTimerTick = performance.now(); gameState = 'intro'; stateTimer = 70;
    playMkSfx('gong'); showBanner(`ROUND ${roundNumber}`, '#f59e0b', 50);
    setHint(`${p1.cfg.name} vs ${p2.cfg.name}`);
  }
  function updateInput(f, opp, is1) {
    if ((gameState !== 'fight' && gameState !== 'finish_him') || !f.canAct()) return;
    const L = is1 ? (keys.KeyA || touchActions.left) : keys.ArrowLeft;
    const R = is1 ? (keys.KeyD || touchActions.right) : keys.ArrowRight;
    const U = is1 ? (keys.KeyW || touchActions.up) : keys.ArrowUp;
    const D = is1 ? (keys.KeyS || touchActions.down) : keys.ArrowDown;
    const B = is1 ? (keys.KeyH || touchActions.block) : keys.KeyL;
    f.blocking = Boolean(B); f.crouching = Boolean(D) && f.y >= GROUND_Y;
    if (f.blocking) { f.vx = 0; f.state = 'idle'; return; }
    if (U && f.y >= GROUND_Y) { f.vy = -14.5; f.state = 'jump'; }
    if (f.crouching) { f.vx = 0; f.state = 'crouch'; }
    else if (L) { f.vx = -f.cfg.speed; if (f.y >= GROUND_Y) f.state = 'walk'; }
    else if (R) { f.vx = f.cfg.speed; if (f.y >= GROUND_Y) f.state = 'walk'; }
    else { f.vx = 0; if (f.y >= GROUND_Y) f.state = 'idle'; }
  }
  function updateAI(ai, tgt) {
    if ((gameState !== 'fight' && gameState !== 'finish_him') || !ai.canAct()) return;
    const dx = Math.abs(tgt.x - ai.x);
    const p = { easy: [0.025, 0.008, 0.15], normal: [0.055, 0.02, 0.38], hard: [0.095, 0.038, 0.68] }[aiDifficulty] || [0.055, 0.02, 0.38];
    if (tgt.state === 'attack' && dx < 120 && Math.random() < p[2]) { ai.blocking = true; ai.vx = 0; return; }
    ai.blocking = false;
    if (gameState === 'finish_him' && tgt.state === 'dizzy') {
      if (dx > 90) { ai.vx = ai.facing * ai.cfg.speed; ai.state = 'walk'; } else triggerFatality(ai, tgt);
      return;
    }
    if (dx > 135) {
      if (Math.random() < p[1] && ai.energy >= 25) { ai.startAttack(Math.random() < 0.65 ? 'spec1' : 'spec2', tgt); return; }
      ai.vx = ai.facing * ai.cfg.speed * 0.88; ai.state = 'walk';
    } else {
      ai.vx = 0; ai.state = 'idle';
      if (Math.random() < p[0]) {
        if (ai.energy >= 100 && Math.random() < 0.35) ai.startAttack('xray', tgt);
        else { const r = Math.random(); ai.startAttack(r < 0.32 ? 'punch' : r < 0.6 ? 'kick' : r < 0.8 ? 'uppercut' : 'sweep', tgt); }
      }
    }
  }

  function draw() {
    ctx.save();
    if (screenShake > 0) { ctx.translate((Math.random() - 0.5) * screenShake, (Math.random() - 0.5) * screenShake); screenShake = Math.max(0, screenShake - 1); }
    const g = ctx.createLinearGradient(0, 0, 0, H);
    if (currentArena === 'pit') { g.addColorStop(0, '#070b19'); g.addColorStop(0.55, '#1e1b4b'); g.addColorStop(1, '#09050a'); }
    else if (currentArena === 'temple') { g.addColorStop(0, '#041f1e'); g.addColorStop(0.6, '#0f292f'); g.addColorStop(1, '#080c0e'); }
    else { g.addColorStop(0, '#1f0606'); g.addColorStop(0.65, '#450a0a'); g.addColorStop(1, '#7c2d12'); }
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    if (currentArena === 'pit') { ctx.fillStyle = 'rgba(254,243,199,0.9)'; ctx.beginPath(); ctx.arc(W * 0.5, 135, 65, 0, Math.PI * 2); ctx.fill(); }
    torches.forEach((tx, idx) => {
      ctx.fillStyle = '#1f2937'; ctx.fillRect(tx - 10, GROUND_Y - 140, 20, 140);
      ctx.fillStyle = currentArena === 'temple' ? '#10b981' : '#f97316';
      ctx.beginPath(); ctx.arc(tx, GROUND_Y - 150, 12 + Math.sin(performance.now() * 0.015 + idx) * 2, 0, Math.PI * 2); ctx.fill();
    });
    ctx.fillStyle = '#1f2937'; ctx.fillRect(0, GROUND_Y, W, H - GROUND_Y);
    ctx.strokeStyle = '#f59e0b'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(0, GROUND_Y); ctx.lineTo(W, GROUND_Y); ctx.stroke();

    // Projectiles & hazards
    for (let i = projectiles.length - 1; i >= 0; i--) {
      const pr = projectiles[i]; pr.x += pr.vx; pr.life--;
      ctx.fillStyle = pr.color; ctx.beginPath(); ctx.arc(pr.x, pr.y, pr.radius * 0.8, 0, Math.PI * 2); ctx.fill();
      if (pr.type === 'spear') { ctx.strokeStyle = '#d97706'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(pr.owner.x, pr.owner.y - 72); ctx.lineTo(pr.x, pr.y); ctx.stroke(); }
      const tgt = pr.owner.isP1 ? p2 : p1;
      if (Math.abs(pr.x - tgt.x) < 36 && Math.abs(pr.y - (tgt.y - 65)) < 65) {
        applyDamage(pr.owner, tgt, pr.damage, { freeze: pr.type === 'iceball', pull: pr.type === 'spear' });
        projectiles.splice(i, 1); continue;
      }
      if (pr.life <= 0 || pr.x < 0 || pr.x > W) projectiles.splice(i, 1);
    }
    for (let i = hazards.length - 1; i >= 0; i--) {
      const hz = hazards[i]; hz.ticks++;
      ctx.fillStyle = 'rgba(249,115,22,0.75)'; ctx.fillRect(hz.x - hz.width / 2, GROUND_Y - 180, hz.width, 180);
      const tgt = hz.owner.isP1 ? p2 : p1;
      if (!hz.hasHit && hz.ticks > 8 && Math.abs(tgt.x - hz.x) < hz.width * 0.65 && tgt.y > GROUND_Y - 60) {
        hz.hasHit = true; applyDamage(hz.owner, tgt, hz.damage, { knockup: true });
      }
      if (hz.ticks >= hz.maxTicks) hazards.splice(i, 1);
    }
    for (let i = particles.length - 1; i >= 0; i--) {
      const pt = particles[i]; pt.x += pt.vx; pt.y += pt.vy; pt.vy += 0.28; pt.life--;
      ctx.fillStyle = pt.color; ctx.globalAlpha = Math.max(0, pt.life / pt.maxLife);
      ctx.fillRect(pt.x, pt.y, pt.size, pt.size); ctx.globalAlpha = 1;
      if (pt.life <= 0) particles.splice(i, 1);
    }

    // Fighters
    [p1, p2].forEach(f => {
      ctx.save(); ctx.translate(f.x, f.y);
      ctx.fillStyle = 'rgba(0,0,0,0.45)'; ctx.beginPath(); ctx.ellipse(0, 4, 34, 8, 0, 0, Math.PI * 2); ctx.fill();
      if (f.state === 'shattered') { ctx.restore(); return; }
      if (f.state === 'charred') {
        ctx.strokeStyle = '#e5e7eb'; ctx.lineWidth = 4; ctx.beginPath();
        ctx.arc(0, -102, 12, 0, Math.PI * 2); ctx.moveTo(0, -90); ctx.lineTo(0, -40);
        ctx.moveTo(-16, -75); ctx.lineTo(16, -75); ctx.moveTo(0, -40); ctx.lineTo(-14, 0); ctx.moveTo(0, -40); ctx.lineTo(14, 0);
        ctx.stroke(); ctx.restore(); return;
      }
      ctx.scale(f.facing, 1);
      if (f.state === 'knockdown' || f.state === 'dead') { ctx.translate(0, -18); ctx.rotate(-Math.PI / 2); }
      const top = f.crouching ? -78 : -114, th = f.crouching ? 38 : 52;
      const bob = f.state === 'walk' ? Math.sin(f.animPhase * 2) * 4 : Math.sin(f.animPhase) * 1.5;
      if (f.frozenTicks > 0) { ctx.fillStyle = 'rgba(56,189,248,0.42)'; ctx.fillRect(-30, top - 22, 60, -top + 22); }
      const ls = f.state === 'walk' ? Math.sin(f.animPhase * 2) * 14 : 0;
      ctx.strokeStyle = '#1e293b'; ctx.lineWidth = 13; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(-8, top + th); ctx.lineTo(-12 - ls, 0); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(8, top + th);
      ctx.lineTo((f.state === 'attack' && (f.attackType === 'kick' || f.attackType === 'sweep')) ? 54 : 14 + ls, (f.state === 'attack' && f.attackType === 'kick') ? -64 : (f.state === 'attack' && f.attackType === 'sweep' ? -8 : 0));
      ctx.stroke();
      ctx.fillStyle = '#111827'; ctx.fillRect(-19, top + bob, 38, th);
      ctx.fillStyle = f.cfg.primary; ctx.beginPath(); ctx.moveTo(-21, top + bob); ctx.lineTo(21, top + bob); ctx.lineTo(9, top + th + bob); ctx.lineTo(-9, top + th + bob); ctx.closePath(); ctx.fill();
      const hy = top - 16 + bob;
      ctx.fillStyle = f.cfg.skin; ctx.beginPath(); ctx.arc(0, hy, 15, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = f.cfg.primary; ctx.beginPath(); ctx.arc(0, hy, 15.5, Math.PI, Math.PI * 2); ctx.fill(); ctx.fillRect(-15, hy, 30, 11);
      ctx.fillStyle = '#fff'; ctx.fillRect(3, hy - 4, 7, 3);
      if (f.cfg.id === 'raiden') { ctx.fillStyle = '#fde68a'; ctx.beginPath(); ctx.moveTo(-28, hy - 6); ctx.lineTo(0, hy - 25); ctx.lineTo(28, hy - 6); ctx.closePath(); ctx.fill(); }
      ctx.strokeStyle = f.cfg.skin; ctx.lineWidth = 11; ctx.beginPath();
      const sy = top + 10 + bob; ctx.moveTo(6, sy);
      if (f.blocking) ctx.lineTo(18, sy - 18);
      else if (f.state === 'attack' && f.attackType === 'punch') ctx.lineTo(52, sy - 2);
      else if (f.state === 'attack' && f.attackType === 'uppercut') ctx.lineTo(38, sy - 48);
      else if (f.state === 'attack' && f.attackType === 'xray') ctx.lineTo(58, sy - 10);
      else ctx.lineTo(22, sy + 12);
      ctx.stroke();
      ctx.restore();
    });

    // HUD
    const pad = 28, bw = 365, bh = 24, ty = 22;
    ctx.fillStyle = 'rgba(15,23,42,0.85)'; ctx.strokeStyle = '#f59e0b'; ctx.lineWidth = 2;
    ctx.fillRect(pad, ty, bw, bh); ctx.fillStyle = '#b91c1c'; ctx.fillRect(pad + 2, ty + 2, ((bw - 4) * p1.displayHp) / 100, bh - 4);
    ctx.fillStyle = '#22c55e'; ctx.fillRect(pad + 2, ty + 2, ((bw - 4) * p1.hp) / 100, bh - 4); ctx.strokeRect(pad, ty, bw, bh);
    const p2x = W - pad - bw;
    ctx.fillStyle = 'rgba(15,23,42,0.85)'; ctx.fillRect(p2x, ty, bw, bh);
    const t2 = ((bw - 4) * p2.displayHp) / 100, h2 = ((bw - 4) * p2.hp) / 100;
    ctx.fillStyle = '#b91c1c'; ctx.fillRect(p2x + bw - 2 - t2, ty + 2, t2, bh - 4);
    ctx.fillStyle = '#22c55e'; ctx.fillRect(p2x + bw - 2 - h2, ty + 2, h2, bh - 4); ctx.strokeRect(p2x, ty, bw, bh);
    ctx.font = 'bold 15px "Russo One", sans-serif'; ctx.fillStyle = '#fef08a';
    ctx.textAlign = 'left'; ctx.fillText(p1.cfg.name, pad + 8, ty + 17);
    ctx.textAlign = 'right'; ctx.fillText(p2.cfg.name, W - pad - 8, ty + 17);
    ctx.fillStyle = '#1e293b'; ctx.fillRect(pad, ty + bh + 6, 220, 8); ctx.fillStyle = p1.energy >= 100 ? '#f43f5e' : '#38bdf8'; ctx.fillRect(pad, ty + bh + 6, (220 * p1.energy) / 100, 8);
    ctx.fillStyle = '#1e293b'; ctx.fillRect(W - pad - 220, ty + bh + 6, 220, 8); ctx.fillStyle = p2.energy >= 100 ? '#f43f5e' : '#38bdf8'; ctx.fillRect(W - pad - (220 * p2.energy) / 100, ty + bh + 6, (220 * p2.energy) / 100, 8);
    ctx.fillStyle = '#090a0f'; ctx.fillRect(W / 2 - 34, ty - 4, 68, 40); ctx.strokeRect(W / 2 - 34, ty - 4, 68, 40);
    ctx.font = 'bold 24px "Russo One", sans-serif'; ctx.fillStyle = '#fbbf24'; ctx.textAlign = 'center';
    ctx.fillText(gameMode === 'practice' ? '∞' : String(roundTimer), W / 2, ty + 25);
    if (bannerTimer > 0) {
      bannerTimer--;
      ctx.font = 'bold 44px "Russo One", sans-serif'; ctx.fillStyle = bannerColor; ctx.strokeStyle = '#000'; ctx.lineWidth = 6; ctx.textAlign = 'center';
      ctx.strokeText(bannerMain, W / 2, H * 0.38); ctx.fillText(bannerMain, W / 2, H * 0.38);
      if (fatalityText && (gameState === 'fatality_anim' || gameState === 'match_over')) {
        ctx.font = 'bold 18px Inter, sans-serif'; ctx.fillStyle = '#fde68a'; ctx.fillText(fatalityText, W / 2, H * 0.46);
      }
    }
    if (xrayFlash > 0) { xrayFlash--; ctx.fillStyle = `rgba(220,38,38,${xrayFlash * 0.025})`; ctx.fillRect(0, 0, W, H); }
    ctx.restore();
  }

  function loop(now) {
    rafId = requestAnimationFrame(loop);
    if (!p1 || !p2) return;
    if (gameState !== 'paused' && gameState !== 'menu') {
      if (gameState === 'intro') { if (--stateTimer === 25) { showBanner('FIGHT!', '#ef4444', 45); playMkSfx('special'); } if (stateTimer <= 0) gameState = 'fight'; }
      else if (gameState === 'fight') {
        if (gameMode !== 'practice' && now - lastTimerTick >= 1000) { lastTimerTick = now; if (roundTimer > 0 && --roundTimer === 0) endRound(p1.hp >= p2.hp ? p1 : p2); }
        updateInput(p1, p2, true);
        if (gameMode === '2p') updateInput(p2, p1, false);
        else if (gameMode === '1p') updateAI(p2, p1);
      } else if (gameState === 'finish_him') {
        updateInput(p1, p2, true);
        if (gameMode === '2p') updateInput(p2, p1, false);
        else if (gameMode === '1p' && p2.roundsWon + 1 >= 2 && p1.state === 'dizzy') updateAI(p2, p1);
        if (--stateTimer <= 0) { const w = p1.state === 'dizzy' ? p2 : p1; (w === p1 ? p2 : p1).state = 'dead'; endRound(w); }
      } else if (gameState === 'fatality_anim') { if (--stateTimer <= 0) endRound(p1.hp > 0 ? p1 : p2); }
      else if (gameState === 'round_over') { if (--stateTimer <= 0) { roundNumber++; startRound(); } }
      p1.update(p2); p2.update(p1);
    }
    draw();
  }

  function renderRoster() {
    document.getElementById('mkSel1').textContent = FIGHTERS[selectedP1].name;
    document.getElementById('mkSel2').textContent = FIGHTERS[selectedP2].name;
    const grid = document.getElementById('mkRosterGrid');
    grid.innerHTML = '';
    Object.values(FIGHTERS).forEach(f => {
      const c = document.createElement('div');
      c.className = `mk-fcard ${selectedP1 === f.id ? 'sel-p1' : ''} ${selectedP2 === f.id ? 'sel-p2' : ''}`;
      c.innerHTML = `<strong style="font-family:'Russo One',sans-serif;color:${f.primary}">${f.name}</strong><div style="font-size:0.72rem;color:#cbd5e1;">⚡ ${f.s1}<br>🔥 ${f.s2}<br>💀 ${f.fat}</div>`;
      c.onclick = () => {
        playMkSfx('block');
        if (choosingSlot === 'p1') { selectedP1 = f.id; choosingSlot = 'p2'; }
        else { selectedP2 = f.id; choosingSlot = 'p1'; }
        renderRoster();
      };
      grid.appendChild(c);
    });
  }

  const triggerAct = (f, opp, act) => {
    if ((gameState !== 'fight' && gameState !== 'finish_him') || !f || !f.canAct()) return;
    if (act === 'punch') f.startAttack(f.crouching ? 'uppercut' : 'punch', opp);
    else if (act === 'kick') f.startAttack(f.crouching ? 'sweep' : 'kick', opp);
    else f.startAttack(act, opp);
  };

  const onKd = e => {
    keys[e.code] = true;
    if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'].includes(e.code)) e.preventDefault();
    if (e.repeat) return;
    if (e.code === 'KeyF') triggerAct(p1, p2, 'punch');
    if (e.code === 'KeyG') triggerAct(p1, p2, 'kick');
    if (e.code === 'KeyR') triggerAct(p1, p2, 'spec1');
    if (e.code === 'KeyT') triggerAct(p1, p2, 'spec2');
    if (e.code === 'KeyY') triggerAct(p1, p2, 'xray');
    if (gameMode === '2p') {
      if (e.code === 'KeyJ') triggerAct(p2, p1, 'punch');
      if (e.code === 'KeyK') triggerAct(p2, p1, 'kick');
      if (e.code === 'KeyU') triggerAct(p2, p1, 'spec1');
      if (e.code === 'KeyI') triggerAct(p2, p1, 'spec2');
      if (e.code === 'KeyO') triggerAct(p2, p1, 'xray');
    }
  };
  const onKu = e => { keys[e.code] = false; };
  window.addEventListener('keydown', onKd);
  window.addEventListener('keyup', onKu);

  body.querySelectorAll('[data-mkact]').forEach(btn => {
    const act = btn.getAttribute('data-mkact');
    const hold = ['left', 'right', 'up', 'down', 'block'].includes(act);
    const dn = e => { e.preventDefault(); btn.classList.add('pressed'); if (hold) touchActions[act] = true; else triggerAct(p1, p2, act); };
    const up = e => { e.preventDefault(); btn.classList.remove('pressed'); if (hold) touchActions[act] = false; };
    btn.addEventListener('mousedown', dn); btn.addEventListener('mouseup', up); btn.addEventListener('mouseleave', up);
    btn.addEventListener('touchstart', dn, { passive: false }); btn.addEventListener('touchend', up, { passive: false });
  });

  document.getElementById('mkSlot1').onclick = () => { choosingSlot = 'p1'; };
  document.getElementById('mkSlot2').onclick = () => { choosingSlot = 'p2'; };
  document.getElementById('mkStartBtn').onclick = () => { document.getElementById('mkRosterModal').classList.add('hidden'); startNewMatch(); };
  document.getElementById('mkBtnRoster').onclick = () => { document.getElementById('mkRosterModal').classList.toggle('hidden'); gameState = 'menu'; };
  document.getElementById('mkBtnRestart').onclick = () => { document.getElementById('mkRosterModal').classList.add('hidden'); startNewMatch(); };
  document.getElementById('mkBtnPause').onclick = e => {
    if (gameState === 'paused') { gameState = 'fight'; e.currentTarget.textContent = `⏸ ${t('pause')}`; }
    else if (gameState === 'fight') { gameState = 'paused'; e.currentTarget.textContent = `▶ ${t('resume')}`; }
  };

  const setM = m => {
    gameMode = m;
    document.getElementById('mkMode1P').classList.toggle('active', m === '1p');
    document.getElementById('mkMode2P').classList.toggle('active', m === '2p');
    document.getElementById('mkModePrac').classList.toggle('active', m === 'practice');
    document.getElementById('mkAiDiff').style.display = m === '1p' ? '' : 'none';
    startNewMatch();
  };
  document.getElementById('mkMode1P').onclick = () => setM('1p');
  document.getElementById('mkMode2P').onclick = () => setM('2p');
  document.getElementById('mkModePrac').onclick = () => setM('practice');
  document.getElementById('mkAiDiff').onchange = e => { aiDifficulty = e.target.value; };
  document.getElementById('mkArenaSel').onchange = e => { currentArena = e.target.value; };

  renderRoster();
  startNewMatch();
  gameState = 'menu';
  rafId = requestAnimationFrame(loop);

  return () => {
    cancelAnimationFrame(rafId);
    window.removeEventListener('keydown', onKd);
    window.removeEventListener('keyup', onKu);
  };
}


// =========================================================================
// GAME 10: RUSSIAN ROULETTE (6-Chamber Revolver, Solo / AI Dealer / 2P)
// =========================================================================
function initRoulette() {
  const ctrl = document.getElementById('stageControls');
  const body = document.getElementById('gameBody');
  ctrl.innerHTML = `<button class="btn-primary" id="rrReloadBtn">🔃 ${t('newGame')}</button>`;

  body.innerHTML = `
    <div class="rr-flash" id="rrFlash"></div>
    <div class="rr-grid">
      <div class="rr-card">
        <select id="rrMode" class="glass-select">
          <option value="solo">${t('rr_solo')}</option>
          <option value="bot">${t('rr_bot')}</option>
          <option value="pvp">${t('rr_pvp')}</option>
        </select>
        <div>
          <div style="display:flex;justify-content:space-between;font-size:0.8rem;margin-bottom:6px;">
            <span>${t('rr_bullets')}</span><strong id="rrBVal">1 / 6</strong>
          </div>
          <div class="rr-bullets" id="rrBullets">
            <button class="rr-bopt active" data-b="1">1</button>
            <button class="rr-bopt" data-b="2">2</button>
            <button class="rr-bopt" data-b="3">3</button>
            <button class="rr-bopt" data-b="4">4</button>
            <button class="rr-bopt" data-b="5">5</button>
          </div>
        </div>
        <div>
          <div style="display:flex;justify-content:space-between;font-size:0.8rem;">
            <span>${t('rr_risk')}</span><strong id="rrRisk">16.7%</strong>
          </div>
          <div class="rr-risk-bar"><div class="rr-risk-fill" id="rrRiskBar" style="width:16.7%"></div></div>
        </div>
        <div class="rr-stats-mini">
          <div><strong id="rrStreak">0</strong><span>${t('rr_streak')}</span></div>
          <div><strong id="rrBest">0</strong><span>${t('rr_best')}</span></div>
        </div>
      </div>

      <div class="rr-card rr-center" id="rrStage">
        <div class="card-badge" id="rrTurn">${t('rr_solo')}</div>
        <div class="rr-pin">${t('rr_pin')} ▼</div>
        <div class="rr-cylinder-outer">
          <div class="rr-wheel" id="rrWheel">
            ${[0,1,2,3,4,5].map(i => `<div class="rr-chamber" data-ci="${i}" style="--ang:${i*60}deg">${i+1}</div>`).join('')}
            <div class="rr-axis"></div>
          </div>
        </div>
        <div class="status-bar" id="rrStatus" style="width:100%;font-size:0.84rem;">${t('rr_ready')}</div>
        <div class="rr-actions">
          <button class="btn-secondary" id="rrSpinBtn">${t('rr_spin')}</button>
          <button class="rr-btn-fire" id="rrFireBtn">${t('rr_fire')}</button>
        </div>
      </div>

      <div class="rr-card">
        <div style="font-weight:700;font-size:0.88rem;">${t('rr_log')}</div>
        <ul class="rr-log" id="rrLog"></ul>
      </div>
    </div>
    <details class="rules-box"><summary>${t('rules')}</summary><p>${t('r_roulette')}</p></details>
  `;

  let mode = 'solo', bullets = 1, chambers = [], checked = [], curIdx = 0, angle = 0;
  let over = false, busy = false, turn = 'p1', streak = 0, best = safeGet('rgh_rr_best', 0);
  const timers = [];
  const later = (fn, ms) => { const id = setTimeout(fn, ms); timers.push(id); };
  const chamberEls = Array.from(body.querySelectorAll('.rr-chamber'));

  function playSpinSfx() {
    if (!AudioEngine.sfxEnabled) return;
    for (let i = 0; i < 6; i++) later(() => AudioEngine.tone(860 - i * 45, 0.03, 'triangle', 0.05), i * 55);
  }
  function playClickSfx() { AudioEngine.tone(1250, 0.04, 'triangle', 0.07); }
  function playShotSfx() { AudioEngine.boom(); AudioEngine.tone(75, 0.25, 'sawtooth', 0.14); }

  function addLog(cls, text) {
    const ul = document.getElementById('rrLog');
    if (!ul) return;
    const li = document.createElement('li');
    li.className = cls;
    li.textContent = `[${new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}] ${text}`;
    ul.prepend(li);
  }

  function calcRisk() {
    const left = checked.filter(c => !c).length;
    return left ? (bullets / left) * 100 : 0;
  }

  function updateUI() {
    document.getElementById('rrBVal').textContent = `${bullets} / 6`;
    const risk = over ? 0 : calcRisk();
    document.getElementById('rrRisk').textContent = `${risk.toFixed(1)}%`;
    document.getElementById('rrRiskBar').style.width = `${Math.min(100, risk)}%`;
    document.getElementById('rrStreak').textContent = String(streak);
    document.getElementById('rrBest').textContent = String(best);
    const turnLbl = mode === 'solo' ? t('rr_solo') : mode === 'bot' ? (turn === 'bot' ? t('rr_bot') : t('yourTurn')) : (turn === 'p1' ? 'P1' : 'P2');
    document.getElementById('rrTurn').textContent = turnLbl;
    const dis = over || busy || turn === 'bot';
    document.getElementById('rrSpinBtn').disabled = dis;
    document.getElementById('rrFireBtn').disabled = dis;
  }

  function spinTo(target, extra = 2) {
    curIdx = ((target % 6) + 6) % 6;
    const tMod = (360 - curIdx * 60) % 360;
    const cMod = ((angle % 360) + 360) % 360;
    let delta = tMod - cMod;
    if (delta <= 0) delta += 360;
    angle += extra * 360 + delta;
    document.getElementById('rrWheel').style.transform = `rotate(${angle}deg)`;
  }

  function newRound() {
    over = false; busy = false; turn = 'p1';
    chambers = [false, false, false, false, false, false];
    checked = [false, false, false, false, false, false];
    let p = 0;
    while (p < bullets) { const i = Math.floor(Math.random() * 6); if (!chambers[i]) { chambers[i] = true; p++; } }
    chamberEls.forEach(el => el.classList.remove('empty', 'live', 'boom'));
    spinTo(Math.floor(Math.random() * 6), 2);
    document.getElementById('rrStatus').textContent = t('rr_ready');
    addLog('info', `${t('newGame')} (${bullets}/6)`);
    updateUI();
  }

  function doSpin() {
    if (over || busy) return;
    busy = true; updateUI(); playSpinSfx();
    checked = [false, false, false, false, false, false];
    chamberEls.forEach(el => el.classList.remove('empty'));
    spinTo(Math.floor(Math.random() * 6), 3);
    later(() => {
      addLog('info', t('rr_spin'));
      busy = false; updateUI();
    }, 620);
  }

  function doFire() {
    if (over || busy) return;
    busy = true; updateUI();
    const idx = curIdx;
    if (chambers[idx]) {
      playShotSfx();
      chamberEls[idx].classList.add('boom');
      chambers.forEach((b, i) => { if (b && i !== idx) chamberEls[i].classList.add('live'); });
      const fl = document.getElementById('rrFlash');
      if (fl) { fl.classList.add('active'); later(() => fl.classList.remove('active'), 220); }
      applyShake(document.getElementById('rrStage'));
      over = true; busy = false;
      if (turn === 'bot') {
        streak++; if (streak > best) { best = streak; safeSet('rgh_rr_best', best); recordScore('roulette', best, `${best} ${t('rr_streak')}`); }
      } else { streak = 0; }
      document.getElementById('rrStatus').textContent = `${t('rr_boom')} (#${idx + 1})`;
      addLog('boom', `#${idx + 1} — ${t('rr_boom')}`);
      updateUI();
    } else {
      playClickSfx();
      checked[idx] = true;
      chamberEls[idx].classList.add('empty');
      if (turn !== 'bot') {
        streak++;
        if (streak > best) { best = streak; safeSet('rgh_rr_best', best); recordScore('roulette', best, `${best} ${t('rr_streak')}`); }
      }
      document.getElementById('rrStatus').textContent = `${t('rr_safe')} (#${idx + 1})`;
      addLog('safe', `#${idx + 1} — ${t('rr_safe')}`);

      if (!chambers.some((b, i) => !b && !checked[i])) {
        chambers.forEach((b, i) => { if (b) chamberEls[i].classList.add('live'); });
        over = true; busy = false; AudioEngine.win();
        document.getElementById('rrStatus').textContent = t('rr_clear');
        updateUI(); return;
      }

      later(() => {
        curIdx = (curIdx + 1) % 6;
        angle -= 60;
        document.getElementById('rrWheel').style.transform = `rotate(${angle}deg)`;
        if (mode === 'solo') { busy = false; updateUI(); }
        else if (mode === 'pvp') { turn = turn === 'p1' ? 'p2' : 'p1'; busy = false; updateUI(); }
        else if (mode === 'bot') {
          if (turn === 'p1') {
            turn = 'bot'; updateUI();
            later(() => {
              if (over) return;
              if (calcRisk() > 45 && Math.random() < 0.5) {
                playSpinSfx();
                checked = [false, false, false, false, false, false];
                chamberEls.forEach(el => el.classList.remove('empty'));
                spinTo(Math.floor(Math.random() * 6), 2);
                later(() => { busy = false; doFire(); }, 650);
              } else { busy = false; doFire(); }
            }, 850);
          } else { turn = 'p1'; busy = false; updateUI(); }
        }
      }, 420);
    }
  }

  document.getElementById('rrSpinBtn').onclick = doSpin;
  document.getElementById('rrFireBtn').onclick = doFire;
  document.getElementById('rrReloadBtn').onclick = newRound;
  document.getElementById('rrMode').onchange = e => { mode = e.target.value; newRound(); };
  document.getElementById('rrBullets').onclick = e => {
    const btn = e.target.closest('.rr-bopt');
    if (!btn) return;
    bullets = Number(btn.dataset.b);
    body.querySelectorAll('.rr-bopt').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    newRound();
  };

  newRound();
  return () => { timers.forEach(clearTimeout); };
}

// =========================================================================
// 5. BOOTSTRAP & HEADER CONTROLS
// =========================================================================
window.onload = () => {
  // Language menu
  const langMenu = document.getElementById('langMenu');
  LANGS.forEach(l => {
    const b = document.createElement('button');
    b.className = 'lang-option' + (l.code === currentLang ? ' active' : '');
    b.innerHTML = `<span>${l.flag} ${l.name}</span><span>${l.code.toUpperCase()}</span>`;
    b.onclick = () => {
      currentLang = l.code;
      langMenu.querySelectorAll('.lang-option').forEach(x => x.classList.remove('active'));
      b.classList.add('active');
      langMenu.classList.remove('open');
      applyI18n();
    };
    langMenu.appendChild(b);
  });

  // Accent dots
  const accentGrid = document.getElementById('accentGrid');
  ACCENTS.forEach(a => {
    const d = document.createElement('button');
    d.className = 'accent-dot' + (a.id === 'cyan' ? ' active' : '');
    d.style.background = a.color;
    d.onclick = () => {
      document.documentElement.setAttribute('data-accent', a.id);
      accentGrid.querySelectorAll('.accent-dot').forEach(x => x.classList.remove('active'));
      d.classList.add('active');
      document.getElementById('accentMenu').classList.remove('open');
    };
    accentGrid.appendChild(d);
  });

  document.getElementById('btnLang').onclick = e => {
    e.stopPropagation();
    document.getElementById('accentMenu').classList.remove('open');
    langMenu.classList.toggle('open');
  };
  document.getElementById('btnAccent').onclick = e => {
    e.stopPropagation();
    langMenu.classList.remove('open');
    document.getElementById('accentMenu').classList.toggle('open');
  };
  document.addEventListener('click', () => {
    langMenu.classList.remove('open');
    document.getElementById('accentMenu').classList.remove('open');
  });

  document.getElementById('btnTheme').onclick = e => {
    const html = document.documentElement;
    const next = html.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    html.setAttribute('data-theme', next);
    e.currentTarget.textContent = next === 'dark' ? '🌙' : '☀️';
  };

  document.getElementById('btnAnim').onclick = e => {
    animationsEnabled = !animationsEnabled;
    document.body.classList.toggle('no-animations', !animationsEnabled);
    e.currentTarget.classList.toggle('active', animationsEnabled);
  };

  document.getElementById('btnSound').onclick = e => {
    AudioEngine.sfxEnabled = !AudioEngine.sfxEnabled;
    e.currentTarget.classList.toggle('active', AudioEngine.sfxEnabled);
    e.currentTarget.textContent = AudioEngine.sfxEnabled ? '🔊' : '🔇';
  };

  document.getElementById('btnMusic').onclick = e => {
    const on = AudioEngine.toggleBgm();
    e.currentTarget.classList.toggle('active', on);
  };

  document.querySelectorAll('[data-filter]').forEach(btn => {
    btn.onclick = () => {
      document.querySelectorAll('[data-filter]').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeFilter = btn.dataset.filter;
      renderHub();
    };
  });
  document.getElementById('gameSearch').oninput = renderHub;
  document.getElementById('btnBackHub').onclick = backToHub;
  document.getElementById('brandHomeBtn').onclick = backToHub;

  // Leaderboard Modal
  let curLbTab = 'lotto';
  function renderLb() {
    const tabs = document.getElementById('lbTabs');
    tabs.innerHTML = '';
    GAMES_META.forEach(g => {
      const b = document.createElement('button');
      b.className = 'pill-btn' + (g.id === curLbTab ? ' active' : '');
      b.textContent = `${g.icon} ${t('g_' + g.id)}`;
      b.onclick = () => { curLbTab = g.id; renderLb(); };
      tabs.appendChild(b);
    });
    const list = document.getElementById('lbList');
    const rows = leaderboard[curLbTab] || [];
    list.innerHTML = rows.length
      ? rows.map((r, i) => `<div class="lb-row"><span>#${i + 1} • ${r.label}</span><span style="opacity:.65">${r.date}</span></div>`).join('')
      : `<div style="opacity:.7;text-align:center;padding:16px;">${t('noScores')}</div>`;
  }
  document.getElementById('btnLeaderboard').onclick = () => { renderLb(); document.getElementById('lbModal').classList.add('open'); };
  document.getElementById('btnCloseLb').onclick = () => document.getElementById('lbModal').classList.remove('open');
  document.getElementById('btnResetLb').onclick = () => { leaderboard = {}; safeSet('rgh_lb', {}); renderLb(); };

  applyI18n();
  setInterval(updateClock, 1000);
};