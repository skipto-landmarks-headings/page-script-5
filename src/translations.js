/* translations.js */

/* Labels and messages in other languages, by configuration option and language tag.
 * A tag with a region or script (e.g. pt-br) only lists the texts that differ from
 * the language alone (pt). Configuration options take precedence over these texts.
 */

const translations = {
  buttonLabel: {
    ar: 'انتقل إلى المحتوى',
    de: 'Zum Inhalt springen',
    es: 'Saltar al contenido',
    fr: 'Aller au contenu',
    it: 'Vai al contenuto',
    ja: 'コンテンツへスキップ',
    pt: 'Saltar para o conteúdo',
    'pt-br': 'Pular para o conteúdo',
    ru: 'Перейти к содержимому',
    'zh-hans': '跳转到内容'
  },
  shortcutLabel: {
    ar: 'اختصار',
    de: 'Tastenkürzel',
    es: 'atajo',
    fr: 'raccourci',
    it: 'scorciatoia',
    ja: 'ショートカット',
    pt: 'atalho',
    ru: 'сочетание клавиш',
    'zh-hans': '快捷键'
  },
  hideButtonLabel: {
    ar: 'إخفاء زر الانتقال إلى المحتوى',
    de: 'Zum Inhalt springen ausblenden',
    es: 'Ocultar Saltar al contenido',
    fr: 'Masquer Aller au contenu',
    it: 'Nascondi Vai al contenuto',
    ja: 'コンテンツへスキップを非表示',
    pt: 'Ocultar Saltar para o conteúdo',
    'pt-br': 'Ocultar Pular para o conteúdo',
    ru: 'Скрыть «Перейти к содержимому»',
    'zh-hans': '隐藏跳转到内容'
  },
  shortcutsInfoLabel: {
    ar: 'اختصارات لوحة المفاتيح',
    de: 'Tastenkürzel',
    es: 'Atajos de teclado',
    fr: 'Raccourcis clavier',
    it: 'Scorciatoie da tastiera',
    ja: 'キーボードショートカット',
    pt: 'Atalhos de teclado',
    ru: 'Сочетания клавиш',
    'zh-hans': '键盘快捷键'
  },
  shortcutsGroupEnabledLabel: {
    ar: 'الاختصارات: مفعّلة',
    de: 'Tastenkürzel: aktiviert',
    es: 'Atajos: activados',
    fr: 'Raccourcis : activés',
    it: 'Scorciatoie: attive',
    ja: 'ショートカット: 有効',
    pt: 'Atalhos: ativados',
    ru: 'Сочетания клавиш: включены',
    'zh-hans': '快捷键：已启用'
  },
  shortcutsGroupDisabledLabel: {
    ar: 'الاختصارات: معطّلة',
    de: 'Tastenkürzel: deaktiviert',
    es: 'Atajos: desactivados',
    fr: 'Raccourcis : désactivés',
    it: 'Scorciatoie: disattivate',
    ja: 'ショートカット: 無効',
    pt: 'Atalhos: desativados',
    ru: 'Сочетания клавиш: выключены',
    'zh-hans': '快捷键：已禁用'
  },
  shortcutsToggleEnableLabel: {
    ar: 'تفعيل الاختصارات',
    de: 'Tastenkürzel aktivieren',
    es: 'Activar atajos',
    fr: 'Activer les raccourcis',
    it: 'Attiva le scorciatoie',
    ja: 'ショートカットを有効にする',
    pt: 'Ativar atalhos',
    ru: 'Включить сочетания клавиш',
    'zh-hans': '启用快捷键'
  },
  shortcutsToggleDisableLabel: {
    ar: 'تعطيل الاختصارات',
    de: 'Tastenkürzel deaktivieren',
    es: 'Desactivar atajos',
    fr: 'Désactiver les raccourcis',
    it: 'Disattiva le scorciatoie',
    ja: 'ショートカットを無効にする',
    pt: 'Desativar atalhos',
    ru: 'Выключить сочетания клавиш',
    'zh-hans': '禁用快捷键'
  },
  aboutInfoLabel: {
    ar: 'حول SkipTo.js',
    de: 'Über SkipTo.js',
    es: 'Acerca de SkipTo.js',
    fr: 'À propos de SkipTo.js',
    it: 'Informazioni su SkipTo.js',
    ja: 'SkipTo.js について',
    pt: 'Sobre o SkipTo.js',
    ru: 'О SkipTo.js',
    'zh-hans': '关于 SkipTo.js'
  },
  aboutHappy: {
    ar: 'تنقّل سعيد!',
    de: 'Viel Spaß beim Springen!',
    es: '¡Feliz navegación!',
    fr: 'Bonne navigation !',
    it: 'Buona navigazione!',
    ja: '快適なナビゲーションを！',
    pt: 'Boa navegação!',
    ru: 'Приятной навигации!',
    'zh-hans': '祝您浏览愉快！'
  },
  aboutVersion: {
    ar: 'الإصدار %v',
    de: 'Version %v',
    es: 'Versión %v',
    fr: 'Version %v',
    it: 'Versione %v',
    ja: 'バージョン %v',
    pt: 'Versão %v',
    ru: 'Версия %v',
    'zh-hans': '版本 %v'
  },
  aboutDescLabel: {
    ar: 'الغرض',
    de: 'Zweck',
    es: 'Propósito',
    fr: 'Objectif',
    it: 'Scopo',
    ja: '目的',
    pt: 'Finalidade',
    ru: 'Назначение',
    'zh-hans': '用途'
  },
  aboutDesc: {
    ar: 'SkipTo.js أداة مجانية ومفتوحة المصدر لدعم متطلب WCAG 2.4.1 لتجاوز الكتل.',
    de: 'SkipTo.js ist ein kostenloses Open-Source-Werkzeug zur Unterstützung der WCAG-Anforderung 2.4.1 „Blöcke umgehen“.',
    es: 'SkipTo.js es una herramienta gratuita y de código abierto para cumplir el requisito 2.4.1 Evitar bloques de las WCAG.',
    fr: 'SkipTo.js est un outil libre et gratuit qui aide à respecter le critère 2.4.1 Contourner des blocs des WCAG.',
    it: 'SkipTo.js è uno strumento gratuito e open source per soddisfare il requisito WCAG 2.4.1 Salto di blocchi.',
    ja: 'SkipTo.js は、WCAG 2.4.1 ブロックスキップの要件に対応するための無料のオープンソースツールです。',
    pt: 'O SkipTo.js é uma ferramenta gratuita e de código aberto para cumprir o requisito 2.4.1 Ignorar blocos das WCAG.',
    'pt-br': 'O SkipTo.js é uma ferramenta gratuita e de código aberto para atender ao requisito 2.4.1 Ignorar blocos das WCAG.',
    ru: 'SkipTo.js — бесплатный инструмент с открытым исходным кодом для выполнения требования WCAG 2.4.1 «Пропуск блоков».',
    'zh-hans': 'SkipTo.js 是一款免费开源工具，用于满足 WCAG 2.4.1“绕过区块”要求。'
  },
  aboutPrivacyLabel: {
    ar: 'الخصوصية',
    de: 'Datenschutz',
    es: 'Privacidad',
    fr: 'Confidentialité',
    it: 'Privacy',
    ja: 'プライバシー',
    pt: 'Privacidade',
    ru: 'Конфиденциальность',
    'zh-hans': '隐私'
  },
  aboutPrivacy: {
    ar: 'لا يجمع SkipTo.js أي معلومات عن المستخدمين ولا يخزنها، ولا يتعاون مع أي جهات أخرى لجمع معلومات تصفح المستخدمين أو مشاركتها.',
    de: 'SkipTo.js erfasst oder speichert keine Informationen über Nutzende und arbeitet mit keinen anderen Parteien zusammen, um Browserdaten von Nutzenden zu erfassen oder weiterzugeben.',
    es: 'SkipTo.js no recopila ni almacena información sobre los usuarios ni colabora con terceros para recopilar o compartir información de navegación.',
    fr: 'SkipTo.js ne collecte ni ne stocke aucune information sur les utilisateurs et ne collabore avec aucun tiers pour collecter ou partager des informations de navigation.',
    it: 'SkipTo.js non raccoglie né memorizza alcuna informazione sugli utenti e non collabora con terze parti per raccogliere o condividere informazioni di navigazione.',
    ja: 'SkipTo.js は、ユーザーに関する情報を収集・保存せず、閲覧情報の収集や共有のために第三者と連携することもありません。',
    pt: 'O SkipTo.js não recolhe nem guarda qualquer informação sobre os utilizadores, nem colabora com terceiros para recolher ou partilhar informações de navegação.',
    'pt-br': 'O SkipTo.js não coleta nem armazena nenhuma informação sobre os usuários, nem trabalha com terceiros para coletar ou compartilhar informações de navegação.',
    ru: 'SkipTo.js не собирает и не хранит никакой информации о пользователях и не сотрудничает с третьими сторонами для сбора или передачи сведений о просмотре страниц.',
    'zh-hans': 'SkipTo.js 不会收集或存储任何用户信息，也不会与任何第三方合作收集或共享用户的浏览信息。'
  },
  aboutShortcutLabel: {
    ar: 'اختصار لوحة المفاتيح',
    de: 'Tastenkürzel',
    es: 'Atajo de teclado',
    fr: 'Raccourci clavier',
    it: 'Scorciatoia da tastiera',
    ja: 'キーボードショートカット',
    pt: 'Atalho de teclado',
    ru: 'Сочетание клавиш',
    'zh-hans': '键盘快捷键'
  },
  aboutShortcut: {
    ar: 'يفتح قائمة SkipTo.js وينقل التركيز إلى أول عنصر فيها.',
    de: 'Öffnet das SkipTo.js-Menü und setzt den Fokus auf den ersten Menüeintrag.',
    es: 'Abre el menú de SkipTo.js y lleva el foco al primer elemento del menú.',
    fr: 'Ouvre le menu SkipTo.js et place le focus sur le premier élément du menu.',
    it: 'Apre il menu di SkipTo.js e sposta il focus sulla prima voce del menu.',
    ja: 'SkipTo.js メニューを開き、最初のメニュー項目にフォーカスを移動します。',
    pt: 'Abre o menu do SkipTo.js e coloca o foco no primeiro item do menu.',
    'pt-br': 'Abre o menu do SkipTo.js e move o foco para o primeiro item do menu.',
    ru: 'Открывает меню SkipTo.js и переводит фокус на первый пункт меню.',
    'zh-hans': '打开 SkipTo.js 菜单并将焦点移到第一个菜单项。'
  },
  closeLabel: {
    ar: 'إغلاق',
    de: 'Schließen',
    es: 'Cerrar',
    fr: 'Fermer',
    it: 'Chiudi',
    ja: '閉じる',
    pt: 'Fechar',
    ru: 'Закрыть',
    'zh-hans': '关闭'
  },
  moreInfoLabel: {
    ar: 'مزيد من المعلومات',
    de: 'Weitere Informationen',
    es: 'Más información',
    fr: 'Plus d’informations',
    it: 'Ulteriori informazioni',
    ja: '詳細情報',
    pt: 'Mais informações',
    ru: 'Подробнее',
    'zh-hans': '更多信息'
  },
  msgKey: {
    ar: 'المفتاح',
    de: 'Taste',
    es: 'Tecla',
    fr: 'Touche',
    it: 'Tasto',
    ja: 'キー',
    pt: 'Tecla',
    ru: 'Клавиша',
    'zh-hans': '按键'
  },
  msgDescription: {
    ar: 'الوصف',
    de: 'Beschreibung',
    es: 'Descripción',
    fr: 'Description',
    it: 'Descrizione',
    ja: '説明',
    pt: 'Descrição',
    ru: 'Описание',
    'zh-hans': '说明'
  },
  msgNextRegion: {
    ar: 'المنطقة التالية',
    de: 'Nächster Bereich',
    es: 'Región siguiente',
    fr: 'Région suivante',
    it: 'Regione successiva',
    ja: '次の領域',
    pt: 'Região seguinte',
    'pt-br': 'Próxima região',
    ru: 'Следующая область',
    'zh-hans': '下一个区域'
  },
  msgPreviousRegion: {
    ar: 'المنطقة السابقة',
    de: 'Vorheriger Bereich',
    es: 'Región anterior',
    fr: 'Région précédente',
    it: 'Regione precedente',
    ja: '前の領域',
    pt: 'Região anterior',
    ru: 'Предыдущая область',
    'zh-hans': '上一个区域'
  },
  msgRegionIsHidden: {
    ar: 'المنطقة مخفية',
    de: 'Bereich ist ausgeblendet',
    es: 'La región está oculta',
    fr: 'La région est masquée',
    it: 'La regione è nascosta',
    ja: '領域は非表示です',
    pt: 'A região está oculta',
    ru: 'Область скрыта',
    'zh-hans': '区域已隐藏'
  },
  msgMainRegions: {
    ar: 'المناطق الرئيسية',
    de: 'Hauptbereiche',
    es: 'Regiones principales',
    fr: 'Régions principales',
    it: 'Regioni principali',
    ja: 'メイン領域',
    pt: 'Regiões principais',
    ru: 'Основные области',
    'zh-hans': '主要区域'
  },
  msgNavigationRegions: {
    ar: 'مناطق التنقل',
    de: 'Navigationsbereiche',
    es: 'Regiones de navegación',
    fr: 'Régions de navigation',
    it: 'Regioni di navigazione',
    ja: 'ナビゲーション領域',
    pt: 'Regiões de navegação',
    ru: 'Области навигации',
    'zh-hans': '导航区域'
  },
  msgComplementaryRegions: {
    ar: 'المناطق التكميلية',
    de: 'Ergänzende Bereiche',
    es: 'Regiones complementarias',
    fr: 'Régions complémentaires',
    it: 'Regioni complementari',
    ja: '補足領域',
    pt: 'Regiões complementares',
    ru: 'Дополнительные области',
    'zh-hans': '补充区域'
  },
  msgNextHeading: {
    ar: 'العنوان التالي',
    de: 'Nächste Überschrift',
    es: 'Encabezado siguiente',
    fr: 'Titre suivant',
    it: 'Intestazione successiva',
    ja: '次の見出し',
    pt: 'Título seguinte',
    'pt-br': 'Próximo título',
    ru: 'Следующий заголовок',
    'zh-hans': '下一个标题'
  },
  msgPreviousHeading: {
    ar: 'العنوان السابق',
    de: 'Vorherige Überschrift',
    es: 'Encabezado anterior',
    fr: 'Titre précédent',
    it: 'Intestazione precedente',
    ja: '前の見出し',
    pt: 'Título anterior',
    ru: 'Предыдущий заголовок',
    'zh-hans': '上一个标题'
  },
  msgHeadingIsHidden: {
    ar: 'العنوان مخفي',
    de: 'Überschrift ist ausgeblendet',
    es: 'El encabezado está oculto',
    fr: 'Le titre est masqué',
    it: 'L’intestazione è nascosta',
    ja: '見出しは非表示です',
    pt: 'O título está oculto',
    ru: 'Заголовок скрыт',
    'zh-hans': '标题已隐藏'
  },
  msgHeadingLevel: {
    ar: 'المستوى #',
    de: 'Ebene #',
    es: 'Nivel #',
    fr: 'Niveau #',
    it: 'Livello #',
    ja: 'レベル #',
    pt: 'Nível #',
    ru: 'Уровень #',
    'zh-hans': '第 # 级'
  },
  msgElementIsHidden: {
    ar: 'العنصر مخفي',
    de: 'Element ist ausgeblendet',
    es: 'El elemento está oculto',
    fr: 'L’élément est masqué',
    it: 'L’elemento è nascosto',
    ja: '要素は非表示です',
    pt: 'O elemento está oculto',
    ru: 'Элемент скрыт',
    'zh-hans': '元素已隐藏'
  },
  msgMessageLabel: {
    ar: 'رسالة SkipTo.js',
    de: 'SkipTo.js-Meldung',
    es: 'Mensaje de SkipTo.js',
    fr: 'Message de SkipTo.js',
    it: 'Messaggio di SkipTo.js',
    ja: 'SkipTo.js のメッセージ',
    pt: 'Mensagem do SkipTo.js',
    ru: 'Сообщение SkipTo.js',
    'zh-hans': 'SkipTo.js 消息'
  },
  msgNoMoreRegions: {
    ar: 'لا توجد مناطق أخرى',
    de: 'Keine weiteren Bereiche',
    es: 'No hay más regiones',
    fr: 'Plus aucune région',
    it: 'Nessun’altra regione',
    ja: 'これ以上の領域はありません',
    pt: 'Não há mais regiões',
    ru: 'Больше нет областей',
    'zh-hans': '没有更多区域'
  },
  msgNoRegionsFound: {
    ar: 'لم يتم العثور على مناطق من نوع %r',
    de: 'Keine Bereiche vom Typ %r gefunden',
    es: 'No se encontraron regiones de tipo %r',
    fr: 'Aucune région de type %r trouvée',
    it: 'Nessuna regione di tipo %r trovata',
    ja: '%r領域が見つかりません',
    pt: 'Não foram encontradas regiões do tipo %r',
    'pt-br': 'Nenhuma região do tipo %r encontrada',
    ru: 'Области типа «%r» не найдены',
    'zh-hans': '未找到%r区域'
  },
  msgNoMoreHeadings: {
    ar: 'لا توجد عناوين أخرى',
    de: 'Keine weiteren Überschriften',
    es: 'No hay más encabezados',
    fr: 'Plus aucun titre',
    it: 'Nessun’altra intestazione',
    ja: 'これ以上の見出しはありません',
    pt: 'Não há mais títulos',
    ru: 'Больше нет заголовков',
    'zh-hans': '没有更多标题'
  },
  msgNoHeadingsLevelFound: {
    ar: 'لم يتم العثور على عناوين من المستوى %h',
    de: 'Keine Überschriften der Ebene %h gefunden',
    es: 'No se encontraron encabezados de nivel %h',
    fr: 'Aucun titre de niveau %h trouvé',
    it: 'Nessuna intestazione di livello %h trovata',
    ja: 'レベル %h の見出しが見つかりません',
    pt: 'Não foram encontrados títulos de nível %h',
    'pt-br': 'Nenhum título de nível %h encontrado',
    ru: 'Заголовки уровня %h не найдены',
    'zh-hans': '未找到 %h 级标题'
  },
  menuButtonLabel: {
    ar: 'زر القائمة',
    de: 'Menüschaltfläche',
    es: 'Botón de menú',
    fr: 'Bouton de menu',
    it: 'Pulsante del menu',
    ja: 'メニューボタン',
    pt: 'Botão de menu',
    ru: 'Кнопка меню',
    'zh-hans': '菜单按钮'
  },
  menuLabel: {
    ar: 'المعالم والعناوين',
    de: 'Orientierungsbereiche und Überschriften',
    es: 'Puntos de referencia y encabezados',
    fr: 'Repères et titres',
    it: 'Punti di riferimento e intestazioni',
    ja: 'ランドマークと見出し',
    pt: 'Pontos de referência e títulos',
    ru: 'Ориентиры и заголовки',
    'zh-hans': '地标和标题'
  },
  landmarkGroupLabel: {
    ar: 'مناطق المعالم',
    de: 'Orientierungsbereiche',
    es: 'Regiones de referencia',
    fr: 'Régions de repère',
    it: 'Regioni di riferimento',
    ja: 'ランドマーク領域',
    pt: 'Regiões de referência',
    ru: 'Области-ориентиры',
    'zh-hans': '地标区域'
  },
  headingGroupLabel: {
    ar: 'العناوين',
    de: 'Überschriften',
    es: 'Encabezados',
    fr: 'Titres',
    it: 'Intestazioni',
    ja: '見出し',
    pt: 'Títulos',
    ru: 'Заголовки',
    'zh-hans': '标题'
  },
  headingMainGroupLabel: {
    ar: 'العناوين في المنطقة الرئيسية',
    de: 'Überschriften im Hauptbereich',
    es: 'Encabezados en la región principal',
    fr: 'Titres de la région principale',
    it: 'Intestazioni nella regione principale',
    ja: 'メイン領域の見出し',
    pt: 'Títulos na região principal',
    ru: 'Заголовки в основной области',
    'zh-hans': '主要区域中的标题'
  },
  headingLevelLabel: {
    ar: 'مستوى العنوان',
    de: 'Überschriftenebene',
    es: 'Nivel de encabezado',
    fr: 'Niveau de titre',
    it: 'Livello di intestazione',
    ja: '見出しレベル',
    pt: 'Nível do título',
    ru: 'Уровень заголовка',
    'zh-hans': '标题级别'
  },
  mainLabel: {
    ar: 'رئيسية',
    de: 'Hauptinhalt',
    es: 'principal',
    fr: 'principal',
    it: 'principale',
    ja: 'メイン',
    pt: 'principal',
    ru: 'основная',
    'zh-hans': '主要'
  },
  searchLabel: {
    ar: 'بحث',
    de: 'Suche',
    es: 'búsqueda',
    fr: 'recherche',
    it: 'ricerca',
    ja: '検索',
    pt: 'pesquisa',
    'pt-br': 'busca',
    ru: 'поиск',
    'zh-hans': '搜索'
  },
  navLabel: {
    ar: 'تنقل',
    de: 'Navigation',
    es: 'navegación',
    fr: 'navigation',
    it: 'navigazione',
    ja: 'ナビゲーション',
    pt: 'navegação',
    ru: 'навигация',
    'zh-hans': '导航'
  },
  regionLabel: {
    ar: 'منطقة',
    de: 'Bereich',
    es: 'región',
    fr: 'région',
    it: 'regione',
    ja: '領域',
    pt: 'região',
    ru: 'область',
    'zh-hans': '区域'
  },
  asideLabel: {
    ar: 'تكميلية',
    de: 'Ergänzung',
    es: 'complementaria',
    fr: 'complémentaire',
    it: 'complementare',
    ja: '補足',
    pt: 'complementar',
    ru: 'дополнительная',
    'zh-hans': '补充'
  },
  footerLabel: {
    ar: 'معلومات المحتوى',
    de: 'Seiteninformationen',
    es: 'información de contenido',
    fr: 'informations sur le contenu',
    it: 'informazioni sul contenuto',
    ja: 'コンテンツ情報',
    pt: 'informações do conteúdo',
    ru: 'сведения о содержимом',
    'zh-hans': '内容信息'
  },
  headerLabel: {
    ar: 'الترويسة',
    de: 'Banner',
    es: 'banner',
    fr: 'bannière',
    it: 'banner',
    ja: 'バナー',
    pt: 'faixa',
    'pt-br': 'banner',
    ru: 'баннер',
    'zh-hans': '横幅'
  },
  formLabel: {
    ar: 'نموذج',
    de: 'Formular',
    es: 'formulario',
    fr: 'formulaire',
    it: 'modulo',
    ja: 'フォーム',
    pt: 'formulário',
    ru: 'форма',
    'zh-hans': '表单'
  },
  msgNoLandmarksFound: {
    ar: 'لم يتم العثور على معالم',
    de: 'Keine Orientierungsbereiche gefunden',
    es: 'No se encontraron puntos de referencia',
    fr: 'Aucun repère trouvé',
    it: 'Nessun punto di riferimento trovato',
    ja: 'ランドマークが見つかりません',
    pt: 'Não foram encontrados pontos de referência',
    'pt-br': 'Nenhum ponto de referência encontrado',
    ru: 'Ориентиры не найдены',
    'zh-hans': '未找到地标'
  },
  msgNoHeadingsFound: {
    ar: 'لم يتم العثور على عناوين',
    de: 'Keine Überschriften gefunden',
    es: 'No se encontraron encabezados',
    fr: 'Aucun titre trouvé',
    it: 'Nessuna intestazione trovata',
    ja: '見出しが見つかりません',
    pt: 'Não foram encontrados títulos',
    'pt-br': 'Nenhum título encontrado',
    ru: 'Заголовки не найдены',
    'zh-hans': '未找到标题'
  }
};

