export type Language = 'ru' | 'en';
export type Copy = Record<Language, string>;
export const groups = {
  business: { ru: 'Бизнес', en: 'Business' },
  engineering: { ru: 'Инженерия', en: 'Engineering' },
  media: { ru: 'Медиа', en: 'Media' },
  tools: { ru: 'Инструменты', en: 'Tools' }
};

export interface Project {
  slug: string;
  title: Copy;
  group: keyof typeof groups;
  summary: Copy;
  task: Copy;
  solution: Copy;
  access: Copy;
  stack: string[];
  url?: string;
  video: true;
  duration: number;
  recording?: Copy;
  archive?: boolean;
  cover?: string;
  flow?: [string, string, string, string][];
  modules: [string, string, string, string][];
}

export const projects: Project[] = [
  {
    slug: "kvad",
    title: {ru: "KVAD78", en: "KVAD78"},
    group: "business",
    stack: ["Angular","SSR","Rust","Axum","MongoDB","Ionic","1С","AI Vision","Schema.org","IndexNow"],
    summary: {ru: "Подбор автозапчастей, шин, дисков и аккумуляторов", en: "Parts, tires, wheels and battery search"},
    task: {ru: "Запрос на запчасть может прийти как артикул, фотография маркировки или список из нескольких десятков позиций. Покупатель хочет быстро проверить совместимость, наличие на конкретном складе и срок поставки. Менеджеру нужно обработать тот же запрос и передать его в учётную систему.", en: "A request can start with one part number, a photo of a label or a long list of items. Buyers need to check fit, stock and delivery dates. Sales staff need to turn the same request into an order in the accounting system."},
    solution: {ru: "Разработал поиск по прайсам поставщиков, мультипоиск и подбор по фото. Добавил каталоги шин, дисков и аккумуляторов, обмен с 1С и отдельное SSR-приложение для поисковых систем.", en: "I built supplier catalog search, batch lookup and photo-assisted parts selection. I added tire, wheel and battery catalogs, integration with 1C and a server-rendered storefront for search engines."},
    access: {ru: "Публичный веб-каталог, личный кабинет покупателя и приложение для Android. Менеджеры работают с заказами и поставщиками в отдельном разделе.", en: "Customers use a public web catalog, a personal account and an Android app. Managers have a separate workspace for orders and suppliers."},
    url: "https://kvad78.ru/",
    cover: "kvad",
    flow: [["Прайсы","Импорт из Excel и сопоставление артикулов.","Price lists","Excel imports and part number matching."],["Подбор","Поиск по коду, фотографии и параметрам.","Matching","Lookup by code, photo and technical specifications."],["Заказ","Корзина, оформление и передача заказа в 1С.","Orders","Checkout and transfer of order data to 1C."]],
    video: true,
    modules: [
      ["Подбор по фотографии","Photo-assisted search","Покупатель загружает снимок детали или упаковки. Модель извлекает производителя, маркировку и количество. Если надпись читается неоднозначно, ассистент уточняет артикул. Цены и наличие берутся из каталога.","A customer uploads a part or packaging photo. The model extracts the make, markings and quantity, asking for clarification when the code is ambiguous. Price and stock come from the catalog."],
      ["Голос и диалог","Voice and conversation","Сервис переводит речь в текст, разбирает продиктованные по частям номера и сверяет марку со справочником. Предыдущие ответы и фотографии остаются в контексте подбора. Оформление заказа требует подтверждения.","The service transcribes speech, joins numbers dictated in chunks and checks the brand against catalog entries. The conversation retains earlier replies and images. Placing an order requires confirmation."],
      ["Артикулы и мультипоиск","Single and batch lookup","В обычном поиске достаточно артикула. Для заявки из нескольких строк менеджер вводит сразу список кодов и количеств. По каждой позиции можно сравнить предложения по складу, цене и доставке.","Single lookup starts with a part number. For a larger request the manager enters several codes and quantities at once and compares warehouse, price and delivery options for each item."],
      ["Шины","Tires","Подбор по ширине, профилю и диаметру. Индексы скорости и нагрузки помогают отсеять типоразмеры, которые не подходят для условий эксплуатации.","Search by width, profile and diameter. Load and speed ratings help narrow the results to tires suitable for the vehicle."],
      ["Колёсные диски","Wheels","Проверка геометрии диска учитывает диаметр и ширину, число крепёжных отверстий, разболтовку PCD, вылет ET и посадочное отверстие DIA.","Wheel filters cover diameter, width, bolt count, pitch circle diameter, offset and center bore."],
      ["Аккумуляторы","Batteries","В карточках АКБ собраны напряжение, ёмкость, стартерный ток и размеры. Для подбора доступны марка, полярность, технология и назначение.","Battery cards show voltage, capacity, cranking current and dimensions. Filters include brand, polarity, technology and application."],
      ["Прайсы, аналитика и 1С","Supplier feeds, reporting and 1C","Сервис импорта приводит разные Excel-прайсы к единому формату. Менеджер оформляет заказ на выбранное юрлицо, получает счёт из 1С и анализирует спрос по истории поисков и продаж.","An import service normalizes supplier spreadsheets. Staff select the legal entity for an order, retrieve the 1C invoice and review search and sales history to understand demand."],
      ["SEO большого каталога","Large-catalog SEO","Для открытой витрины разработал отдельное Angular SSR-приложение. Сервер отдаёт готовый HTML, заголовок, описание, канонический URL и структурированные данные Product. Для технических сочетаний фильтров задаётся noindex.","A separate Angular SSR app sends rendered HTML, titles, descriptions, canonical URLs and Product structured data. Technical filter combinations can be excluded from indexing with noindex."],
      ["Карты сайта и IndexNow","Sitemaps and IndexNow","Индекс карт сайта объединяет файлы до 10 000 адресов с датами обновления и отдельные разделы каталога. Сервис формирует товарный фид и поддерживает отправку изменённых URL через IndexNow.","A sitemap index groups files of up to 10,000 URLs with modification dates and category maps. The service builds a product feed and supports notifying IndexNow of changed URLs."]
    ],
    duration: 10
  },
  {
    slug: "djarviss",
    title: {ru: "Djarviss", en: "Djarviss"},
    group: "business",
    stack: ["Angular","Rust","Axum","Scala","Pekko","PostgreSQL","MongoDB","S3","Keycloak","BPMN","AI"],
    summary: {ru: "ERP для проектов, снабжения, производства и финансов", en: "ERP for projects, purchasing, production and finance"},
    task: {ru: "В одном судостроительном проекте встречаются конструкторы, снабженцы, склад, производство и бухгалтерия. У каждого отдела свои документы и сроки. Руководителю нужно видеть, на каком этапе находится работа, кто отвечает за решение и какие вопросы ещё открыты.", en: "A shipbuilding project brings together design, procurement, warehouse, production and accounting teams. Each has its own documents and deadlines. Managers need to know the current stage, who owns a decision and which questions remain open."},
    solution: {ru: "Спроектировал модули для управления проектами, закупками, производством и финансами. Связал внутренние сервисы с почтой, файловым хранилищем и уведомлениями. Внедрил анализ переписки с помощью нейросетей.", en: "I designed modules for projects, procurement, production and finance. I connected internal services to mail, file storage and notifications and implemented AI-assisted email analysis."},
    access: {ru: "Закрытое веб-приложение компании. Сотрудники входят через единую учётную запись и видят разделы, доступные по их роли.", en: "A private company web application. Employees sign in once and see the tools available to their role."},
    cover: "dock",
    flow: [["Проект","Задачи, исполнители и документация в карточке проекта.","Project","Tasks, owners and documents in a project record."],["Снабжение","Заявки на закупку, договоры и складской учёт.","Procurement","Purchase requests, contracts and warehouse records."],["Контроль","Табели, статусы исполнения и уведомления.","Oversight","Time sheets, task status and notifications."]],
    modules: [
      ["Проектный офис","Project office","В карточке проекта собраны работы, документы и ответственные. Для судостроения и энергетики предусмотрены отдельные рабочие разделы. Команда видит состояние проекта и переходит к нужной заявке или задаче.","Project records bring together work items, documents and owners. Shipbuilding and energy teams have dedicated views with links to individual requests and tasks."],
      ["Задачи и канбан","Tasks and Kanban","Крупные работы разбиваются на задачи и подзадачи. На доске видны исполнители и статусы. Обсуждение и приложения к задаче сохраняют историю решения для следующего участника.","Large work packages break down into tasks and subtasks. The board shows owners and statuses, with discussion and attachments retained for the next person involved."],
      ["Тендеры и договоры","Tenders and contracts","Календарь показывает сроки этапов тендера. У каждого этапа есть отдельное обсуждение. Коммерческие предложения, исходные требования и договоры можно вести в специализированных разделах.","A tender calendar tracks deadlines and each stage has its own discussion. Commercial offers, requirements and contracts have dedicated workspaces."],
      ["Снабжение и запчасти","Purchasing and parts","Инженеры формируют потребность в материалах. Снабжение сверяется с каталогом запчастей и библиотеками, уточняет позиции и ведёт заявки по проекту.","Engineers specify materials. Buyers consult the parts catalog and reference libraries, clarify items and track requests by project."],
      ["Логистика и склад","Logistics and inventory","В логистической карточке фиксируются сведения о поставке и её статус. Склад ведёт учёт поступлений и запасов. Для проектной команды выделена информация о поставках оборудования.","Logistics records describe shipments and status. Warehouse teams manage receipts and inventory, while project teams follow equipment deliveries."],
      ["Производство и электромонтаж","Production and electrical work","Производственный контур объединяет план работ, трудозатраты и сводку по проекту. Для участков предусмотрены чертежи, выдача инструмента, склад и учёт поставок оборудования.","Production views cover planning, labor and project summaries. Shop teams access drawings, toolroom records, storage and equipment deliveries."],
      ["Финансовый контроль","Financial control","Для финансовой службы предусмотрены движение денежных средств, сверки, таможенные отчёты и проверка маркировки. Разделы по проектам позволяют рассматривать показатели в контексте конкретной работы.","Finance teams use cash flow, reconciliation, customs reporting and labeling checks. Project views keep figures tied to individual jobs."],
      ["Анализ почты с ИИ","AI-assisted email review","Почтовый сервис синхронизирует переписку и поддерживает поиск по архиву. Анализатор готовит тематические сводки по расписанию. Можно перейти от сводки к письмам и проверить исходный контекст.","A mail service synchronizes messages and provides archive search. Scheduled analysis produces topic summaries with links back to messages for context."],
      ["Работа с моделями","Model integration","Перед отправкой запроса к модели отдельный этап обрабатывает чувствительные данные. Сервис учитывает использование моделей и затраты. Анализ почты и работа основного приложения разделены.","A preprocessing step handles sensitive data before model calls. The service accounts for usage and cost. Mail analysis runs separately from the core application."],
      ["Документы и корпоративный диск","Documents and file storage","Сотрудники прикладывают материалы к рабочим карточкам и используют корпоративный диск. Сохранил работу файловых модулей Scala и Pekko рядом с новыми сервисами на Rust и объектным хранилищем S3.","Staff attach documents to work records and use a shared drive. Existing Scala and Pekko file services continue to work alongside Rust services and S3 storage."],
      ["Сотрудники и доступы","People and access","Оформление сотрудника, внутренние заявки, табели и управление учётными записями работают в одной системе. Права определяют доступ к данным отделов, для внешних участников есть гостевой кабинет.","Onboarding, staff requests, timesheets and directory accounts share one system. Permissions control departmental data and a guest portal serves external participants."],
      ["Связь и уведомления","Communication and notifications","Обсуждения доступны внутри приложения. Отдельный сервис рассылает уведомления по почте и в Telegram, а привязка учётной записи позволяет сотруднику получать сообщения в своём канале.","Teams discuss work in the app. A separate service handles email and Telegram notifications, with account linking for personal delivery."]
    ],
    video: true,
    duration: 10,
    recording: {ru: "Интерфейс с демонстрационными данными", en: "Interface with demo data"}
  },
  {
    slug: "timpton",
    title: {ru: "Timpton", en: "Timpton"},
    group: "business",
    stack: ["Angular","SSR","Rust","Axum","MongoDB","Open Graph"],
    summary: {ru: "Сайт мотобренда и дилерский портал", en: "Motorcycle brand website and dealer portal"},
    task: {ru: "Покупатель выбирает модель и дилера, а после продажи мотоцикл поступает на обслуживание. Обеим сторонам нужна актуальная информация о конкретной машине и совместимых деталях.", en: "A customer chooses a motorcycle and a dealer. After the sale, the workshop needs the vehicle record and a reliable way to find compatible parts."},
    solution: {ru: "Связал сайт моделей с дилерским кабинетом. Реализовал работу с ЭПТС и историей ТО, каталогами запчастей, аксессуарами, остатками на складах, сервисными обращениями и статистикой продаж.", en: "I connected the model website and the dealer portal. I implemented digital vehicle passports, maintenance history, parts and accessories catalogs, stock tracking, service requests and sales reporting."},
    access: {ru: "Публичный сайт с картой дилеров доступен покупателям. Партнёры работают в закрытом веб-портале с разграничением прав.", en: "Buyers can browse models and a dealer map online. Partners use a private web portal with role-based access."},
    url: "https://timpton-motorcycles.ru/",
    cover: "timpton",
    flow: [["Выбор","Сравнение моделей и поиск ближайшего дилера.","Discovery","Compare models and locate a dealer."],["Продажа","Предпродажная подготовка и документы на технику.","Sale","Pre-delivery checks and vehicle documents."],["Сервис","История работ, запчасти и сервисные кампании.","Service","Maintenance history, parts and service campaigns."]],
    video: true,
    modules: [
      ["Витрина мотоциклов","Motorcycle showcase","Для каждой модели есть фотографии, характеристики и цена. Интерактивная карта показывает, к какому дилеру можно обратиться и где доступна нужная модель.","Each model has photos, specifications and pricing. A dealer map helps customers find partners carrying the bike."],
      ["Кабинет партнёра","Dealer workspace","Дилер работает с наличием мототехники, оформляет заказы и подбирает комплектующие по схемам узлов. Для аксессуаров и запчастей предусмотрены отдельные каталоги.","Dealers review vehicle availability, place orders and select components from assembly diagrams. Parts and accessories have separate catalogs."],
      ["Подготовка и сервис","Delivery and service","До передачи покупателю фиксируются предпродажные проверки и данные ЭПТС. В дальнейшем дилеру доступны история ТО, сервисные обращения и кампании по обслуживанию.","The portal records pre-delivery checks and digital vehicle passports, then tracks maintenance, service tickets and campaigns."],
      ["Управление продажами","Sales operations","Администратор обновляет линейку моделей, технические регламенты и инструкции. Отчётность позволяет работать со статистикой продаж и остатками у дилеров.","Administrators maintain models, service procedures and instructions. Reporting covers dealer sales and stock."],
      ["Техническое SEO","Technical SEO","Публичный сайт рендерится на сервере. Для страниц моделей и новостей формируются метаданные и карточки Open Graph. Сервер собирает карту сайта из доступных страниц.","The public site renders on the server. Model and news pages include metadata and Open Graph previews, with a sitemap built from available pages."]
    ],
    duration: 10
  },
  {
    slug: "eurasian",
    title: {ru: "The Eurasian", en: "The Eurasian"},
    group: "media",
    stack: ["Angular","SSR","Rust","Axum","MongoDB","PostgreSQL","RSS","JSON-LD"],
    summary: {ru: "Международный журнал и редакционная CMS", en: "International magazine and editorial CMS"},
    task: {ru: "Редакции нужно выпускать статьи на русском и английском языках, собирать номера и поддерживать архив. Читателю важно найти публикации автора и перейти к полному выпуску.", en: "Editors publish in Russian and English, assemble issues and maintain an archive. Readers need to find an author’s work and open the full issue."},
    solution: {ru: "Разработал редактор статей, страницы авторов, рубрики, архив номеров и управление баннерами. Настроил серверный рендеринг и сохранил переходы по старым адресам материалов. В предыдущей версии работал над магазином выпусков и мобильным приложением.", en: "I built the article editor, author pages, sections, issue archive and banner controls. I set up server rendering and kept legacy article links working. I also worked on the earlier magazine store and mobile app."},
    access: {ru: "Сайт eurasian.press доступен читателям в браузере. Редакция управляет материалами в закрытом разделе CMS.", en: "Readers access eurasian.press in a browser. The editorial team manages content in a private CMS."},
    url: "https://eurasian.press/",
    cover: "magazine",
    flow: [["Редактура","Текст, иллюстрации и авторство в одном редакторе.","Editing","Copy, images and bylines in one editor."],["Публикация","Языковые версии и страницы рубрик.","Publication","Language editions and section pages."],["Архив","Выпуски журнала и подборки по авторам.","Archive","Magazine issues and author collections."]],
    video: true,
    modules: [
      ["Рабочее место редакции","Editorial workspace","Редактор собирает текст, обложку, иллюстрации и подписи. Статья связывается с автором и тематическими разделами. Для подготовки и публикации используются разные состояния материала.","Editors assemble text, cover art, illustrations and captions. They assign an author and sections, then move the article from draft to publication."],
      ["Два языка","Two languages","Русская и английская версии имеют собственные URL. Страницы авторов собирают их материалы, а рубрики помогают найти другие публикации по теме.","Russian and English editions have distinct URLs. Author pages group bylines and section pages connect related stories."],
      ["Журнал и архив","Magazine and archive","Читатель переходит от статьи к номеру, просматривает предыдущие выпуски и открывает материалы из архива. Редакция управляет обложками и размещением баннеров.","Readers move from stories to magazine issues and browse the archive. Editors control covers and banner placements."],
      ["Поисковая выдача","Search visibility","Настроил серверный рендеринг, канонические URL, языковые ссылки и JSON-LD. Новости попадают в отдельную карту сайта и RSS. При обновлении CMS сохранил доступ к материалам по прежним адресам.","I implemented server rendering, canonical URLs, language links and JSON-LD. News appears in a dedicated sitemap and RSS feed. Legacy article URLs remain valid after the CMS migration."]
    ],
    duration: 18,
    recording: {ru: "Сайт и архивная запись журнала", en: "Website and archive edition"}
  },
  {
    slug: "autocad",
    title: {ru: "AutoCAD", en: "AutoCAD"},
    group: "engineering",
    stack: ["C#",".NET Framework","WPF","AutoCAD","GstarCAD"],
    summary: {ru: "Библиотека команд для маркировки трубопроводов", en: "A command library for piping annotations"},
    task: {ru: "На насыщенном чертеже конструктор отмечает трубы, отводы и отдельные участки трассы. При ручной расстановке выносок легко закрыть надпись или пропустить позицию.", en: "A designer needs to identify pipes, elbows and runs on a crowded drawing. Manual annotation can obscure other labels or leave parts unmarked."},
    solution: {ru: "Разработал библиотеку команд на C# и вынес повторяющиеся операции на панель инструментов САПР. Конструктор выбирает элемент на чертеже, а команда помогает установить выноску и проставить позицию.", en: "I built a C# command library and added frequent actions to a CAD toolbar. The designer selects a drawing element and the command places the leader and its item number."},
    access: {ru: "Библиотека устанавливается на рабочую станцию конструктора. На архивной записи показана работа с чертежом в GstarCAD.", en: "Installed on designers’ workstations. The archive recording shows a drawing session in GstarCAD."},
    archive: true,
    modules: [
      ["Выбор детали","Selecting a fitting","Инженер выбирает прямой участок или отвод. Команда определяет геометрию элемента и точку, к которой привязывается выноска.","The designer picks a pipe or elbow. The command identifies its geometry and determines where the leader attaches."],
      ["Размещение марки","Placing a label","Положение надписи можно уточнить курсором. На общем виде судна и на увеличенном участке чертежа сохраняется один порядок действий.","The cursor adjusts label placement. The same workflow works on a full ship drawing and a close-up of a single run."],
      ["Сверка позиций","Checking item numbers","После расстановки марок конструктор открывает список позиций, находит пропуски и возвращается к нужному участку чертежа.","Once the drawing is annotated, designers inspect the list of numbers, identify gaps and navigate back to individual locations."]
    ],
    video: true,
    duration: 24
  },
  {
    slug: "mscad",
    title: {ru: "MSCAD", en: "MSCAD"},
    group: "engineering",
    stack: ["C#",".NET","WPF","AutoCAD","GstarCAD","Rust"],
    summary: {ru: "Команды для 3D-моделей, спецификаций и выпуска PDF", en: "3D, specification and PDF commands for CAD"},
    task: {ru: "Конструкторы вручную расставляли позиции на чертежах и готовили комплекты листов к печати.", en: "Designers had to position drawing labels and prepare sets of drawings for printing by hand."},
    solution: {ru: "Разработал команды расстановки выносок без пересечений, выгрузки атрибутов в JSON и пакетной печати DXF в один PDF. Использовал матричные преобразования для работы с геометрией.", en: "I implemented collision-free annotation placement, JSON attribute export and batch printing of DXF files to a single PDF. Matrix transforms handle the drawing geometry."},
    access: {ru: "Плагин для рабочих станций проектировщиков и отдельный сервер на Rust.", en: "A workstation plugin for designers with a dedicated Rust service."},
    video: true,
    archive: true,
    modules: [
      ["Позиции на чертежах","Drawing callouts","Команда определяет геометрию элемента, рассчитывает положение выноски и ищет свободное место для надписи. Конструктор отмечает трубу или фасонную деталь прямо на чертеже.","The command reads the geometry, calculates leader positions and looks for free label space. Designers can mark pipes and fittings directly on the drawing."],
      ["MS3DMODEL и MS3DSLICE","MS3DMODEL and MS3DSLICE","Первая команда формирует модель из объёмных тел. Вторая строит сечение выбранных тел плоскостью, чтобы проверить внутреннюю геометрию.","The first command creates a model of solid bodies. The second cuts selected solids with a plane for internal geometry inspection."],
      ["Спецификации и обмен","Specifications and data exchange","HULLSPEC работает с корпусной спецификацией. Извлечение атрибутов и экспорт структурированных данных позволяют передать результат в другие инженерные приложения.","HULLSPEC handles hull specifications. Attribute extraction and structured export make drawing data available to other engineering tools."],
      ["DXFTOPDF","DXFTOPDF","Пакетная команда собирает выбранные DXF в общий PDF. Листы идут в естественном порядке имён, а исходные чертежи остаются без изменений.","The batch command combines selected DXF drawings into a single PDF in natural filename order, leaving the original drawings unchanged."]
    ],
    cover: "mscad-screen",
    duration: 27
  },
  {
    slug: "deepsea",
    title: {ru: "DeepSea", en: "DeepSea"},
    group: "engineering",
    stack: ["Angular","Scala","NestJS","Camunda","PostgreSQL","MongoDB"],
    summary: {ru: "ERP и CRM для конструкторского бюро", en: "ERP and CRM for an engineering design bureau"},
    task: {ru: "Проектировщикам и руководителям нужен общий источник данных о заказах и ходе работ.", en: "Designers and managers need one source of information about orders and work in progress."},
    solution: {ru: "Разрабатывал систему управления работами и клиентами. Связал бизнес-процессы с данными проектов и представил производственные показатели на графиках и в 3D.", en: "I worked on client and job management, connected workflows to project data and visualized production status with charts and 3D views."},
    access: {ru: "Корпоративное веб-приложение в инфраструктуре бюро.", en: "A corporate web application hosted by the design bureau."},
    video: true,
    modules: [
      ["График проектирования","Design schedule","Руководитель разбивает проект на разделы и задачи. Диаграмма Ганта показывает сроки и пересечения работ. Учёт времени помогает сопоставить план с фактическими трудозатратами.","Managers organize sections and tasks. A Gantt chart shows deadlines and overlapping work, and time tracking supports planned versus actual effort comparisons."],
      ["Ведомости и материалы","Materials and specifications","Корпус, трубопроводы, оборудование и электрическая часть используют свои спецификации. Сводная ведомость объединяет позиции для расчёта потребности в материалах.","Hull, piping, equipment and electrical disciplines use their own specifications. Consolidated reports bring material requirements together."],
      ["Чертежи и производство","Drawings and production","Конструктор работает с документами, открывает DXF и PDF, просматривает раскрой деталей и данные трубных узлов. Для производства предусмотрены отчёты и контроль массы.","Engineers review DXF and PDF documents, part nesting and pipe spool data. Production tools include reporting and weight control."],
      ["Рабочие вопросы","Design queries","Обсуждения и замечания сохраняются рядом с проектом. Исполнители могут восстановить ход согласования, открыть нужную документацию и перейти к связанной работе.","Queries and comments stay with the project so the team can review past decisions and return to the relevant documentation."],
      ["Просмотр 3D-модели","3D inspection","Из ведомости инженер открывает модель элемента трубопровода, вращает её и сверяет форму участка с данными по позиции.","Engineers open a piping element from the register, rotate its 3D model and compare its shape with the record."]
    ],
    duration: 17,
    archive: true,
    recording: {ru: "Архивная запись с обезличиванием", en: "Redacted archive footage"}
  },
  {
    slug: "spysee",
    title: {ru: "SpySee", en: "SpySee"},
    group: "tools",
    stack: ["C#",".NET","Windows","Rust","SMB","DLP"],
    summary: {ru: "Мониторинг рабочих станций и контроль доступа к файлам", en: "Workstation monitoring and file access controls"},
    task: {ru: "При разборе инцидента администратору важно восстановить хронологию активности рабочей станции и проверить обращения к защищённому файловому ресурсу.", en: "During an incident review, administrators need to reconstruct workstation activity and review access to protected file shares."},
    solution: {ru: "Разработал клиентскую службу Windows, сбор событий и серверный API. Для просмотра активности предусмотрена временная шкала. В отдельном модуле реализовал контроль массового чтения файлов.", en: "I built a Windows service, event collection and a server API. A timeline supports activity review. A separate module monitors high-volume file reads."},
    access: {ru: "Внутренний инструмент для администраторов организации.", en: "An internal tool for authorized system administrators."},
    video: true,
    modules: [
      ["Обзор рабочих мест","Station overview","В архивной версии миниатюры рабочих столов собраны в сетку. Оператор может прокрутить список, открыть отдельное окно и вернуться к общему обзору.","In the archive version, desktops appear in a thumbnail grid. An operator can scroll through workstations, open a single view and return to the overview."],
      ["Рабочая станция","Workstation","Клиент регистрирует активность и сохраняет события в локальной очереди. При восстановлении связи накопленные записи передаются серверу.","A client records activity in a local queue and transfers pending events to the server when connectivity returns."],
      ["Временная шкала","Event timeline","История по времени помогает сопоставить действия пользователя, состояние рабочего места и события доступа к файлам. Просмотр предназначен для уполномоченных сотрудников.","A chronological view helps authorized staff correlate user activity, workstation status and file access events."],
      ["Защита данных","Data protection","Клиент отслеживает нетипичный объём чтения файлов на защищённом ресурсе. При срабатывании правила формируется событие и ограничивается доступ к этому ресурсу.","The client watches for unusual read volumes on a protected file share. A matching rule records an event and limits access to that resource."],
      ["Развёртывание","Distribution","Установщик и механизм обновления упрощают сопровождение парка Windows-компьютеров. API принимает телеметрию и обслуживает обновления клиента.","An installer and update mechanism support a fleet of Windows computers. The API receives telemetry and distributes client updates."]
    ],
    duration: 18,
    archive: true,
    recording: {ru: "Архивная запись с обезличиванием", en: "Redacted archive footage"}
  },
  {
    slug: "foran",
    title: {ru: "FORAN Model Viewer", en: "FORAN Model Viewer"},
    group: "engineering",
    stack: ["Rust","Bevy","WGSL","Oracle","Excel","Zstandard"],
    summary: {ru: "Просмотр судовой 3D-модели и выпуск спецификаций", en: "Ship model viewer and specification export"},
    task: {ru: "Инженеру нужен доступ к нужной зоне судна без загрузки всей модели. Для заказа материалов геометрию нужно сопоставить с данными деталей и трубопроводов.", en: "An engineer needs to inspect a particular zone without loading the entire vessel and reconcile geometry with part and piping records for procurement."},
    solution: {ru: "Разработал сервер подготовки геометрии, нативный просмотрщик и инструменты выгрузки спецификаций из FORAN. Клиент запрашивает фрагменты модели и отображает их на видеокарте.", en: "I built a geometry preparation service, a native viewer and specification export tools for FORAN. The client requests model chunks and renders them on the GPU."},
    access: {ru: "Внутренний инструмент конструкторского бюро. Просмотрщик устанавливается на рабочую станцию, а отчёты передаются в Excel.", en: "An internal design office tool with a workstation viewer and Excel reports."},
    modules: [
      ["Подготовка геометрии","Geometry preparation","Сервер разделяет модель на фрагменты и сжимает сетки. Пользователь выбирает блок, зону или систему, после чего клиент загружает только относящиеся к выборке данные.","The server partitions and compresses mesh data. A user selects a block, zone or system and the client requests only matching geometry."],
      ["Просмотр и сечения","Inspection and clipping","При выборе детали клиент подсвечивает контур и фокусирует камеру. Плоскость сечения обрабатывается шейдером и позволяет рассмотреть внутренние элементы корпуса.","Selecting a part highlights its outline and focuses the camera. Shader-based clipping exposes internal hull components."],
      ["Выпуск отчётов","Reports","Отдельные инструменты извлекают из Oracle данные корпусных деталей, труб и помещений. Структурированные выгрузки в Excel используют для сверки спецификаций и подготовки заказа материалов.","Companion tools read hull, piping and room data from Oracle. Excel exports support specification checks and material purchasing."]
    ],
    video: true,
    duration: 15,
    recording: {ru: "Кадры из просмотрщика", en: "Viewer screenshots"}
  },
  {
    slug: "charoit-design",
    title: {ru: "Charoit Design", en: "Charoit Design"},
    group: "engineering",
    stack: ["Angular","SSR","Rust","3D"],
    summary: {ru: "Лендинг проектно-конструкторского бюро ЧАРОИТ", en: "Landing page for the Charoit design bureau"},
    task: {ru: "Заказчику важно увидеть, как выглядит будущее судно и на каких этапах бюро участвует в проекте.", en: "Clients need to see the vessel design and understand the stages that the bureau supports."},
    solution: {ru: "Собрал страницы услуг и проектов с визуализациями судов. Добавил редактор новостей и обработку материалов из файлов для публикации.", en: "I built service and project pages with vessel visualizations, a news editor and a workflow for preparing articles from files."},
    access: {ru: "Открытый сайт с серверным рендерингом и закрытым редактором публикаций.", en: "Public server-rendered website with a private publishing interface."},
    url: "https://charoit.design/",
    cover: "charoit",
    video: true,
    modules: [
      ["Судно в деталях","Vessel details","Для каждого проекта предусмотрены отдельная страница, изображения и технические характеристики. Визуализация показывает форму корпуса и устройство судна.","Each vessel has a project page, imagery and technical specifications. Visualizations show the hull shape and vessel layout."],
      ["Услуги и публикации","Services and publishing","Возможности бюро собраны по этапам проектирования и строительства. Редактор новостей позволяет сотрудникам готовить материалы и загружать изображения без изменения кода.","Services follow the design and construction stages. A news editor lets staff prepare stories and upload media independently."],
      ["Поисковая оптимизация","Technical SEO","Сервер отдаёт страницы с заголовками и описаниями. Канонические ссылки, структурированные данные и карта сайта связывают проекты, услуги и новости с постоянными адресами.","The server returns pages with titles and descriptions. Canonical links, structured data and a sitemap give projects, services and news stable addresses."]
    ],
    duration: 10
  },
  {
    slug: "charoit",
    title: {ru: "Charoit Projects", en: "Charoit Projects"},
    group: "engineering",
    stack: ["Angular","Rust","Axum","PostgreSQL","RAG"],
    summary: {ru: "Ведение проектов конструкторского бюро ЧАРОИТ", en: "Project management for the Charoit design bureau"},
    task: {ru: "Руководитель проекта координирует конструкторов, отслеживает выпуск документации и согласует изменения с заказчиком. Для каждой задачи нужно видеть срок, ответственного и актуальную ревизию чертежа.", en: "A project lead coordinates engineers, tracks document releases and reviews changes with the client. Each task needs an owner, a deadline and the current drawing revision."},
    solution: {ru: "Связал карточку проекта с задачами, документами и книгой технических вопросов. Добавил канбан, отчёты по проектам и поиск по судовым правилам с ответами по источникам.", en: "I connected project records to tasks, documents and an engineering issue register. I added a Kanban board, project reports and a ship regulations assistant that cites its sources."},
    access: {ru: "Внутри бюро инженеры работают в общем реестре. Для заказчика предусмотрен отдельный кабинет с согласованными документами и обсуждениями по его проекту.", en: "Engineers share a workspace inside the bureau. A separate client portal gives customers access to approved documents and discussions for their own project."},
    modules: [
      ["Карточка проекта","Project record","Номер, название и руководитель объединяют работы по одному судну. Из карточки можно перейти к задачам и материалам проекта.","The project code, title and lead connect work on a vessel. Engineers can find its tasks and documents from the project record."],
      ["Список и канбан","List and board","В таблице можно сравнить сроки и исполнителей. На доске видно, какие чертежи ещё в работе, какие проходят проверку и какие готовы к поставке.","The table compares owners and deadlines. The board shows which drawings are in progress, under review or ready for delivery."],
      ["Документы и ревизии","Documents and revisions","У задачи есть обозначение документа, ревизия и отдел. Реестр помогает отобрать документацию конкретного проекта и найти нужный комплект.","Tasks carry a document number, revision and department. Engineers filter the register by project to find a drawing set."],
      ["Книга вопросов","Engineering issues","Команда фиксирует вопрос, назначает ответственного и сохраняет согласованное решение вместе с перепиской по проекту.","The team logs an issue, assigns responsibility and keeps the resolution with the project discussion."],
      ["Поиск по судовым правилам","Maritime rules assistant","Инженер задаёт вопрос обычным языком. Поиск подбирает фрагменты нормативных документов, затем модель формирует ответ с привязкой к пунктам правил. История запросов доступна в кабинете.","An engineer asks a question in natural language. The system retrieves relevant passages, then a model drafts an answer with clause references. The workspace preserves the query history."],
      ["Кабинет заказчика","Client portal","Заказчик видит обзор проекта, реестр переданных документов и чат. Доступ ограничен материалами его проекта.","Customers can view the project overview, released documents and chat. Access is limited to their own project."]
    ],
    video: true,
    duration: 18,
    recording: {ru: "Интерфейс с демонстрационными данными", en: "Interface with demo data"}
  },
  {
    slug: "eurasian24",
    title: {ru: "Eurasian24", en: "Eurasian24"},
    group: "media",
    stack: ["Angular","Ionic","Scala","Akka HTTP","Android"],
    summary: {ru: "Подготовка, публикация и мониторинг видеоновостей", en: "Video news production, publishing and monitoring"},
    task: {ru: "Для выпуска новости редакции нужно подготовить текст, перевод, видеоряд и субтитры, затем проверить публикацию.", en: "A newsroom must prepare copy, translations, video and captions, then check the published story."},
    solution: {ru: "Автоматизировал подготовку новостей и загрузку видео. Разработал инструменты контроля публикаций с телефона и веб-клиент для просмотра эфира.", en: "I automated news preparation and video uploads, and built mobile publishing controls and a web client for streaming."},
    access: {ru: "Публичная PWA, рабочее приложение Windows и Android-монитор для редакции.", en: "A public PWA, a Windows production tool and an Android monitoring app for editors."},
    video: true,
    archive: true,
    modules: [
      ["Подготовка сюжета","Story preparation","Редакция работает с текстом новости, переводами, озвучкой и видеорядом. Сценарий подготовки объединяет материалы одного выпуска и его языковые версии.","Editors work with news copy, translations, narration and footage. A production workflow keeps each story and its language editions together."],
      ["Вещание","Streaming","Веб-клиент объединяет потоковое видео, рубрики и материалы редакции. Мобильный интерфейс адаптирован для просмотра трансляции на телефоне.","A web client combines streaming, sections and editorial content. The mobile interface adapts playback to phones."],
      ["Мониторинг","Monitoring","Отдельное Android-приложение позволяет следить за состоянием компонентов и управлять подготовкой публикаций вдали от рабочей станции.","A dedicated Android app monitors components and controls publishing away from the production workstation."]
    ],
    duration: 10
  },
  {
    slug: "luckq",
    title: {ru: "Luck-Q", en: "Luck-Q"},
    group: "media",
    stack: ["Angular","Scala","Akka HTTP"],
    summary: {ru: "Медиасайт о моде, книгах, кино и искусстве", en: "An editorial site for fashion, books, film and art"},
    task: {ru: "Редакции нужно собирать публикации разных форматов и управлять иллюстрациями.", en: "Editors need to manage articles and illustrations across multiple sections."},
    solution: {ru: "Разработал тематические разделы и административный интерфейс. Настроил загрузку, хранение метаданных и выдачу файлов через API.", en: "I built topic sections and the administration interface, plus API endpoints for file uploads, metadata and delivery."},
    access: {ru: "Сайт для читателей и закрытая панель редакции.", en: "A public website with a private editorial dashboard."},
    modules: [
      ["Рубрики и интервью","Sections and interviews","Материалы распределены по темам и форматам. У интервью, обзоров книг, статей о кино и искусстве свои страницы и навигация.","Dedicated sections organize interviews, book reviews, film coverage and art features by theme and format."],
      ["Работа с медиа","Media workflow","В административной части редактор загружает иллюстрации и связывает их с публикациями. Scala API отвечает за метаданные и передачу файлов.","Editors upload illustrations and associate them with publications. A Scala API manages metadata and file delivery."]
    ],
    url: "https://luckq.org/",
    video: true,
    duration: 18
  },
  {
    slug: "consortium",
    title: {ru: "Консорциум ССС", en: "CCC Consortium"},
    group: "media",
    stack: ["Angular","SSR","Docker","Nginx"],
    summary: {ru: "Двуязычный сайт международного медиаконсорциума", en: "Bilingual website for a media consortium"},
    task: {ru: "Разным изданиям и медиапроектам нужна общая точка входа для партнёров.", en: "Partners need a common starting point for the group’s publications and media brands."},
    solution: {ru: "Собрал каталог изданий, материалы журнала и контакты. Настроил русскую и казахскую версии с серверным рендерингом.", en: "I built the publication directory, magazine highlights and contacts, with server rendering for Russian and Kazakh."},
    access: {ru: "Публичный сайт с маршрутами для каждого языка.", en: "A public website with a separate URL for each language."},
    url: "https://consortiumccc.com/ru",
    cover: "consortium-screen",
    video: true,
    modules: [
      ["Два языка","Two languages","Для русской и казахской версий реализована отдельная навигация. При переключении языка у посетителя сохраняется понятная структура разделов.","Russian and Kazakh editions have their own navigation and share the same section structure."],
      ["Каталог медиа","Media directory","Страницы направляют посетителя к изданиям и контактам. Для презентации журнала используются обложки и тематические материалы выпусков.","Pages connect visitors with publications and contacts. Issue covers and selected features introduce the magazine."],
      ["Поисковая индексация","Search indexing","HTML формируется на сервере. Ссылки hreflang обозначают языковые варианты, а canonical указывает основной адрес каждой страницы.","The server renders HTML. Language alternatives use hreflang, while canonical links identify each page’s primary URL."]
    ],
    duration: 18
  },
  {
    slug: "bitlab",
    title: {ru: "BitLab", en: "BitLab"},
    group: "business",
    stack: ["Angular","NestJS"],
    summary: {ru: "Сайт IT-компании и форма обратной связи", en: "IT company website and inquiry form"},
    task: {ru: "Клиенту нужно выбрать услугу и передать команде описание задачи с телефона или компьютера.", en: "Customers need to choose a service and describe their project on mobile or desktop."},
    solution: {ru: "Разработал адаптивные страницы с услугами, технологиями и вариантами сотрудничества. Подключил форму обратной связи к серверу.", en: "I built responsive pages covering services, technologies and engagement models, and connected the contact form to the backend."},
    access: {ru: "Корпоративный сайт. В портфолио показана архивная версия.", en: "Corporate website shown here in an archived recording."},
    video: true,
    archive: true,
    modules: [
      ["Структура услуг","Services","На отдельных экранах представлены компетенции команды, технологии и варианты сотрудничества. Для мобильного экрана блоки выстраиваются в одну колонку.","Dedicated views introduce the team’s expertise, tools and engagement options. Content collapses into a single column on mobile."],
      ["Обратная связь","Contact flow","Фронтенд собирает обращение посетителя и передаёт его в сервис NestJS. Видеозапись показывает переходы между основными разделами сайта.","The frontend sends inquiries to a NestJS service. The recording demonstrates navigation between the main sections."]
    ],
    duration: 10
  },
  {
    slug: "nautic_rus",
    title: {ru: "Nautic Rus", en: "Nautic Rus"},
    group: "engineering",
    stack: ["Angular","NestJS"],
    summary: {ru: "Сайт судостроительной компании и каталог судов", en: "Shipbuilding company website and vessel catalog"},
    task: {ru: "Посетителям нужно изучить проекты судов, технические данные и варианты интерьеров.", en: "Visitors need to explore vessel designs, specifications and interiors."},
    solution: {ru: "Сделал адаптивный каталог с отдельными страницами проектов, галереями, чертежами и формой связи с компанией.", en: "I built a responsive catalog with project pages, galleries, drawings and a contact form."},
    access: {ru: "Веб-сайт для компьютеров и мобильных устройств. Представлена архивная версия.", en: "Desktop and mobile website shown in an archived recording."},
    video: true,
    archive: true,
    modules: [
      ["Флот и проекты","Vessel catalog","В каталоге у каждого судна есть собственная карточка. Посетитель может открыть визуализацию, рассмотреть общий вид и изучить характеристики.","Each vessel has a dedicated card linking to visualizations, general arrangement views and specifications."],
      ["Подача технических материалов","Engineering media","На странице проекта объединены изображения, чертежи и галерея интерьеров. Материалы доступны и в мобильной версии сайта.","A project page combines renders, drawings and interior views. The same materials remain accessible on mobile."]
    ],
    duration: 10
  },
  {
    slug: "fest",
    title: {ru: "Nautic Fest", en: "Nautic Fest"},
    group: "business",
    stack: ["Angular","Scala"],
    summary: {ru: "Регистрация участников спортивного фестиваля", en: "Registration for a sports festival"},
    task: {ru: "Участники знакомятся с программой и регистрируются прямо на площадке со смартфона.", en: "Visitors check the program and register on their phones at the venue."},
    solution: {ru: "Собрал мобильный интерфейс с дисциплинами, командами и регистрацией. Связал формы с сервером мероприятия.", en: "I built a mobile interface for sports, teams and registration, with forms connected to the event backend."},
    access: {ru: "Веб-платформа мероприятия. В записи показан мобильный интерфейс.", en: "An event web platform shown in an archived mobile recording."},
    video: true,
    archive: true,
    modules: [
      ["Выбор дисциплины","Event discovery","Со смартфона участник открывает программу, знакомится с условиями и выбирает интересующий вид спорта.","Participants open the program on a phone, review the rules and choose a sport."],
      ["Регистрация","Registration","Форма собирает данные участника и связывает его с командой. Организаторы получают заявки в общей системе мероприятия.","The registration form associates entrants with teams. Organizers receive applications in a central event system."]
    ],
    duration: 10
  },
  {
    slug: "starters",
    title: {ru: "Engineering Starters", en: "Engineering Starters"},
    group: "tools",
    stack: ["Rust","Angular","TypeScript","Go","Python","C#","Java"],
    summary: {ru: "Восемь открытых примеров для разработки и интеграций", en: "Eight public examples for applications and integrations"},
    task: {ru: "Когда начинаешь проект, полезно проверить один конкретный сценарий до подключения сложной инфраструктуры.", en: "A small working example lets developers verify one workflow before connecting it to a larger system."},
    solution: {ru: "Собрал восемь независимых проектов с примерами входных данных, инструкциями и проверками. Можно запустить один инструмент или собрать из нескольких цепочку обработки каталога.", en: "I put together eight standalone starters with setup instructions and checks. Developers can run one tool at a time or connect several into a catalog workflow."},
    access: {ru: "Публичный репозиторий на GitHub. Код запускается локально. Для обычных проверок ключи к внешним сервисам не требуются.", en: "Public source code on GitHub. Run each example locally without credentials for the basic checks."},
    url: "https://github.com/redwick/engineering-starters",
    modules: [
      ["Каталог и склад","Catalog and stock","В репозитории есть HTTP API на Rust с PostgreSQL, импорт прайсов из CSV в SQLite на Python, расчёт пополнения запасов на Java и обработчик команд Telegram на Rust.","Examples include a Rust HTTP API with PostgreSQL, Python CSV imports into SQLite, a Java reorder planner and a Rust Telegram command router."],
      ["Модели и поиск","Models and search","TypeScript-клиент подключается к совместимому с OpenAI API и проверяет формат ответа. Утилита на Go собирает XML-карту сайта и исключает повторяющиеся адреса.","A TypeScript client validates replies from an OpenAI-compatible API. A Go utility builds XML sitemaps and removes duplicate URLs."],
      ["Интерфейсы и чертежи","Interfaces and drawings","Angular-плеер воспроизводит локальные файлы без загрузки на сервер. Утилита C# читает отрезки из DXF и считает длину по слоям чертежа.","An Angular player reviews local files without uploading them. A C# utility reads DXF lines and totals lengths by layer."]
    ],
    video: true,
    duration: 17
  }
];
