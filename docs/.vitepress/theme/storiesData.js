// Сторис для главной вики (theme/Stories.js). Каждый экран — HTML-разметка;
// стили — в custom.css, раздел «СТОРИС».
// Чтобы добавить историю: новый объект в массив ru и такой же (с тем же id) в массив en
// (slides: [[класс фона, разметка], …]). Английская версия вики показывает массив en.

export const STORIES = {
  ru: [
  {
    "id": "ny",
    "title": "Скидка 20% на тарифы от Pro до Ultra",
    "who": "Акция",
    "emoji": "🎄",
    "grad": "c3",
    "time": "0:20",
    "slides": [
      [
        "bg1",
        "<style>.nysn{position:absolute;inset:0;overflow:hidden;pointer-events:none;z-index:0}.nysn i{position:absolute;top:-24px;font-style:normal;color:#eaf8ff;opacity:.85;animation:nyfall linear infinite}@keyframes nyfall{0%{transform:translate(0,-20px) rotate(0)}50%{transform:translate(18px,45vh) rotate(180deg)}100%{transform:translate(-8px,105vh) rotate(360deg)}}@keyframes nybadge{0%,100%{transform:rotate(-8deg) scale(1)}50%{transform:rotate(-5deg) scale(1.06)}}.nybg{display:inline-flex;flex-direction:column;align-items:center;justify-content:center;width:150px;height:150px;border-radius:50%;background:radial-gradient(circle at 32% 24%,#ffe9a8,#ffd166 55%,#d9922b);color:#10202a;font-weight:800;box-shadow:0 12px 30px rgba(0,0,0,.4);animation:nybadge 2.6s ease-in-out infinite}.nybg b{font-size:48px;line-height:1}.nybg span{font-size:13px;letter-spacing:.12em;text-transform:uppercase}.nycode{display:inline-block;padding:12px 20px;border:2px dashed #ffd166;border-radius:16px;background:rgba(255,209,102,.12);color:#ffd166;font:800 26px ui-monospace,Menlo,monospace;letter-spacing:.05em}@media (prefers-reduced-motion:reduce){.nysn i,.nybg{animation:none}}</style><div class=\"nysn\" aria-hidden=\"true\"><i style=\"left:11%;font-size:10px;animation-duration:5s;animation-delay:-0s\">❄</i><i style=\"left:48%;font-size:15px;animation-duration:6s;animation-delay:-1.3s\">❄</i><i style=\"left:85%;font-size:20px;animation-duration:7s;animation-delay:-2.6s\">❄</i><i style=\"left:26%;font-size:13px;animation-duration:8s;animation-delay:-3.9000000000000004s\">❄</i><i style=\"left:63%;font-size:18px;animation-duration:9s;animation-delay:-5.2s\">❄</i><i style=\"left:4%;font-size:11px;animation-duration:10s;animation-delay:-0.5s\">❄</i><i style=\"left:41%;font-size:16px;animation-duration:5s;animation-delay:-1.8000000000000007s\">❄</i><i style=\"left:78%;font-size:21px;animation-duration:6s;animation-delay:-3.0999999999999996s\">❄</i><i style=\"left:19%;font-size:14px;animation-duration:7s;animation-delay:-4.4s\">❄</i><i style=\"left:56%;font-size:19px;animation-duration:8s;animation-delay:-5.700000000000001s\">❄</i><i style=\"left:93%;font-size:12px;animation-duration:9s;animation-delay:-1s\">❄</i><i style=\"left:34%;font-size:17px;animation-duration:10s;animation-delay:-2.3000000000000007s\">❄</i><i style=\"left:71%;font-size:10px;animation-duration:5s;animation-delay:-3.6000000000000014s\">❄</i><i style=\"left:12%;font-size:15px;animation-duration:6s;animation-delay:-4.900000000000002s\">❄</i><i style=\"left:49%;font-size:20px;animation-duration:7s;animation-delay:-0.1999999999999993s\">❄</i><i style=\"left:86%;font-size:13px;animation-duration:8s;animation-delay:-1.5s\">❄</i></div><div class=\"grow\"><div class=\"big rise\"><div class=\"nybg\"><b>−20%</b><span>скидка</span></div></div></div>\n        <div class=\"k rise d1\">🎄 Новогодняя акция</div>\n        <h2 class=\"rise d2\">Скидка 20% на тарифы от Pro до Ultra</h2>\n        <p class=\"rise d3\">Промокод действует на пять тарифов: Pro, Pro Plus, Power, Max и Ultra.</p>"
      ],
      [
        "bg4",
        "<style>.nysn{position:absolute;inset:0;overflow:hidden;pointer-events:none;z-index:0}.nysn i{position:absolute;top:-24px;font-style:normal;color:#eaf8ff;opacity:.85;animation:nyfall linear infinite}@keyframes nyfall{0%{transform:translate(0,-20px) rotate(0)}50%{transform:translate(18px,45vh) rotate(180deg)}100%{transform:translate(-8px,105vh) rotate(360deg)}}@keyframes nybadge{0%,100%{transform:rotate(-8deg) scale(1)}50%{transform:rotate(-5deg) scale(1.06)}}.nybg{display:inline-flex;flex-direction:column;align-items:center;justify-content:center;width:150px;height:150px;border-radius:50%;background:radial-gradient(circle at 32% 24%,#ffe9a8,#ffd166 55%,#d9922b);color:#10202a;font-weight:800;box-shadow:0 12px 30px rgba(0,0,0,.4);animation:nybadge 2.6s ease-in-out infinite}.nybg b{font-size:48px;line-height:1}.nybg span{font-size:13px;letter-spacing:.12em;text-transform:uppercase}.nycode{display:inline-block;padding:12px 20px;border:2px dashed #ffd166;border-radius:16px;background:rgba(255,209,102,.12);color:#ffd166;font:800 26px ui-monospace,Menlo,monospace;letter-spacing:.05em}@media (prefers-reduced-motion:reduce){.nysn i,.nybg{animation:none}}</style><div class=\"nysn\" aria-hidden=\"true\"><i style=\"left:11%;font-size:10px;animation-duration:5s;animation-delay:-0s\">❄</i><i style=\"left:48%;font-size:15px;animation-duration:6s;animation-delay:-1.3s\">❄</i><i style=\"left:85%;font-size:20px;animation-duration:7s;animation-delay:-2.6s\">❄</i><i style=\"left:26%;font-size:13px;animation-duration:8s;animation-delay:-3.9000000000000004s\">❄</i><i style=\"left:63%;font-size:18px;animation-duration:9s;animation-delay:-5.2s\">❄</i><i style=\"left:4%;font-size:11px;animation-duration:10s;animation-delay:-0.5s\">❄</i><i style=\"left:41%;font-size:16px;animation-duration:5s;animation-delay:-1.8000000000000007s\">❄</i><i style=\"left:78%;font-size:21px;animation-duration:6s;animation-delay:-3.0999999999999996s\">❄</i><i style=\"left:19%;font-size:14px;animation-duration:7s;animation-delay:-4.4s\">❄</i><i style=\"left:56%;font-size:19px;animation-duration:8s;animation-delay:-5.700000000000001s\">❄</i><i style=\"left:93%;font-size:12px;animation-duration:9s;animation-delay:-1s\">❄</i><i style=\"left:34%;font-size:17px;animation-duration:10s;animation-delay:-2.3000000000000007s\">❄</i><i style=\"left:71%;font-size:10px;animation-duration:5s;animation-delay:-3.6000000000000014s\">❄</i><i style=\"left:12%;font-size:15px;animation-duration:6s;animation-delay:-4.900000000000002s\">❄</i><i style=\"left:49%;font-size:20px;animation-duration:7s;animation-delay:-0.1999999999999993s\">❄</i><i style=\"left:86%;font-size:13px;animation-duration:8s;animation-delay:-1.5s\">❄</i></div><div class=\"k rise\">Что входит</div>\n        <h2 class=\"rise d1\">Тарифы со скидкой 20%</h2>\n        <div class=\"grow\"><div class=\"tiles\" style=\"grid-template-columns:1fr;gap:9px\">\n            <div class=\"rise d1\"><b>Pro — 12,76 $</b><span>4 vCPU · 4 ГБ · до 25 человек · было 15,95 $</span></div>\n            <div class=\"rise d2\"><b>Pro Plus — 15,96 $</b><span>4 vCPU · 8 ГБ · до 30 человек · было 19,95 $</span></div>\n            <div class=\"rise d3\"><b>Power — 25,56 $</b><span>8 vCPU · 8 ГБ · до 50 человек · было 31,95 $</span></div>\n            <div class=\"rise d4\"><b>Max — 31,96 $</b><span>8 vCPU · 16 ГБ · до 80 человек · было 39,95 $</span></div>\n            <div class=\"rise d4\"><b>Ultra — 49,56 $</b><span>16 vCPU · 32 ГБ · до 120 человек · было 61,95 $</span></div>\n        </div></div>\n        <p class=\"rise d4\" style=\"font-size:13px;opacity:.75;margin:10px 0 0\">Цена в месяц с промокодом</p>"
      ],
      [
        "bg1",
        "<style>.nysn{position:absolute;inset:0;overflow:hidden;pointer-events:none;z-index:0}.nysn i{position:absolute;top:-24px;font-style:normal;color:#eaf8ff;opacity:.85;animation:nyfall linear infinite}@keyframes nyfall{0%{transform:translate(0,-20px) rotate(0)}50%{transform:translate(18px,45vh) rotate(180deg)}100%{transform:translate(-8px,105vh) rotate(360deg)}}@keyframes nybadge{0%,100%{transform:rotate(-8deg) scale(1)}50%{transform:rotate(-5deg) scale(1.06)}}.nybg{display:inline-flex;flex-direction:column;align-items:center;justify-content:center;width:150px;height:150px;border-radius:50%;background:radial-gradient(circle at 32% 24%,#ffe9a8,#ffd166 55%,#d9922b);color:#10202a;font-weight:800;box-shadow:0 12px 30px rgba(0,0,0,.4);animation:nybadge 2.6s ease-in-out infinite}.nybg b{font-size:48px;line-height:1}.nybg span{font-size:13px;letter-spacing:.12em;text-transform:uppercase}.nycode{display:inline-block;padding:12px 20px;border:2px dashed #ffd166;border-radius:16px;background:rgba(255,209,102,.12);color:#ffd166;font:800 26px ui-monospace,Menlo,monospace;letter-spacing:.05em}@media (prefers-reduced-motion:reduce){.nysn i,.nybg{animation:none}}</style><div class=\"nysn\" aria-hidden=\"true\"><i style=\"left:11%;font-size:10px;animation-duration:5s;animation-delay:-0s\">❄</i><i style=\"left:48%;font-size:15px;animation-duration:6s;animation-delay:-1.3s\">❄</i><i style=\"left:85%;font-size:20px;animation-duration:7s;animation-delay:-2.6s\">❄</i><i style=\"left:26%;font-size:13px;animation-duration:8s;animation-delay:-3.9000000000000004s\">❄</i><i style=\"left:63%;font-size:18px;animation-duration:9s;animation-delay:-5.2s\">❄</i><i style=\"left:4%;font-size:11px;animation-duration:10s;animation-delay:-0.5s\">❄</i><i style=\"left:41%;font-size:16px;animation-duration:5s;animation-delay:-1.8000000000000007s\">❄</i><i style=\"left:78%;font-size:21px;animation-duration:6s;animation-delay:-3.0999999999999996s\">❄</i><i style=\"left:19%;font-size:14px;animation-duration:7s;animation-delay:-4.4s\">❄</i><i style=\"left:56%;font-size:19px;animation-duration:8s;animation-delay:-5.700000000000001s\">❄</i><i style=\"left:93%;font-size:12px;animation-duration:9s;animation-delay:-1s\">❄</i><i style=\"left:34%;font-size:17px;animation-duration:10s;animation-delay:-2.3000000000000007s\">❄</i><i style=\"left:71%;font-size:10px;animation-duration:5s;animation-delay:-3.6000000000000014s\">❄</i><i style=\"left:12%;font-size:15px;animation-duration:6s;animation-delay:-4.900000000000002s\">❄</i><i style=\"left:49%;font-size:20px;animation-duration:7s;animation-delay:-0.1999999999999993s\">❄</i><i style=\"left:86%;font-size:13px;animation-duration:8s;animation-delay:-1.5s\">❄</i></div><div class=\"k rise\">Промокод</div>\n        <h2 class=\"rise d1\">Введите при заказе</h2>\n        <div class=\"grow\"><div class=\"big rise d2\"><span class=\"nycode\">HAPPYNEWCLOUD</span></div></div>\n        <p class=\"rise d3\">Скидка применится к тарифам от Pro до Ultra.</p>"
      ],
      [
        "bg4",
        "<style>.nysn{position:absolute;inset:0;overflow:hidden;pointer-events:none;z-index:0}.nysn i{position:absolute;top:-24px;font-style:normal;color:#eaf8ff;opacity:.85;animation:nyfall linear infinite}@keyframes nyfall{0%{transform:translate(0,-20px) rotate(0)}50%{transform:translate(18px,45vh) rotate(180deg)}100%{transform:translate(-8px,105vh) rotate(360deg)}}@keyframes nybadge{0%,100%{transform:rotate(-8deg) scale(1)}50%{transform:rotate(-5deg) scale(1.06)}}.nybg{display:inline-flex;flex-direction:column;align-items:center;justify-content:center;width:150px;height:150px;border-radius:50%;background:radial-gradient(circle at 32% 24%,#ffe9a8,#ffd166 55%,#d9922b);color:#10202a;font-weight:800;box-shadow:0 12px 30px rgba(0,0,0,.4);animation:nybadge 2.6s ease-in-out infinite}.nybg b{font-size:48px;line-height:1}.nybg span{font-size:13px;letter-spacing:.12em;text-transform:uppercase}.nycode{display:inline-block;padding:12px 20px;border:2px dashed #ffd166;border-radius:16px;background:rgba(255,209,102,.12);color:#ffd166;font:800 26px ui-monospace,Menlo,monospace;letter-spacing:.05em}@media (prefers-reduced-motion:reduce){.nysn i,.nybg{animation:none}}</style><div class=\"nysn\" aria-hidden=\"true\"><i style=\"left:11%;font-size:10px;animation-duration:5s;animation-delay:-0s\">❄</i><i style=\"left:48%;font-size:15px;animation-duration:6s;animation-delay:-1.3s\">❄</i><i style=\"left:85%;font-size:20px;animation-duration:7s;animation-delay:-2.6s\">❄</i><i style=\"left:26%;font-size:13px;animation-duration:8s;animation-delay:-3.9000000000000004s\">❄</i><i style=\"left:63%;font-size:18px;animation-duration:9s;animation-delay:-5.2s\">❄</i><i style=\"left:4%;font-size:11px;animation-duration:10s;animation-delay:-0.5s\">❄</i><i style=\"left:41%;font-size:16px;animation-duration:5s;animation-delay:-1.8000000000000007s\">❄</i><i style=\"left:78%;font-size:21px;animation-duration:6s;animation-delay:-3.0999999999999996s\">❄</i><i style=\"left:19%;font-size:14px;animation-duration:7s;animation-delay:-4.4s\">❄</i><i style=\"left:56%;font-size:19px;animation-duration:8s;animation-delay:-5.700000000000001s\">❄</i><i style=\"left:93%;font-size:12px;animation-duration:9s;animation-delay:-1s\">❄</i><i style=\"left:34%;font-size:17px;animation-duration:10s;animation-delay:-2.3000000000000007s\">❄</i><i style=\"left:71%;font-size:10px;animation-duration:5s;animation-delay:-3.6000000000000014s\">❄</i><i style=\"left:12%;font-size:15px;animation-duration:6s;animation-delay:-4.900000000000002s\">❄</i><i style=\"left:49%;font-size:20px;animation-duration:7s;animation-delay:-0.1999999999999993s\">❄</i><i style=\"left:86%;font-size:13px;animation-duration:8s;animation-delay:-1.5s\">❄</i></div><div class=\"grow\"><div class=\"big rise\">🎁</div></div>\n        <div class=\"k rise d1\">С наступающим!</div>\n        <h2 class=\"rise d2\">Скидка 20% на тарифы от Pro до Ultra</h2>\n        <p class=\"rise d3\" style=\"margin-bottom:18px\">Pro · Pro Plus · Power · Max · Ultra. Промокод HAPPYNEWCLOUD.</p>\n        <div class=\"cta rise d4\">\n          <a class=\"p\" href=\"https://storage.googleapis.com/amnezia/host?m-path=/ru#tariffs\" target=\"_blank\" rel=\"noreferrer\">К тарифам →</a>\n          <a class=\"s\" href=\"/choose-plan.html\">📖 Какой тариф выбрать</a>\n        </div>\n        <button class=\"replay\" type=\"button\" data-next-story>Смотреть снова</button>"
      ]
    ]
  },
  {
    "id": "claude",
    "title": "Claude Code и свой VPN на одном сервере",
    "who": "Claude Code",
    "emoji": "🧠",
    "grad": "c1",
    "time": "1:00",
    "slides": [
      [
        "bg1",
        "<div class=\"grow\"><div class=\"big rise\">🧠</div></div>\n        <div class=\"k rise d1\">Amnezia Cloud Hosting</div>\n        <h2 class=\"rise d2\">Claude Code и свой VPN на одном сервере</h2>\n        <p class=\"rise d3\">ИИ-агент работает на вашем VPS, даже когда ноутбук закрыт.</p>"
      ],
      [
        "bg2",
        "<div class=\"k rise\">Почему не на ноутбуке</div>\n        <h2 class=\"rise d1\">Агента страшно пускать к своим файлам</h2>\n        <p class=\"rise d2\">Claude Code запускает настоящие команды, поэтому важно, где он работает.</p>\n        <div class=\"grow\">\n          <div class=\"signs rise d3\">\n            <div>💻 Рядом личные фото, документы и пароли</div>\n            <div>🔓 С правами администратора одна ошибка ломает всю систему</div>\n            <div>🌍 С ПК легко поймать верификацию (KYC) или бан от Anthropic за случайную смену IP</div>\n          </div>\n        </div>"
      ],
      [
        "bg3",
        "<div class=\"k rise\">Решение</div>\n        <h2 class=\"rise d1\">Вынесите агента на свой сервер</h2>\n        <div class=\"grow\">\n          <div class=\"tiles\">\n            <div class=\"rise d1\"><b>Работает без вас</b><span>закройте ноутбук, задача идёт на сервере</span></div>\n            <div class=\"rise d2\"><b>Свой VPN рядом</b><span>тот же сервер, отдельный ключ на каждое устройство</span></div>\n            <div class=\"rise d3\"><b>Не видит ваш ПК</b><span>агент работает на VPS, а не на компьютере</span></div>\n            <div class=\"rise d4\"><b>Доступ у вас</b><span>сервером и ключами управляете вы</span></div>\n          </div>\n        </div>"
      ],
      [
        "c4bg",
        "<div class=\"k rise\">Тариф</div>\n        <h2 class=\"rise d1\">Нужно от 4 ГБ памяти</h2>\n        <div class=\"grow\">\n          <div class=\"plans rise d2\">\n            <div><span class=\"pn\">Advanced</span><span class=\"pu\">2 vCPU · 40 ГБ SSD</span><span class=\"pp2\">4 ГБ</span><small>Минимум для Claude Code: скрипты, боты, небольшие сайты</small></div>\n            <div class=\"hl\"><span class=\"pn\">Pro Plus <em>рекомендуем</em></span><span class=\"pu\">4 vCPU · 80 ГБ SSD</span><span class=\"pp2\">8 ГБ</span><small>Запас под базу данных, тесты и VPN для команды</small></div>\n          </div>\n        </div>\n        <p class=\"rise d3\" style=\"font-size:13px\">Start и Basic подходят только для VPN: им не хватает памяти для Claude Code.</p>"
      ],
      [
        "bg4",
        "<div class=\"k rise\">Что подготовить</div>\n        <h2 class=\"rise d1\">Три вещи и около 20 минут</h2>\n        <div class=\"grow\">\n          <div class=\"tiles\">\n            <div class=\"rise d1\"><b>Сервер от 4 ГБ</b><span>Ubuntu, тариф Advanced и выше</span></div>\n            <div class=\"rise d2\"><b>Доступ к Claude</b><span>платная подписка или Claude Console</span></div>\n            <div class=\"rise d3\"><b>Терминал и браузер</b><span>браузер нужен один раз, для входа</span></div>\n            <div class=\"rise d4\"><b>Linux знать не нужно</b><span>все команды можно скопировать</span></div>\n          </div>\n        </div>"
      ],
      [
        "bg5",
        "<div class=\"steps rise\"><span class=\"on\">1</span><span class=\"on\">2</span><span>3</span><span>4</span><span>5</span></div>\n        <h2 class=\"rise d1\">Подключитесь и создайте пользователя</h2>\n        <p class=\"rise d2\">Агент работает не под <b>root</b>, а под обычным пользователем: ошибка не сломает сервер и VPN.</p>\n        <div class=\"grow\">\n          <div class=\"ui term rise d3\"><div><span class=\"ok\">$</span> ssh root@IP_СЕРВЕРА</div><div><span class=\"ok\">#</span> apt update &amp;&amp; apt upgrade -y</div><div><span class=\"ok\">#</span> adduser dev</div><div><span class=\"ok\">$</span> ssh dev@IP_СЕРВЕРА<span class=\"cur\"></span></div></div>\n        </div>\n        <p class=\"rise d4\" style=\"font-size:13px\">Не давайте этому пользователю права sudo.</p>"
      ],
      [
        "bg5",
        "<div class=\"steps rise\"><span class=\"on\">1</span><span class=\"on\">2</span><span class=\"on\">3</span><span>4</span><span>5</span></div>\n        <h2 class=\"rise d1\">Установите Claude Code и войдите</h2>\n        <p class=\"rise d2\">Браузера на сервере нет: ссылку для входа откроете на своём компьютере, а код вставите в терминал.</p>\n        <div class=\"grow\">\n          <div class=\"ui term rise d3\"><div style=\"white-space:normal;word-break:break-all\"><span class=\"ok\">$</span> curl -fsSL https://claude.ai/install.sh | bash</div><div class=\"ok\">✔ Claude Code successfully installed!</div><div><span class=\"ok\">$</span> claude</div><div class=\"ok\">Login successful<span class=\"cur\"></span></div></div>\n        </div>"
      ],
      [
        "bg5",
        "<div class=\"steps rise\"><span class=\"on\">1</span><span class=\"on\">2</span><span class=\"on\">3</span><span class=\"on\">4</span><span>5</span></div>\n        <h2 class=\"rise d1\">Запустите первый проект</h2>\n        <p class=\"rise d2\">Создайте папку проекта, запустите <b>claude</b> и напишите задачу обычными словами.</p>\n        <div class=\"grow\">\n          <div class=\"ui term rise d3\"><div style=\"white-space:normal;word-break:break-all\"><span class=\"ok\">$</span> mkdir -p ~/projects/hello &amp;&amp; cd ~/projects/hello</div><div><span class=\"ok\">$</span> git init</div><div><span class=\"ok\">$</span> claude</div><div style=\"white-space:normal\"><span class=\"ok\">&gt;</span> Напиши скрипт на bash: свободное место на диске и загрузка памяти. Запусти и покажи результат<span class=\"cur\"></span></div></div>\n        </div>"
      ],
      [
        "bg5",
        "<div class=\"steps rise\"><span class=\"on\">1</span><span class=\"on\">2</span><span class=\"on\">3</span><span class=\"on\">4</span><span class=\"on\">5</span></div>\n        <h2 class=\"rise d1\">Оставьте агента работать без вас</h2>\n        <p class=\"rise d2\">Если закрыть терминал, Claude остановится. Запускайте его внутри <b>tmux</b>.</p>\n        <div class=\"grow\">\n          <div class=\"ui term rise d3\"><div><span class=\"ok\">$</span> tmux new -s claude</div><div><span class=\"ok\">$</span> claude</div><div># Ctrl + B, затем D — можно закрыть терминал</div><div><span class=\"ok\">$</span> tmux attach -t claude<span class=\"cur\"></span></div></div>\n        </div>\n        <p class=\"rise d4\" style=\"font-size:13px\">Вернуться к задаче можно с любого компьютера.</p>"
      ],
      [
        "bg1",
        "<div class=\"grow\"><div class=\"big rise\">🧠</div></div>\n        <div class=\"k rise d1\">Готово</div>\n        <h2 class=\"rise d2\">Агент и VPN на одном сервере</h2>\n        <p class=\"rise d3\" style=\"margin-bottom:18px\">VPN ставится на тот же сервер приложением AmneziaVPN, без командной строки. Все команды и скриншоты — в статье.</p>\n        <div class=\"cta rise d4\">\n          <a class=\"p\" href=\"/claude-code.html\">📖 Читать инструкцию</a>\n          <a class=\"s\" href=\"https://storage.googleapis.com/amnezia/host?m-path=/ru#tariffs\" target=\"_blank\" rel=\"noreferrer\">Выбрать тариф →</a>\n        </div>\n        <button class=\"replay\" type=\"button\" data-next-story>Следующая история →</button>"
      ]
    ]
  },
  {
    "id": "pay",
    "title": "Как оплатить хостинг",
    "who": "Оплата",
    "emoji": "💳",
    "grad": "c2",
    "time": "0:30",
    "slides": [
      [
        "bg1",
        "<div class=\"grow\"><div class=\"big rise\">💳</div></div>\n        <div class=\"k rise d1\">Amnezia Cloud Hosting</div>\n        <h2 class=\"rise d2\">Как оплатить хостинг</h2>\n        <p class=\"rise d3\">Оплата в личном кабинете — несколько способов на выбор.</p>"
      ],
      [
        "bg4",
        "<div class=\"k rise\">Способы оплаты</div>\n        <h2 class=\"rise d1\">Выбирайте удобный</h2>\n        <style>.pyic{flex:none;display:flex;align-items:center;justify-content:center;min-width:84px;padding:6px 10px;border-radius:10px;background:rgba(255,255,255,.92)}.pyic svg,.pyic img{height:24px!important;width:auto!important;max-width:84px}</style><div class=\"grow\"><div class=\"tiles\" style=\"grid-template-columns:1fr;gap:8px\">\n            <div class=\"rise d1\" style=\"display:flex;align-items:center;justify-content:space-between;gap:10px\"><p style=\"margin:0;display:block\"><b style=\"color:#3cf06a\">СБП</b><span>для жителей России</span></p><p class=\"pyic\" style=\"margin:0\"><img src=\"/img/payment-sbp.png\" alt=\"СБП\" height=\"44\" style=\"height:44px;width:auto\"></p></div>\n            <div class=\"rise d2\" style=\"display:flex;align-items:center;justify-content:space-between;gap:10px\"><p style=\"margin:0;display:block\"><b style=\"color:#3cf06a\">SberPay</b><span>для жителей России</span></p><p class=\"pyic\" style=\"margin:0\"><svg width=\"62\" height=\"31\" viewBox=\"0 0 57 29\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M0 14.3C0 6.39999 6.4 0 14.2 0H42.7C50.6 0 56.9 6.39999 56.9 14.3C56.9 22.2 50.5 28.5 42.7 28.5H14.3C6.4 28.6 0 22.2 0 14.3Z\" fill=\"url(#sber-a)\"/><path d=\"M0 14.3C0 6.39999 6.4 0 14.2 0H42.7C50.6 0 56.9 6.39999 56.9 14.3C56.9 22.2 50.5 28.5 42.7 28.5H14.3C6.4 28.6 0 22.2 0 14.3Z\" fill=\"black\" fill-opacity=\"0.04\"/><path d=\"M28.4 15.9002V19.2002H26.5V8.7002H30C33.3 8.7002 34.7 9.9002 34.7 12.2002C34.7 14.6002 33.1 15.9002 30 15.9002H28.4ZM28.4 10.4002V14.2002H30.2C31.9 14.2002 32.8 13.6002 32.8 12.2002C32.8 10.9002 32 10.4002 30.2 10.4002H28.4Z\" fill=\"white\"/><path d=\"M35.7002 12.2C36.2002 11.8 37.1002 11.5 38.4002 11.5C40.6002 11.5 41.7002 12.2 41.7002 14.2V19.1H40.1001V17.8C39.7001 18.7 38.8001 19.3 37.6001 19.3C36.1001 19.3 35.2002 18.4 35.2002 17C35.2002 15.3 36.4001 14.8 38.3001 14.8H40.0002V14.5C40.0002 13.4 39.5002 13.1 38.5002 13.1C37.1002 13.1 36.3001 13.6 35.8001 14.4L35.7002 12.2ZM39.9002 16.5V15.9H38.4002C37.4002 15.9 36.9002 16.1 36.9002 16.8C36.9002 17.4 37.3001 17.7 38.1001 17.7C39.3001 17.7 39.8002 17 39.9002 16.5Z\" fill=\"white\"/><path d=\"M42.5 11.6006H44.4L46.4 16.7006L48.1 11.6006H49.9L46.9 19.8006C46.2 21.6006 45.6 22.0006 44.6 22.0006C44.1 22.0006 43.6 21.9006 43.4 21.7006V20.1006C43.6 20.3006 44 20.5006 44.3 20.5006C44.8 20.5006 45.2 20.1006 45.5 19.1006L42.5 11.6006Z\" fill=\"white\"/><path d=\"M11.2002 12.2V14.5L14.2002 16.4L21.5002 11.1C21.2002 10.5 20.9002 10 20.5002 9.5L14.2002 14.1L11.2002 12.2Z\" fill=\"white\"/><path d=\"M20.3994 14.1004V14.3004C20.3994 15.7004 19.8994 17.0004 19.0994 18.1004C18.2994 19.2004 17.0994 19.9004 15.6994 20.3004C14.3994 20.6004 12.9994 20.5004 11.6994 19.9004C10.3994 19.3004 9.39941 18.4004 8.79941 17.2004C8.19941 16.0004 7.89941 14.6004 8.19941 13.2004C8.39941 11.8004 9.09941 10.6004 10.1994 9.70038C11.1994 8.80038 12.4994 8.20038 13.8994 8.20038C15.2994 8.10038 16.5994 8.50038 17.7994 9.30038L19.3994 8.20038C17.9994 7.10038 16.1994 6.40039 14.3994 6.40039C12.5994 6.40039 10.7994 7.00038 9.39941 8.10039C7.99941 9.20039 6.99941 10.8004 6.59941 12.6004C6.19941 14.4004 6.39941 16.2004 7.19941 17.8004C7.99941 19.4004 9.29941 20.8004 10.8994 21.5004C12.4994 22.3004 14.3994 22.5004 16.0994 22.1004C17.8994 21.7004 19.3994 20.7004 20.5994 19.3004C21.6994 17.9004 22.2994 16.1004 22.2994 14.3004C22.2994 13.8004 22.2994 13.3004 22.1994 12.9004L20.3994 14.1004Z\" fill=\"white\"/><defs><linearGradient id=\"sber-a\" x1=\"12.2938\" y1=\"32.6195\" x2=\"44.3294\" y2=\"-3.66183\" gradientUnits=\"userSpaceOnUse\"><stop stop-color=\"#C7E701\"/><stop offset=\"0.2424\" stop-color=\"#0ADA01\"/><stop offset=\"0.4393\" stop-color=\"#21DE58\"/><stop offset=\"0.6317\" stop-color=\"#3EE3A9\"/><stop offset=\"0.8075\" stop-color=\"#37DABE\"/><stop offset=\"1\" stop-color=\"#15CAE0\"/></linearGradient></defs></svg></p></div>\n            <div class=\"rise d3\" style=\"display:flex;align-items:center;justify-content:space-between;gap:10px\"><p style=\"margin:0;display:block\"><b style=\"color:#3cf06a\">Российские карты</b><span>Visa, Mastercard, МИР</span></p><p class=\"pyic\" style=\"margin:0\"><img src=\"/img/payment-mir.png\" alt=\"МИР\" width=\"60\" style=\"width:60px;height:auto\"></p></div>\n            <div class=\"rise d4\" style=\"display:flex;align-items:center;justify-content:space-between;gap:10px\"><p style=\"margin:0;display:block\"><b style=\"color:#3cf06a\">Международные карты</b><span>Visa, Mastercard, Amex · все страны</span></p><p class=\"pyic\" style=\"margin:0;background:#1a1f71\"><span style=\"display:flex;align-items:center;gap:5px;white-space:nowrap\"><svg width=\"34\" height=\"11\" viewBox=\"0 8.12 24 7.75\" xmlns=\"http://www.w3.org/2000/svg\" aria-label=\"Visa\"><path fill=\"#fff\" d=\"M9.112 8.262L5.97 15.758H3.92L2.374 9.775c-.094-.368-.175-.503-.461-.658C1.447 8.864.677 8.627 0 8.479l.046-.217h3.3a.904.904 0 01.894.764l.817 4.338 2.018-5.102zm8.033 5.049c.008-1.979-2.736-2.088-2.717-2.972.006-.269.262-.555.822-.628a3.66 3.66 0 011.913.336l.34-1.59a5.207 5.207 0 00-1.814-.333c-1.917 0-3.266 1.02-3.278 2.479-.012 1.079.963 1.68 1.698 2.04.756.367 1.01.603 1.006.931-.005.504-.602.725-1.16.734-.975.015-1.54-.263-1.992-.473l-.351 1.642c.453.208 1.289.39 2.156.398 2.037 0 3.37-1.006 3.377-2.564m5.061 2.447H24l-1.565-7.496h-1.656a.883.883 0 00-.826.55l-2.909 6.946h2.036l.405-1.12h2.488zm-2.163-2.656l1.02-2.815.588 2.815zm-8.16-4.84l-1.603 7.496H8.34l1.605-7.496z\"/></svg><svg width=\"28\" height=\"20\" viewBox=\"0 0 152 108\" xmlns=\"http://www.w3.org/2000/svg\" aria-label=\"Mastercard\"><circle cx=\"54\" cy=\"54\" r=\"54\" fill=\"#EB001B\"/><circle cx=\"98\" cy=\"54\" r=\"54\" fill=\"#F79E1B\"/><path d=\"M76 20.6C86.7 28.6 93.5 41.5 93.5 56C93.5 70.5 86.7 83.4 76 91.4C65.3 83.4 58.5 70.5 58.5 56C58.5 41.5 65.3 28.6 76 20.6Z\" fill=\"#FF5F00\"/></svg></span></p></div>\n            <div class=\"rise d4\" style=\"display:flex;align-items:center;justify-content:space-between;gap:10px\"><p style=\"margin:0;display:block\"><b style=\"color:#3cf06a\">Криптовалюта</b><span>все страны · чем крупнее платёж, тем меньше комиссия</span></p><p class=\"pyic\" style=\"margin:0\"><svg width=\"62\" height=\"26\" viewBox=\"0 0 62 26\" xmlns=\"http://www.w3.org/2000/svg\" aria-label=\"USDT BTC ETH\"><g><circle cx=\"13\" cy=\"13\" r=\"13\" fill=\"#26A17B\"/><path fill=\"#fff\" d=\"M6.5 6.5H19.5V9.6H14.6V11.9C18.4 12.1 21 12.8 21 13.7C21 14.6 18.4 15.3 14.6 15.5V21H11.4V15.5C7.6 15.3 5 14.6 5 13.7C5 12.8 7.6 12.1 11.4 11.9V9.6H6.5Z\"/><ellipse cx=\"13\" cy=\"13.7\" rx=\"3.4\" ry=\".75\" fill=\"#26A17B\"/></g><circle cx=\"31\" cy=\"13\" r=\"14.2\" fill=\"#202127\"/><g transform=\"translate(18 0) scale(.40625)\"><path fill=\"#f7931a\" d=\"m63.033,39.744c-4.274,17.143-21.637,27.576-38.782,23.301-17.138-4.274-27.571-21.638-23.295-38.78 4.272-17.145 21.635-27.579 38.775-23.305 17.144,4.274 27.576,21.64 23.302,38.784z\"/><path fill=\"#fff\" d=\"m46.103,27.444c0.637-4.258-2.605-6.547-7.038-8.074l1.438-5.768-3.511-0.875-1.4,5.616c-0.923-0.23-1.871-0.447-2.813-0.662l1.41-5.653-3.509-0.875-1.439,5.766c-0.764-0.174-1.514-0.346-2.242-0.527l0.004-0.018-4.842-1.209-0.934,3.75s2.605,0.597 2.55,0.634c1.422,0.355 1.679,1.296 1.636,2.042l-1.638,6.571c0.098,0.025 0.225,0.061 0.365,0.117-0.117-0.029-0.242-0.061-0.371-0.092l-2.296,9.205c-0.174,0.432-0.615,1.08-1.609,0.834 0.035,0.051-2.552-0.637-2.552-0.637l-1.743,4.02 4.57,1.139c0.85,0.213 1.683,0.436 2.503,0.646l-1.453,5.834 3.507,0.875 1.439-5.772c0.958,0.26 1.888,0.5 2.798,0.726l-1.434,5.745 3.511,0.875 1.453-5.823c5.987,1.133 10.489,0.676 12.384-4.739 1.527-4.36-0.076-6.875-3.226-8.515 2.294-0.529 4.022-2.038 4.483-5.155zm-8.022,11.249c-1.085,4.36-8.426,2.003-10.806,1.412l1.928-7.729c2.38,0.594 10.011,1.77 8.878,6.317zm1.086-11.312c-0.99,3.966-7.1,1.951-9.082,1.457l1.748-7.01c1.982,0.494 8.365,1.416 7.334,5.553z\"/></g><circle cx=\"49\" cy=\"13\" r=\"14.2\" fill=\"#202127\"/><g transform=\"translate(36 0)\"><circle cx=\"13\" cy=\"13\" r=\"13\" fill=\"#627EEA\"/><path fill=\"#fff\" fill-opacity=\".95\" d=\"M13 4.5L19 13.3L13 16.6L7 13.3Z\"/><path fill=\"#fff\" fill-opacity=\".8\" d=\"M13 17.8L19 14.6L13 22L7 14.6Z\"/></g></svg></p></div>\n            <div class=\"rise d4\" style=\"display:flex;align-items:center;justify-content:space-between;gap:10px\"><p style=\"margin:0;display:block\"><b style=\"color:#3cf06a\">SeverPay</b><span>карты белорусских банков · для Беларуси</span></p><p class=\"pyic\" style=\"margin:0\"><svg width=\"54\" height=\"27\" viewBox=\"0 0 60 30\" xmlns=\"http://www.w3.org/2000/svg\" aria-label=\"Беларусь\"><defs><clipPath id=\"by-clip\"><rect width=\"60\" height=\"30\" rx=\"4\"/></clipPath></defs><g clip-path=\"url(#by-clip)\"><rect width=\"60\" height=\"20\" fill=\"#D22730\"/><rect y=\"20\" width=\"60\" height=\"10\" fill=\"#00973A\"/><rect width=\"7\" height=\"30\" fill=\"#fff\"/><path d=\"M3.5 0.5L6.4 3.5L3.5 6.5L.6 3.5Z\" fill=\"#D22730\"/><path d=\"M3.5 6.5L6.4 9.5L3.5 12.5L.6 9.5Z\" fill=\"#D22730\"/><path d=\"M3.5 12.5L6.4 15.5L3.5 18.5L.6 15.5Z\" fill=\"#D22730\"/><path d=\"M3.5 18.5L6.4 21.5L3.5 24.5L.6 21.5Z\" fill=\"#D22730\"/><path d=\"M3.5 24.5L6.4 27.5L3.5 30.5L.6 27.5Z\" fill=\"#D22730\"/></g></svg></p></div>\n        </div></div>"
      ],
      [
        "bg3",
        "<div class=\"k rise\">Новый заказ</div>\n        <h2 class=\"rise d1\">4 шага</h2>\n        <div class=\"grow\"><div class=\"tiles\" style=\"grid-template-columns:1fr;gap:8px\">\n            <div class=\"rise d1\"><b>1. Выберите услугу</b><span>на сайте или в личном кабинете</span></div>\n            <div class=\"rise d2\"><b>2. Корзина</b><span>проверьте заказ</span></div>\n            <div class=\"rise d3\"><b>3. Способ оплаты</b><span>отметьте внизу страницы</span></div>\n            <div class=\"rise d4\"><b>4. Оплатите</b><span>на странице платёжной системы</span></div>\n        </div></div>"
      ],
      [
        "bg2",
        "<div class=\"k rise\">Если что-то не так</div>\n        <h2 class=\"rise d1\">Оплата не прошла?</h2>\n        <p class=\"rise d2\">Смените способ оплаты, проверьте карту или создайте тикет в личном кабинете.</p>\n        <div class=\"grow\"><div class=\"big rise d3\">🔁</div></div>"
      ],
      [
        "bg4",
        "<div class=\"k rise\">Пополнение баланса</div>\n        <h2 class=\"rise d1\">Биллинг → Пополнить</h2>\n        <div class=\"grow\"><div class=\"tiles\" style=\"grid-template-columns:1fr;gap:8px\">\n            <div class=\"rise d1\"><b>От $10</b><span>минимальная сумма</span></div>\n            <div class=\"rise d2\"><b>До $1000</b><span>максимальный баланс</span></div>\n            <div class=\"rise d3\"><b>Любой способ</b><span>выберите в списке «Способ оплаты»</span></div>\n        </div></div>"
      ],
      [
        "bg1",
        "<div class=\"grow\"><div class=\"big rise\">✅</div></div>\n        <div class=\"k rise d1\">Всё просто</div>\n        <h2 class=\"rise d2\">Оплатите в личном кабинете</h2>\n        <div class=\"cta rise d4\">\n          <a class=\"p\" href=\"https://storage.googleapis.com/amnezia/my.host\" target=\"_blank\" rel=\"noreferrer\">Личный кабинет →</a>\n          <a class=\"s\" href=\"/payment.html\">📖 Читать статью</a>\n        </div>\n        <button class=\"replay\" type=\"button\" data-next-story>Следующая история →</button>"
      ]
    ]
  },
  {
    "id": "vloc",
    "title": "Виртуальные локации: IP другой страны",
    "who": "Виртуальные локации",
    "emoji": "🌍",
    "grad": "c3",
    "time": "0:40",
    "slides": [
      [
        "bg1",
        "<div class=\"grow\"><div class=\"big rise\">🌍</div></div>\n        <div class=\"k rise d1\">Amnezia Cloud Hosting</div>\n        <h2 class=\"rise d2\">Виртуальные локации</h2>\n        <p class=\"rise d3\">IP другой страны — на вашем сервере.</p>"
      ],
      [
        "bg2",
        "<div class=\"k rise\">Идея</div>\n        <h2 class=\"rise d1\">Сервер в Нидерландах, IP — из нужной страны</h2>\n        <p class=\"rise d2\">Быстрое и стабильное соединение остаётся, а сайты видят адрес выбранной страны.</p>\n        <div class=\"grow\"><div class=\"big rise d3\">🌐</div></div>"
      ],
      [
        "bg3",
        "<div class=\"k rise\">Локации</div>\n        <h2 class=\"rise d1\">6 локаций на выбор</h2>\n        <div class=\"grow\">\n          <div class=\"tiles\">\n            <div class=\"rise d1\"><b>США</b><span>Лос-Анджелес</span></div>\n            <div class=\"rise d2\"><b>США</b><span>Нью-Йорк</span></div>\n            <div class=\"rise d3\"><b>Финляндия</b><span></span></div>\n            <div class=\"rise d4\"><b>Швейцария</b><span></span></div>\n            <div class=\"rise d4\"><b>Польша</b><span></span></div>\n            <div class=\"rise d4\"><b>Эстония</b><span></span></div>\n          </div>\n        </div>"
      ],
      [
        "bg4",
        "<div class=\"k rise\">Для чего</div>\n        <h2 class=\"rise d1\">Одна услуга — разные задачи</h2>\n        <div class=\"grow\">\n          <div class=\"tiles\">\n            <div class=\"rise d1\"><b>Нейросети и разработка</b><span>постоянная геолокация без блокировок</span></div>\n            <div class=\"rise d2\"><b>Фриланс и верификация</b><span>меньше проблем с проверками аккаунта</span></div>\n            <div class=\"rise d3\"><b>Сервисы нужной страны</b><span>IP той страны, которая вам нужна</span></div>\n            <div class=\"rise d4\"><b>Проверка результата</b><span>в Amnezia CheckUp</span></div>\n          </div>\n        </div>"
      ],
      [
        "bg5",
        "<div class=\"k rise\">Уже есть сервер?</div>\n        <h2 class=\"rise d1\">Заменим на новый с&nbsp;IP нужной страны — 2,5&nbsp;$</h2>\n        <p class=\"rise d2\">Напишите в поддержку и укажите, IP-адрес какой страны вам нужен.</p>\n        <div class=\"grow\"><div class=\"big rise d3\">🔄</div></div>"
      ],
      [
        "bg1",
        "<div class=\"grow\"><div class=\"big rise\">⚡</div></div>\n        <div class=\"k rise d1\">Готово</div>\n        <h2 class=\"rise d2\">Выберите страну и подключайтесь</h2>\n        <p class=\"rise d3\" style=\"margin-bottom:18px\">Подробности, ограничения и правила — в статье.</p>\n        <div class=\"cta rise d4\">\n          <a class=\"p\" href=\"https://storage.googleapis.com/amnezia/host?m-path=/ru#tariffs\" target=\"_blank\" rel=\"noreferrer\">Заказать →</a>\n          <a class=\"s\" href=\"/virtual-location.html\">📖 Читать статью</a>\n        </div>\n        <button class=\"replay\" type=\"button\" data-next-story>Следующая история →</button>"
      ]
    ]
  },
  {
    "id": "cascade",
    "title": "Каскад: VPN без смены сервера",
    "who": "Каскад",
    "emoji": "🔀",
    "grad": "c1",
    "time": "0:50",
    "slides": [
      [
        "bg1",
        "<div class=\"grow\"><div class=\"big rise\">🔀</div></div>\n        <div class=\"k rise d1\">Amnezia Cloud Hosting</div>\n        <h2 class=\"rise d2\">Каскад за 30&nbsp;секунд</h2>\n        <p class=\"rise d3\">Что делать, если ваш сервер вдруг перестал открываться из вашего региона.</p>"
      ],
      [
        "bg2",
        "<div class=\"k rise\">Проблема</div>\n        <h2 class=\"rise d1\">IP сервера заблокировали</h2>\n        <p class=\"rise d2\">VPN перестаёт подключаться. Раньше выход был один — <b>новый сервер</b>: арендовать, заново ставить VPN и переносить всё.</p>\n        <div class=\"grow\">\n          <svg class=\"net rise d3\" viewBox=\"0 0 300 120\" aria-hidden=\"true\">\n            <path class=\"wire red\" d=\"M60 60 L240 60\"/>\n            <rect class=\"node\" x=\"6\" y=\"34\" width=\"62\" height=\"52\" rx=\"12\"/><text class=\"em\" x=\"37\" y=\"62\">📱</text><text x=\"37\" y=\"80\">Вы</text>\n            <rect class=\"node\" x=\"232\" y=\"34\" width=\"62\" height=\"52\" rx=\"12\"/><text class=\"em\" x=\"263\" y=\"62\">🖥</text><text x=\"263\" y=\"80\">Сервер</text>\n            <g class=\"xg\"><circle class=\"xc\" cx=\"150\" cy=\"60\" r=\"17\"/><path class=\"x\" d=\"M143 53 L157 67 M157 53 L143 67\"/></g>\n          </svg>\n        </div>"
      ],
      [
        "bg3",
        "<div class=\"k rise\">Решение</div>\n        <h2 class=\"rise d1\">Каскад даёт серверу новый адрес</h2>\n        <p class=\"rise d2\">Вы подключаетесь к Каскаду, он пересылает трафик на ваш сервер. В интернет вы выходите <b>как раньше — с IP сервера</b>.</p>\n        <div class=\"grow\">\n          <svg class=\"net rise d3\" viewBox=\"0 0 300 150\" aria-hidden=\"true\">\n            <path id=\"w1\" class=\"wire\" d=\"M40 110 C 70 110, 90 40, 150 40\"/>\n            <path id=\"w2\" class=\"wire\" d=\"M150 40 C 210 40, 230 110, 260 110\"/>\n            <rect class=\"node\" x=\"6\" y=\"86\" width=\"62\" height=\"50\" rx=\"12\"/><text class=\"em\" x=\"37\" y=\"113\">📱</text><text x=\"37\" y=\"129\">Вы</text>\n            <rect class=\"node g\" x=\"116\" y=\"14\" width=\"68\" height=\"52\" rx=\"12\"/><text class=\"em\" x=\"150\" y=\"42\">🔀</text><text x=\"150\" y=\"58\">Каскад</text>\n            <rect class=\"node\" x=\"232\" y=\"86\" width=\"62\" height=\"50\" rx=\"12\"/><text class=\"em\" x=\"263\" y=\"113\">🖥</text><text x=\"263\" y=\"129\">Сервер</text>\n            <circle class=\"pk\" r=\"4\"><animateMotion dur=\"1.6s\" repeatCount=\"indefinite\" path=\"M40 110 C 70 110, 90 40, 150 40 C 210 40, 230 110, 260 110\"/></circle>\n            <circle class=\"pk\" r=\"4\"><animateMotion dur=\"1.6s\" begin=\"0.8s\" repeatCount=\"indefinite\" path=\"M40 110 C 70 110, 90 40, 150 40 C 210 40, 230 110, 260 110\"/></circle>\n          </svg>\n        </div>\n        <p class=\"rise d4\" style=\"font-size:13px\">🔒 Каскад не видит ваш трафик — он только пересылает зашифрованные пакеты.</p>"
      ],
      [
        "bg4",
        "<div class=\"k rise\">Что вы получаете</div>\n        <h2 class=\"rise d1\">Сервер и данные остаются на месте</h2>\n        <div class=\"grow\">\n          <div class=\"tiles\">\n            <div class=\"rise d1\"><b>Сервер прежний</b><span>данные и протоколы на месте</span></div>\n            <div class=\"rise d2\"><b>2 новых адреса</b><span>для VPN и SSH, из разных подсетей</span></div>\n            <div class=\"rise d3\"><b>~10 минут</b><span>на настройку по инструкции</span></div>\n            <div class=\"rise d4\"><b>$2 в месяц</b><span>вместо нового сервера</span></div>\n          </div>\n        </div>"
      ],
      [
        "bg5",
        "<div class=\"steps rise\"><span class=\"on\">1</span><span class=\"on\">2</span><span>3</span><span>4</span></div>\n        <h2 class=\"rise d1\">Включите Каскад в личном кабинете</h2>\n        <p class=\"rise d2\">Укажите сервер, порт AmneziaWG из приложения и порт SSH — и дождитесь статуса <b>«Активен»</b>.</p>\n        <div class=\"grow\">\n          <div class=\"ui rise d3\">\n            <div class=\"ttl\"><span>Каскад · Управление</span><span class=\"flip\"><span class=\"st blue s1\"><i></i>Применяется</span><span class=\"st green s2\"><i></i>Активен</span></span></div>\n            <div class=\"fld\"><small>Сервер</small><b>192.0.2.147</b></div>\n            <div class=\"fld hl\"><small>UDP-порт (VPN) — из приложения</small><b>44212</b></div>\n            <div class=\"fld\"><small>TCP-порт (SSH)</small><b>22</b></div>\n          </div>\n        </div>"
      ],
      [
        "bg5",
        "<div class=\"steps rise\"><span class=\"on\">1</span><span class=\"on\">2</span><span class=\"on\">3</span><span>4</span></div>\n        <h2 class=\"rise d1\">Добавьте сервер через Каскад</h2>\n        <p class=\"rise d2\">В Amnezia VPN нажмите «+» и введите <b>адрес SSH Каскада</b> с портом из строки TCP.</p>\n        <div class=\"grow\">\n          <div class=\"ui rise d3\">\n            <div class=\"ttl\"><span>Amnezia VPN · Настроить ваш сервер</span></div>\n            <div class=\"fld hl\"><small>IP-адрес[:порт] сервера</small><b>203.0.113.89:38906</b></div>\n            <div class=\"fld\"><small>Имя пользователя SSH</small><b>root</b></div>\n            <div class=\"fld\"><small>Пароль</small><b>••••••••••</b></div>\n          </div>\n        </div>"
      ],
      [
        "bg5",
        "<div class=\"steps rise\"><span class=\"on\">1</span><span class=\"on\">2</span><span class=\"on\">3</span><span class=\"on\">4</span></div>\n        <h2 class=\"rise d1\">Укажите Каскад в AmneziaWG</h2>\n        <p class=\"rise d2\">В настройках сервера → AmneziaWG впишите <b>адрес VPN</b> и <b>порт UDP</b> Каскада. Сохраните и подключайтесь.</p>\n        <div class=\"grow\">\n          <div class=\"ui rise d3\">\n            <div class=\"ttl\"><span>AmneziaWG настройки сервера</span></div>\n            <div class=\"fld hl\"><small>Cascade endpoint</small><b>198.51.100.24</b></div>\n            <div class=\"fld hl\"><small>Cascade port</small><b>35495</b></div>\n          </div>\n        </div>\n        <p class=\"rise d4\" style=\"font-size:13px\">Тем, с кем делились доступом, выдайте подключения заново — уже через Каскад.</p>"
      ],
      [
        "bg1",
        "<div class=\"grow\"><div class=\"big rise\">⚡</div></div>\n        <div class=\"k rise d1\">Готово</div>\n        <h2 class=\"rise d2\">VPN снова работает — без смены сервера</h2>\n        <p class=\"rise d3\" style=\"margin-bottom:18px\">Подробная инструкция со скриншотами — в вики.</p>\n        <div class=\"cta rise d4\">\n          <a class=\"p\" href=\"https://storage.googleapis.com/amnezia/host?m-path=/ru/cascade\" target=\"_blank\" rel=\"noreferrer\">Подключить Каскад →</a>\n          <a class=\"s\" href=\"/cascade.html\">📖 Пошаговая инструкция</a>\n        </div>\n        <button class=\"replay\" type=\"button\" data-next-story>Следующая история →</button>"
      ]
    ]
  },
  {
    "id": "split",
    "title": "Банки и Госуслуги без VPN",
    "who": "Раздельное туннелирование",
    "emoji": "🚦",
    "grad": "c2",
    "time": "0:50",
    "slides": [
      [
        "bg2b",
        "<div class=\"grow\"><div class=\"big rise\">🚦</div></div>\n        <div class=\"k rise d1\">Раздельное туннелирование</div>\n        <h2 class=\"rise d2\">Банки и Госуслуги без VPN</h2>\n        <p class=\"rise d3\">Одна настройка — и российские сервисы работают как дома, а всё остальное идёт через VPN.</p>"
      ],
      [
        "bg2",
        "<div class=\"k rise\">Проблема</div>\n        <h2 class=\"rise d1\">Приложение банка видит VPN</h2>\n        <p class=\"rise d2\">С включённым VPN российские сервисы видят и записывают <b>IP вашего сервера</b>. Такой адрес уже не в безопасности — и рано или поздно его могут заблокировать.</p>\n        <div class=\"grow\">\n          <div class=\"ui bank rise d3\">\n            <div class=\"ttl\"><span>Банк Онлайн</span><span class=\"st red\"><i></i>VPN обнаружен</span></div>\n            <div class=\"warnbox\">Обнаружено подключение через VPN.<br><span class=\"ipline\">IP 203.0.113.89 зафиксирован</span></div>\n            <div class=\"line\" style=\"width:80%\"></div><div class=\"line\" style=\"width:55%\"></div>\n          </div>\n        </div>"
      ],
      [
        "bg3",
        "<div class=\"k rise\">Решение</div>\n        <h2 class=\"rise d1\">Трафик делится на два потока</h2>\n        <p class=\"rise d2\">Российские сайты и приложения — <b>напрямую</b> через провайдера. Всё остальное — <b>через VPN</b>.</p>\n        <div class=\"grow\">\n          <svg class=\"net rise d3\" viewBox=\"0 0 300 160\" aria-hidden=\"true\">\n            <path class=\"wire blue\" d=\"M70 80 C 120 80, 150 30, 220 30\"/>\n            <path class=\"wire\" d=\"M70 80 C 120 80, 150 130, 220 130\"/>\n            <rect class=\"node\" x=\"6\" y=\"54\" width=\"64\" height=\"52\" rx=\"12\"/><text class=\"em\" x=\"38\" y=\"82\">📱</text><text x=\"38\" y=\"98\">Вы</text>\n            <rect class=\"node b\" x=\"220\" y=\"6\" width=\"76\" height=\"48\" rx=\"12\"/><text class=\"em\" x=\"258\" y=\"30\">🏦</text><text x=\"258\" y=\"46\">напрямую</text>\n            <rect class=\"node g\" x=\"220\" y=\"106\" width=\"76\" height=\"48\" rx=\"12\"/><text class=\"em\" x=\"258\" y=\"130\">🔒</text><text x=\"258\" y=\"146\">через VPN</text>\n            <circle class=\"pk blue\" r=\"4\"><animateMotion dur=\"1.5s\" repeatCount=\"indefinite\" path=\"M70 80 C 120 80, 150 30, 220 30\"/></circle>\n            <circle class=\"pk\" r=\"4\"><animateMotion dur=\"1.5s\" begin=\"0.75s\" repeatCount=\"indefinite\" path=\"M70 80 C 120 80, 150 130, 220 130\"/></circle>\n          </svg>\n        </div>"
      ],
      [
        "bg4",
        "<div class=\"k rise\">Что вы получаете</div>\n        <h2 class=\"rise d1\">Удобно и безопаснее для сервера</h2>\n        <div class=\"grow\">\n          <div class=\"tiles\">\n            <div class=\"rise d1\"><b>Банки работают</b><span>без капч и блокировок входа</span></div>\n            <div class=\"rise d2\"><b>Сервер в тени</b><span>российские сервисы не видят его IP</span></div>\n            <div class=\"rise d3\"><b>Быстрее</b><span>местные сайты без крюка через другую страну</span></div>\n            <div class=\"rise d4\"><b>~5 минут</b><span>на настройку</span></div>\n          </div>\n        </div>"
      ],
      [
        "bg5",
        "<div class=\"steps rise\"><span class=\"on\">1</span><span>2</span><span>3</span></div>\n        <h2 class=\"rise d1\">Скачайте готовый список</h2>\n        <p class=\"rise d2\">Файл <b>amnezia.json</b> — 2000+ российских сервисов. Мы проверяем его сами: в нём нет общих зарубежных адресов.</p>\n        <div class=\"grow\">\n          <div class=\"ui rise d3\">\n            <div class=\"file\"><span class=\"fi\">📄</span><span><b>amnezia.json</b><small>2000+ доменов · рекомендуем</small></span><span class=\"dl\">⬇</span></div>\n            <div class=\"file dim\"><span class=\"fi\">📄</span><span><b>amnezia-ip-lite.json</b><small>~650 подсетей · для слабых устройств</small></span><span class=\"dl\">⬇</span></div>\n          </div>\n        </div>"
      ],
      [
        "bg5",
        "<div class=\"steps rise\"><span class=\"on\">1</span><span class=\"on\">2</span><span>3</span></div>\n        <h2 class=\"rise d1\">Выберите режим «Напрямую»</h2>\n        <p class=\"rise d2\">AmneziaVPN → <b>«Раздельное туннелирование»</b> → <b>«…сайтов»</b>. Режим — именно «Напрямую», не «Через VPN».</p>\n        <div class=\"grow\">\n          <div class=\"ui rise d3\">\n            <div class=\"ttl\"><span>Раздельное туннелирование сайтов</span></div>\n            <div class=\"radio on\"><i></i><span><b>Напрямую</b><small>Адреса из списка не должны открываться через VPN</small></span></div>\n            <div class=\"radio\"><i></i><span><b>Через VPN</b><small>Только адреса из списка — через VPN</small></span></div>\n          </div>\n        </div>"
      ],
      [
        "bg5",
        "<div class=\"steps rise\"><span class=\"on\">1</span><span class=\"on\">2</span><span class=\"on\">3</span></div>\n        <h2 class=\"rise d1\">Загрузите файл и включите</h2>\n        <p class=\"rise d2\">⋮ → <b>«Заменить список с сайтами»</b> → выберите файл → включите переключатель.</p>\n        <div class=\"grow\">\n          <div class=\"ui rise d3\">\n            <div class=\"ttl\"><span>Раздельное туннелирование сайтов</span><span class=\"tog\"><i></i></span></div>\n            <div class=\"fld\"><small>Сайты в списке</small><b>sberbank.ru · gosuslugi.ru · …</b></div>\n          </div>\n        </div>\n        <p class=\"rise d4\" style=\"font-size:13px\">На Android и Windows исключите заодно приложения банков — так надёжнее.</p>"
      ],
      [
        "bg1",
        "<div class=\"grow\"><div class=\"big rise\">✅</div></div>\n        <div class=\"k rise d1\">Как проверить</div>\n        <h2 class=\"rise d2\">yandex.ru/internet — домашний IP, ifconfig.me — IP сервера</h2>\n        <p class=\"rise d3\" style=\"margin-bottom:16px\">Значит, российские сервисы идут напрямую, а остальное — через VPN.</p>\n        <div class=\"cta rise d4\">\n          <a class=\"p\" href=\"/lists/amnezia.json\" download>⬇ Скачать amnezia.json</a>\n          <a class=\"s\" href=\"/split-tunneling.html\">📖 Пошаговая инструкция</a>\n        </div>\n        <button class=\"replay\" type=\"button\" data-next-story>Следующая история →</button>"
      ]
    ]
  },
  {
    "id": "mask",
    "title": "Своя маскировка за минуту",
    "who": "Своя маскировка",
    "emoji": "⚙️",
    "grad": "c3",
    "time": "0:50",
    "slides": [
      [
        "bg4b",
        "<div class=\"grow\"><div class=\"big rise\">⚙️</div></div>\n        <div class=\"k rise d1\">Генератор параметров</div>\n        <h2 class=\"rise d2\">Своя маскировка за минуту</h2>\n        <p class=\"rise d3\">Оригинальные параметры AmneziaWG — не такие, как у всех.</p>"
      ],
      [
        "bg2",
        "<div class=\"k rise\">Проблема</div>\n        <h2 class=\"rise d1\">Одинаковое выглядит подозрительно</h2>\n        <p class=\"rise d2\">При автоматической установке у тысяч пользователей получаются <b>одинаковые параметры</b> — для DPI это выглядит подозрительно. Поэтому генератор предлагает <b>оригинальную маскировку</b>.</p>\n        <div class=\"grow\">\n          <div class=\"clones rise d3\">\n            <div><span class=\"sv\">👤 пользователь 1</span><code>автоустановка</code></div>\n            <div><span class=\"sv\">👤 пользователь 2</span><code>автоустановка</code></div>\n            <div><span class=\"sv\">👤 пользователь 3</span><code>автоустановка</code></div>\n            <div class=\"mine\"><span class=\"sv\">🛡️ вы + генератор</span><code>оригинально</code></div>\n          </div>\n        </div>"
      ],
      [
        "bg3",
        "<div class=\"k rise\">Решение</div>\n        <h2 class=\"rise d1\">Генератор на вики</h2>\n        <p class=\"rise d2\">Подбирает уникальные Jc, S1–S4, H1–H4 и таймеры, сам проверяет все правила совместимости. <b>Всё считается в браузере</b> — ничего не отправляется.</p>\n        <div class=\"grow\">\n          <div class=\"ui term rise d3\">\n            <div>› профиль: Сбалансированный</div>\n            <div>› Jc 5 · Jmin 124 · Jmax 980</div>\n            <div>› S1 42 · S2 27 · S3 31 · S4 18</div>\n            <div>› проверка правил <span class=\"ok\">8/8 ✓</span></div>\n            <div><span class=\"ok\">✓ готово</span> <span class=\"cur\"></span></div>\n          </div>\n        </div>"
      ],
      [
        "bg5",
        "<div class=\"steps rise\"><span class=\"on\">1</span><span>2</span><span>3</span></div>\n        <h2 class=\"rise d1\">Выберите профиль</h2>\n        <p class=\"rise d2\">Сколько маскировки добавить. Большинству подходит <b>сбалансированный</b>.</p>\n        <div class=\"grow\">\n          <div class=\"profs rise d3\">\n            <div><span>🍃</span><b>Экономный</b><i class=\"m\"><em class=\"on\"></em><em></em><em></em></i></div>\n            <div class=\"on\"><span>⚖️</span><b>Сбалансированный</b><i class=\"m\"><em class=\"on\"></em><em class=\"on\"></em><em></em></i></div>\n            <div><span>🛡️</span><b>Усиленный</b><i class=\"m\"><em class=\"on\"></em><em class=\"on\"></em><em class=\"on\"></em></i></div>\n          </div>\n        </div>"
      ],
      [
        "bg5",
        "<div class=\"steps rise\"><span class=\"on\">1</span><span class=\"on\">2</span><span>3</span></div>\n        <h2 class=\"rise d1\">Перенесите значения в приложение</h2>\n        <p class=\"rise d2\">Поля идут в том же порядке, что в AmneziaVPN. Нажмите на поле — значение скопируется.</p>\n        <div class=\"grow\">\n          <div class=\"ui rise d3\">\n            <div class=\"ttl\"><span>AmneziaWG</span><span class=\"st green\"><i></i>уникально</span></div>\n            <div class=\"grid2\"><div class=\"fld hl\"><small>S1</small><b>42</b></div><div class=\"fld\"><small>S2</small><b>27</b></div><div class=\"fld\"><small>S3</small><b>31</b></div><div class=\"fld\"><small>S4</small><b>18</b></div></div>\n          </div>\n        </div>"
      ],
      [
        "bg5",
        "<div class=\"steps rise\"><span class=\"on\">1</span><span class=\"on\">2</span><span class=\"on\">3</span></div>\n        <h2 class=\"rise d1\">Сохраните и перевыдайте доступ</h2>\n        <p class=\"rise d2\">После сохранения старые подключения перестанут работать — выдайте новые себе и всем, с кем делились доступом.</p>\n        <div class=\"grow\"><div class=\"big rise d3\" style=\"font-size:64px\">🔁</div></div>"
      ],
      [
        "bg3",
        "<div class=\"k rise\">Автонастройка</div>\n        <h2 class=\"rise d1\">Конфигурация из коробки — в два нажатия</h2>\n        <p class=\"rise d2\">Вставьте свою конфигурацию, <b>выберите тип маскировки</b> и нажмите <b>«Сгенерировать»</b>. Генератор сам пересоберёт конфигурацию — ключи и адреса останутся прежними.</p>\n        <div class=\"grow\">\n          <div class=\"auto rise d3\">\n            <div class=\"af-file\"><span>📄</span><b>ваша_конфигурация.conf</b><em>вставлена</em></div>\n            <div class=\"af-row\"><span class=\"tapn t1\">1</span><div class=\"af-prof\"><i>🍃</i><i class=\"on\">⚖️</i><i>🛡️</i></div></div>\n            <div class=\"af-row\"><span class=\"tapn t2\">2</span><div class=\"af-btn\">▶ Сгенерировать</div></div>\n            <div class=\"af-done\">✓ готово — скопируйте новую конфигурацию</div>\n          </div>\n        </div>"
      ],
      [
        "bg1",
        "<div class=\"grow\"><div class=\"big rise\">🛡️</div></div>\n        <div class=\"k rise d1\">Готово</div>\n        <h2 class=\"rise d2\">Ваша маскировка не похожа ни на чью</h2>\n        <p class=\"rise d3\" style=\"margin-bottom:16px\">Всё считается прямо в браузере — ничего не отправляется.</p>\n        <div class=\"cta rise d4\">\n          <a class=\"p\" href=\"/awg-generator.html\">⚙️ Открыть генератор</a>\n        </div>\n        <button class=\"replay\" type=\"button\" data-next-story>Смотреть сначала ↻</button>"
      ]
    ]
  },
  {
    "id": "plans",
    "title": "Какой тариф выбрать",
    "who": "Какой тариф выбрать",
    "emoji": "☁️",
    "grad": "c4",
    "time": "0:50",
    "slides": [
      [
        "c4bg",
        "<div class=\"grow\"><div class=\"big rise\">☁️</div></div>\n        <div class=\"k rise d1\">Тарифы</div>\n        <h2 class=\"rise d2\">Какой тариф выбрать</h2>\n        <p class=\"rise d3\">Сколько человек потянет сервер под ваш VPN — и когда пора брать тариф побольше.</p>"
      ],
      [
        "c4bg",
        "<div class=\"k rise\">Главное правило</div>\n        <h2 class=\"rise d1\">Считаем людей, а не устройства</h2>\n        <p class=\"rise d2\">Один человек — это <b>2–3 устройства</b>, подключённых не все одновременно.</p>\n        <div class=\"grow\">\n          <div class=\"ppl rise d3\"><div class=\"pp\"><span>👤</span><i>📱</i><i>💻</i><i>🖥️</i></div><div class=\"eq\">= 1 человек</div></div>\n        </div>\n        <p class=\"rise d4\" style=\"font-size:13px\">Это рекомендация, а не ограничение: мы не считаем пользователей и ничего не блокируем.</p>"
      ],
      [
        "bg3",
        "<div class=\"k rise\">Протокол не важен</div>\n        <h2 class=\"rise d1\">AmneziaWG и XRay тянут одинаково</h2>\n        <p class=\"rise d2\">Количество человек от протокола не зависит. А если нужно <b>два протокола сразу</b> — основной и резервный — берите тариф от <b>Basic</b>.</p>\n        <div class=\"grow\">\n          <div class=\"proto2 rise d3\"><div><b>AmneziaWG</b><span>быстрый, UDP</span></div><em>=</em><div><b>XRay</b><span>маскировка под HTTPS</span></div></div>\n        </div>"
      ],
      [
        "c4bg",
        "<div class=\"steps rise\"><span class=\"on\">👤</span><span>👥</span><span>🏢</span></div>\n        <h2 class=\"rise d1\">Для себя и семьи</h2>\n        <div class=\"grow\">\n          <div class=\"plans rise d2\">\n            <div><span class=\"pn\">Start</span><span class=\"pu\">до 5 человек</span><span class=\"pp2\">5,25 $</span><small>Личный VPN · 1 ядро, 1 ГБ</small></div>\n            <div class=\"hl\"><span class=\"pn\">Basic</span><span class=\"pu\">до 8 человек</span><span class=\"pp2\">6,15 $</span><small>Семья · два протокола, панель 3X-UI</small></div>\n          </div>\n        </div>"
      ],
      [
        "c4bg",
        "<div class=\"steps rise\"><span class=\"on\">👤</span><span class=\"on\">👥</span><span>🏢</span></div>\n        <h2 class=\"rise d1\">Друзья, команда, офис</h2>\n        <div class=\"grow\">\n          <div class=\"plans rise d2\">\n            <div class=\"hl\"><span class=\"pn\">Advanced <em>популярный</em></span><span class=\"pu\">до 15 человек</span><span class=\"pp2\">9,45 $</span><small>2 ядра, канал 200 Мбит/с · видео без борьбы за скорость</small></div>\n            <div><span class=\"pn\">Pro</span><span class=\"pu\">до 25 человек</span><span class=\"pp2\">15,15 $</span><small>4 ядра · офис или сообщество</small></div>\n          </div>\n        </div>"
      ],
      [
        "c4bg",
        "<div class=\"steps rise\"><span class=\"on\">👤</span><span class=\"on\">👥</span><span class=\"on\">🏢</span></div>\n        <h2 class=\"rise d1\">Большие нагрузки</h2>\n        <div class=\"grow\">\n          <div class=\"plans mini rise d2\">\n            <div><span class=\"pn\">Pro Plus</span><span class=\"pu\">до 30</span><span class=\"pp2\">18,95 $</span></div>\n            <div><span class=\"pn\">Power</span><span class=\"pu\">до 50</span><span class=\"pp2\">30,35 $</span></div>\n            <div><span class=\"pn\">Max</span><span class=\"pu\">до 80</span><span class=\"pp2\">37,95 $</span></div>\n            <div><span class=\"pn\">Ultra</span><span class=\"pu\">120+</span><span class=\"pp2\">58,85 $</span></div>\n          </div>\n        </div>\n        <p class=\"rise d3\" style=\"font-size:13px\">Pro Plus — если рядом с VPN бот или сайт; Max — канал 1 Гбит/с для 4K и тяжёлого трафика.</p>"
      ],
      [
        "bg2",
        "<div class=\"k rise\">Когда пора выше</div>\n        <h2 class=\"rise d1\">Сервер не справляется, если…</h2>\n        <div class=\"grow\">\n          <div class=\"signs rise d2\">\n            <div>🌙 Вечером скорость заметно ниже, чем днём</div>\n            <div>📺 Видео буферизуется у нескольких человек сразу</div>\n            <div>🐢 Приложение и SSH отвечают с задержкой</div>\n          </div>\n        </div>\n        <p class=\"rise d3\" style=\"font-size:13px\">Не страшно: тариф меняется за пару минут, данные и IP сохраняются.</p>"
      ],
      [
        "c4bg",
        "<div class=\"grow\"><div class=\"big rise\">🧮</div></div>\n        <div class=\"k rise d1\">Подбор</div>\n        <h2 class=\"rise d2\">Подберите тариф за два шага</h2>\n        <p class=\"rise d3\" style=\"margin-bottom:16px\">Сколько человек и чем заняты в интернете — и сразу видно подходящий тариф.</p>\n        <div class=\"cta rise d4\">\n          <a class=\"p\" href=\"/choose-plan.html\">☁️ Подобрать тариф</a>\n        </div>\n        <button class=\"replay\" type=\"button\" data-next-story>Смотреть сначала ↻</button>"
      ]
    ]
  }
],
  en: [
  {
    "id": "ny",
    "title": "20% off plans from Pro to Ultra",
    "who": "Offer",
    "emoji": "🎄",
    "grad": "c3",
    "time": "0:20",
    "slides": [
      [
        "bg1",
        "<style>.nysn{position:absolute;inset:0;overflow:hidden;pointer-events:none;z-index:0}.nysn i{position:absolute;top:-24px;font-style:normal;color:#eaf8ff;opacity:.85;animation:nyfall linear infinite}@keyframes nyfall{0%{transform:translate(0,-20px) rotate(0)}50%{transform:translate(18px,45vh) rotate(180deg)}100%{transform:translate(-8px,105vh) rotate(360deg)}}@keyframes nybadge{0%,100%{transform:rotate(-8deg) scale(1)}50%{transform:rotate(-5deg) scale(1.06)}}.nybg{display:inline-flex;flex-direction:column;align-items:center;justify-content:center;width:150px;height:150px;border-radius:50%;background:radial-gradient(circle at 32% 24%,#ffe9a8,#ffd166 55%,#d9922b);color:#10202a;font-weight:800;box-shadow:0 12px 30px rgba(0,0,0,.4);animation:nybadge 2.6s ease-in-out infinite}.nybg b{font-size:48px;line-height:1}.nybg span{font-size:13px;letter-spacing:.12em;text-transform:uppercase}.nycode{display:inline-block;padding:12px 20px;border:2px dashed #ffd166;border-radius:16px;background:rgba(255,209,102,.12);color:#ffd166;font:800 26px ui-monospace,Menlo,monospace;letter-spacing:.05em}@media (prefers-reduced-motion:reduce){.nysn i,.nybg{animation:none}}</style><div class=\"nysn\" aria-hidden=\"true\"><i style=\"left:11%;font-size:10px;animation-duration:5s;animation-delay:-0s\">❄</i><i style=\"left:48%;font-size:15px;animation-duration:6s;animation-delay:-1.3s\">❄</i><i style=\"left:85%;font-size:20px;animation-duration:7s;animation-delay:-2.6s\">❄</i><i style=\"left:26%;font-size:13px;animation-duration:8s;animation-delay:-3.9000000000000004s\">❄</i><i style=\"left:63%;font-size:18px;animation-duration:9s;animation-delay:-5.2s\">❄</i><i style=\"left:4%;font-size:11px;animation-duration:10s;animation-delay:-0.5s\">❄</i><i style=\"left:41%;font-size:16px;animation-duration:5s;animation-delay:-1.8000000000000007s\">❄</i><i style=\"left:78%;font-size:21px;animation-duration:6s;animation-delay:-3.0999999999999996s\">❄</i><i style=\"left:19%;font-size:14px;animation-duration:7s;animation-delay:-4.4s\">❄</i><i style=\"left:56%;font-size:19px;animation-duration:8s;animation-delay:-5.700000000000001s\">❄</i><i style=\"left:93%;font-size:12px;animation-duration:9s;animation-delay:-1s\">❄</i><i style=\"left:34%;font-size:17px;animation-duration:10s;animation-delay:-2.3000000000000007s\">❄</i><i style=\"left:71%;font-size:10px;animation-duration:5s;animation-delay:-3.6000000000000014s\">❄</i><i style=\"left:12%;font-size:15px;animation-duration:6s;animation-delay:-4.900000000000002s\">❄</i><i style=\"left:49%;font-size:20px;animation-duration:7s;animation-delay:-0.1999999999999993s\">❄</i><i style=\"left:86%;font-size:13px;animation-duration:8s;animation-delay:-1.5s\">❄</i></div><div class=\"grow\"><div class=\"big rise\"><div class=\"nybg\"><b>−20%</b><span>off</span></div></div></div>\n        <div class=\"k rise d1\">🎄 New Year offer</div>\n        <h2 class=\"rise d2\">20% off plans from Pro to Ultra</h2>\n        <p class=\"rise d3\">The promo code works on five plans: Pro, Pro Plus, Power, Max and Ultra.</p>"
      ],
      [
        "bg4",
        "<style>.nysn{position:absolute;inset:0;overflow:hidden;pointer-events:none;z-index:0}.nysn i{position:absolute;top:-24px;font-style:normal;color:#eaf8ff;opacity:.85;animation:nyfall linear infinite}@keyframes nyfall{0%{transform:translate(0,-20px) rotate(0)}50%{transform:translate(18px,45vh) rotate(180deg)}100%{transform:translate(-8px,105vh) rotate(360deg)}}@keyframes nybadge{0%,100%{transform:rotate(-8deg) scale(1)}50%{transform:rotate(-5deg) scale(1.06)}}.nybg{display:inline-flex;flex-direction:column;align-items:center;justify-content:center;width:150px;height:150px;border-radius:50%;background:radial-gradient(circle at 32% 24%,#ffe9a8,#ffd166 55%,#d9922b);color:#10202a;font-weight:800;box-shadow:0 12px 30px rgba(0,0,0,.4);animation:nybadge 2.6s ease-in-out infinite}.nybg b{font-size:48px;line-height:1}.nybg span{font-size:13px;letter-spacing:.12em;text-transform:uppercase}.nycode{display:inline-block;padding:12px 20px;border:2px dashed #ffd166;border-radius:16px;background:rgba(255,209,102,.12);color:#ffd166;font:800 26px ui-monospace,Menlo,monospace;letter-spacing:.05em}@media (prefers-reduced-motion:reduce){.nysn i,.nybg{animation:none}}</style><div class=\"nysn\" aria-hidden=\"true\"><i style=\"left:11%;font-size:10px;animation-duration:5s;animation-delay:-0s\">❄</i><i style=\"left:48%;font-size:15px;animation-duration:6s;animation-delay:-1.3s\">❄</i><i style=\"left:85%;font-size:20px;animation-duration:7s;animation-delay:-2.6s\">❄</i><i style=\"left:26%;font-size:13px;animation-duration:8s;animation-delay:-3.9000000000000004s\">❄</i><i style=\"left:63%;font-size:18px;animation-duration:9s;animation-delay:-5.2s\">❄</i><i style=\"left:4%;font-size:11px;animation-duration:10s;animation-delay:-0.5s\">❄</i><i style=\"left:41%;font-size:16px;animation-duration:5s;animation-delay:-1.8000000000000007s\">❄</i><i style=\"left:78%;font-size:21px;animation-duration:6s;animation-delay:-3.0999999999999996s\">❄</i><i style=\"left:19%;font-size:14px;animation-duration:7s;animation-delay:-4.4s\">❄</i><i style=\"left:56%;font-size:19px;animation-duration:8s;animation-delay:-5.700000000000001s\">❄</i><i style=\"left:93%;font-size:12px;animation-duration:9s;animation-delay:-1s\">❄</i><i style=\"left:34%;font-size:17px;animation-duration:10s;animation-delay:-2.3000000000000007s\">❄</i><i style=\"left:71%;font-size:10px;animation-duration:5s;animation-delay:-3.6000000000000014s\">❄</i><i style=\"left:12%;font-size:15px;animation-duration:6s;animation-delay:-4.900000000000002s\">❄</i><i style=\"left:49%;font-size:20px;animation-duration:7s;animation-delay:-0.1999999999999993s\">❄</i><i style=\"left:86%;font-size:13px;animation-duration:8s;animation-delay:-1.5s\">❄</i></div><div class=\"k rise\">What is included</div>\n        <h2 class=\"rise d1\">Plans with 20% off</h2>\n        <div class=\"grow\"><div class=\"tiles\" style=\"grid-template-columns:1fr;gap:9px\">\n            <div class=\"rise d1\"><b>Pro — $12.76</b><span>4 vCPU · 4 GB · up to 25 people · was $15.95</span></div>\n            <div class=\"rise d2\"><b>Pro Plus — $15.96</b><span>4 vCPU · 8 GB · up to 30 people · was $19.95</span></div>\n            <div class=\"rise d3\"><b>Power — $25.56</b><span>8 vCPU · 8 GB · up to 50 people · was $31.95</span></div>\n            <div class=\"rise d4\"><b>Max — $31.96</b><span>8 vCPU · 16 GB · up to 80 people · was $39.95</span></div>\n            <div class=\"rise d4\"><b>Ultra — $49.56</b><span>16 vCPU · 32 GB · up to 120 people · was $61.95</span></div>\n        </div></div>\n        <p class=\"rise d4\" style=\"font-size:13px;opacity:.75;margin:10px 0 0\">Monthly price with the promo code</p>"
      ],
      [
        "bg1",
        "<style>.nysn{position:absolute;inset:0;overflow:hidden;pointer-events:none;z-index:0}.nysn i{position:absolute;top:-24px;font-style:normal;color:#eaf8ff;opacity:.85;animation:nyfall linear infinite}@keyframes nyfall{0%{transform:translate(0,-20px) rotate(0)}50%{transform:translate(18px,45vh) rotate(180deg)}100%{transform:translate(-8px,105vh) rotate(360deg)}}@keyframes nybadge{0%,100%{transform:rotate(-8deg) scale(1)}50%{transform:rotate(-5deg) scale(1.06)}}.nybg{display:inline-flex;flex-direction:column;align-items:center;justify-content:center;width:150px;height:150px;border-radius:50%;background:radial-gradient(circle at 32% 24%,#ffe9a8,#ffd166 55%,#d9922b);color:#10202a;font-weight:800;box-shadow:0 12px 30px rgba(0,0,0,.4);animation:nybadge 2.6s ease-in-out infinite}.nybg b{font-size:48px;line-height:1}.nybg span{font-size:13px;letter-spacing:.12em;text-transform:uppercase}.nycode{display:inline-block;padding:12px 20px;border:2px dashed #ffd166;border-radius:16px;background:rgba(255,209,102,.12);color:#ffd166;font:800 26px ui-monospace,Menlo,monospace;letter-spacing:.05em}@media (prefers-reduced-motion:reduce){.nysn i,.nybg{animation:none}}</style><div class=\"nysn\" aria-hidden=\"true\"><i style=\"left:11%;font-size:10px;animation-duration:5s;animation-delay:-0s\">❄</i><i style=\"left:48%;font-size:15px;animation-duration:6s;animation-delay:-1.3s\">❄</i><i style=\"left:85%;font-size:20px;animation-duration:7s;animation-delay:-2.6s\">❄</i><i style=\"left:26%;font-size:13px;animation-duration:8s;animation-delay:-3.9000000000000004s\">❄</i><i style=\"left:63%;font-size:18px;animation-duration:9s;animation-delay:-5.2s\">❄</i><i style=\"left:4%;font-size:11px;animation-duration:10s;animation-delay:-0.5s\">❄</i><i style=\"left:41%;font-size:16px;animation-duration:5s;animation-delay:-1.8000000000000007s\">❄</i><i style=\"left:78%;font-size:21px;animation-duration:6s;animation-delay:-3.0999999999999996s\">❄</i><i style=\"left:19%;font-size:14px;animation-duration:7s;animation-delay:-4.4s\">❄</i><i style=\"left:56%;font-size:19px;animation-duration:8s;animation-delay:-5.700000000000001s\">❄</i><i style=\"left:93%;font-size:12px;animation-duration:9s;animation-delay:-1s\">❄</i><i style=\"left:34%;font-size:17px;animation-duration:10s;animation-delay:-2.3000000000000007s\">❄</i><i style=\"left:71%;font-size:10px;animation-duration:5s;animation-delay:-3.6000000000000014s\">❄</i><i style=\"left:12%;font-size:15px;animation-duration:6s;animation-delay:-4.900000000000002s\">❄</i><i style=\"left:49%;font-size:20px;animation-duration:7s;animation-delay:-0.1999999999999993s\">❄</i><i style=\"left:86%;font-size:13px;animation-duration:8s;animation-delay:-1.5s\">❄</i></div><div class=\"k rise\">Promo code</div>\n        <h2 class=\"rise d1\">Enter it when ordering</h2>\n        <div class=\"grow\"><div class=\"big rise d2\"><span class=\"nycode\">HAPPYNEWCLOUD</span></div></div>\n        <p class=\"rise d3\">The discount applies to plans from Pro to Ultra.</p>"
      ],
      [
        "bg4",
        "<style>.nysn{position:absolute;inset:0;overflow:hidden;pointer-events:none;z-index:0}.nysn i{position:absolute;top:-24px;font-style:normal;color:#eaf8ff;opacity:.85;animation:nyfall linear infinite}@keyframes nyfall{0%{transform:translate(0,-20px) rotate(0)}50%{transform:translate(18px,45vh) rotate(180deg)}100%{transform:translate(-8px,105vh) rotate(360deg)}}@keyframes nybadge{0%,100%{transform:rotate(-8deg) scale(1)}50%{transform:rotate(-5deg) scale(1.06)}}.nybg{display:inline-flex;flex-direction:column;align-items:center;justify-content:center;width:150px;height:150px;border-radius:50%;background:radial-gradient(circle at 32% 24%,#ffe9a8,#ffd166 55%,#d9922b);color:#10202a;font-weight:800;box-shadow:0 12px 30px rgba(0,0,0,.4);animation:nybadge 2.6s ease-in-out infinite}.nybg b{font-size:48px;line-height:1}.nybg span{font-size:13px;letter-spacing:.12em;text-transform:uppercase}.nycode{display:inline-block;padding:12px 20px;border:2px dashed #ffd166;border-radius:16px;background:rgba(255,209,102,.12);color:#ffd166;font:800 26px ui-monospace,Menlo,monospace;letter-spacing:.05em}@media (prefers-reduced-motion:reduce){.nysn i,.nybg{animation:none}}</style><div class=\"nysn\" aria-hidden=\"true\"><i style=\"left:11%;font-size:10px;animation-duration:5s;animation-delay:-0s\">❄</i><i style=\"left:48%;font-size:15px;animation-duration:6s;animation-delay:-1.3s\">❄</i><i style=\"left:85%;font-size:20px;animation-duration:7s;animation-delay:-2.6s\">❄</i><i style=\"left:26%;font-size:13px;animation-duration:8s;animation-delay:-3.9000000000000004s\">❄</i><i style=\"left:63%;font-size:18px;animation-duration:9s;animation-delay:-5.2s\">❄</i><i style=\"left:4%;font-size:11px;animation-duration:10s;animation-delay:-0.5s\">❄</i><i style=\"left:41%;font-size:16px;animation-duration:5s;animation-delay:-1.8000000000000007s\">❄</i><i style=\"left:78%;font-size:21px;animation-duration:6s;animation-delay:-3.0999999999999996s\">❄</i><i style=\"left:19%;font-size:14px;animation-duration:7s;animation-delay:-4.4s\">❄</i><i style=\"left:56%;font-size:19px;animation-duration:8s;animation-delay:-5.700000000000001s\">❄</i><i style=\"left:93%;font-size:12px;animation-duration:9s;animation-delay:-1s\">❄</i><i style=\"left:34%;font-size:17px;animation-duration:10s;animation-delay:-2.3000000000000007s\">❄</i><i style=\"left:71%;font-size:10px;animation-duration:5s;animation-delay:-3.6000000000000014s\">❄</i><i style=\"left:12%;font-size:15px;animation-duration:6s;animation-delay:-4.900000000000002s\">❄</i><i style=\"left:49%;font-size:20px;animation-duration:7s;animation-delay:-0.1999999999999993s\">❄</i><i style=\"left:86%;font-size:13px;animation-duration:8s;animation-delay:-1.5s\">❄</i></div><div class=\"grow\"><div class=\"big rise\">🎁</div></div>\n        <div class=\"k rise d1\">Happy holidays!</div>\n        <h2 class=\"rise d2\">20% off plans from Pro to Ultra</h2>\n        <p class=\"rise d3\" style=\"margin-bottom:18px\">Pro · Pro Plus · Power · Max · Ultra. Promo code HAPPYNEWCLOUD.</p>\n        <div class=\"cta rise d4\">\n          <a class=\"p\" href=\"https://storage.googleapis.com/amnezia/host?m-path=/en#tariffs\" target=\"_blank\" rel=\"noreferrer\">View plans →</a>\n          <a class=\"s\" href=\"/en/choose-plan.html\">📖 Which plan to choose</a>\n        </div>\n        <button class=\"replay\" type=\"button\" data-next-story>Watch again</button>"
      ]
    ]
  },
  {
    "id": "claude",
    "title": "Claude Code and your own VPN on one server",
    "who": "Claude Code",
    "emoji": "🧠",
    "grad": "c1",
    "time": "1:00",
    "slides": [
      [
        "bg1",
        "<div class=\"grow\"><div class=\"big rise\">🧠</div></div>\n        <div class=\"k rise d1\">Amnezia Cloud Hosting</div>\n        <h2 class=\"rise d2\">Claude Code and your own VPN on one server</h2>\n        <p class=\"rise d3\">The AI agent works on your VPS even when your laptop is closed.</p>"
      ],
      [
        "bg2",
        "<div class=\"k rise\">Why not on a laptop</div>\n        <h2 class=\"rise d1\">Letting an agent near your files is scary</h2>\n        <p class=\"rise d2\">Claude Code runs real commands, so it matters where it works.</p>\n        <div class=\"grow\">\n          <div class=\"signs rise d3\">\n            <div>💻 Personal photos, documents and passwords are next to it</div>\n            <div>🔓 With administrator rights, one mistake breaks the whole system</div>\n            <div>🌍 On a PC an accidental IP change can trigger verification (KYC) or a ban from Anthropic</div>\n          </div>\n        </div>"
      ],
      [
        "bg3",
        "<div class=\"k rise\">The solution</div>\n        <h2 class=\"rise d1\">Move the agent to your own server</h2>\n        <div class=\"grow\">\n          <div class=\"tiles\">\n            <div class=\"rise d1\"><b>Works without you</b><span>close the laptop, the task keeps running on the server</span></div>\n            <div class=\"rise d2\"><b>Your VPN alongside</b><span>the same server, a separate key for each device</span></div>\n            <div class=\"rise d3\"><b>Cannot see your PC</b><span>the agent runs on the VPS, not on your computer</span></div>\n            <div class=\"rise d4\"><b>You hold the keys</b><span>you control the server and the keys</span></div>\n          </div>\n        </div>"
      ],
      [
        "c4bg",
        "<div class=\"k rise\">Plan</div>\n        <h2 class=\"rise d1\">You need 4 GB of memory or more</h2>\n        <div class=\"grow\">\n          <div class=\"plans rise d2\">\n            <div><span class=\"pn\">Advanced</span><span class=\"pu\">2 vCPU · 40 GB SSD</span><span class=\"pp2\">4 GB</span><small>The minimum for Claude Code: scripts, bots, small sites</small></div>\n            <div class=\"hl\"><span class=\"pn\">Pro Plus <em>recommended</em></span><span class=\"pu\">4 vCPU · 80 GB SSD</span><span class=\"pp2\">8 GB</span><small>Headroom for a database, tests and a VPN for a team</small></div>\n          </div>\n        </div>\n        <p class=\"rise d3\" style=\"font-size:13px\">Start and Basic are for a VPN only: they do not have enough memory for Claude Code.</p>"
      ],
      [
        "bg4",
        "<div class=\"k rise\">What to prepare</div>\n        <h2 class=\"rise d1\">Three things and about 20 minutes</h2>\n        <div class=\"grow\">\n          <div class=\"tiles\">\n            <div class=\"rise d1\"><b>A server with 4 GB+</b><span>Ubuntu, the Advanced plan or higher</span></div>\n            <div class=\"rise d2\"><b>Claude access</b><span>a paid subscription or Claude Console</span></div>\n            <div class=\"rise d3\"><b>A terminal and a browser</b><span>the browser is needed once, to sign in</span></div>\n            <div class=\"rise d4\"><b>No Linux skills needed</b><span>you can copy every command</span></div>\n          </div>\n        </div>"
      ],
      [
        "bg5",
        "<div class=\"steps rise\"><span class=\"on\">1</span><span class=\"on\">2</span><span>3</span><span>4</span><span>5</span></div>\n        <h2 class=\"rise d1\">Connect and create a user</h2>\n        <p class=\"rise d2\">The agent runs not as <b>root</b> but as a regular user, so a mistake will not break the server or the VPN.</p>\n        <div class=\"grow\">\n          <div class=\"ui term rise d3\"><div><span class=\"ok\">$</span> ssh root@SERVER_IP</div><div><span class=\"ok\">#</span> apt update &amp;&amp; apt upgrade -y</div><div><span class=\"ok\">#</span> adduser dev</div><div><span class=\"ok\">$</span> ssh dev@SERVER_IP<span class=\"cur\"></span></div></div>\n        </div>\n        <p class=\"rise d4\" style=\"font-size:13px\">Do not give this user sudo rights.</p>"
      ],
      [
        "bg5",
        "<div class=\"steps rise\"><span class=\"on\">1</span><span class=\"on\">2</span><span class=\"on\">3</span><span>4</span><span>5</span></div>\n        <h2 class=\"rise d1\">Install Claude Code and sign in</h2>\n        <p class=\"rise d2\">There is no browser on the server: open the sign-in link on your own computer and paste the code into the terminal.</p>\n        <div class=\"grow\">\n          <div class=\"ui term rise d3\"><div style=\"white-space:normal;word-break:break-all\"><span class=\"ok\">$</span> curl -fsSL https://claude.ai/install.sh | bash</div><div class=\"ok\">✔ Claude Code successfully installed!</div><div><span class=\"ok\">$</span> claude</div><div class=\"ok\">Login successful<span class=\"cur\"></span></div></div>\n        </div>"
      ],
      [
        "bg5",
        "<div class=\"steps rise\"><span class=\"on\">1</span><span class=\"on\">2</span><span class=\"on\">3</span><span class=\"on\">4</span><span>5</span></div>\n        <h2 class=\"rise d1\">Start your first project</h2>\n        <p class=\"rise d2\">Create a project folder, run <b>claude</b> and describe the task in plain words.</p>\n        <div class=\"grow\">\n          <div class=\"ui term rise d3\"><div style=\"white-space:normal;word-break:break-all\"><span class=\"ok\">$</span> mkdir -p ~/projects/hello &amp;&amp; cd ~/projects/hello</div><div><span class=\"ok\">$</span> git init</div><div><span class=\"ok\">$</span> claude</div><div style=\"white-space:normal\"><span class=\"ok\">&gt;</span> Write a bash script that shows free disk space and memory load. Run it and show the result<span class=\"cur\"></span></div></div>\n        </div>"
      ],
      [
        "bg5",
        "<div class=\"steps rise\"><span class=\"on\">1</span><span class=\"on\">2</span><span class=\"on\">3</span><span class=\"on\">4</span><span class=\"on\">5</span></div>\n        <h2 class=\"rise d1\">Leave the agent working without you</h2>\n        <p class=\"rise d2\">If you close the terminal, Claude stops. Run it inside <b>tmux</b>.</p>\n        <div class=\"grow\">\n          <div class=\"ui term rise d3\"><div><span class=\"ok\">$</span> tmux new -s claude</div><div><span class=\"ok\">$</span> claude</div><div># Ctrl + B, then D: you can close the terminal</div><div><span class=\"ok\">$</span> tmux attach -t claude<span class=\"cur\"></span></div></div>\n        </div>\n        <p class=\"rise d4\" style=\"font-size:13px\">You can get back to the task from any computer.</p>"
      ],
      [
        "bg1",
        "<div class=\"grow\"><div class=\"big rise\">🧠</div></div>\n        <div class=\"k rise d1\">Done</div>\n        <h2 class=\"rise d2\">The agent and your VPN on one server</h2>\n        <p class=\"rise d3\" style=\"margin-bottom:18px\">The VPN goes onto the same server with the AmneziaVPN app, no command line needed. All commands and screenshots are in the article.</p>\n        <div class=\"cta rise d4\">\n          <a class=\"p\" href=\"/en/claude-code.html\">📖 Read the guide</a>\n          <a class=\"s\" href=\"https://storage.googleapis.com/amnezia/host?m-path=/en#tariffs\" target=\"_blank\" rel=\"noreferrer\">Choose a plan →</a>\n        </div>\n        <button class=\"replay\" type=\"button\" data-next-story>Next story →</button>"
      ]
    ]
  },
  {
    "id": "pay",
    "title": "How to pay for hosting",
    "who": "Payment",
    "emoji": "💳",
    "grad": "c2",
    "time": "0:30",
    "slides": [
      [
        "bg1",
        "<div class=\"grow\"><div class=\"big rise\">💳</div></div>\n        <div class=\"k rise d1\">Amnezia Cloud Hosting</div>\n        <h2 class=\"rise d2\">How to pay for hosting</h2>\n        <p class=\"rise d3\">Pay in your client area — several methods to choose from.</p>"
      ],
      [
        "bg4",
        "<div class=\"k rise\">Payment methods</div>\n        <h2 class=\"rise d1\">Pick what suits you</h2>\n        <style>.pyic{flex:none;display:flex;align-items:center;justify-content:center;min-width:84px;padding:6px 10px;border-radius:10px;background:rgba(255,255,255,.92)}.pyic svg,.pyic img{height:24px!important;width:auto!important;max-width:84px}</style><div class=\"grow\"><div class=\"tiles\" style=\"grid-template-columns:1fr;gap:8px\">\n            <div class=\"rise d1\" style=\"display:flex;align-items:center;justify-content:space-between;gap:10px\"><p style=\"margin:0;display:block\"><b style=\"color:#3cf06a\">SBP</b><span>for residents of Russia</span></p><p class=\"pyic\" style=\"margin:0\"><img src=\"/img/payment-sbp.png\" alt=\"СБП\" height=\"44\" style=\"height:44px;width:auto\"></p></div>\n            <div class=\"rise d2\" style=\"display:flex;align-items:center;justify-content:space-between;gap:10px\"><p style=\"margin:0;display:block\"><b style=\"color:#3cf06a\">SberPay</b><span>for residents of Russia</span></p><p class=\"pyic\" style=\"margin:0\"><svg width=\"62\" height=\"31\" viewBox=\"0 0 57 29\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M0 14.3C0 6.39999 6.4 0 14.2 0H42.7C50.6 0 56.9 6.39999 56.9 14.3C56.9 22.2 50.5 28.5 42.7 28.5H14.3C6.4 28.6 0 22.2 0 14.3Z\" fill=\"url(#sber-a)\"/><path d=\"M0 14.3C0 6.39999 6.4 0 14.2 0H42.7C50.6 0 56.9 6.39999 56.9 14.3C56.9 22.2 50.5 28.5 42.7 28.5H14.3C6.4 28.6 0 22.2 0 14.3Z\" fill=\"black\" fill-opacity=\"0.04\"/><path d=\"M28.4 15.9002V19.2002H26.5V8.7002H30C33.3 8.7002 34.7 9.9002 34.7 12.2002C34.7 14.6002 33.1 15.9002 30 15.9002H28.4ZM28.4 10.4002V14.2002H30.2C31.9 14.2002 32.8 13.6002 32.8 12.2002C32.8 10.9002 32 10.4002 30.2 10.4002H28.4Z\" fill=\"white\"/><path d=\"M35.7002 12.2C36.2002 11.8 37.1002 11.5 38.4002 11.5C40.6002 11.5 41.7002 12.2 41.7002 14.2V19.1H40.1001V17.8C39.7001 18.7 38.8001 19.3 37.6001 19.3C36.1001 19.3 35.2002 18.4 35.2002 17C35.2002 15.3 36.4001 14.8 38.3001 14.8H40.0002V14.5C40.0002 13.4 39.5002 13.1 38.5002 13.1C37.1002 13.1 36.3001 13.6 35.8001 14.4L35.7002 12.2ZM39.9002 16.5V15.9H38.4002C37.4002 15.9 36.9002 16.1 36.9002 16.8C36.9002 17.4 37.3001 17.7 38.1001 17.7C39.3001 17.7 39.8002 17 39.9002 16.5Z\" fill=\"white\"/><path d=\"M42.5 11.6006H44.4L46.4 16.7006L48.1 11.6006H49.9L46.9 19.8006C46.2 21.6006 45.6 22.0006 44.6 22.0006C44.1 22.0006 43.6 21.9006 43.4 21.7006V20.1006C43.6 20.3006 44 20.5006 44.3 20.5006C44.8 20.5006 45.2 20.1006 45.5 19.1006L42.5 11.6006Z\" fill=\"white\"/><path d=\"M11.2002 12.2V14.5L14.2002 16.4L21.5002 11.1C21.2002 10.5 20.9002 10 20.5002 9.5L14.2002 14.1L11.2002 12.2Z\" fill=\"white\"/><path d=\"M20.3994 14.1004V14.3004C20.3994 15.7004 19.8994 17.0004 19.0994 18.1004C18.2994 19.2004 17.0994 19.9004 15.6994 20.3004C14.3994 20.6004 12.9994 20.5004 11.6994 19.9004C10.3994 19.3004 9.39941 18.4004 8.79941 17.2004C8.19941 16.0004 7.89941 14.6004 8.19941 13.2004C8.39941 11.8004 9.09941 10.6004 10.1994 9.70038C11.1994 8.80038 12.4994 8.20038 13.8994 8.20038C15.2994 8.10038 16.5994 8.50038 17.7994 9.30038L19.3994 8.20038C17.9994 7.10038 16.1994 6.40039 14.3994 6.40039C12.5994 6.40039 10.7994 7.00038 9.39941 8.10039C7.99941 9.20039 6.99941 10.8004 6.59941 12.6004C6.19941 14.4004 6.39941 16.2004 7.19941 17.8004C7.99941 19.4004 9.29941 20.8004 10.8994 21.5004C12.4994 22.3004 14.3994 22.5004 16.0994 22.1004C17.8994 21.7004 19.3994 20.7004 20.5994 19.3004C21.6994 17.9004 22.2994 16.1004 22.2994 14.3004C22.2994 13.8004 22.2994 13.3004 22.1994 12.9004L20.3994 14.1004Z\" fill=\"white\"/><defs><linearGradient id=\"sber-a\" x1=\"12.2938\" y1=\"32.6195\" x2=\"44.3294\" y2=\"-3.66183\" gradientUnits=\"userSpaceOnUse\"><stop stop-color=\"#C7E701\"/><stop offset=\"0.2424\" stop-color=\"#0ADA01\"/><stop offset=\"0.4393\" stop-color=\"#21DE58\"/><stop offset=\"0.6317\" stop-color=\"#3EE3A9\"/><stop offset=\"0.8075\" stop-color=\"#37DABE\"/><stop offset=\"1\" stop-color=\"#15CAE0\"/></linearGradient></defs></svg></p></div>\n            <div class=\"rise d3\" style=\"display:flex;align-items:center;justify-content:space-between;gap:10px\"><p style=\"margin:0;display:block\"><b style=\"color:#3cf06a\">Russian cards</b><span>Visa, Mastercard, MIR</span></p><p class=\"pyic\" style=\"margin:0\"><img src=\"/img/payment-mir.png\" alt=\"МИР\" width=\"60\" style=\"width:60px;height:auto\"></p></div>\n            <div class=\"rise d4\" style=\"display:flex;align-items:center;justify-content:space-between;gap:10px\"><p style=\"margin:0;display:block\"><b style=\"color:#3cf06a\">International cards</b><span>Visa, Mastercard, Amex · all countries</span></p><p class=\"pyic\" style=\"margin:0;background:#1a1f71\"><span style=\"display:flex;align-items:center;gap:5px;white-space:nowrap\"><svg width=\"34\" height=\"11\" viewBox=\"0 8.12 24 7.75\" xmlns=\"http://www.w3.org/2000/svg\" aria-label=\"Visa\"><path fill=\"#fff\" d=\"M9.112 8.262L5.97 15.758H3.92L2.374 9.775c-.094-.368-.175-.503-.461-.658C1.447 8.864.677 8.627 0 8.479l.046-.217h3.3a.904.904 0 01.894.764l.817 4.338 2.018-5.102zm8.033 5.049c.008-1.979-2.736-2.088-2.717-2.972.006-.269.262-.555.822-.628a3.66 3.66 0 011.913.336l.34-1.59a5.207 5.207 0 00-1.814-.333c-1.917 0-3.266 1.02-3.278 2.479-.012 1.079.963 1.68 1.698 2.04.756.367 1.01.603 1.006.931-.005.504-.602.725-1.16.734-.975.015-1.54-.263-1.992-.473l-.351 1.642c.453.208 1.289.39 2.156.398 2.037 0 3.37-1.006 3.377-2.564m5.061 2.447H24l-1.565-7.496h-1.656a.883.883 0 00-.826.55l-2.909 6.946h2.036l.405-1.12h2.488zm-2.163-2.656l1.02-2.815.588 2.815zm-8.16-4.84l-1.603 7.496H8.34l1.605-7.496z\"/></svg><svg width=\"28\" height=\"20\" viewBox=\"0 0 152 108\" xmlns=\"http://www.w3.org/2000/svg\" aria-label=\"Mastercard\"><circle cx=\"54\" cy=\"54\" r=\"54\" fill=\"#EB001B\"/><circle cx=\"98\" cy=\"54\" r=\"54\" fill=\"#F79E1B\"/><path d=\"M76 20.6C86.7 28.6 93.5 41.5 93.5 56C93.5 70.5 86.7 83.4 76 91.4C65.3 83.4 58.5 70.5 58.5 56C58.5 41.5 65.3 28.6 76 20.6Z\" fill=\"#FF5F00\"/></svg></span></p></div>\n            <div class=\"rise d4\" style=\"display:flex;align-items:center;justify-content:space-between;gap:10px\"><p style=\"margin:0;display:block\"><b style=\"color:#3cf06a\">Cryptocurrency</b><span>all countries · larger payments have lower fees</span></p><p class=\"pyic\" style=\"margin:0\"><svg width=\"62\" height=\"26\" viewBox=\"0 0 62 26\" xmlns=\"http://www.w3.org/2000/svg\" aria-label=\"USDT BTC ETH\"><g><circle cx=\"13\" cy=\"13\" r=\"13\" fill=\"#26A17B\"/><path fill=\"#fff\" d=\"M6.5 6.5H19.5V9.6H14.6V11.9C18.4 12.1 21 12.8 21 13.7C21 14.6 18.4 15.3 14.6 15.5V21H11.4V15.5C7.6 15.3 5 14.6 5 13.7C5 12.8 7.6 12.1 11.4 11.9V9.6H6.5Z\"/><ellipse cx=\"13\" cy=\"13.7\" rx=\"3.4\" ry=\".75\" fill=\"#26A17B\"/></g><circle cx=\"31\" cy=\"13\" r=\"14.2\" fill=\"#202127\"/><g transform=\"translate(18 0) scale(.40625)\"><path fill=\"#f7931a\" d=\"m63.033,39.744c-4.274,17.143-21.637,27.576-38.782,23.301-17.138-4.274-27.571-21.638-23.295-38.78 4.272-17.145 21.635-27.579 38.775-23.305 17.144,4.274 27.576,21.64 23.302,38.784z\"/><path fill=\"#fff\" d=\"m46.103,27.444c0.637-4.258-2.605-6.547-7.038-8.074l1.438-5.768-3.511-0.875-1.4,5.616c-0.923-0.23-1.871-0.447-2.813-0.662l1.41-5.653-3.509-0.875-1.439,5.766c-0.764-0.174-1.514-0.346-2.242-0.527l0.004-0.018-4.842-1.209-0.934,3.75s2.605,0.597 2.55,0.634c1.422,0.355 1.679,1.296 1.636,2.042l-1.638,6.571c0.098,0.025 0.225,0.061 0.365,0.117-0.117-0.029-0.242-0.061-0.371-0.092l-2.296,9.205c-0.174,0.432-0.615,1.08-1.609,0.834 0.035,0.051-2.552-0.637-2.552-0.637l-1.743,4.02 4.57,1.139c0.85,0.213 1.683,0.436 2.503,0.646l-1.453,5.834 3.507,0.875 1.439-5.772c0.958,0.26 1.888,0.5 2.798,0.726l-1.434,5.745 3.511,0.875 1.453-5.823c5.987,1.133 10.489,0.676 12.384-4.739 1.527-4.36-0.076-6.875-3.226-8.515 2.294-0.529 4.022-2.038 4.483-5.155zm-8.022,11.249c-1.085,4.36-8.426,2.003-10.806,1.412l1.928-7.729c2.38,0.594 10.011,1.77 8.878,6.317zm1.086-11.312c-0.99,3.966-7.1,1.951-9.082,1.457l1.748-7.01c1.982,0.494 8.365,1.416 7.334,5.553z\"/></g><circle cx=\"49\" cy=\"13\" r=\"14.2\" fill=\"#202127\"/><g transform=\"translate(36 0)\"><circle cx=\"13\" cy=\"13\" r=\"13\" fill=\"#627EEA\"/><path fill=\"#fff\" fill-opacity=\".95\" d=\"M13 4.5L19 13.3L13 16.6L7 13.3Z\"/><path fill=\"#fff\" fill-opacity=\".8\" d=\"M13 17.8L19 14.6L13 22L7 14.6Z\"/></g></svg></p></div>\n            <div class=\"rise d4\" style=\"display:flex;align-items:center;justify-content:space-between;gap:10px\"><p style=\"margin:0;display:block\"><b style=\"color:#3cf06a\">SeverPay</b><span>Belarusian bank cards · for Belarus</span></p><p class=\"pyic\" style=\"margin:0\"><svg width=\"54\" height=\"27\" viewBox=\"0 0 60 30\" xmlns=\"http://www.w3.org/2000/svg\" aria-label=\"Беларусь\"><defs><clipPath id=\"by-clip\"><rect width=\"60\" height=\"30\" rx=\"4\"/></clipPath></defs><g clip-path=\"url(#by-clip)\"><rect width=\"60\" height=\"20\" fill=\"#D22730\"/><rect y=\"20\" width=\"60\" height=\"10\" fill=\"#00973A\"/><rect width=\"7\" height=\"30\" fill=\"#fff\"/><path d=\"M3.5 0.5L6.4 3.5L3.5 6.5L.6 3.5Z\" fill=\"#D22730\"/><path d=\"M3.5 6.5L6.4 9.5L3.5 12.5L.6 9.5Z\" fill=\"#D22730\"/><path d=\"M3.5 12.5L6.4 15.5L3.5 18.5L.6 15.5Z\" fill=\"#D22730\"/><path d=\"M3.5 18.5L6.4 21.5L3.5 24.5L.6 21.5Z\" fill=\"#D22730\"/><path d=\"M3.5 24.5L6.4 27.5L3.5 30.5L.6 27.5Z\" fill=\"#D22730\"/></g></svg></p></div>\n        </div></div>"
      ],
      [
        "bg3",
        "<div class=\"k rise\">New order</div>\n        <h2 class=\"rise d1\">4 steps</h2>\n        <div class=\"grow\"><div class=\"tiles\" style=\"grid-template-columns:1fr;gap:8px\">\n            <div class=\"rise d1\"><b>1. Choose a service</b><span>on the site or in your client area</span></div>\n            <div class=\"rise d2\"><b>2. Cart</b><span>check your order</span></div>\n            <div class=\"rise d3\"><b>3. Payment method</b><span>tick it at the bottom of the page</span></div>\n            <div class=\"rise d4\"><b>4. Pay</b><span>on the payment system page</span></div>\n        </div></div>"
      ],
      [
        "bg2",
        "<div class=\"k rise\">If something goes wrong</div>\n        <h2 class=\"rise d1\">Payment failed?</h2>\n        <p class=\"rise d2\">Switch to another payment method, check your card or open a ticket in your client area.</p>\n        <div class=\"grow\"><div class=\"big rise d3\">🔁</div></div>"
      ],
      [
        "bg4",
        "<div class=\"k rise\">Top up your balance</div>\n        <h2 class=\"rise d1\">Billing → Add funds</h2>\n        <div class=\"grow\"><div class=\"tiles\" style=\"grid-template-columns:1fr;gap:8px\">\n            <div class=\"rise d1\"><b>From $10</b><span>minimum amount</span></div>\n            <div class=\"rise d2\"><b>Up to $1000</b><span>maximum balance</span></div>\n            <div class=\"rise d3\"><b>Any method</b><span>choose it in the «Payment method» list</span></div>\n        </div></div>"
      ],
      [
        "bg1",
        "<div class=\"grow\"><div class=\"big rise\">✅</div></div>\n        <div class=\"k rise d1\">Simple</div>\n        <h2 class=\"rise d2\">Pay in your client area</h2>\n        <div class=\"cta rise d4\">\n          <a class=\"p\" href=\"https://storage.googleapis.com/amnezia/my.host\" target=\"_blank\" rel=\"noreferrer\">Client area →</a>\n          <a class=\"s\" href=\"/en/payment.html\">📖 Read the article</a>\n        </div>\n        <button class=\"replay\" type=\"button\" data-next-story>Next story →</button>"
      ]
    ]
  },
  {
    "id": "vloc",
    "title": "Virtual locations: an IP from another country",
    "who": "Virtual locations",
    "emoji": "🌍",
    "grad": "c3",
    "time": "0:40",
    "slides": [
      [
        "bg1",
        "<div class=\"grow\"><div class=\"big rise\">🌍</div></div>\n        <div class=\"k rise d1\">Amnezia Cloud Hosting</div>\n        <h2 class=\"rise d2\">Virtual locations</h2>\n        <p class=\"rise d3\">An IP from another country — on your server.</p>"
      ],
      [
        "bg2",
        "<div class=\"k rise\">The idea</div>\n        <h2 class=\"rise d1\">Server in the Netherlands, IP from the country you need</h2>\n        <p class=\"rise d2\">You keep a fast, stable connection, and websites see the address of the country you chose.</p>\n        <div class=\"grow\"><div class=\"big rise d3\">🌐</div></div>"
      ],
      [
        "bg3",
        "<div class=\"k rise\">Locations</div>\n        <h2 class=\"rise d1\">6 locations to choose from</h2>\n        <div class=\"grow\">\n          <div class=\"tiles\">\n            <div class=\"rise d1\"><b>USA</b><span>Los Angeles</span></div>\n            <div class=\"rise d2\"><b>USA</b><span>New York</span></div>\n            <div class=\"rise d3\"><b>Finland</b><span></span></div>\n            <div class=\"rise d4\"><b>Switzerland</b><span></span></div>\n            <div class=\"rise d4\"><b>Poland</b><span></span></div>\n            <div class=\"rise d4\"><b>Estonia</b><span></span></div>\n          </div>\n        </div>"
      ],
      [
        "bg4",
        "<div class=\"k rise\">What for</div>\n        <h2 class=\"rise d1\">One service — different tasks</h2>\n        <div class=\"grow\">\n          <div class=\"tiles\">\n            <div class=\"rise d1\"><b>AI and development</b><span>a constant location, fewer blocks</span></div>\n            <div class=\"rise d2\"><b>Freelance and verification</b><span>fewer problems with account checks</span></div>\n            <div class=\"rise d3\"><b>Services of the right country</b><span>the IP of the country you need</span></div>\n            <div class=\"rise d4\"><b>Check the result</b><span>in Amnezia CheckUp</span></div>\n          </div>\n        </div>"
      ],
      [
        "bg5",
        "<div class=\"k rise\">Already have a server?</div>\n        <h2 class=\"rise d1\">We will replace it with a new one with an&nbsp;IP of the right country — $2.5</h2>\n        <p class=\"rise d2\">Write to support and say which country's IP address you need.</p>\n        <div class=\"grow\"><div class=\"big rise d3\">🔄</div></div>"
      ],
      [
        "bg1",
        "<div class=\"grow\"><div class=\"big rise\">⚡</div></div>\n        <div class=\"k rise d1\">Done</div>\n        <h2 class=\"rise d2\">Pick a country and connect</h2>\n        <p class=\"rise d3\" style=\"margin-bottom:18px\">Details, limits and rules are in the article.</p>\n        <div class=\"cta rise d4\">\n          <a class=\"p\" href=\"https://storage.googleapis.com/amnezia/host?m-path=/en#tariffs\" target=\"_blank\" rel=\"noreferrer\">Order →</a>\n          <a class=\"s\" href=\"/en/virtual-location.html\">📖 Read the article</a>\n        </div>\n        <button class=\"replay\" type=\"button\" data-next-story>Next story →</button>"
      ]
    ]
  },
    {
      "id": "cascade",
      "title": "Cascade: VPN without changing your server",
      "who": "Cascade",
      "emoji": "🔀",
      "grad": "c1",
      "time": "0:50",
      "slides": [
        [
          "bg1",
          "<div class=\"grow\"><div class=\"big rise\">🔀</div></div>\n        <div class=\"k rise d1\">Amnezia Cloud Hosting</div>\n        <h2 class=\"rise d2\">Cascade in 30&nbsp;seconds</h2>\n        <p class=\"rise d3\">What to do if your server suddenly stops opening from your region.</p>"
        ],
        [
          "bg2",
          "<div class=\"k rise\">The problem</div>\n        <h2 class=\"rise d1\">The server’s IP got blocked</h2>\n        <p class=\"rise d2\">The VPN stops connecting. There used to be only one way out — <b>a new server</b>: rent it, set up the VPN again and move everything over.</p>\n        <div class=\"grow\">\n          <svg class=\"net rise d3\" viewBox=\"0 0 300 120\" aria-hidden=\"true\">\n            <path class=\"wire red\" d=\"M60 60 L240 60\"/>\n            <rect class=\"node\" x=\"6\" y=\"34\" width=\"62\" height=\"52\" rx=\"12\"/><text class=\"em\" x=\"37\" y=\"62\">📱</text><text x=\"37\" y=\"80\">You</text>\n            <rect class=\"node\" x=\"232\" y=\"34\" width=\"62\" height=\"52\" rx=\"12\"/><text class=\"em\" x=\"263\" y=\"62\">🖥</text><text x=\"263\" y=\"80\">Server</text>\n            <g class=\"xg\"><circle class=\"xc\" cx=\"150\" cy=\"60\" r=\"17\"/><path class=\"x\" d=\"M143 53 L157 67 M157 53 L143 67\"/></g>\n          </svg>\n        </div>"
        ],
        [
          "bg3",
          "<div class=\"k rise\">The solution</div>\n        <h2 class=\"rise d1\">Cascade gives your server a new address</h2>\n        <p class=\"rise d2\">You connect to Cascade, and it forwards the traffic to your server. You reach the internet <b>as before — from the server’s IP</b>.</p>\n        <div class=\"grow\">\n          <svg class=\"net rise d3\" viewBox=\"0 0 300 150\" aria-hidden=\"true\">\n            <path id=\"w1\" class=\"wire\" d=\"M40 110 C 70 110, 90 40, 150 40\"/>\n            <path id=\"w2\" class=\"wire\" d=\"M150 40 C 210 40, 230 110, 260 110\"/>\n            <rect class=\"node\" x=\"6\" y=\"86\" width=\"62\" height=\"50\" rx=\"12\"/><text class=\"em\" x=\"37\" y=\"113\">📱</text><text x=\"37\" y=\"129\">You</text>\n            <rect class=\"node g\" x=\"116\" y=\"14\" width=\"68\" height=\"52\" rx=\"12\"/><text class=\"em\" x=\"150\" y=\"42\">🔀</text><text x=\"150\" y=\"58\">Cascade</text>\n            <rect class=\"node\" x=\"232\" y=\"86\" width=\"62\" height=\"50\" rx=\"12\"/><text class=\"em\" x=\"263\" y=\"113\">🖥</text><text x=\"263\" y=\"129\">Server</text>\n            <circle class=\"pk\" r=\"4\"><animateMotion dur=\"1.6s\" repeatCount=\"indefinite\" path=\"M40 110 C 70 110, 90 40, 150 40 C 210 40, 230 110, 260 110\"/></circle>\n            <circle class=\"pk\" r=\"4\"><animateMotion dur=\"1.6s\" begin=\"0.8s\" repeatCount=\"indefinite\" path=\"M40 110 C 70 110, 90 40, 150 40 C 210 40, 230 110, 260 110\"/></circle>\n          </svg>\n        </div>\n        <p class=\"rise d4\" style=\"font-size:13px\">🔒 Cascade can’t see your traffic — it only forwards encrypted packets.</p>"
        ],
        [
          "bg4",
          "<div class=\"k rise\">What you get</div>\n        <h2 class=\"rise d1\">Your server and data stay in place</h2>\n        <div class=\"grow\">\n          <div class=\"tiles\">\n            <div class=\"rise d1\"><b>Same server</b><span>data and protocols stay</span></div>\n            <div class=\"rise d2\"><b>2 new addresses</b><span>for VPN and SSH, from different subnets</span></div>\n            <div class=\"rise d3\"><b>~10 minutes</b><span>to set up with the guide</span></div>\n            <div class=\"rise d4\"><b>$2 a month</b><span>instead of a new server</span></div>\n          </div>\n        </div>"
        ],
        [
          "bg5",
          "<div class=\"steps rise\"><span class=\"on\">1</span><span class=\"on\">2</span><span>3</span><span>4</span></div>\n        <h2 class=\"rise d1\">Turn on Cascade in your client area</h2>\n        <p class=\"rise d2\">Enter the server, the AmneziaWG port from the app and the SSH port — and wait for the status <b>“Active”</b>.</p>\n        <div class=\"grow\">\n          <div class=\"ui rise d3\">\n            <div class=\"ttl\"><span>Cascade · Management</span><span class=\"flip\"><span class=\"st blue s1\"><i></i>Applying</span><span class=\"st green s2\"><i></i>Active</span></span></div>\n            <div class=\"fld\"><small>Server</small><b>192.0.2.147</b></div>\n            <div class=\"fld hl\"><small>UDP port (VPN) — from the app</small><b>44212</b></div>\n            <div class=\"fld\"><small>TCP port (SSH)</small><b>22</b></div>\n          </div>\n        </div>"
        ],
        [
          "bg5",
          "<div class=\"steps rise\"><span class=\"on\">1</span><span class=\"on\">2</span><span class=\"on\">3</span><span>4</span></div>\n        <h2 class=\"rise d1\">Add the server through Cascade</h2>\n        <p class=\"rise d2\">In Amnezia VPN tap “+” and enter the <b>Cascade SSH address</b> with the port from the TCP line.</p>\n        <div class=\"grow\">\n          <div class=\"ui rise d3\">\n            <div class=\"ttl\"><span>Amnezia VPN · Set up your server</span></div>\n            <div class=\"fld hl\"><small>Server IP address [:port]</small><b>203.0.113.89:38906</b></div>\n            <div class=\"fld\"><small>SSH username</small><b>root</b></div>\n            <div class=\"fld\"><small>Password</small><b>••••••••••</b></div>\n          </div>\n        </div>"
        ],
        [
          "bg5",
          "<div class=\"steps rise\"><span class=\"on\">1</span><span class=\"on\">2</span><span class=\"on\">3</span><span class=\"on\">4</span></div>\n        <h2 class=\"rise d1\">Enter Cascade in AmneziaWG</h2>\n        <p class=\"rise d2\">In the server settings → AmneziaWG enter the <b>VPN address</b> and <b>UDP port</b> of Cascade. Save and connect.</p>\n        <div class=\"grow\">\n          <div class=\"ui rise d3\">\n            <div class=\"ttl\"><span>AmneziaWG server settings</span></div>\n            <div class=\"fld hl\"><small>Cascade endpoint</small><b>198.51.100.24</b></div>\n            <div class=\"fld hl\"><small>Cascade port</small><b>35495</b></div>\n          </div>\n        </div>\n        <p class=\"rise d4\" style=\"font-size:13px\">Reissue connections to everyone you shared access with — now through Cascade.</p>"
        ],
        [
          "bg1",
          "<div class=\"grow\"><div class=\"big rise\">⚡</div></div>\n        <div class=\"k rise d1\">Done</div>\n        <h2 class=\"rise d2\">The VPN works again — without changing your server</h2>\n        <p class=\"rise d3\" style=\"margin-bottom:18px\">A detailed guide with screenshots is in the wiki.</p>\n        <div class=\"cta rise d4\">\n          <a class=\"p\" href=\"https://storage.googleapis.com/amnezia/host?m-path=/en/cascade\" target=\"_blank\" rel=\"noreferrer\">Connect Cascade →</a>\n          <a class=\"s\" href=\"/en/cascade.html\">📖 Step-by-step guide</a>\n        </div>\n        <button class=\"replay\" type=\"button\" data-next-story>Next story →</button>"
        ]
      ]
    },
    {
      "id": "split",
      "title": "Banks and Gosuslugi without VPN",
      "who": "Split tunneling",
      "emoji": "🚦",
      "grad": "c2",
      "time": "0:50",
      "slides": [
        [
          "bg2b",
          "<div class=\"grow\"><div class=\"big rise\">🚦</div></div>\n        <div class=\"k rise d1\">Split tunneling</div>\n        <h2 class=\"rise d2\">Banks and Gosuslugi without VPN</h2>\n        <p class=\"rise d3\">One setting — and Russian services work as if you were at home, while everything else goes through the VPN.</p>"
        ],
        [
          "bg2",
          "<div class=\"k rise\">The problem</div>\n        <h2 class=\"rise d1\">The bank app sees your VPN</h2>\n        <p class=\"rise d2\">With the VPN on, Russian services see and record <b>your server’s IP</b>. Such an address is no longer safe — and sooner or later it can get blocked.</p>\n        <div class=\"grow\">\n          <div class=\"ui bank rise d3\">\n            <div class=\"ttl\"><span>Bank Online</span><span class=\"st red\"><i></i>VPN detected</span></div>\n            <div class=\"warnbox\">A VPN connection was detected.<br><span class=\"ipline\">IP 203.0.113.89 recorded</span></div>\n            <div class=\"line\" style=\"width:80%\"></div><div class=\"line\" style=\"width:55%\"></div>\n          </div>\n        </div>"
        ],
        [
          "bg3",
          "<div class=\"k rise\">The solution</div>\n        <h2 class=\"rise d1\">Traffic splits into two streams</h2>\n        <p class=\"rise d2\">Russian websites and apps go <b>directly</b> through your ISP. Everything else goes <b>through the VPN</b>.</p>\n        <div class=\"grow\">\n          <svg class=\"net rise d3\" viewBox=\"0 0 300 160\" aria-hidden=\"true\">\n            <path class=\"wire blue\" d=\"M70 80 C 120 80, 150 30, 220 30\"/>\n            <path class=\"wire\" d=\"M70 80 C 120 80, 150 130, 220 130\"/>\n            <rect class=\"node\" x=\"6\" y=\"54\" width=\"64\" height=\"52\" rx=\"12\"/><text class=\"em\" x=\"38\" y=\"82\">📱</text><text x=\"38\" y=\"98\">You</text>\n            <rect class=\"node b\" x=\"220\" y=\"6\" width=\"76\" height=\"48\" rx=\"12\"/><text class=\"em\" x=\"258\" y=\"30\">🏦</text><text x=\"258\" y=\"46\">directly</text>\n            <rect class=\"node g\" x=\"220\" y=\"106\" width=\"76\" height=\"48\" rx=\"12\"/><text class=\"em\" x=\"258\" y=\"130\">🔒</text><text x=\"258\" y=\"146\">through the VPN</text>\n            <circle class=\"pk blue\" r=\"4\"><animateMotion dur=\"1.5s\" repeatCount=\"indefinite\" path=\"M70 80 C 120 80, 150 30, 220 30\"/></circle>\n            <circle class=\"pk\" r=\"4\"><animateMotion dur=\"1.5s\" begin=\"0.75s\" repeatCount=\"indefinite\" path=\"M70 80 C 120 80, 150 130, 220 130\"/></circle>\n          </svg>\n        </div>"
        ],
        [
          "bg4",
          "<div class=\"k rise\">What you get</div>\n        <h2 class=\"rise d1\">Convenient, and safer for your server</h2>\n        <div class=\"grow\">\n          <div class=\"tiles\">\n            <div class=\"rise d1\"><b>Banks work</b><span>without captchas or login blocks</span></div>\n            <div class=\"rise d2\"><b>Server stays hidden</b><span>Russian services don’t see its IP</span></div>\n            <div class=\"rise d3\"><b>Faster</b><span>local sites without a detour through another country</span></div>\n            <div class=\"rise d4\"><b>~5 minutes</b><span>to set up</span></div>\n          </div>\n        </div>"
        ],
        [
          "bg5",
          "<div class=\"steps rise\"><span class=\"on\">1</span><span>2</span><span>3</span></div>\n        <h2 class=\"rise d1\">Download the ready-made list</h2>\n        <p class=\"rise d2\">The file <b>amnezia.json</b> — 2000+ Russian services. We check it ourselves: it has no general foreign addresses.</p>\n        <div class=\"grow\">\n          <div class=\"ui rise d3\">\n            <div class=\"file\"><span class=\"fi\">📄</span><span><b>amnezia.json</b><small>2000+ domains · recommended</small></span><span class=\"dl\">⬇</span></div>\n            <div class=\"file dim\"><span class=\"fi\">📄</span><span><b>amnezia-ip-lite.json</b><small>~650 subnets · for weak devices</small></span><span class=\"dl\">⬇</span></div>\n          </div>\n        </div>"
        ],
        [
          "bg5",
          "<div class=\"steps rise\"><span class=\"on\">1</span><span class=\"on\">2</span><span>3</span></div>\n        <h2 class=\"rise d1\">Choose the “Directly” mode</h2>\n        <p class=\"rise d2\">AmneziaVPN → <b>“Split tunneling”</b> → <b>“Site-based split tunneling”</b>. The mode must be “Directly”, not “Via VPN”.</p>\n        <div class=\"grow\">\n          <div class=\"ui rise d3\">\n            <div class=\"ttl\"><span>Site-based split tunneling</span></div>\n            <div class=\"radio on\"><i></i><span><b>Directly</b><small>Addresses from the list should not be accessed via VPN</small></span></div>\n            <div class=\"radio\"><i></i><span><b>Via VPN</b><small>Only addresses from the list go via VPN</small></span></div>\n          </div>\n        </div>"
        ],
        [
          "bg5",
          "<div class=\"steps rise\"><span class=\"on\">1</span><span class=\"on\">2</span><span class=\"on\">3</span></div>\n        <h2 class=\"rise d1\">Load the file and turn it on</h2>\n        <p class=\"rise d2\">⋮ → <b>“Replace site list”</b> → select the file → turn on the switch.</p>\n        <div class=\"grow\">\n          <div class=\"ui rise d3\">\n            <div class=\"ttl\"><span>Site-based split tunneling</span><span class=\"tog\"><i></i></span></div>\n            <div class=\"fld\"><small>Sites in the list</small><b>sberbank.ru · gosuslugi.ru · …</b></div>\n          </div>\n        </div>\n        <p class=\"rise d4\" style=\"font-size:13px\">On Android and Windows, also exclude bank apps — it’s more reliable.</p>"
        ],
        [
          "bg1",
          "<div class=\"grow\"><div class=\"big rise\">✅</div></div>\n        <div class=\"k rise d1\">How to check</div>\n        <h2 class=\"rise d2\">yandex.ru/internet — home IP, ifconfig.me — server IP</h2>\n        <p class=\"rise d3\" style=\"margin-bottom:16px\">That means Russian services go direct and the rest goes through the VPN.</p>\n        <div class=\"cta rise d4\">\n          <a class=\"p\" href=\"/lists/amnezia.json\" download>⬇ Download amnezia.json</a>\n          <a class=\"s\" href=\"/en/split-tunneling.html\">📖 Step-by-step guide</a>\n        </div>\n        <button class=\"replay\" type=\"button\" data-next-story>Next story →</button>"
        ]
      ]
    },
    {
      "id": "mask",
      "title": "Your own masking in a minute",
      "who": "Your own masking",
      "emoji": "⚙️",
      "grad": "c3",
      "time": "0:50",
      "slides": [
        [
          "bg4b",
          "<div class=\"grow\"><div class=\"big rise\">⚙️</div></div>\n        <div class=\"k rise d1\">Parameter generator</div>\n        <h2 class=\"rise d2\">Your own masking in a minute</h2>\n        <p class=\"rise d3\">Original AmneziaWG parameters — unlike everyone else’s.</p>"
        ],
        [
          "bg2",
          "<div class=\"k rise\">The problem</div>\n        <h2 class=\"rise d1\">Identical looks suspicious</h2>\n        <p class=\"rise d2\">With automatic setup, thousands of users end up with <b>identical parameters</b> — to DPI that looks suspicious. That is why the generator offers <b>original masking</b>.</p>\n        <div class=\"grow\">\n          <div class=\"clones rise d3\">\n            <div><span class=\"sv\">👤 user 1</span><code>auto-setup</code></div>\n            <div><span class=\"sv\">👤 user 2</span><code>auto-setup</code></div>\n            <div><span class=\"sv\">👤 user 3</span><code>auto-setup</code></div>\n            <div class=\"mine\"><span class=\"sv\">🛡️ you + generator</span><code>original</code></div>\n          </div>\n        </div>"
        ],
        [
          "bg3",
          "<div class=\"k rise\">The solution</div>\n        <h2 class=\"rise d1\">The wiki generator</h2>\n        <p class=\"rise d2\">Picks unique Jc, S1–S4, H1–H4 and timers, and checks all compatibility rules itself. <b>Everything is calculated in your browser</b> — nothing is sent anywhere.</p>\n        <div class=\"grow\">\n          <div class=\"ui term rise d3\">\n            <div>› profile: Balanced</div>\n            <div>› Jc 5 · Jmin 124 · Jmax 980</div>\n            <div>› S1 42 · S2 27 · S3 31 · S4 18</div>\n            <div>› rule check <span class=\"ok\">8/8 ✓</span></div>\n            <div><span class=\"ok\">✓ done</span> <span class=\"cur\"></span></div>\n          </div>\n        </div>"
        ],
        [
          "bg5",
          "<div class=\"steps rise\"><span class=\"on\">1</span><span>2</span><span>3</span></div>\n        <h2 class=\"rise d1\">Choose a profile</h2>\n        <p class=\"rise d2\">How much masking to add. Most people should pick <b>balanced</b>.</p>\n        <div class=\"grow\">\n          <div class=\"profs rise d3\">\n            <div><span>🍃</span><b>Economy</b><i class=\"m\"><em class=\"on\"></em><em></em><em></em></i></div>\n            <div class=\"on\"><span>⚖️</span><b>Balanced</b><i class=\"m\"><em class=\"on\"></em><em class=\"on\"></em><em></em></i></div>\n            <div><span>🛡️</span><b>Enhanced</b><i class=\"m\"><em class=\"on\"></em><em class=\"on\"></em><em class=\"on\"></em></i></div>\n          </div>\n        </div>"
        ],
        [
          "bg5",
          "<div class=\"steps rise\"><span class=\"on\">1</span><span class=\"on\">2</span><span>3</span></div>\n        <h2 class=\"rise d1\">Copy the values into the app</h2>\n        <p class=\"rise d2\">The fields are in the same order as in AmneziaVPN. Tap a field — the value is copied.</p>\n        <div class=\"grow\">\n          <div class=\"ui rise d3\">\n            <div class=\"ttl\"><span>AmneziaWG</span><span class=\"st green\"><i></i>unique</span></div>\n            <div class=\"grid2\"><div class=\"fld hl\"><small>S1</small><b>42</b></div><div class=\"fld\"><small>S2</small><b>27</b></div><div class=\"fld\"><small>S3</small><b>31</b></div><div class=\"fld\"><small>S4</small><b>18</b></div></div>\n          </div>\n        </div>"
        ],
        [
          "bg5",
          "<div class=\"steps rise\"><span class=\"on\">1</span><span class=\"on\">2</span><span class=\"on\">3</span></div>\n        <h2 class=\"rise d1\">Save and reissue access</h2>\n        <p class=\"rise d2\">After saving, old connections stop working — issue new ones to yourself and everyone you shared access with.</p>\n        <div class=\"grow\"><div class=\"big rise d3\" style=\"font-size:64px\">🔁</div></div>"
        ],
        [
          "bg3",
          "<div class=\"k rise\">Auto-setup</div>\n        <h2 class=\"rise d1\">A ready configuration — in two taps</h2>\n        <p class=\"rise d2\">Paste your configuration, <b>choose the masking type</b> and press <b>“Generate”</b>. The generator rebuilds the configuration itself — your keys and addresses stay the same.</p>\n        <div class=\"grow\">\n          <div class=\"auto rise d3\">\n            <div class=\"af-file\"><span>📄</span><b>your_config.conf</b><em>pasted</em></div>\n            <div class=\"af-row\"><span class=\"tapn t1\">1</span><div class=\"af-prof\"><i>🍃</i><i class=\"on\">⚖️</i><i>🛡️</i></div></div>\n            <div class=\"af-row\"><span class=\"tapn t2\">2</span><div class=\"af-btn\">▶ Generate</div></div>\n            <div class=\"af-done\">✓ done — copy the new configuration</div>\n          </div>\n        </div>"
        ],
        [
          "bg1",
          "<div class=\"grow\"><div class=\"big rise\">🛡️</div></div>\n        <div class=\"k rise d1\">Done</div>\n        <h2 class=\"rise d2\">Your masking looks like nobody else’s</h2>\n        <p class=\"rise d3\" style=\"margin-bottom:16px\">Everything is calculated right in your browser — nothing is sent anywhere.</p>\n        <div class=\"cta rise d4\">\n          <a class=\"p\" href=\"/en/awg-generator.html\">⚙️ Open the generator</a>\n        </div>\n        <button class=\"replay\" type=\"button\" data-next-story>Watch again ↻</button>"
        ]
      ]
    },
    {
      "id": "plans",
      "title": "Which plan to choose",
      "who": "Which plan to choose",
      "emoji": "☁️",
      "grad": "c4",
      "time": "0:50",
      "slides": [
        [
          "c4bg",
          "<div class=\"grow\"><div class=\"big rise\">☁️</div></div>\n        <div class=\"k rise d1\">Plans</div>\n        <h2 class=\"rise d2\">Which plan to choose</h2>\n        <p class=\"rise d3\">How many people your VPN server can handle — and when it is time for a bigger plan.</p>"
        ],
        [
          "c4bg",
          "<div class=\"k rise\">The main rule</div>\n        <h2 class=\"rise d1\">Count people, not devices</h2>\n        <p class=\"rise d2\">One person is <b>2–3 devices</b>, not all connected at the same time.</p>\n        <div class=\"grow\">\n          <div class=\"ppl rise d3\"><div class=\"pp\"><span>👤</span><i>📱</i><i>💻</i><i>🖥️</i></div><div class=\"eq\">= 1 person</div></div>\n        </div>\n        <p class=\"rise d4\" style=\"font-size:13px\">This is a recommendation, not a limit: we don’t count users and block nothing.</p>"
        ],
        [
          "bg3",
          "<div class=\"k rise\">The protocol doesn’t matter</div>\n        <h2 class=\"rise d1\">AmneziaWG and XRay handle the same load</h2>\n        <p class=\"rise d2\">The number of people doesn’t depend on the protocol. And if you need <b>two protocols at once</b> — a main and a backup one — pick a plan from <b>Basic</b>.</p>\n        <div class=\"grow\">\n          <div class=\"proto2 rise d3\"><div><b>AmneziaWG</b><span>fast, UDP</span></div><em>=</em><div><b>XRay</b><span>disguised as HTTPS</span></div></div>\n        </div>"
        ],
        [
          "c4bg",
          "<div class=\"steps rise\"><span class=\"on\">👤</span><span>👥</span><span>🏢</span></div>\n        <h2 class=\"rise d1\">For you and your family</h2>\n        <div class=\"grow\">\n          <div class=\"plans rise d2\">\n            <div><span class=\"pn\">Start</span><span class=\"pu\">up to 5 people</span><span class=\"pp2\">$5.25</span><small>Personal VPN · 1 core, 1 GB</small></div>\n            <div class=\"hl\"><span class=\"pn\">Basic</span><span class=\"pu\">up to 8 people</span><span class=\"pp2\">$6.15</span><small>Family · two protocols, 3X-UI panel</small></div>\n          </div>\n        </div>"
        ],
        [
          "c4bg",
          "<div class=\"steps rise\"><span class=\"on\">👤</span><span class=\"on\">👥</span><span>🏢</span></div>\n        <h2 class=\"rise d1\">Friends, team, office</h2>\n        <div class=\"grow\">\n          <div class=\"plans rise d2\">\n            <div class=\"hl\"><span class=\"pn\">Advanced <em>popular</em></span><span class=\"pu\">up to 15 people</span><span class=\"pp2\">$9.45</span><small>2 cores, 200 Mbit/s channel · video without fighting for speed</small></div>\n            <div><span class=\"pn\">Pro</span><span class=\"pu\">up to 25 people</span><span class=\"pp2\">$15.15</span><small>4 cores · office or community</small></div>\n          </div>\n        </div>"
        ],
        [
          "c4bg",
          "<div class=\"steps rise\"><span class=\"on\">👤</span><span class=\"on\">👥</span><span class=\"on\">🏢</span></div>\n        <h2 class=\"rise d1\">Heavy loads</h2>\n        <div class=\"grow\">\n          <div class=\"plans mini rise d2\">\n            <div><span class=\"pn\">Pro Plus</span><span class=\"pu\">up to 30</span><span class=\"pp2\">$18.95</span></div>\n            <div><span class=\"pn\">Power</span><span class=\"pu\">up to 50</span><span class=\"pp2\">$30.35</span></div>\n            <div><span class=\"pn\">Max</span><span class=\"pu\">up to 80</span><span class=\"pp2\">$37.95</span></div>\n            <div><span class=\"pn\">Ultra</span><span class=\"pu\">120+</span><span class=\"pp2\">$58.85</span></div>\n          </div>\n        </div>\n        <p class=\"rise d3\" style=\"font-size:13px\">Pro Plus — if a bot or a website runs next to the VPN; Max — a 1 Gbit/s channel for 4K and heavy traffic.</p>"
        ],
        [
          "bg2",
          "<div class=\"k rise\">When to go higher</div>\n        <h2 class=\"rise d1\">The server is struggling if…</h2>\n        <div class=\"grow\">\n          <div class=\"signs rise d2\">\n            <div>🌙 Speed in the evening is noticeably lower than during the day</div>\n            <div>📺 Video buffers for several people at once</div>\n            <div>🐢 The app and SSH respond with a delay</div>\n          </div>\n        </div>\n        <p class=\"rise d3\" style=\"font-size:13px\">No problem: a plan changes in a couple of minutes, and your data and IP stay.</p>"
        ],
        [
          "c4bg",
          "<div class=\"grow\"><div class=\"big rise\">🧮</div></div>\n        <div class=\"k rise d1\">Plan finder</div>\n        <h2 class=\"rise d2\">Find your plan in two steps</h2>\n        <p class=\"rise d3\" style=\"margin-bottom:16px\">How many people and what they do online — and the right plan shows up right away.</p>\n        <div class=\"cta rise d4\">\n          <a class=\"p\" href=\"/en/choose-plan.html\">☁️ Find a plan</a>\n        </div>\n        <button class=\"replay\" type=\"button\" data-next-story>Watch again ↻</button>"
        ]
      ]
    }
  ]
}
