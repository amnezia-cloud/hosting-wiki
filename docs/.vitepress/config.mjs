import { defineConfig } from 'vitepress'

// Общие соц-ссылки
const socialLinks = [
  { icon: 'github', link: 'https://github.com/amnezia-cloud/hosting-wiki' }
]

const SUPPORT_TELEGRAM = 'https://t.me/amnezia_hosting_bot'
const TELEGRAM_CHANNEL = 'https://t.me/amneziahosting'
const SITE = 'https://amnezia.host'
// Зеркало сайта — на случай, если amnezia.host недоступен.
const SITE_MIRROR = 'https://storage.googleapis.com/amnezia/my.host'

// Футер строится под локаль: юридические страницы на amnezia.host живут
// по локализованным адресам (/ru/… и /en/…). Рисует его theme/Footer.js —
// колонками, на всю ширину, в том числе на страницах с сайдбаром
// (штатный VPFooter там скрыт).
const footerFor = (locale, labels) => ({
  columns: [
    {
      title: labels.products,
      links: [
        { text: 'Amnezia Cloud Hosting', link: SITE },
        { text: labels.mirror, link: SITE_MIRROR },
        { text: labels.account, link: 'https://my.amnezia.host' },
        { text: 'Amnezia VPN', link: 'https://amnezia.org' }
      ]
    },
    {
      title: labels.documents,
      links: [
        { text: labels.privacy, link: `https://amnezia.host/${locale}/privacy-policy` },
        { text: labels.refund, link: `https://amnezia.host/${locale}/refund-policy` },
        { text: labels.terms, link: `https://amnezia.host/${locale}/terms-of-use` }
      ]
    },
    {
      title: labels.contacts,
      links: [
        { text: labels.channel, link: TELEGRAM_CHANNEL },
        { text: labels.bot, link: SUPPORT_TELEGRAM },
        { text: 'GitHub', link: 'https://github.com/amnezia-cloud/hosting-wiki' },
        { text: 'support@amnezia.host', link: 'mailto:support@amnezia.host' },
        { text: labels.abuse, link: 'mailto:abuse@amnezia.host', danger: true }
      ]
    }
  ],
  copyright:
    'LLC "AIMor", Yerevan, 2 Avetis Aharonyan St. Registration number: 264.110.1229448 · © 2026 Amnezia Cloud Hosting'
})

// Все группы сайдбара изначально свёрнуты. VitePress сам раскрывает ту,
// где лежит текущая страница, — иначе активный пункт было бы не видно.
const collapsible = (groups) =>
  groups.map((group) => ({ ...group, collapsed: true }))

// Каждый раздел статьи (от ## до следующего ##) оборачивается в карточку,
// а сразу под # вставляется строка «Последнее обновление» — компонент
// AmzPageMeta из theme/PageMeta.js. Трогаем только токены верхнего уровня,
// чтобы ## внутри ::: контейнеров и списков не рвали разметку.
function amzSections(md) {
  md.core.ruler.push('amz_sections', (state) => {
    const fm = state.env.frontmatter || {}
    if (fm.sections === false) return

    const html = (content) => {
      const token = new state.Token('html_block', '', 0)
      token.content = content
      return token
    }

    const out = []
    let open = false
    let metaInserted = fm.layout === 'home'

    for (const token of state.tokens) {
      if (token.type === 'heading_open' && token.tag === 'h2' && token.level === 0) {
        if (open) out.push(html('</section>\n'))
        out.push(html('<section class="amz-section">\n'))
        open = true
      }
      out.push(token)
      if (!metaInserted && token.type === 'heading_close' && token.tag === 'h1' && token.level === 0) {
        out.push(html('<AmzPageMeta />\n'))
        metaInserted = true
      }
    }
    if (open) out.push(html('</section>\n'))

    state.tokens = out
  })
}