// %h is replaced by the level, for the options msgH1Headings to msgH6Headings
const headingsOfLevel = {
  ar: 'عناوين المستوى %h',
  de: 'Überschriften der Ebene %h',
  es: 'Encabezados de nivel %h',
  fr: 'Titres de niveau %h',
  it: 'Intestazioni di livello %h',
  ja: 'レベル %h の見出し',
  pt: 'Títulos de nível %h',
  ru: 'Заголовки уровня %h',
  'zh-hans': '%h 级标题'
};

// Language tags that use the texts of another tag
const aliases = {
  'zh-cn': 'zh-hans',
  'zh-sg': 'zh-hans'
};

/*
 * @function getTranslation
 *
 * @desc Returns the labels and messages for a language tag, using the full
 *       tag first (e.g. 'pt-BR') and then only the language (e.g. 'pt')
 *
 * @param  {String}  lang  - Language tag, e.g. the lang attribute of the page
 *
 * @returns {Object}  Configuration options with the translated texts, empty
 *                    for languages without translations
 */
export function getTranslation(lang) {
  const tag = lang.toLowerCase();
  const tags = [aliases[tag] || tag, tag.split('-')[0]];
  const translate = texts => tags.map(t => texts[t]).find(text => text);

  const config = {};
  for (const option in translations) {
    const text = translate(translations[option]);
    if (text) {
      config[option] = text;
    }
  }

  const headings = translate(headingsOfLevel);
  for (let level = 1; headings && level <= 6; level++) {
    config[`msgH${level}Headings`] = headings.replace('%h', level);
  }
  return config;
}
