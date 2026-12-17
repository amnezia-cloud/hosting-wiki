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
    "time": "0:25",
    "slides": [
      [
        "bg1",
        "<style>.nysn{position:absolute;inset:0;overflow:hidden;pointer-events:none;z-index:0}.nysn i{position:absolute;top:-24px;font-style:normal;color:#eaf8ff;opacity:.85;animation:nyfall linear infinite}@keyframes nyfall{0%{transform:translate(0,-20px) rotate(0)}50%{transform:translate(18px,45vh) rotate(180deg)}100%{transform:translate(-8px,105vh) rotate(360deg)}}@keyframes nybadge{0%,100%{transform:rotate(-8deg) scale(1)}50%{transform:rotate(-5deg) scale(1.06)}}.nybg{display:inline-flex;flex-direction:column;align-items:center;justify-content:center;width:150px;height:150px;border-radius:50%;background:radial-gradient(circle at 32% 24%,#ffe9a8,#ffd166 55%,#d9922b);color:#10202a;font-weight:800;box-shadow:0 12px 30px rgba(0,0,0,.4);animation:nybadge 2.6s ease-in-out infinite}.nybg b{font-size:48px;line-height:1}.nybg span{font-size:13px;letter-spacing:.12em;text-transform:uppercase}.nycode{display:inline-block;padding:12px 20px;border:2px dashed #ffd166;border-radius:16px;background:rgba(255,209,102,.12);color:#ffd166;font:800 26px ui-monospace,Menlo,monospace;letter-spacing:.05em}@media (prefers-reduced-motion:reduce){.nysn i,.nybg{animation:none}}</style><div class=\"nysn\" aria-hidden=\"true\"><i style=\"left:11%;font-size:10px;animation-duration:5s;animation-delay:-0s\">❄</i><i style=\"left:48%;font-size:15px;animation-duration:6s;animation-delay:-1.3s\">❄</i><i style=\"left:85%;font-size:20px;animation-duration:7s;animation-delay:-2.6s\">❄</i><i style=\"left:26%;font-size:13px;animation-duration:8s;animation-delay:-3.9000000000000004s\">❄</i><i style=\"left:63%;font-size:18px;animation-duration:9s;animation-delay:-5.2s\">❄</i><i style=\"left:4%;font-size:11px;animation-duration:10s;animation-delay:-0.5s\">❄</i><i style=\"left:41%;font-size:16px;animation-duration:5s;animation-delay:-1.8000000000000007s\">❄</i><i style=\"left:78%;font-size:21px;animation-duration:6s;animation-delay:-3.0999999999999996s\">❄</i><i style=\"left:19%;font-size:14px;animation-duration:7s;animation-delay:-4.4s\">❄</i><i style=\"left:56%;font-size:19px;animation-duration:8s;animation-delay:-5.700000000000001s\">❄</i><i style=\"left:93%;font-size:12px;animation-duration:9s;animation-delay:-1s\">❄</i><i style=\"left:34%;font-size:17px;animation-duration:10s;animation-delay:-2.3000000000000007s\">❄</i><i style=\"left:71%;font-size:10px;animation-duration:5s;animation-delay:-3.6000000000000014s\">❄</i><i style=\"left:12%;font-size:15px;animation-duration:6s;animation-delay:-4.900000000000002s\">❄</i><i style=\"left:49%;font-size:20px;animation-duration:7s;animation-delay:-0.1999999999999993s\">❄</i><i style=\"left:86%;font-size:13px;animation-duration:8s;animation-delay:-1.5s\">❄</i></div><div class=\"grow\"><div class=\"big rise\"><div class=\"nybg\"><b>−20%</b><span>скидка</span></div></div></div>\n        <div class=\"k rise d1\">🎄 Новогодняя акция</div>\n        <h2 class=\"rise d2\">Скидка 20% на тарифы от Pro до Ultra</h2>\n        <p class=\"rise d3\">Промокод действует на пять тарифов: Pro, Pro Plus, Power, Max и Ultra.</p>"
      ],
      [
        "bg4",
        "<style>.nysn{position:absolute;inset:0;overflow:hidden;pointer-events:none;z-index:0}.nysn i{position:absolute;top:-24px;font-style:normal;color:#eaf8ff;opacity:.85;animation:nyfall linear infinite}@keyframes nyfall{0%{transform:translate(0,-20px) rotate(0)}50%{transform:translate(18px,45vh) rotate(180deg)}100%{transform:translate(-8px,105vh) rotate(360deg)}}@keyframes nybadge{0%,100%{transform:rotate(-8deg) scale(1)}50%{transform:rotate(-5deg) scale(1.06)}}.nybg{display:inline-flex;flex-direction:column;align-items:center;justify-content:center;width:150px;height:150px;border-radius:50%;background:radial-gradient(circle at 32% 24%,#ffe9a8,#ffd166 55%,#d9922b);color:#10202a;font-weight:800;box-shadow:0 12px 30px rgba(0,0,0,.4);animation:nybadge 2.6s ease-in-out infinite}.nybg b{font-size:48px;line-height:1}.nybg span{font-size:13px;letter-spacing:.12em;text-transform:uppercase}.nycode{display:inline-block;padding:12px 20px;border:2px dashed #ffd166;border-radius:16px;background:rgba(255,209,102,.12);color:#ffd166;font:800 26px ui-monospace,Menlo,monospace;letter-spacing:.05em}@media (prefers-reduced-motion:reduce){.nysn i,.nybg{animation:none}}</style><div class=\"nysn\" aria-hidden=\"true\"><i style=\"left:11%;font-size:10px;animation-duration:5s;animation-delay:-0s\">❄</i><i style=\"left:48%;font-size:15px;animation-duration:6s;animation-delay:-1.3s\">❄</i><i style=\"left:85%;font-size:20px;animation-duration:7s;animation-delay:-2.6s\">❄</i><i style=\"left:26%;font-size:13px;animation-duration:8s;animation-delay:-3.9000000000000004s\">❄</i><i style=\"left:63%;font-size:18px;animation-duration:9s;animation-delay:-5.2s\">❄</i><i style=\"left:4%;font-size:11px;animation-duration:10s;animation-delay:-0.5s\">❄</i><i style=\"left:41%;font-size:16px;animation-duration:5s;animation-delay:-1.8000000000000007s\">❄</i><i style=\"left:78%;font-size:21px;animation-duration:6s;animation-delay:-3.0999999999999996s\">❄</i><i style=\"left:19%;font-size:14px;animation-duration:7s;animation-delay:-4.4s\">❄</i><i style=\"left:56%;font-size:19px;animation-duration:8s;animation-delay:-5.700000000000001s\">❄</i><i style=\"left:93%;font-size:12px;animation-duration:9s;animation-delay:-1s\">❄</i><i style=\"left:34%;font-size:17px;animation-duration:10s;animation-delay:-2.3000000000000007s\">❄</i><i style=\"left:71%;font-size:10px;animation-duration:5s;animation-delay:-3.6000000000000014s\">❄</i><i style=\"left:12%;font-size:15px;animation-duration:6s;animation-delay:-4.900000000000002s\">❄</i><i style=\"left:49%;font-size:20px;animation-duration:7s;animation-delay:-0.1999999999999993s\">❄</i><i style=\"left:86%;font-size:13px;animation-duration:8s;animation-delay:-1.5s\">❄</i></div><div class=\"k rise\">Что входит</div>\n        <h2 class=\"rise d1\">Pro, Pro Plus и Power</h2>\n        <div class=\"grow\"><div class=\"tiles\">\n            <div class=\"rise d1\"><b>Pro</b><span>4 vCPU · 4 ГБ · до 25 человек</span></div>\n            <div class=\"rise d2\"><b>Pro Plus</b><span>4 vCPU · 8 ГБ · до 30 человек</span></div>\n            <div class=\"rise d3\"><b>Power</b><span>8 vCPU · 8 ГБ · до 50 человек</span></div>\n        </div></div>"
      ],
      [
        "bg3",
        "<style>.nysn{position:absolute;inset:0;overflow:hidden;pointer-events:none;z-index:0}.nysn i{position:absolute;top:-24px;font-style:normal;color:#eaf8ff;opacity:.85;animation:nyfall linear infinite}@keyframes nyfall{0%{transform:translate(0,-20px) rotate(0)}50%{transform:translate(18px,45vh) rotate(180deg)}100%{transform:translate(-8px,105vh) rotate(360deg)}}@keyframes nybadge{0%,100%{transform:rotate(-8deg) scale(1)}50%{transform:rotate(-5deg) scale(1.06)}}.nybg{display:inline-flex;flex-direction:column;align-items:center;justify-content:center;width:150px;height:150px;border-radius:50%;background:radial-gradient(circle at 32% 24%,#ffe9a8,#ffd166 55%,#d9922b);color:#10202a;font-weight:800;box-shadow:0 12px 30px rgba(0,0,0,.4);animation:nybadge 2.6s ease-in-out infinite}.nybg b{font-size:48px;line-height:1}.nybg span{font-size:13px;letter-spacing:.12em;text-transform:uppercase}.nycode{display:inline-block;padding:12px 20px;border:2px dashed #ffd166;border-radius:16px;background:rgba(255,209,102,.12);color:#ffd166;font:800 26px ui-monospace,Menlo,monospace;letter-spacing:.05em}@media (prefers-reduced-motion:reduce){.nysn i,.nybg{animation:none}}</style><div class=\"nysn\" aria-hidden=\"true\"><i style=\"left:11%;font-size:10px;animation-duration:5s;animation-delay:-0s\">❄</i><i style=\"left:48%;font-size:15px;animation-duration:6s;animation-delay:-1.3s\">❄</i><i style=\"left:85%;font-size:20px;animation-duration:7s;animation-delay:-2.6s\">❄</i><i style=\"left:26%;font-size:13px;animation-duration:8s;animation-delay:-3.9000000000000004s\">❄</i><i style=\"left:63%;font-size:18px;animation-duration:9s;animation-delay:-5.2s\">❄</i><i style=\"left:4%;font-size:11px;animation-duration:10s;animation-delay:-0.5s\">❄</i><i style=\"left:41%;font-size:16px;animation-duration:5s;animation-delay:-1.8000000000000007s\">❄</i><i style=\"left:78%;font-size:21px;animation-duration:6s;animation-delay:-3.0999999999999996s\">❄</i><i style=\"left:19%;font-size:14px;animation-duration:7s;animation-delay:-4.4s\">❄</i><i style=\"left:56%;font-size:19px;animation-duration:8s;animation-delay:-5.700000000000001s\">❄</i><i style=\"left:93%;font-size:12px;animation-duration:9s;animation-delay:-1s\">❄</i><i style=\"left:34%;font-size:17px;animation-duration:10s;animation-delay:-2.3000000000000007s\">❄</i><i style=\"left:71%;font-size:10px;animation-duration:5s;animation-delay:-3.6000000000000014s\">❄</i><i style=\"left:12%;font-size:15px;animation-duration:6s;animation-delay:-4.900000000000002s\">❄</i><i style=\"left:49%;font-size:20px;animation-duration:7s;animation-delay:-0.1999999999999993s\">❄</i><i style=\"left:86%;font-size:13px;animation-duration:8s;animation-delay:-1.5s\">❄</i></div><div class=\"k rise\">Что входит</div>\n        <h2 class=\"rise d1\">Max и Ultra</h2>\n        <div class=\"grow\"><div class=\"tiles\">\n            <div class=\"rise d1\"><b>Max</b><span>8 vCPU · 16 ГБ · 1 Гбит/с · до 80 человек</span></div>\n            <div class=\"rise d2\"><b>Ultra</b><span>16 vCPU · 32 ГБ · 1 Гбит/с · до 120 человек</span></div>\n            <div class=\"rise d3\"><b>Скидка 20%</b><span>на каждый из пяти тарифов</span></div>\n        </div></div>"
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
    "id": "pay",
    "title": "Как оплатить хостинг",
    "who": "Оплата",
    "emoji": "💳",
    "grad": "c2",
    "time": "0:30",
    "slides": [
      [
        "bg1",
        "<div class=\"grow\"><div class=\"big rise\">💳</div></div>\n        <div class=\"k rise d1\">Amnezia Cloud Hosting</div>\n        <h2 class=\"rise d2\">Как оплатить хостинг</h2>\n        <p class=\"rise d3\">Оплата в личном кабинете — за пару минут.</p>"
      ],
      [
        "bg4",
        "<div class=\"k rise\">Способы</div>\n        <h2 class=\"rise d1\">Три платёжных сервиса</h2>\n        <div class=\"grow\">\n          <div class=\"tiles\">\n            <div class=\"rise d1\"><b>FreeKassa</b><span>карты РФ и СБП</span></div>\n            <div class=\"rise d2\"><b>ЮKassa</b><span>YooMoney и наличные</span></div>\n            <div class=\"rise d3\"><b>Stripe</b><span>иностранные карты</span></div>\n          </div>\n        </div>"
      ],
      [
        "bg3",
        "<div class=\"k rise\">Порядок оплаты</div>\n        <h2 class=\"rise d1\">4 шага</h2>\n        <div class=\"grow\">\n          <div class=\"tiles\">\n            <div class=\"rise d1\"><b>1. Войдите в кабинет</b><span>my.amnezia.host</span></div>\n            <div class=\"rise d2\"><b>2. Откройте «Счета»</b><span>или Renew Service в карточке сервера</span></div>\n            <div class=\"rise d3\"><b>3. Выберите сервис</b><span>и завершите оплату</span></div>\n            <div class=\"rise d4\"><b>4. Готово</b><span>услуга продлится автоматически</span></div>\n          </div>\n        </div>"
      ],
      [
        "bg2",
        "<div class=\"k rise\">Оплата не прошла?</div>\n        <h2 class=\"rise d1\">Попробуйте другой сервис</h2>\n        <p class=\"rise d2\">Часто отказ приходит со стороны банка, а не хостинга. Если ни один способ не работает — создайте обращение в поддержку.</p>\n        <div class=\"grow\"><div class=\"big rise d3\">🔁</div></div>"
      ],
      [
        "bg1",
        "<div class=\"grow\"><div class=\"big rise\">✅</div></div>\n        <div class=\"k rise d1\">Всё просто</div>\n        <h2 class=\"rise d2\">Оплатите в личном кабинете</h2>\n        <p class=\"rise d3\" style=\"margin-bottom:18px\">Счета и история платежей — в разделе «Счета».</p>\n        <div class=\"cta rise d4\">\n          <a class=\"p\" href=\"https://storage.googleapis.com/amnezia/my.host\" target=\"_blank\" rel=\"noreferrer\">Личный кабинет →</a>\n          <a class=\"s\" href=\"/payment.html\">📖 Читать статью</a>\n        </div>\n        <button class=\"replay\" type=\"button\" data-next-story>Следующая история →</button>"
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
    "time": "0:25",
    "slides": [
      [
        "bg1",
        "<style>.nysn{position:absolute;inset:0;overflow:hidden;pointer-events:none;z-index:0}.nysn i{position:absolute;top:-24px;font-style:normal;color:#eaf8ff;opacity:.85;animation:nyfall linear infinite}@keyframes nyfall{0%{transform:translate(0,-20px) rotate(0)}50%{transform:translate(18px,45vh) rotate(180deg)}100%{transform:translate(-8px,105vh) rotate(360deg)}}@keyframes nybadge{0%,100%{transform:rotate(-8deg) scale(1)}50%{transform:rotate(-5deg) scale(1.06)}}.nybg{display:inline-flex;flex-direction:column;align-items:center;justify-content:center;width:150px;height:150px;border-radius:50%;background:radial-gradient(circle at 32% 24%,#ffe9a8,#ffd166 55%,#d9922b);color:#10202a;font-weight:800;box-shadow:0 12px 30px rgba(0,0,0,.4);animation:nybadge 2.6s ease-in-out infinite}.nybg b{font-size:48px;line-height:1}.nybg span{font-size:13px;letter-spacing:.12em;text-transform:uppercase}.nycode{display:inline-block;padding:12px 20px;border:2px dashed #ffd166;border-radius:16px;background:rgba(255,209,102,.12);color:#ffd166;font:800 26px ui-monospace,Menlo,monospace;letter-spacing:.05em}@media (prefers-reduced-motion:reduce){.nysn i,.nybg{animation:none}}</style><div class=\"nysn\" aria-hidden=\"true\"><i style=\"left:11%;font-size:10px;animation-duration:5s;animation-delay:-0s\">❄</i><i style=\"left:48%;font-size:15px;animation-duration:6s;animation-delay:-1.3s\">❄</i><i style=\"left:85%;font-size:20px;animation-duration:7s;animation-delay:-2.6s\">❄</i><i style=\"left:26%;font-size:13px;animation-duration:8s;animation-delay:-3.9000000000000004s\">❄</i><i style=\"left:63%;font-size:18px;animation-duration:9s;animation-delay:-5.2s\">❄</i><i style=\"left:4%;font-size:11px;animation-duration:10s;animation-delay:-0.5s\">❄</i><i style=\"left:41%;font-size:16px;animation-duration:5s;animation-delay:-1.8000000000000007s\">❄</i><i style=\"left:78%;font-size:21px;animation-duration:6s;animation-delay:-3.0999999999999996s\">❄</i><i style=\"left:19%;font-size:14px;animation-duration:7s;animation-delay:-4.4s\">❄</i><i style=\"left:56%;font-size:19px;animation-duration:8s;animation-delay:-5.700000000000001s\">❄</i><i style=\"left:93%;font-size:12px;animation-duration:9s;animation-delay:-1s\">❄</i><i style=\"left:34%;font-size:17px;animation-duration:10s;animation-delay:-2.3000000000000007s\">❄</i><i style=\"left:71%;font-size:10px;animation-duration:5s;animation-delay:-3.6000000000000014s\">❄</i><i style=\"left:12%;font-size:15px;animation-duration:6s;animation-delay:-4.900000000000002s\">❄</i><i style=\"left:49%;font-size:20px;animation-duration:7s;animation-delay:-0.1999999999999993s\">❄</i><i style=\"left:86%;font-size:13px;animation-duration:8s;animation-delay:-1.5s\">❄</i></div><div class=\"grow\"><div class=\"big rise\"><div class=\"nybg\"><b>−20%</b><span>off</span></div></div></div>\n        <div class=\"k rise d1\">🎄 New Year offer</div>\n        <h2 class=\"rise d2\">20% off plans from Pro to Ultra</h2>\n        <p class=\"rise d3\">The promo code works on five plans: Pro, Pro Plus, Power, Max and Ultra.</p>"
      ],
      [
        "bg4",
        "<style>.nysn{position:absolute;inset:0;overflow:hidden;pointer-events:none;z-index:0}.nysn i{position:absolute;top:-24px;font-style:normal;color:#eaf8ff;opacity:.85;animation:nyfall linear infinite}@keyframes nyfall{0%{transform:translate(0,-20px) rotate(0)}50%{transform:translate(18px,45vh) rotate(180deg)}100%{transform:translate(-8px,105vh) rotate(360deg)}}@keyframes nybadge{0%,100%{transform:rotate(-8deg) scale(1)}50%{transform:rotate(-5deg) scale(1.06)}}.nybg{display:inline-flex;flex-direction:column;align-items:center;justify-content:center;width:150px;height:150px;border-radius:50%;background:radial-gradient(circle at 32% 24%,#ffe9a8,#ffd166 55%,#d9922b);color:#10202a;font-weight:800;box-shadow:0 12px 30px rgba(0,0,0,.4);animation:nybadge 2.6s ease-in-out infinite}.nybg b{font-size:48px;line-height:1}.nybg span{font-size:13px;letter-spacing:.12em;text-transform:uppercase}.nycode{display:inline-block;padding:12px 20px;border:2px dashed #ffd166;border-radius:16px;background:rgba(255,209,102,.12);color:#ffd166;font:800 26px ui-monospace,Menlo,monospace;letter-spacing:.05em}@media (prefers-reduced-motion:reduce){.nysn i,.nybg{animation:none}}</style><div class=\"nysn\" aria-hidden=\"true\"><i style=\"left:11%;font-size:10px;animation-duration:5s;animation-delay:-0s\">❄</i><i style=\"left:48%;font-size:15px;animation-duration:6s;animation-delay:-1.3s\">❄</i><i style=\"left:85%;font-size:20px;animation-duration:7s;animation-delay:-2.6s\">❄</i><i style=\"left:26%;font-size:13px;animation-duration:8s;animation-delay:-3.9000000000000004s\">❄</i><i style=\"left:63%;font-size:18px;animation-duration:9s;animation-delay:-5.2s\">❄</i><i style=\"left:4%;font-size:11px;animation-duration:10s;animation-delay:-0.5s\">❄</i><i style=\"left:41%;font-size:16px;animation-duration:5s;animation-delay:-1.8000000000000007s\">❄</i><i style=\"left:78%;font-size:21px;animation-duration:6s;animation-delay:-3.0999999999999996s\">❄</i><i style=\"left:19%;font-size:14px;animation-duration:7s;animation-delay:-4.4s\">❄</i><i style=\"left:56%;font-size:19px;animation-duration:8s;animation-delay:-5.700000000000001s\">❄</i><i style=\"left:93%;font-size:12px;animation-duration:9s;animation-delay:-1s\">❄</i><i style=\"left:34%;font-size:17px;animation-duration:10s;animation-delay:-2.3000000000000007s\">❄</i><i style=\"left:71%;font-size:10px;animation-duration:5s;animation-delay:-3.6000000000000014s\">❄</i><i style=\"left:12%;font-size:15px;animation-duration:6s;animation-delay:-4.900000000000002s\">❄</i><i style=\"left:49%;font-size:20px;animation-duration:7s;animation-delay:-0.1999999999999993s\">❄</i><i style=\"left:86%;font-size:13px;animation-duration:8s;animation-delay:-1.5s\">❄</i></div><div class=\"k rise\">What is included</div>\n        <h2 class=\"rise d1\">Pro, Pro Plus and Power</h2>\n        <div class=\"grow\"><div class=\"tiles\">\n            <div class=\"rise d1\"><b>Pro</b><span>4 vCPU · 4 GB · up to 25 people</span></div>\n            <div class=\"rise d2\"><b>Pro Plus</b><span>4 vCPU · 8 GB · up to 30 people</span></div>\n            <div class=\"rise d3\"><b>Power</b><span>8 vCPU · 8 GB · up to 50 people</span></div>\n        </div></div>"
      ],
      [
        "bg3",
        "<style>.nysn{position:absolute;inset:0;overflow:hidden;pointer-events:none;z-index:0}.nysn i{position:absolute;top:-24px;font-style:normal;color:#eaf8ff;opacity:.85;animation:nyfall linear infinite}@keyframes nyfall{0%{transform:translate(0,-20px) rotate(0)}50%{transform:translate(18px,45vh) rotate(180deg)}100%{transform:translate(-8px,105vh) rotate(360deg)}}@keyframes nybadge{0%,100%{transform:rotate(-8deg) scale(1)}50%{transform:rotate(-5deg) scale(1.06)}}.nybg{display:inline-flex;flex-direction:column;align-items:center;justify-content:center;width:150px;height:150px;border-radius:50%;background:radial-gradient(circle at 32% 24%,#ffe9a8,#ffd166 55%,#d9922b);color:#10202a;font-weight:800;box-shadow:0 12px 30px rgba(0,0,0,.4);animation:nybadge 2.6s ease-in-out infinite}.nybg b{font-size:48px;line-height:1}.nybg span{font-size:13px;letter-spacing:.12em;text-transform:uppercase}.nycode{display:inline-block;padding:12px 20px;border:2px dashed #ffd166;border-radius:16px;background:rgba(255,209,102,.12);color:#ffd166;font:800 26px ui-monospace,Menlo,monospace;letter-spacing:.05em}@media (prefers-reduced-motion:reduce){.nysn i,.nybg{animation:none}}</style><div class=\"nysn\" aria-hidden=\"true\"><i style=\"left:11%;font-size:10px;animation-duration:5s;animation-delay:-0s\">❄</i><i style=\"left:48%;font-size:15px;animation-duration:6s;animation-delay:-1.3s\">❄</i><i style=\"left:85%;font-size:20px;animation-duration:7s;animation-delay:-2.6s\">❄</i><i style=\"left:26%;font-size:13px;animation-duration:8s;animation-delay:-3.9000000000000004s\">❄</i><i style=\"left:63%;font-size:18px;animation-duration:9s;animation-delay:-5.2s\">❄</i><i style=\"left:4%;font-size:11px;animation-duration:10s;animation-delay:-0.5s\">❄</i><i style=\"left:41%;font-size:16px;animation-duration:5s;animation-delay:-1.8000000000000007s\">❄</i><i style=\"left:78%;font-size:21px;animation-duration:6s;animation-delay:-3.0999999999999996s\">❄</i><i style=\"left:19%;font-size:14px;animation-duration:7s;animation-delay:-4.4s\">❄</i><i style=\"left:56%;font-size:19px;animation-duration:8s;animation-delay:-5.700000000000001s\">❄</i><i style=\"left:93%;font-size:12px;animation-duration:9s;animation-delay:-1s\">❄</i><i style=\"left:34%;font-size:17px;animation-duration:10s;animation-delay:-2.3000000000000007s\">❄</i><i style=\"left:71%;font-size:10px;animation-duration:5s;animation-delay:-3.6000000000000014s\">❄</i><i style=\"left:12%;font-size:15px;animation-duration:6s;animation-delay:-4.900000000000002s\">❄</i><i style=\"left:49%;font-size:20px;animation-duration:7s;animation-delay:-0.1999999999999993s\">❄</i><i style=\"left:86%;font-size:13px;animation-duration:8s;animation-delay:-1.5s\">❄</i></div><div class=\"k rise\">What is included</div>\n        <h2 class=\"rise d1\">Max and Ultra</h2>\n        <div class=\"grow\"><div class=\"tiles\">\n            <div class=\"rise d1\"><b>Max</b><span>8 vCPU · 16 GB · 1 Gbit/s · up to 80 people</span></div>\n            <div class=\"rise d2\"><b>Ultra</b><span>16 vCPU · 32 GB · 1 Gbit/s · up to 120 people</span></div>\n            <div class=\"rise d3\"><b>20% off</b><span>on each of the five plans</span></div>\n        </div></div>"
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
    "id": "pay",
    "title": "How to pay for hosting",
    "who": "Payment",
    "emoji": "💳",
    "grad": "c2",
    "time": "0:30",
    "slides": [
      [
        "bg1",
        "<div class=\"grow\"><div class=\"big rise\">💳</div></div>\n        <div class=\"k rise d1\">Amnezia Cloud Hosting</div>\n        <h2 class=\"rise d2\">How to pay for hosting</h2>\n        <p class=\"rise d3\">Pay in your client area in a couple of minutes.</p>"
      ],
      [
        "bg4",
        "<div class=\"k rise\">Methods</div>\n        <h2 class=\"rise d1\">Three payment services</h2>\n        <div class=\"grow\">\n          <div class=\"tiles\">\n            <div class=\"rise d1\"><b>FreeKassa</b><span>Russian cards and SBP</span></div>\n            <div class=\"rise d2\"><b>YooKassa</b><span>YooMoney and cash</span></div>\n            <div class=\"rise d3\"><b>Stripe</b><span>international cards</span></div>\n          </div>\n        </div>"
      ],
      [
        "bg3",
        "<div class=\"k rise\">How to pay</div>\n        <h2 class=\"rise d1\">4 steps</h2>\n        <div class=\"grow\">\n          <div class=\"tiles\">\n            <div class=\"rise d1\"><b>1. Sign in</b><span>my.amnezia.host</span></div>\n            <div class=\"rise d2\"><b>2. Open “Invoices”</b><span>or Renew Service on the server card</span></div>\n            <div class=\"rise d3\"><b>3. Choose a service</b><span>and complete the payment</span></div>\n            <div class=\"rise d4\"><b>4. Done</b><span>the service renews automatically</span></div>\n          </div>\n        </div>"
      ],
      [
        "bg2",
        "<div class=\"k rise\">Payment failed?</div>\n        <h2 class=\"rise d1\">Try another service</h2>\n        <p class=\"rise d2\">A decline often comes from the bank, not the hosting. If nothing works, open a support ticket.</p>\n        <div class=\"grow\"><div class=\"big rise d3\">🔁</div></div>"
      ],
      [
        "bg1",
        "<div class=\"grow\"><div class=\"big rise\">✅</div></div>\n        <div class=\"k rise d1\">Simple</div>\n        <h2 class=\"rise d2\">Pay in your client area</h2>\n        <p class=\"rise d3\" style=\"margin-bottom:18px\">Invoices and payment history are in the “Invoices” section.</p>\n        <div class=\"cta rise d4\">\n          <a class=\"p\" href=\"https://storage.googleapis.com/amnezia/my.host\" target=\"_blank\" rel=\"noreferrer\">Client area →</a>\n          <a class=\"s\" href=\"/en/payment.html\">📖 Read the article</a>\n        </div>\n        <button class=\"replay\" type=\"button\" data-next-story>Next story →</button>"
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