const config = defineConfig({
  title: 'Amnezia Cloud Hosting Wiki',
  description: 'VPS-серверы для собственного VPN без сложной настройки. Руководства по подключению, настройке VPN и управлению сервером.',
  base: '/', // кастомный домен wiki.amnezia.host — сайт в корне, не в /hosting-wiki/
  cleanUrls: false,

  // Временно скрытые страницы: не собираются, не попадают в поиск и навигацию.
  // Чтобы вернуть — убрать пути отсюда и восстановить пункты в sidebar (см. ниже),
  // карточку Hysteria 2 в index.md и ссылки «Подробнее» в protocols.md.
  srcExclude: [
    'awg.md',
    'vless.md',
    'hysteria2.md',
    'en/awg.md',
    'en/vless.md',
    'en/hysteria2.md',
    // Новости убраны из вики: страница и лента карточек (NewsCarousel.js,
    // newsItems.js) лежат на месте — чтобы вернуть, уберите пути отсюда и
    // восстановите пункт «Новости» в nav и sidebar.
    'news.md',
    'en/news.md',
    // Панель 3X-UI скрыта: статья и картинки (public/img/3x-ui) лежат на месте —
    // чтобы вернуть, уберите пути отсюда, восстановите пункт в sidebar
    // (раздел «VPN и защита») и ссылки на /3x-ui в статьях.
    '3x-ui.md',
    'en/3x-ui.md'
  ],

  markdown: {
    config: (md) => md.use(amzSections)
  },

  appearance: 'dark', // по умолчанию тёмная тема, доступен переключатель на светлую
  lastUpdated: true,
  metaChunk: true,

  // Дефолтная тема предзагружает Inter, но базовый шрифт вики — IBM Plex Sans.
  // Убираем ненужный preload, чтобы не тянуть лишний файл на каждой странице.
  transformHtml(code) {
    return code.replace(/<link[^>]+inter-roman[^>]*>/g, '')
  },

  head: [
    ['link', { rel: 'icon', type: 'image/png', sizes: '48x48', href: '/favicon.png' }],
    ['link', { rel: 'apple-touch-icon', sizes: '180x180', href: '/logo.png' }],
    ['script', {}, "window.umamiBeforeSend=function(t,p){if(p&&p.url){p.url=p.url.replace(/\\/index(\\.html)?(?=$|[?#])/,'/').replace(/\\.html(?=$|[?#])/,'');}return p;};"],
    ['script', { defer: '', src: 'https://cloud.umami.is/script.js', 'data-website-id': '9120be9d-2d3f-4937-8745-7f59bbfd2b53', 'data-exclude-hash': 'true', 'data-before-send': 'umamiBeforeSend' }],
    // Основные начертания IBM Plex Sans — чтобы текст не мигал системным шрифтом
    ['link', {
      rel: 'preload',
      href: '/fonts/ibm-plex-sans-v19-cyrillic_latin-regular.woff2',
      as: 'font',
      type: 'font/woff2',
      crossorigin: ''
    }],
    ['link', {
      rel: 'preload',
      href: '/fonts/ibm-plex-sans-v19-cyrillic_latin-700.woff2',
      as: 'font',
      type: 'font/woff2',
      crossorigin: ''
    }],
    ['meta', { name: 'theme-color', content: '#00e63d' }],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:title', content: 'Amnezia Cloud Hosting Wiki' }]
  ],

  themeConfig: {
    logo: { light: '/brand/logo-mark-light.svg', dark: '/brand/logo-mark-dark.svg', alt: 'Amnezia Cloud Hosting' },
    socialLinks,
    search: {
      provider: 'local',
      options: {
        locales: {
          root: {
            translations: {
              button: { buttonText: 'Поиск', buttonAriaLabel: 'Поиск' },
              modal: {
                noResultsText: 'Ничего не найдено',
                resetButtonTitle: 'Сбросить',
                footer: { selectText: 'выбрать', navigateText: 'навигация', closeText: 'закрыть' }
              }
            }
          }
        }
      }
    }
  },

  locales: {
    root: {
      label: 'Русский',
      lang: 'ru',
      themeConfig: {
        siteTitle: 'База знаний',
        amzFooter: footerFor('ru', {
          products: 'Продукты',
          account: 'Личный кабинет',
          documents: 'Документы',
          contacts: 'Контакты',
          mirror: 'Зеркало сайта',
          channel: 'Telegram-канал',
          bot: 'Бот поддержки',
          privacy: 'Политика конфиденциальности',
          refund: 'Политика возврата',
          terms: 'Пользовательское соглашение',
          abuse: 'Сообщить о нарушении'
        }),
        nav: [
          { text: 'Главная', link: '/' },
          { text: 'Начало работы', link: '/commands' },
          { text: 'VPN и защита', link: '/vpn-setup' },
          { text: 'Помощь', link: '/faq' }
        ],
        // Раздел меню = блок на главной (theme/Home.js). Поле home задаёт вид:
        //   'important' — красная колонка «Важное сейчас»: пункты с badge
        //                 (hot: true — красная метка) и homeText — текст для главной.
        //                 Те же статьи в своих разделах получают такую же метку;
        //   'column'    — большая колонка (homeIcon, homeLead, homeAccent — зелёная рамка);
        //   'hidden'    — не показывать на главной;
        //   без home    — маленькая карточка внизу.
        // Чтобы статья перестала быть «важной», уберите её из «Важное сейчас».
        sidebar: collapsible([
          {
            text: 'Важное сейчас',
            home: 'important',
            homeIcon: '🚨',
            homeLead: 'Пункты с пометкой «Срочно» выполните в первую очередь',
            items: [
              { text: '🔀 Каскад', link: '/cascade', homeText: '🔀 Каскад: VPN снова работает без смены сервера', badge: 'Новое' },
              {
                text: '🚦 Раздельное туннелирование',
                link: '/split-tunneling',
                homeText: '🚦 Раздельное туннелирование — настройте сразу',
                badge: 'Новое'
              },
              { text: '⚙️ Генератор параметров AmneziaWG', link: '/awg-generator', homeText: '⚙️ Генератор параметров AmneziaWG — своя маскировка за минуту', badge: 'Новое' },
              { text: '🧠 Claude Code и свой VPN на одном VPS', link: '/claude-code', homeText: '🧠 Claude Code и свой VPN на одном VPS', badge: 'Новое' }
            ]
          },
          {
            text: 'Я только начинаю',
            home: 'column',
            homeIcon: '🚀',
            homeLead: 'Пошагово от покупки до первого подключения',
            items: [
              { text: '🚀 Быстрый старт', link: '/commands' },

              { text: '🛡️ Настройка VPN', link: '/vpn-setup' },
              {
                text: '🚦 Раздельное туннелирование',
                link: '/split-tunneling',
                collapsed: true,
                items: [
                  { text: 'Зачем это нужно', link: '/split-tunneling#why' },
                  { text: 'Какой список скачать', link: '/split-tunneling#lists' },
                  { text: 'Настройка по сайтам', link: '/split-tunneling#sites' },
                  { text: 'Настройка по приложениям', link: '/split-tunneling#apps' },
                  { text: 'Свой список на iplist', link: '/split-tunneling#iplist' },
                  { text: 'Как проверить', link: '/split-tunneling#check' },
                  { text: 'Частые вопросы', link: '/split-tunneling#faq' }
                ]
              },
              { text: '👥 Выдача и отзыв доступа к VPN', link: '/share-connection' },
              { text: '👥 Несколько устройств', link: '/multiple-devices' },
              {
                text: '🖥️ Управление сервером',
                link: '/server-management',
                collapsed: true,
                items: [
                  { text: 'Параметры подключения', link: '/server-management#credentials' },
                  { text: 'Действия в панели', link: '/server-management#panel-actions' },
                  { text: 'Безопасность и проблемы', link: '/server-management#security' },
                  { text: 'Выделенные ресурсы', link: '/server-management#resources' },
                  { text: 'Подключение по SSH', link: '/server-management#ssh' },
                  { text: 'Шпаргалка по командам', link: '/server-management#commands' }
                ]
              }
            ]
          },
          {
            text: 'Что-то не работает',
            home: 'column',
            homeIcon: '🩺',
            homeLead: 'Диагностика по симптомам',
            homeAccent: true,
            items: [
              {
                text: '🩺 Не подключается VPN',
                link: '/vpn-troubleshooting',
                collapsed: true,
                items: [
                  { text: 'Статус сервера', link: '/vpn-troubleshooting#status' },
                  { text: 'Ошибка 305 и проверка по SSH', link: '/vpn-troubleshooting#error-305' },
                  { text: 'Блокировки и белые списки', link: '/vpn-troubleshooting#isp-blocks' },
                  { text: 'Подключение есть, интернета нет', link: '/vpn-troubleshooting#next' }
                ]
              },
              { text: '⚠️ «Ошибка подключения к серверу»', link: '/connection-error' },
              { text: '🚫 Подключился, но интернета нет', link: '/no-internet' },
              { text: '📡 Не проходит ping', link: '/ping' },
              {
                text: '🔁 AmneziaWG → XRay',
                link: '/awg-to-xray',
                collapsed: true,
                items: [
                  { text: 'Симптомы', link: '/awg-to-xray#symptoms' },
                  { text: 'Решение по шагам', link: '/awg-to-xray#fix' },
                  { text: 'Какой SNI выбрать', link: '/awg-to-xray#sni' },
                  { text: 'Fingerprint: firefox', link: '/awg-to-xray#fingerprint' },
                  { text: 'Если не заработало', link: '/awg-to-xray#fallback' },
                  { text: 'AmneziaWG и XRay', link: '/awg-to-xray#why' }
                ]
              },
              {
                text: '📵 Мобильные ограничения',
                link: '/mobile-restrictions',
                collapsed: true,
                items: [
                  { text: 'Почему это происходит', link: '/mobile-restrictions#why' },
                  { text: 'Почему нельзя обойти', link: '/mobile-restrictions#no-workaround' },
                  { text: 'Что делать', link: '/mobile-restrictions#what-to-do' }
                ]
              },
              {
                text: '🍎 AmneziaVPN на iOS в России',
                link: '/ios-app-store',
                collapsed: true,
                items: [
                  { text: 'Сначала простое', link: '/ios-app-store#quick-options' },
                  { text: 'Почему нет в магазине', link: '/ios-app-store#why-hidden' },
                  { text: 'Новый аккаунт Apple', link: '/ios-app-store#new-account' },
                  { text: 'Смена региона', link: '/ios-app-store#change-region' }
                ]
              },
              {
                text: '🐳 Ошибки 20x (Docker)',
                link: '/error-20x',
                collapsed: true,
                items: [
                  { text: 'Зеркала Docker Hub', link: '/error-20x#mirrors' },
                  { text: 'Восстановление wrapper', link: '/error-20x#recovery' },
                  { text: 'Нестабильный Alpine CDN', link: '/error-20x#alpine' },
                  { text: 'Установился, но нет сети', link: '/error-20x#no-traffic' },
                  { text: 'Порядок действий', link: '/error-20x#order' }
                ]
              },
              {
                text: '🧩 Ошибки 30x (SSH)',
                link: '/error-30x',
                collapsed: true,
                items: [
                  { text: 'Указать порт явно', link: '/error-30x#explicit-port' },
                  { text: 'Ставить из-под другого VPN', link: '/error-30x#other-vpn' },
                  { text: 'Диагностика сервера', link: '/error-30x#diagnostics' },
                  { text: 'Формат SSH-ключа', link: '/error-30x#ssh-keys' }
                ]
              },
              { text: '🛑 Сервер в Bad State', link: '/broken-state' }
            ]
          },
          {
            text: 'Для продвинутых',
            home: 'column',
            homeIcon: '⚙️',
            homeLead: 'Протоколы, маскировка и сервисы на сервере',
            items: [
              { text: '🔌 Протоколы', link: '/protocols' },
              { text: '⚙️ Управление VPN-протоколами', link: '/install-configure-protocols' },
              {
                text: '🔬 Как устроен AmneziaWG',
                link: '/awg-parameters',
                collapsed: true,
                items: [
                  { text: 'Отличие от WireGuard', link: '/awg-parameters#vs-wireguard' },
                  { text: 'Что добавила каждая версия', link: '/awg-parameters#versions' },
                  { text: 'Что должно совпадать', link: '/awg-parameters#matching' },
                  { text: 'Параметры по отдельности', link: '/awg-parameters#parameters' },
                  { text: 'Как выбрать MTU', link: '/awg-parameters#mtu' }
                ]
              },
              {
                text: '🛡️ AmneziaWG: версии и настройка',
                link: '/amneziawg-tuning',
                collapsed: true,
                items: [
                  { text: 'Как определить версию', link: '/amneziawg-tuning#version' },
                  { text: 'Генераторы параметров', link: '/amneziawg-tuning#generators' },
                  { text: 'AWG 1.0 и 1.5', link: '/amneziawg-tuning#legacy' },
                  { text: 'AWG 2.0 и мимикрия', link: '/amneziawg-tuning#awg2' },
                  { text: 'Установка legacy 1.0 / 1.5', link: '/amneziawg-tuning#legacy-install' },
                  { text: 'Резервное копирование', link: '/amneziawg-tuning#backup' },
                  { text: 'Смена подсети', link: '/amneziawg-tuning#subnet' }
                ]
              },
              { text: '⚙️ Генератор параметров AmneziaWG', link: '/awg-generator' },
              {
                text: '⚡ XRay (VLESS): маскировка и настройка',
                link: '/xray-tuning',
                collapsed: true,
                items: [
                  { text: 'Порт: всегда 443', link: '/xray-tuning#port' },
                  { text: 'Домен маскировки', link: '/xray-tuning#domain' },
                  { text: 'Проверка домена', link: '/xray-tuning#verify' },
                  { text: 'Смена fingerprint', link: '/xray-tuning#fingerprint' },
                  { text: 'Ускорение BBR', link: '/xray-tuning#bbr' },
                  { text: 'Обновление ядра', link: '/xray-tuning#core-update' }
                ]
              },
              {
                text: '🔐 Self-SNI для VLESS + Reality',
                link: '/self-sni',
                collapsed: true,
                items: [
                  { text: 'Что это и зачем', link: '/self-sni#why' },
                  { text: 'Бесплатный домен', link: '/self-sni#domain' },
                  { text: 'Сайт-прикрытие', link: '/self-sni#decoy' },
                  { text: 'Сертификат Let\'s Encrypt', link: '/self-sni#cert' },
                  { text: 'Почему 443 не конфликтует', link: '/self-sni#ports' },
                  { text: 'Reality в 3X-UI', link: '/self-sni#reality' },
                  { text: 'Ссылка для клиента', link: '/self-sni#link' },
                  { text: 'Частые ошибки', link: '/self-sni#errors' }
                ]
              },
              {
                text: '🔀 Каскад',
                link: '/cascade',
                collapsed: true,
                items: [
                  { text: 'Как это работает', link: '/cascade#how' },
                  { text: 'Пошаговая настройка', link: '/cascade#setup' },
                  { text: 'Шпаргалка', link: '/cascade#cheat' },
                  { text: 'Статусы', link: '/cascade#status' },
                  { text: 'Частые вопросы', link: '/cascade#faq' }
                ]
              },
              { text: '🔌 SOCKS5-прокси', link: '/socks5-proxy-server' },
              { text: '🌐 AmneziaDNS на сервере', link: '/change-dns' },
              { text: '📁 Файловое хранилище SFTP', link: '/sftp' },
              {
                text: '🧠 Claude Code и VPN на одном VPS',
                link: '/claude-code',
                collapsed: true,
                items: [
                  { text: 'Что вы получите', link: '/claude-code#why' },
                  { text: 'Почему так безопаснее', link: '/claude-code#safer' },
                  { text: 'Какой тариф выбрать', link: '/claude-code#plan' },
                  { text: 'Что подготовить', link: '/claude-code#prepare' },
                  { text: 'Подключение по SSH', link: '/claude-code#ssh' },
                  { text: 'Установка', link: '/claude-code#install' },
                  { text: 'Вход в аккаунт', link: '/claude-code#login' },
                  { text: 'Работа в фоне: tmux', link: '/claude-code#tmux' },
                  { text: 'Свой VPN и Каскад', link: '/claude-code#vpn' },
                  { text: 'Правила безопасности', link: '/claude-code#safety' },
                  { text: 'Если что-то не работает', link: '/claude-code#troubleshooting' }
                ]
              },
              { text: '🧅 Сайт в сети Tor', link: '/create-tor-website' }
            ]
          },
          {
            text: 'Сервер',
            items: [
              { text: '🚨 Обновление сервера: CVE-2026-98432', link: '/update-server' },
              {
                text: '🔒 Безопасность сервера',
                link: '/security',
                collapsed: true,
                items: [
                  { text: 'Отдельный пользователь', link: '/security#user' },
                  { text: 'Смена порта SSH', link: '/security#ssh-port' },
                  { text: 'Вход по SSH-ключу', link: '/security#ssh-keys' },
                  { text: 'Файрвол UFW', link: '/security#ufw' },
                  { text: 'fail2ban', link: '/security#fail2ban' }
                ]
              },
              { text: '🔑 Смена пароля root', link: '/root-password' },
              {
                text: '🔄 Переустановка ОС',
                link: '/reinstall',
                collapsed: true,
                items: [
                  { text: 'Проверьте дату выдачи', link: '/reinstall#check' },
                  { text: 'Что происходит', link: '/reinstall#what-happens' },
                  { text: 'Перед переустановкой', link: '/reinstall#before' },
                  { text: 'Порядок действий', link: '/reinstall#how' },
                  { text: 'Старые серверы: замена', link: '/reinstall#legacy' }
                ]
              },
              {
                text: '🌍 Геолокация сервера',
                link: '/geolocation',
                collapsed: true,
                items: [
                  { text: 'Как определяется страна по IP', link: '/geolocation#how-it-works' },
                  { text: 'Что можно сделать', link: '/geolocation#what-to-do' },
                  { text: 'Что делаем мы', link: '/geolocation#what-we-do' }
                ]
              },
              {
                text: '🌍 Виртуальные локации',
                link: '/virtual-location',
                collapsed: true,
                items: [
                  { text: 'Что это такое', link: '/virtual-location#what' },
                  { text: 'Для чего нужна', link: '/virtual-location#use' },
                  { text: 'Что вы получаете', link: '/virtual-location#limits' },
                  { text: 'Как проверить страну', link: '/virtual-location#check' },
                  { text: 'Как подключить', link: '/virtual-location#how' },
                  { text: 'Доступные страны', link: '/virtual-location#countries' },
                  { text: 'Частые вопросы', link: '/virtual-location#faq' }
                ]
              }
            ]
          },
          {
            text: 'Справочная информация',
            items: [
                                          {
                text: '🆙 AmneziaWG: с 2.0 на 3.1',
                link: '/awg-3-1-upgrade',
                collapsed: true,
                items: [
                  { text: 'Как перейти на 3.1', link: '/awg-3-1-upgrade#upgrade' },
                  { text: 'Параметры по умолчанию', link: '/awg-3-1-upgrade#defaults' },
                  { text: 'Что даёт генератор', link: '/awg-3-1-upgrade#parameters' },
                  { text: 'Ограничения клиентов', link: '/awg-3-1-upgrade#clients' },
                  { text: '3.1 рядом с работающим 2.0', link: '/awg-3-1-upgrade#keep-2-0' },
                  { text: 'Откат на 2.0', link: '/awg-3-1-upgrade#rollback' }
                ]
              },
              {
                text: '🔁 Переход с Amnezia Premium',
                link: '/premium-migration',
                collapsed: true,
                items: [
                  { text: 'Создайте аккаунт', link: '/premium-migration#account' },
                  { text: 'Тикет на перенос', link: '/premium-migration#ticket' },
                  { text: 'Активация сервера', link: '/premium-migration#activation' },
                  { text: 'Отключение Premium', link: '/premium-migration#premium-off' }
                ]
              },
              { text: '🤖 Gemini через VPN', link: '/gemini' },
              { text: '▶️ Реклама на YouTube', link: '/youtube-ads' },
              { text: '📊 Расход трафика', link: '/traffic-usage' }
            ]
          },
          {
            text: 'Оплата и тарифы',
            items: [
              { text: '☁️ Какой тариф выбрать', link: '/choose-plan' },
              { text: '💳 Как оплатить хостинг', link: '/payment' },
              { text: '📦 Изменение тарифа', link: '/change-plan' },
              { text: '🗓️ Период оплаты', link: '/billing-period' },
              { text: '↩️ Возврат средств', link: '/refund' }
            ]
          },
          {
            text: 'Помощь',
            home: 'hidden',
            items: [
              {
                text: '❓ Частые вопросы',
                link: '/faq',
                collapsed: true,
                items: [
                  { text: 'Подключение и VPN', link: '/faq#connection' },
                  { text: 'Протоколы и трафик', link: '/faq#protocols' },
                  { text: 'Сервер и доступ', link: '/faq#server' },
                  { text: 'Оплата и тарифы', link: '/faq#billing' }
                ]
              },
              {
                text: '💬 Обращение в поддержку',
                link: '/support',
                collapsed: true,
                items: [
                  { text: 'Самопроверка перед тикетом', link: '/support#before' },
                  { text: 'Что сообщить', link: '/support#checklist' },
                  { text: 'Готовый шаблон', link: '/support#template' },
                  { text: 'Зона ответственности', link: '/support#scope' }
                ]
              }
            ]
          }
        ]),
        outline: { level: [2, 3], label: 'На этой странице' },
        editLink: {
          pattern: 'https://github.com/amnezia-cloud/hosting-wiki/edit/main/docs/:path',
          text: 'Предложить правку этой страницы'
        },
        docFooter: { prev: 'Назад', next: 'Вперёд' },
        lastUpdatedText: 'Обновлено',
        returnToTopLabel: 'Наверх',
        sidebarMenuLabel: 'Меню',
        darkModeSwitchLabel: 'Оформление'
      }
    },

    en: {
      label: 'English',
      lang: 'en-US',
      link: '/en/',
      themeConfig: {
        siteTitle: 'Knowledge base',
        amzFooter: footerFor('en', {
          products: 'Products',
          account: 'Client area',
          documents: 'Documents',
          contacts: 'Contacts',
          mirror: 'Website mirror',
          channel: 'Telegram channel',
          bot: 'Support bot',
          privacy: 'Privacy Policy',
          refund: 'Refund and Compensation Policy',
          terms: 'User Agreement',
          abuse: 'Report abuse'
        }),
        nav: [
          { text: 'Home', link: '/en/' },
          { text: 'Getting Started', link: '/en/commands' },
          { text: 'VPN & Security', link: '/en/vpn-setup' },
          { text: 'Help', link: '/en/faq' }
        ],
        // Same structure as the Russian menu: the home field sets how a section
        // looks on the home page (see the comment above the Russian sidebar).
        sidebar: collapsible([
          {
            text: 'Important right now',
            home: 'important',
            homeIcon: '🚨',
            homeLead: 'Do items marked “Urgent” first',
            items: [
              { text: '🔀 Cascade', link: '/en/cascade', homeText: '🔀 Cascade: VPN works again without changing the server', badge: 'New' },
              {
                text: '🚦 Split tunneling',
                link: '/en/split-tunneling',
                homeText: '🚦 Split tunneling — set it up right away',
                badge: 'New'
              },
              { text: '⚙️ AmneziaWG parameter generator', link: '/en/awg-generator', homeText: '⚙️ AmneziaWG parameter generator — your own masking in a minute', badge: 'New' },
              { text: '🧠 Claude Code and your VPN on one VPS', link: '/en/claude-code', homeText: '🧠 Claude Code and your VPN on one VPS', badge: 'New' }
            ]
          },
          {
            text: 'Just getting started',
            home: 'column',
            homeIcon: '🚀',
            homeLead: 'Step by step from purchase to your first connection',
            items: [
              { text: '🚀 Quick Start', link: '/en/commands' },

              { text: '🛡️ VPN Setup', link: '/en/vpn-setup' },
              {
                text: '🚦 Split tunneling',
                link: '/en/split-tunneling',
                collapsed: true,
                items: [
                  { text: 'Why you need it', link: '/en/split-tunneling#why' },
                  { text: 'Which list to download', link: '/en/split-tunneling#lists' },
                  { text: 'Setting up by sites', link: '/en/split-tunneling#sites' },
                  { text: 'Setting up by apps', link: '/en/split-tunneling#apps' },
                  { text: 'Your own list on iplist', link: '/en/split-tunneling#iplist' },
                  { text: 'How to check', link: '/en/split-tunneling#check' },
                  { text: 'FAQ', link: '/en/split-tunneling#faq' }
                ]
              },
              { text: '👥 Share and revoke VPN access', link: '/en/share-connection' },
              { text: '👥 Multiple devices', link: '/en/multiple-devices' },
              {
                text: '🖥️ Server Management',
                link: '/en/server-management',
                collapsed: true,
                items: [
                  { text: 'Connection Details', link: '/en/server-management#credentials' },
                  { text: 'Control Panel Actions', link: '/en/server-management#panel-actions' },
                  { text: 'Security & Issues', link: '/en/server-management#security' },
                  { text: 'Dedicated Resources', link: '/en/server-management#resources' },
                  { text: 'Connecting via SSH', link: '/en/server-management#ssh' },
                  { text: 'Commands Cheat Sheet', link: '/en/server-management#commands' }
                ]
              }
            ]
          },
          {
            text: 'Something is not working',
            home: 'column',
            homeIcon: '🩺',
            homeLead: 'Troubleshooting by symptom',
            homeAccent: true,
            items: [
              {
                text: '🩺 VPN not connecting',
                link: '/en/vpn-troubleshooting',
                collapsed: true,
                items: [
                  { text: 'Server status', link: '/en/vpn-troubleshooting#status' },
                  { text: 'Error 305 and SSH check', link: '/en/vpn-troubleshooting#error-305' },
                  { text: 'ISP blocking and whitelists', link: '/en/vpn-troubleshooting#isp-blocks' },
                  { text: 'Connected, but no internet', link: '/en/vpn-troubleshooting#next' }
                ]
              },
              { text: '⚠️ “Server connection error”', link: '/en/connection-error' },
              { text: '🚫 Connected, but no internet', link: '/en/no-internet' },
              { text: '📡 Ping does not work', link: '/en/ping' },
              {
                text: '🔁 AmneziaWG → XRay',
                link: '/en/awg-to-xray',
                collapsed: true,
                items: [
                  { text: 'Symptoms', link: '/en/awg-to-xray#symptoms' },
                  { text: 'Step-by-step fix', link: '/en/awg-to-xray#fix' },
                  { text: 'Fallback ports and SNI', link: '/en/awg-to-xray#fallback' },
                  { text: 'Why XRay is more resilient', link: '/en/awg-to-xray#why' }
                ]
              },
              {
                text: '📵 Mobile restrictions',
                link: '/en/mobile-restrictions',
                collapsed: true,
                items: [
                  { text: 'Why it happens', link: '/en/mobile-restrictions#why' },
                  { text: 'Why it cannot be bypassed', link: '/en/mobile-restrictions#no-workaround' },
                  { text: 'What to do', link: '/en/mobile-restrictions#what-to-do' }
                ]
              },
              {
                text: '🍎 AmneziaVPN on iOS in Russia',
                link: '/en/ios-app-store',
                collapsed: true,
                items: [
                  { text: 'The easy things first', link: '/en/ios-app-store#quick-options' },
                  { text: 'Why it is missing', link: '/en/ios-app-store#why-hidden' },
                  { text: 'A new Apple account', link: '/en/ios-app-store#new-account' },
                  { text: 'Changing the region', link: '/en/ios-app-store#change-region' }
                ]
              },
              {
                text: '🐳 20x errors (Docker)',
                link: '/en/error-20x',
                collapsed: true,
                items: [
                  { text: 'Docker Hub mirrors', link: '/en/error-20x#mirrors' },
                  { text: 'Wrapper recovery', link: '/en/error-20x#recovery' },
                  { text: 'Unstable Alpine CDN', link: '/en/error-20x#alpine' },
                  { text: 'Installed, but no traffic', link: '/en/error-20x#no-traffic' },
                  { text: 'Order of operations', link: '/en/error-20x#order' }
                ]
              },
              {
                text: '🧩 30x errors (SSH)',
                link: '/en/error-30x',
                collapsed: true,
                items: [
                  { text: 'State the port explicitly', link: '/en/error-30x#explicit-port' },
                  { text: 'Install behind another VPN', link: '/en/error-30x#other-vpn' },
                  { text: 'Server diagnostics', link: '/en/error-30x#diagnostics' },
                  { text: 'SSH key format', link: '/en/error-30x#ssh-keys' }
                ]
              },
              { text: '🛑 Server in Bad State', link: '/en/broken-state' }
            ]
          },
          {
            text: 'Advanced',
            home: 'column',
            homeIcon: '⚙️',
            homeLead: 'Protocols, masking and services on your server',
            items: [
              { text: '🔌 Protocols', link: '/en/protocols' },
              { text: '⚙️ Configure VPN protocols', link: '/en/install-configure-protocols' },
              {
                text: '🔬 How AmneziaWG works',
                link: '/en/awg-parameters',
                collapsed: true,
                items: [
                  { text: 'Versus WireGuard', link: '/en/awg-parameters#vs-wireguard' },
                  { text: 'What each version added', link: '/en/awg-parameters#versions' },
                  { text: 'What must match', link: '/en/awg-parameters#matching' },
                  { text: 'The parameters one by one', link: '/en/awg-parameters#parameters' },
                  { text: 'How to pick an MTU', link: '/en/awg-parameters#mtu' }
                ]
              },
              {
                text: '🛡️ AmneziaWG: versions and tuning',
                link: '/en/amneziawg-tuning',
                collapsed: true,
                items: [
                  { text: 'Telling the version', link: '/en/amneziawg-tuning#version' },
                  { text: 'Parameter generators', link: '/en/amneziawg-tuning#generators' },
                  { text: 'AWG 1.0 and 1.5', link: '/en/amneziawg-tuning#legacy' },
                  { text: 'AWG 2.0 and mimicry', link: '/en/amneziawg-tuning#awg2' },
                  { text: 'Installing legacy 1.0 / 1.5', link: '/en/amneziawg-tuning#legacy-install' },
                  { text: 'Backing up containers', link: '/en/amneziawg-tuning#backup' },
                  { text: 'Changing the subnet', link: '/en/amneziawg-tuning#subnet' }
                ]
              },
              { text: '⚙️ AmneziaWG parameter generator', link: '/en/awg-generator' },
              {
                text: '⚡ XRay (VLESS): masking and tuning',
                link: '/en/xray-tuning',
                collapsed: true,
                items: [
                  { text: 'Port: always 443', link: '/en/xray-tuning#port' },
                  { text: 'Masking domain', link: '/en/xray-tuning#domain' },
                  { text: 'Verifying the domain', link: '/en/xray-tuning#verify' },
                  { text: 'Switching the fingerprint', link: '/en/xray-tuning#fingerprint' },
                  { text: 'BBR acceleration', link: '/en/xray-tuning#bbr' },
                  { text: 'Updating the core', link: '/en/xray-tuning#core-update' }
                ]
              },
              {
                text: '🔐 Self-SNI for VLESS + Reality',
                link: '/en/self-sni',
                collapsed: true,
                items: [
                  { text: 'What it is and why', link: '/en/self-sni#why' },
                  { text: 'A free domain', link: '/en/self-sni#domain' },
                  { text: 'The decoy site', link: '/en/self-sni#decoy' },
                  { text: 'Let\'s Encrypt certificate', link: '/en/self-sni#cert' },
                  { text: 'Why 443 does not clash', link: '/en/self-sni#ports' },
                  { text: 'Reality in 3X-UI', link: '/en/self-sni#reality' },
                  { text: 'The client link', link: '/en/self-sni#link' },
                  { text: 'Common mistakes', link: '/en/self-sni#errors' }
                ]
              },
              {
                text: '🔀 Cascade',
                link: '/en/cascade',
                collapsed: true,
                items: [
                  { text: 'How it works', link: '/en/cascade#how' },
                  { text: 'Step-by-step setup', link: '/en/cascade#setup' },
                  { text: 'Cheat sheet', link: '/en/cascade#cheat' },
                  { text: 'Statuses', link: '/en/cascade#status' },
                  { text: 'FAQ', link: '/en/cascade#faq' }
                ]
              },
              { text: '🔌 Set up a SOCKS5 proxy', link: '/en/socks5-proxy-server' },
              { text: '🌐 Set up AmneziaDNS', link: '/en/change-dns' },
              { text: '📁 Set up SFTP file storage', link: '/en/sftp' },
              {
                text: '🧠 Claude Code and VPN on one VPS',
                link: '/en/claude-code',
                collapsed: true,
                items: [
                  { text: 'What you get', link: '/en/claude-code#why' },
                  { text: 'Why this is safer', link: '/en/claude-code#safer' },
                  { text: 'Which plan to choose', link: '/en/claude-code#plan' },
                  { text: 'What to prepare', link: '/en/claude-code#prepare' },
                  { text: 'Connecting over SSH', link: '/en/claude-code#ssh' },
                  { text: 'Installation', link: '/en/claude-code#install' },
                  { text: 'Signing in', link: '/en/claude-code#login' },
                  { text: 'Background work: tmux', link: '/en/claude-code#tmux' },
                  { text: 'Your own VPN and Cascade', link: '/en/claude-code#vpn' },
                  { text: 'Security rules', link: '/en/claude-code#safety' },
                  { text: 'If something does not work', link: '/en/claude-code#troubleshooting' }
                ]
              },
              { text: '🧅 Host a site on Tor', link: '/en/create-tor-website' }
            ]
          },
          {
            text: 'Server',
            items: [
              { text: '🚨 Server update: CVE-2026-98432', link: '/en/update-server' },
              {
                text: '🔒 Server Security',
                link: '/en/security',
                collapsed: true,
                items: [
                  { text: 'A separate user', link: '/en/security#user' },
                  { text: 'Changing the SSH port', link: '/en/security#ssh-port' },
                  { text: 'Key-based login', link: '/en/security#ssh-keys' },
                  { text: 'UFW firewall', link: '/en/security#ufw' },
                  { text: 'fail2ban', link: '/en/security#fail2ban' }
                ]
              },
              { text: '🔑 Changing the root password', link: '/en/root-password' },
              {
                text: '🔄 Reinstalling the OS',
                link: '/en/reinstall',
                collapsed: true,
                items: [
                  { text: 'Check the issue date', link: '/en/reinstall#check' },
                  { text: 'What a reinstall does', link: '/en/reinstall#what-happens' },
                  { text: 'Before you reinstall', link: '/en/reinstall#before' },
                  { text: 'Step by step', link: '/en/reinstall#how' },
                  { text: 'Older servers: replacement', link: '/en/reinstall#legacy' }
                ]
              },
              {
                text: '🌍 Server geolocation',
                link: '/en/geolocation',
                collapsed: true,
                items: [
                  { text: 'How country detection works', link: '/en/geolocation#how-it-works' },
                  { text: 'What you can do', link: '/en/geolocation#what-to-do' },
                  { text: 'What we are doing', link: '/en/geolocation#what-we-do' }
                ]
              },
              {
                text: '🌍 Virtual locations',
                link: '/en/virtual-location',
                collapsed: true,
                items: [
                  { text: 'What it is', link: '/en/virtual-location#what' },
                  { text: 'What it is for', link: '/en/virtual-location#use' },
                  { text: 'What you get', link: '/en/virtual-location#limits' },
                  { text: 'How to check the country', link: '/en/virtual-location#check' },
                  { text: 'How to connect', link: '/en/virtual-location#how' },
                  { text: 'Available countries', link: '/en/virtual-location#countries' },
                  { text: 'FAQ', link: '/en/virtual-location#faq' }
                ]
              }
            ]
          },
          {
            text: 'Reference information',
            items: [
                                          {
                text: '🆙 AmneziaWG: 2.0 to 3.1',
                link: '/en/awg-3-1-upgrade',
                collapsed: true,
                items: [
                  { text: 'Moving to 3.1', link: '/en/awg-3-1-upgrade#upgrade' },
                  { text: 'Default parameters', link: '/en/awg-3-1-upgrade#defaults' },
                  { text: 'What the generator does', link: '/en/awg-3-1-upgrade#parameters' },
                  { text: 'Client limitations', link: '/en/awg-3-1-upgrade#clients' },
                  { text: '3.1 alongside a working 2.0', link: '/en/awg-3-1-upgrade#keep-2-0' },
                  { text: 'Rolling back to 2.0', link: '/en/awg-3-1-upgrade#rollback' }
                ]
              },
              {
                text: '🔁 Moving from Amnezia Premium',
                link: '/en/premium-migration',
                collapsed: true,
                items: [
                  { text: 'Create an account', link: '/en/premium-migration#account' },
                  { text: 'Transfer ticket', link: '/en/premium-migration#ticket' },
                  { text: 'Server activation', link: '/en/premium-migration#activation' },
                  { text: 'Premium switch-off', link: '/en/premium-migration#premium-off' }
                ]
              },
              { text: '🤖 Gemini via VPN', link: '/en/gemini' },
              { text: '▶️ YouTube ads', link: '/en/youtube-ads' },
              { text: '📊 Traffic usage', link: '/en/traffic-usage' }
            ]
          },
          {
            text: 'Billing and plans',
            items: [
              { text: '☁️ Which plan to choose', link: '/en/choose-plan' },
              { text: '💳 How to pay', link: '/en/payment' },
              { text: '📦 Changing the plan', link: '/en/change-plan' },
              { text: '🗓️ Billing period', link: '/en/billing-period' },
              { text: '↩️ Refunds', link: '/en/refund' }
            ]
          },
          {
            text: 'Help',
            home: 'hidden',
            items: [
              {
                text: '❓ Frequently asked questions',
                link: '/en/faq',
                collapsed: true,
                items: [
                  { text: 'Connection and VPN', link: '/en/faq#connection' },
                  { text: 'Protocols and traffic', link: '/en/faq#protocols' },
                  { text: 'Server and access', link: '/en/faq#server' },
                  { text: 'Billing and plans', link: '/en/faq#billing' }
                ]
              },
              {
                text: '💬 Contacting support',
                link: '/en/support',
                collapsed: true,
                items: [
                  { text: 'Self-check before a ticket', link: '/en/support#before' },
                  { text: 'What to include', link: '/en/support#checklist' },
                  { text: 'Ready-to-fill template', link: '/en/support#template' },
                  { text: 'Split of responsibilities', link: '/en/support#scope' }
                ]
              }
            ]
          }
        ]),
        outline: { level: [2, 3], label: 'On this page' },
        editLink: {
          pattern: 'https://github.com/amnezia-cloud/hosting-wiki/edit/main/docs/:path',
          text: 'Suggest an edit to this page'
        },
        docFooter: { prev: 'Previous', next: 'Next' },
        lastUpdatedText: 'Updated'
      }
    }
  }
})

// ─── Разделы верхнего меню ─────────────────────────────────────────────────
// Исходный sidebar (массив блоков) остаётся «мастер-списком»: из него берутся
// пункты с вложенными якорями. Состав разделов задан ниже явно. Одна страница =
// один раздел, у каждого раздела своё боковое меню. Верхнее меню подсвечивается
// только на страницах «своих» разделов: «Начало работы», «VPN и защита», «Помощь».
// «Сервер», «Справочная информация» и «Оплата и тарифы» открываются с главной
// и ничего в верхнем меню не подсвечивают.
const SECTION_DEFS = {
  start: { nav: 'start', groups: [['start', ['quick-start', 'split-tunneling', 'access']], ['special', ['vpn-setup']]] },
  vpn: { nav: 'vpn', groups: [['protocols', ['protocols', 'install-configure-protocols', 'awg-parameters', 'amneziawg-tuning', 'awg-generator', 'xray-tuning', 'self-sni', 'cascade']]] },
  server: { nav: null, groups: [
    ['manage', ['server-management', 'security', 'update-server', 'reinstall', 'geolocation', 'virtual-location']],
    ['services', ['socks5-proxy-server', 'change-dns', 'sftp', 'claude-code', 'create-tor-website']]
  ] },
  help: { nav: 'help', groups: [
    ['broken', ['vpn-troubleshooting', 'connection-error', 'no-internet', 'ping', 'awg-to-xray', 'mobile-restrictions', 'ios-app-store', 'error-20x', 'error-30x', 'broken-state']],
    ['faq', ['faq', 'support']]
  ] },
  ref: { nav: null, groups: [['ref', ['awg-3-1-upgrade', 'premium-migration', 'gemini', 'youtube-ads', 'traffic-usage']]] },
  billing: { nav: null, groups: [['billing', ['choose-plan', 'payment', 'change-plan', 'billing-period', 'refund']]] }
}

const LABELS = {
  ru: {
    groups: { start: 'Я только начинаю', special: 'Особые случаи', protocols: 'Протоколы', manage: 'Управление сервером', services: 'Сервисы на сервере', broken: 'Что-то не работает', faq: 'Справка', ref: 'Справочная информация', billing: 'Оплата и тарифы' },
    tiles: { server: 'Сервер', ref: 'Справочная информация', billing: 'Оплата и тарифы' },
    vpnColumn: { text: 'VPN и защита', lead: 'Протоколы, каскад и сценарии использования — для тех, кто уже подключился' },
    startLead: 'Быстрый старт из шести шагов, раздельное туннелирование и доступ для близких',
    tags: { 'split-tunneling': 'обязательно', access: 'по желанию', 'vpn-setup': 'по ситуации' },
    titles: {
      'quick-start': '🚀 Быстрый старт: VPN за 5 минут',
      'vpn-setup': '🛠️ Установка VPN: особые случаи',
      protocols: '🔌 Протоколы: AmneziaWG и XRay',
      'xray-tuning': '⚡ XRay: маскировка и настройка',
      geolocation: '📍 Геолокация сервера',
      'server-management': '🖥️ Управление сервером и SSH',
      security: '🔒 Безопасность сервера и пароль root'
    },
    extra: {
      access: { text: '👥 Доступ и устройства', items: [['Как выдать и отозвать доступ', 'share'], ['Несколько устройств', 'devices'], ['Свой ключ на каждое устройство', 'separate-keys'], ['Сколько устройств выдержит сервер', 'limits']] },
      'vpn-setup': { items: [['Требования к серверу другого провайдера', 'requirements'], ['Порт AmneziaWG', 'port']] },
      security: { items: [['Смена пароля root', 'root-password']] },
      'xray-tuning': { first: [['Как настроить по шагам', 'path']] }
    },
    nav: { start: 'quick-start', vpn: 'protocols', help: 'vpn-troubleshooting' }
  },
  en: {
    groups: { start: 'Just getting started', special: 'Special cases', protocols: 'Protocols', manage: 'Server management', services: 'Server services', broken: 'Something is not working', faq: 'Help', ref: 'Reference information', billing: 'Billing and plans' },
    tiles: { server: 'Server', ref: 'Reference information', billing: 'Billing and plans' },
    vpnColumn: { text: 'VPN and protection', lead: 'Protocols, Cascade and usage scenarios — for those who are already connected' },
    startLead: 'A six-step quick start, split tunneling and access for family',
    tags: { 'split-tunneling': 'required', access: 'optional', 'vpn-setup': 'if needed' },
    titles: {
      'quick-start': '🚀 Quick Start: VPN in 5 minutes',
      'vpn-setup': '🛠️ Set up a VPN: special cases',
      protocols: '🔌 Protocols: AmneziaWG and XRay',
      'server-management': '🖥️ Server management and SSH',
      security: '🔒 Server security and root password'
    },
    extra: {
      access: { text: '👥 Access and devices', items: [['Share and revoke access', 'share'], ['Multiple devices', 'devices'], ['A separate key for each device', 'separate-keys'], ['How many devices a server handles', 'limits']] },
      'vpn-setup': { items: [['Requirements for another provider', 'requirements'], ['AmneziaWG port', 'port']] },
      security: { items: [['Change the root password', 'root-password']] },
      'xray-tuning': { first: [['Step-by-step setup', 'path']] }
    },
    nav: { start: 'quick-start', vpn: 'protocols', help: 'vpn-troubleshooting' }
  }
}

function applySections(themeConfig, lang) {
  const L = LABELS[lang]
  const pre = lang === 'en' ? '/en' : ''
  const master = themeConfig.sidebar
  if (!Array.isArray(master)) return

  // Индекс мастер-списка: slug → пункт меню (с якорями внутри).
  const index = {}
  const slugOf = (link) => link.split('#')[0].replace(/^\/en\//, '/').slice(1)
  const walkIndex = (items) => {
    for (const i of items || []) {
      if (i.link && !i.link.includes('#')) index[slugOf(i.link)] = i
      walkIndex(i.items)
    }
  }
  master.forEach((g) => walkIndex(g.items))

  const sub = (slug, [text, id]) => ({ text, link: `${pre}/${slug}#${id}` })
  const item = (slug) => {
    const ex = L.extra[slug] || {}
    const base = index[slug]
    const title = L.titles[slug] || (ex.text) || (base && base.text) || slug
    let children = base && base.items ? base.items.slice() : []
    if (ex.first) children = [...ex.first.map((x) => sub(slug, x)), ...children]
    if (ex.items) children = ex.items.map((x) => sub(slug, x)).concat(slug === 'security' ? [] : [])
    if (slug === 'security') children = [...(base && base.items ? base.items : []), ...ex.items.map((x) => sub(slug, x))]
    const out = { text: title, link: `${pre}/${slug}`, ...(L.tags[slug] ? { tag: L.tags[slug] } : {}) }
    if (children.length) { out.collapsed = true; out.items = children }
    return out
  }

  const sections = {}
  for (const [id, def] of Object.entries(SECTION_DEFS)) {
    sections[id] = { nav: def.nav, groups: def.groups.map(([key, slugs]) => ({ key, text: L.groups[key], items: slugs.map(item) })) }
  }

  // Проверка: каждая страница из мастер-списка попала в какой-нибудь раздел.
  const placed = new Set()
  Object.values(sections).forEach((s) => s.groups.forEach((g) => g.items.forEach((i) => placed.add(slugOf(i.link)))))
  const lost = Object.keys(index).filter((s) => !placed.has(s) && !['commands', 'root-password', 'share-connection', 'multiple-devices'].includes(s))
  if (lost.length) console.warn('[sections] страницы вне разделов:', lost.join(', '))

  // Боковое меню: путь страницы → меню её раздела.
  const out = {}
  const bases = (items, acc = []) => {
    for (const i of items || []) {
      if (i.link) acc.push(i.link.split('#')[0])
      bases(i.items, acc)
    }
    return acc
  }
  for (const s of Object.values(sections)) {
    const menu = s.groups.map((g) => ({ text: g.text, collapsed: false, items: g.items.map((i) => ({ ...i })) }))
    for (const link of bases(s.groups.flatMap((g) => g.items))) if (!(link in out)) out[link] = menu
  }

  // Верхнее меню подсвечивается только страницами своего раздела.
  const re = (s) => '^/(en/)?(' + bases(s.groups.flatMap((g) => g.items)).map((l) => l.replace(/^\/(en\/)?/, '')).join('|') + ')(/|$)'
  const nav = themeConfig.nav
  nav[1] = { ...nav[1], link: `${pre}/${L.nav.start}`, activeMatch: re(sections.start) }
  nav[2] = { ...nav[2], link: `${pre}/${L.nav.vpn}`, activeMatch: re(sections.vpn) }
  nav[3] = { ...nav[3], link: `${pre}/${L.nav.help}`, activeMatch: re(sections.help) }

  // Главная: колонки и плитки.
  const g = (id, key) => sections[id].groups.find((x) => x.key === key)
  const pick = (id, key, slugs) => slugs.map((s) => g(id, key).items.find((i) => slugOf(i.link) === s))
  const flat = (a) => a.map(({ items, collapsed, ...rest }) => rest)
  const important = master.find((x) => x.home === 'important')
  const fail = master.find((x) => x.home === 'column' && x.text === master[2].text)
  const home = [
    important,
    { text: L.groups.start, home: 'column', homeIcon: '🚀', homeLead: L.startLead, items: flat(g('start', 'start').items), homeSub: { text: L.groups.special, items: flat(g('start', 'special').items) } },
    { ...fail, items: flat(g('help', 'broken').items) },
    { text: L.vpnColumn.text, home: 'column', homeIcon: '🛡️', homeLead: L.vpnColumn.lead, items: flat(g('vpn', 'protocols').items) },
    { text: L.tiles.server, items: flat([...pick('server', 'manage', ['update-server']), ...pick('server', 'services', ['claude-code']), ...pick('server', 'manage', ['security', 'reinstall', 'geolocation', 'virtual-location'])]) },
    { text: L.tiles.ref, items: flat(g('ref', 'ref').items) },
    { text: L.tiles.billing, items: flat(g('billing', 'billing').items) }
  ]
  themeConfig.homeGroups = home

  // Хлебные крошки: группа раздела → страница.
  themeConfig.crumbGroups = Object.values(sections).flatMap((s) => s.groups.map((x) => ({ text: x.text, items: x.items })))
  themeConfig.sidebar = out
}

applySections(config.locales.root.themeConfig, 'ru')
applySections(config.locales.en.themeConfig, 'en')

export default config
