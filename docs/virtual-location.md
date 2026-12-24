---
title: "Виртуальные локации: IP другой страны на вашем физическом сервере"
description: "Что такое виртуальная локация Amnezia Hosting: сервер физически в Нидерландах, а IP числится в выбранной стране. Для чего нужна, чего не делает, как проверить страну IP и как заказать."
head:
  - - meta
    - name: keywords
      content: виртуальная локация, ip другой страны, выделенный ip, geo ip, сша, финляндия, швейцария, польша, эстония, проверка страны ip, webrtc, dns, amnezia hosting
---

<script setup>
import { onMounted, onUnmounted } from 'vue'
import { initHero } from './components/vl-globe.js'

// Промокод подставляется по UTM-метке ссылки (черновик: схему меток подтвердить)
const CODES = {
  src: { amnezia_tg: ['AMNEZIA15', 15], own_tg: ['OWN10', 10] },
  content: { ai: ['AI10', 10], freelance: ['FREELANCE10', 10] }
}
let cleanup
onMounted(() => {
  try { cleanup = initHero(document.querySelector('.vl-hero')) } catch (e) {}
  try {
    const q = new URLSearchParams(location.search)
    const hit = CODES.src[q.get('utm_source')] || CODES.content[q.get('utm_content')]
    const box = document.getElementById('vl-promo')
    if (hit && box) {
      box.querySelector('.vl-code').textContent = hit[0]
      box.querySelector('.vl-off').textContent = '−' + hit[1] + '%'
      box.hidden = false
    }
  } catch (e) {}
})
onUnmounted(() => { cleanup && cleanup() })
</script>

# 🌍 Виртуальные локации: IP другой страны на вашем физическом сервере

<section class="vl-hero" aria-label="Виртуальные локации">
  <div class="vl-gl" aria-hidden="true"><canvas></canvas></div>
  <button type="button" class="vl-back">← Все страны</button>
  <span class="vl-chip"><i></i>Расширяем границы · 6 виртуальных локаций</span>
  <p class="vl-h"><span class="vl-rot" id="vl-rot"><span class="on">США<small>Лос-Анджелес</small></span><span>США<small>Нью-Йорк</small></span><span>Финляндия</span><span>Швейцария</span><span>Польша</span><span>Эстония</span></span></p>
  <p class="vl-sub">Выберите страну для вашего IP: выделенный адрес, не из общего пула. Уже есть сервер? Заменим его на новый с нужной страной за 2,5&nbsp;$.</p>
  <div class="vl-tabs" role="tablist" aria-label="Страна IP"><button type="button" class="vl-tab" role="tab" aria-selected="true" data-u="AI-сервисы, инструменты разработчиков, американские платформы" data-n="США · Лос-Анджелес" data-umami-event="vl-country" data-umami-event-country="США · Лос-Анджелес" data-g="США"><span class="vl-tf"><svg viewBox="0 0 30 20" aria-hidden="true"><rect width="30" height="20" fill="#fff"/><g fill="#b22234"><rect y="0" width="30" height="2.86"/><rect y="5.71" width="30" height="2.86"/><rect y="11.43" width="30" height="2.86"/><rect y="17.14" width="30" height="2.86"/></g><rect width="13" height="10.8" fill="#3c3b6e"/><g fill="#fff"><circle cx="3" cy="2.6" r=".7"/><circle cx="6.5" cy="2.6" r=".7"/><circle cx="10" cy="2.6" r=".7"/><circle cx="4.7" cy="5.4" r=".7"/><circle cx="8.3" cy="5.4" r=".7"/><circle cx="3" cy="8.2" r=".7"/><circle cx="6.5" cy="8.2" r=".7"/><circle cx="10" cy="8.2" r=".7"/></g></svg></span>США · Лос-Анджелес</button><button type="button" class="vl-tab" role="tab" aria-selected="false" data-u="То же, что и Лос-Анджелес: американские сервисы и платформы" data-n="США · Нью-Йорк" data-umami-event="vl-country" data-umami-event-country="США · Нью-Йорк" data-g="США"><span class="vl-tf"><svg viewBox="0 0 30 20" aria-hidden="true"><rect width="30" height="20" fill="#fff"/><g fill="#b22234"><rect y="0" width="30" height="2.86"/><rect y="5.71" width="30" height="2.86"/><rect y="11.43" width="30" height="2.86"/><rect y="17.14" width="30" height="2.86"/></g><rect width="13" height="10.8" fill="#3c3b6e"/><g fill="#fff"><circle cx="3" cy="2.6" r=".7"/><circle cx="6.5" cy="2.6" r=".7"/><circle cx="10" cy="2.6" r=".7"/><circle cx="4.7" cy="5.4" r=".7"/><circle cx="8.3" cy="5.4" r=".7"/><circle cx="3" cy="8.2" r=".7"/><circle cx="6.5" cy="8.2" r=".7"/><circle cx="10" cy="8.2" r=".7"/></g></svg></span>США · Нью-Йорк</button><button type="button" class="vl-tab" role="tab" aria-selected="false" data-u="Северная Европа, ЕС, сервисы региона" data-n="Финляндия" data-umami-event="vl-country" data-umami-event-country="Финляндия" data-g="Финляндии"><span class="vl-tf"><svg viewBox="0 0 30 20" aria-hidden="true"><rect width="30" height="20" fill="#fff"/><rect x="8" width="4.4" height="20" fill="#003580"/><rect y="7.8" width="30" height="4.4" fill="#003580"/></svg></span>Финляндия</button><button type="button" class="vl-tab" role="tab" aria-selected="false" data-u="Нейтральная юрисдикция, финансовые и банковские сервисы" data-n="Швейцария" data-umami-event="vl-country" data-umami-event-country="Швейцария" data-g="Швейцарии"><span class="vl-tf"><svg viewBox="0 0 30 20" aria-hidden="true"><rect width="30" height="20" fill="#d52b1e"/><rect x="13" y="4" width="4" height="12" fill="#fff"/><rect x="9" y="8" width="12" height="4" fill="#fff"/></svg></span>Швейцария</button><button type="button" class="vl-tab" role="tab" aria-selected="false" data-u="ЕС, сервисы и площадки Центральной Европы" data-n="Польша" data-umami-event="vl-country" data-umami-event-country="Польша" data-g="Польши"><span class="vl-tf"><svg viewBox="0 0 30 20" aria-hidden="true"><rect width="30" height="10" fill="#fff"/><rect y="10" width="30" height="10" fill="#dc143c"/></svg></span>Польша</button><button type="button" class="vl-tab" role="tab" aria-selected="false" data-u="ЕС, цифровые сервисы и площадки стран Балтии" data-n="Эстония" data-umami-event="vl-country" data-umami-event-country="Эстония" data-g="Эстонии"><span class="vl-tf"><svg viewBox="0 0 30 20" aria-hidden="true"><rect width="30" height="6.67" fill="#0072ce"/><rect y="6.67" width="30" height="6.67" fill="#000"/><rect y="13.33" width="30" height="6.67" fill="#fff"/></svg></span>Эстония</button></div>
  <div class="vl-res"><span class="vl-big" id="vl-big"><svg viewBox="0 0 30 20" aria-hidden="true"><rect width="30" height="20" fill="#fff"/><g fill="#b22234"><rect y="0" width="30" height="2.86"/><rect y="5.71" width="30" height="2.86"/><rect y="11.43" width="30" height="2.86"/><rect y="17.14" width="30" height="2.86"/></g><rect width="13" height="10.8" fill="#3c3b6e"/><g fill="#fff"><circle cx="3" cy="2.6" r=".7"/><circle cx="6.5" cy="2.6" r=".7"/><circle cx="10" cy="2.6" r=".7"/><circle cx="4.7" cy="5.4" r=".7"/><circle cx="8.3" cy="5.4" r=".7"/><circle cx="3" cy="8.2" r=".7"/><circle cx="6.5" cy="8.2" r=".7"/><circle cx="10" cy="8.2" r=".7"/></g></svg></span>
    <dl><dt>Страна по IP-базе</dt><dd class="vl-ok vl-stack" id="vl-name"><span class="on">США · Лос-Анджелес</span><span>США · Нью-Йорк</span><span>Финляндия</span><span>Швейцария</span><span>Польша</span><span>Эстония</span></dd><dt>Тип адреса</dt><dd>выделенный</dd><dt>Чаще берут для</dt><dd class="vl-use" id="vl-use"><span class="on">AI-сервисы, инструменты разработчиков, американские платформы</span><span>То же, что и Лос-Анджелес: американские сервисы и платформы</span><span>Северная Европа, ЕС, сервисы региона</span><span>Нейтральная юрисдикция, финансовые и банковские сервисы</span><span>ЕС, сервисы и площадки Центральной Европы</span><span>ЕС, цифровые сервисы и площадки стран Балтии</span></dd></dl></div>
  <p class="vl-note">Нажмите на флаг или потяните глобус.</p>
  <div class="vl-hero-cta">
    <a class="vl-btn" href="#countries" data-umami-event="vl-hero-cta">Выбрать страну →</a>
    <a class="vl-link" href="#what">Как это работает</a>
  </div>
</section>

<div class="vl-jump">
  <a href="#ai">Нейросети и разработка</a>
  <a href="#freelance">Платформы для фрилансеров</a>
  <a href="#geo">Гео-проверки</a>
  <a href="#countries">Страны и заказ</a>
</div>

## Что это такое, простыми словами {#what}

У каждого IP-адреса есть «страна», и сервисы определяют её не по месту, где стоит сервер, а по **базам IP-адресов**. Мы размещаем сервер в дата-центре в Нидерландах, но адрес, который вы получаете, в этих базах закреплён за другой страной. Для сайтов и сервисов вы выходите в интернет «из США», «из Швейцарии» и так далее.

Физически ваш трафик по-прежнему идёт через Нидерланды. Это значит, что **скорость и задержка будут такими же, как у нидерландского сервера**, а не такими, как у сервера внутри выбранной страны. При этом Нидерланды сейчас одна из самых быстрых и стабильных локаций Европы, так что скорость и стабильность соединения остаются на высоком уровне.

<div class="vl-flow" aria-hidden="true">
  <div class="vl-node"><span class="vl-ndot"></span><b>Сервер</b><span>Нидерланды</span></div>
  <div class="vl-wire"><i></i><em>IP числится в другой стране</em></div>
  <div class="vl-node vl-node-ip"><span class="vl-ndot"></span><b>IP-адрес</b><span>США · Финляндия · Швейцария · Польша · Эстония</span></div>
</div>

::: details Как это устроено
Страну IP-адреса определяют базы геолокации. Они берут данные из регистратора адресов (для Европы это RIPE) и из файла Geofeed, который публикует владелец сети. Мы обновляем эти данные, и базы подхватывают их по мере своих обновлений. Поэтому у разных баз новая страна может появиться не в один момент: об этом ниже, в разделе про проверку.
:::

## Для чего нужна виртуальная локация {#use}

Один продукт, задачи разные. Выберите свою.

### Нейросети и разработка {#ai}

Нейросети (ChatGPT, Claude, Midjourney и другие) смотрят не только на страну, но и на **репутацию IP**: адреса общих VPN попадают в блок-листы, отсюда капчи, дополнительные проверки и ограничения аккаунта. Для нейросети важен именно **конечный IP**, с которого вы заходите, и лучше, чтобы его **геолокация была постоянной**. IP, который меняется посреди сессии или каждый день, выглядит подозрительнее одного стабильного: так проще получить блокировку или повторную верификацию.

- **Постоянная геолокация:** один и тот же IP одной страны на каждый вход, а не «прыгающий» адрес.
- **Меньше проблем с верификацией:** аккаунт не видит смену страны при каждом входе.
- **Выделенный IP** значит, что вы не делите репутацию с тысячами незнакомцев.
- **Один адрес для всех инструментов:** браузер, редактор кода, генераторы, терминал.
- **Настройка за несколько минут:** страна выбирается при заказе.

### Платформы для фрилансеров {#freelance}

Платформы, которые платят вам деньги, чувствительны к несовпадению IP, часового пояса и страны аккаунта. **IP в стране основного рынка** снижает число лишних проверок.

- Стабильное подключение — часть гигиены наравне с нормальным паролем и двухфакторной защитой.
- Одна страна на постоянной основе лучше, чем смена адресов от случая к случаю.
- IP не заменяет остальное: платформы учитывают также платёжные данные, поведение и отпечаток браузера.

### Гео-проверки {#geo}

Как выглядит выдача, реклама, цены и доступность контента в другой стране. Выбираете страну, подключаетесь и смотрите глазами пользователя оттуда: удобно для проверки рекламных кампаний, сайтов и приложений.

## Что вы получаете и что стоит учесть {#limits}

<div class="vl-two">
<div class="vl-two-yes">

**Что вы получаете**

- Выделенный IP-адрес выбранной страны.
- **Пинг не проседает:** сервер физически в Нидерландах, поэтому задержка такая же, как у обычного нидерландского сервера, а не как у сервера на другом континенте.
- Один и тот же адрес для всех ваших инструментов.
- Привычные тарифы, приложение и протоколы.
- Настройка за несколько минут.
- Уже есть сервер? Заменим его на новый с IP нужной страны за 2,5 $, и вы продолжите работать как обычно.

</div>
<div class="vl-two-note">

**Что стоит учесть**

- Это IP дата-центра, а не домашний (не резидентный).
- Сохранность аккаунта и проверки на платформах зависят и от платежа, поведения и отпечатка браузера, а не только от IP.
- IP-базы обновляются не сразу: после заказа часть баз может ещё показывать старую страну. [Подробнее](#check).

</div>
</div>

DNS, WebRTC и часовой пояс нужно проверять отдельно: как, показано ниже.

## Как проверить, какую страну видит сервис {#check}

Подключитесь к серверу и проверьте, какую страну видит сервис.

::: info Проверка в Amnezia CheckUp
[Amnezia CheckUp](https://amnezia.org/ru/checkup) показывает, что сайты видят о вашем подключении: публичный IP и его страну, а также утечки DNS, IPv6 и WebRTC. Откройте его с включённым VPN: страна IP должна совпасть с выбранной, а утечек быть не должно.
:::

<div class="vl-geo">

::: details Почему некоторые сервисы могут показывать другую страну
Мы закрепляем страну IP-адреса в реестре RIPE и публикуем её в файле Geofeed как владелец сети. Эти данные используют крупные GeoIP-базы, например MaxMind, IP2Location и DB-IP, поэтому большинство сервисов показывают выбранную страну.

Единого источника геолокации не существует: часть сервисов берёт страну из собственных баз или других источников и обновляет их с задержкой. Мы не можем повлиять на то, как конкретный сервис определяет страну.

**Если нужный вам сервис показывает другую страну:**

1. Откройте Amnezia CheckUp и сравните результат с другими GeoIP-сервисами: если большинство показывает выбранную страну, адрес настроен правильно.
2. Подождите: базы обновляются не сразу, особенно после заказа.
3. Если сервис по-прежнему показывает не ту страну, напишите в [поддержку](/support): укажите сервис и что он показывает, мы посмотрим, что можно сделать.
:::

</div>

## Как подключить {#how}

Есть два способа, выберите свой.

**У вас новый сервер**

1. Выберите страну IP при заказе сервера на [нашем сайте](https://storage.googleapis.com/amnezia/host?m-path=/ru#tariffs).
2. Оплатите и дождитесь письма с данными сервера (обычно это несколько минут).
3. Установите VPN на сервер: [пошаговая инструкция](/quick-start).
4. Пройдите проверки из раздела выше.

**У вас уже есть сервер**

Если у вас уже есть сервер, мы заменим его на новый с IP нужной страны. Это стоит **2,5 $**. Выберите страну, а остальное сделаем мы.

1. Напишите в [поддержку](/support) и укажите, IP-адрес какой страны вам нужен.
2. Мы заменим ваш сервер на новый с IP этой страны.
3. Установите VPN на новый сервер: [пошаговая инструкция](/quick-start). Клиентам выдайте новые конфигурации.
4. Пройдите проверки из раздела выше.

Тарифы и возможности те же, что у обычных серверов, отличается только страна IP. Подобрать тариф помогает страница [«Какой тариф выбрать»](https://storage.googleapis.com/amnezia/wiki.host?m-path=/choose-plan.html).

## Правила использования {#rules}

Виртуальная локация предназначена для законного использования. Полные правила собраны в [Пользовательском соглашении](https://storage.googleapis.com/amnezia/host?m-path=/ru/terms-of-use).

При нарушениях мы можем ограничить или отключить сервер. Правила и ограничения самих сервисов, которыми вы пользуетесь, остаются в силе.

## Доступные страны {#countries}

Во всех случаях сервер физически находится в Нидерландах, отличается страна, в которой числится IP.

<div class="vl-cards">
  <div class="vl-cc"><span class="vl-cf"><svg viewBox="0 0 30 20" aria-hidden="true"><rect width="30" height="20" fill="#fff"/><g fill="#b22234"><rect y="0" width="30" height="2.86"/><rect y="5.71" width="30" height="2.86"/><rect y="11.43" width="30" height="2.86"/><rect y="17.14" width="30" height="2.86"/></g><rect width="13" height="10.8" fill="#3c3b6e"/><g fill="#fff"><circle cx="3" cy="2.6" r=".7"/><circle cx="6.5" cy="2.6" r=".7"/><circle cx="10" cy="2.6" r=".7"/><circle cx="4.7" cy="5.4" r=".7"/><circle cx="8.3" cy="5.4" r=".7"/><circle cx="3" cy="8.2" r=".7"/><circle cx="6.5" cy="8.2" r=".7"/><circle cx="10" cy="8.2" r=".7"/></g></svg></span><div class="vl-cn"><b>США, Лос-Анджелес</b><code>US-LA</code></div><span class="vl-cok">Доступно</span></div>
  <div class="vl-cc"><span class="vl-cf"><svg viewBox="0 0 30 20" aria-hidden="true"><rect width="30" height="20" fill="#fff"/><g fill="#b22234"><rect y="0" width="30" height="2.86"/><rect y="5.71" width="30" height="2.86"/><rect y="11.43" width="30" height="2.86"/><rect y="17.14" width="30" height="2.86"/></g><rect width="13" height="10.8" fill="#3c3b6e"/><g fill="#fff"><circle cx="3" cy="2.6" r=".7"/><circle cx="6.5" cy="2.6" r=".7"/><circle cx="10" cy="2.6" r=".7"/><circle cx="4.7" cy="5.4" r=".7"/><circle cx="8.3" cy="5.4" r=".7"/><circle cx="3" cy="8.2" r=".7"/><circle cx="6.5" cy="8.2" r=".7"/><circle cx="10" cy="8.2" r=".7"/></g></svg></span><div class="vl-cn"><b>США, Нью-Йорк</b><code>US-NY</code></div><span class="vl-cok">Доступно</span></div>
  <div class="vl-cc"><span class="vl-cf"><svg viewBox="0 0 30 20" aria-hidden="true"><rect width="30" height="20" fill="#fff"/><rect x="8" width="4.4" height="20" fill="#003580"/><rect y="7.8" width="30" height="4.4" fill="#003580"/></svg></span><div class="vl-cn"><b>Финляндия</b><code>FI</code></div><span class="vl-cok">Доступно</span></div>
  <div class="vl-cc"><span class="vl-cf"><svg viewBox="0 0 30 20" aria-hidden="true"><rect width="30" height="20" fill="#d52b1e"/><rect x="13" y="4" width="4" height="12" fill="#fff"/><rect x="9" y="8" width="12" height="4" fill="#fff"/></svg></span><div class="vl-cn"><b>Швейцария</b><code>CH</code></div><span class="vl-cok">Доступно</span></div>
  <div class="vl-cc"><span class="vl-cf"><svg viewBox="0 0 30 20" aria-hidden="true"><rect width="30" height="10" fill="#fff"/><rect y="10" width="30" height="10" fill="#dc143c"/></svg></span><div class="vl-cn"><b>Польша</b><code>PL</code></div><span class="vl-cok">Доступно</span></div>
  <div class="vl-cc"><span class="vl-cf"><svg viewBox="0 0 30 20" aria-hidden="true"><rect width="30" height="6.67" fill="#0072ce"/><rect y="6.67" width="30" height="6.67" fill="#000"/><rect y="13.33" width="30" height="6.67" fill="#fff"/></svg></span><div class="vl-cn"><b>Эстония</b><code>EE</code></div><span class="vl-cok">Доступно</span></div>
</div>

<div class="vl-cta" id="vl-cta">
  <div>
    <b>Выбрать страну и тариф</b>
    <span>Страна IP выбирается при заказе. Уже есть сервер? Заменим его на новый с нужной страной за 2,5 $.</span>
    <div class="vl-promo" id="vl-promo" hidden>Ваш промокод: <b class="vl-code"></b> · скидка <b class="vl-off"></b> до 30 декабря 2026</div>
  </div>
  <a class="vl-btn" href="https://storage.googleapis.com/amnezia/host?m-path=/ru#tariffs" data-umami-event="vl-order-cta">Amnezia Cloud Hosting →</a>
</div>

## Частые вопросы {#faq}

::: details Это резидентный IP?
Нет. Это IP-адрес дата-центра с гео нужной страны. Сервисы, которые отличают такие адреса от домашних, это видят.
:::

::: details Не заблокируют ли мой аккаунт?
Мы этого не гарантируем и не обещаем. Состояние аккаунта зависит от правил сервиса, платёжных данных, поведения и отпечатка браузера. Виртуальная локация даёт стабильный выделенный IP нужной страны, и этим её роль ограничена.
:::

::: details Не просядет ли пинг из-за другой страны IP?
Нет. Сервер физически находится в Нидерландах, а страна IP определяется по базам адресов и не меняет маршрут трафика. Пинг и скорость будут такими же, как у обычного нидерландского сервера, и не будут зависеть от выбранной страны.
:::

::: details Почему сервис показывает не ту страну?
Страну IP мы закрепляем в реестре RIPE и в файле Geofeed, и большинство GeoIP-баз её показывают. Но часть сервисов берёт страну из собственных источников и обновляет их с задержкой. Что проверить и что делать, написано [выше](#check).
:::

::: details Можно ли перейти на виртуальную локацию, если у меня уже есть сервер?
Да. Мы заменим ваш сервер на новый с IP нужной страны за **2,5 $**. Напишите в [поддержку](/support), и мы всё организуем.
:::

::: details Какой тариф выбрать?
Так же, как для обычного сервера: смотрите страницу [«Какой тариф выбрать»](https://storage.googleapis.com/amnezia/wiki.host?m-path=/choose-plan.html).
:::

<style>
.vl-jump { display: flex; flex-wrap: wrap; gap: 8px; margin: 18px 0 8px; }
.vp-doc .vl-jump a { padding: 7px 14px; border: 1px solid var(--vp-c-divider); border-radius: 999px; background: var(--vp-c-bg-soft); color: var(--vp-c-text-1); font-size: 14px; font-weight: 600; text-decoration: none; }
.vp-doc .vl-jump a:hover { border-color: var(--vp-c-brand-1); color: var(--vp-c-brand-1); text-decoration: none; }
.vl-hero { --vl-a: var(--vp-c-brand-1); --vl-dot: 14, 140, 62; --vl-s0: #ffffff; --vl-s1: #dcebe2; --vl-rim: rgba(14, 140, 62, .4); --vl-pin: #1b2a20; --vl-ring: #0e8c3e; position: relative; overflow: hidden; margin: 18px 0 14px; padding: 26px 26px 22px; border: 1px solid var(--vp-c-brand-1); border-radius: 22px; background: radial-gradient(120% 90% at 0% 0%, color-mix(in srgb, var(--vp-c-brand-1) 22%, transparent), transparent 60%), radial-gradient(90% 80% at 100% 100%, color-mix(in srgb, var(--vp-c-brand-1) 12%, transparent), transparent 60%), var(--vp-c-bg-soft); isolation: isolate; touch-action: pan-y; }
html.dark .vl-hero { --vl-dot: 53, 240, 105; --vl-s0: #223229; --vl-s1: #121815; --vl-rim: rgba(53, 240, 105, .4); --vl-pin: #ffffff; --vl-ring: #35f069; }
.vl-hero { cursor: grab; }
.vl-hero button, .vl-hero a { cursor: pointer; }
.vl-chip { display: inline-flex; align-items: center; gap: 8px; padding: 4px 12px; border-radius: 999px; background: var(--vp-c-bg); border: 1px solid var(--vl-a); font-size: 12.5px; font-weight: 700; letter-spacing: .03em; color: var(--vl-a); }
.vl-chip i { width: 8px; height: 8px; border-radius: 50%; background: var(--vl-a); animation: vl-pulse 1.8s ease-out infinite; }
@keyframes vl-pulse { 0% { box-shadow: 0 0 0 0 color-mix(in srgb, var(--vl-a) 70%, transparent); } 100% { box-shadow: 0 0 0 9px transparent; } }
.vp-doc .vl-hero .vl-h { margin: 14px 0 8px; font-size: clamp(36px, 5.4vw, 56px); font-weight: 800; line-height: 1.08; letter-spacing: -.03em; }
.vl-rot { display: inline-grid; }
.vl-rot > span { background: linear-gradient(90deg, var(--vp-c-brand-1), #0ea5b7); -webkit-background-clip: text; background-clip: text; -webkit-text-fill-color: transparent; padding-bottom: .08em; }
html.dark .vl-rot > span { background-image: linear-gradient(90deg, #35f069, #22d3ee); }
.vl-rot > span, .vl-use > span, .vl-stack > span { grid-area: 1 / 1; visibility: hidden; }
.vl-rot > span.on, .vl-use > span.on, .vl-stack > span.on { visibility: visible; }
.vl-rot > span.vl-in { animation: vl-swap .5s ease-out; }
@keyframes vl-swap { from { opacity: 0; transform: translateY(.35em); } to { opacity: 1; transform: none; } }
.vp-doc .vl-hero .vl-sub { margin: 0 0 18px; max-width: 460px; font-size: 16px; line-height: 1.55; color: var(--vp-c-text-2); }
.vl-tabs { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 14px; }
.vp-doc .vl-hero .vl-tab { display: inline-flex; align-items: center; gap: 8px; padding: 6px 12px 6px 8px; border: 1px solid var(--vp-c-divider); border-radius: 10px; background: color-mix(in srgb, var(--vp-c-bg) 82%, transparent); color: var(--vp-c-text-1); font: 600 13px var(--vp-font-family-mono); cursor: pointer; }
.vl-hero .vl-tab[aria-selected="true"] { border-color: var(--vl-a); box-shadow: 0 0 0 1px var(--vl-a) inset; }
.vl-tf { width: 24px; height: 16px; border-radius: 3px; overflow: hidden; flex: none; box-shadow: 0 0 0 1px rgba(128, 128, 128, .35); }
.vl-tf svg, .vl-big svg { display: block; width: 100%; height: 100%; }
.vl-res { display: grid; grid-template-columns: 90px 1fr; gap: 20px; align-items: center; max-width: 470px; padding: 14px; border: 1px solid var(--vp-c-divider); border-radius: 16px; background: color-mix(in srgb, var(--vp-c-bg) 80%, transparent); backdrop-filter: blur(8px); }
.vl-big { position: relative; width: 90px; height: 60px; border-radius: 7px; overflow: hidden; box-shadow: 0 0 0 1px rgba(128, 128, 128, .35), 0 8px 18px -10px rgba(0, 0, 0, .6); }
.vl-res dl { display: grid; grid-template-columns: auto 1fr; gap: 4px 14px; margin: 0; font-size: 13.5px; }
.vl-res dt { color: var(--vp-c-text-2); }
.vl-res dd { margin: 0; font-weight: 700; font-family: var(--vp-font-family-mono); }
.vl-res dd.vl-use { display: grid; font-family: var(--vp-font-family-base); font-weight: 600; font-size: 13.5px; line-height: 1.4; }
.vl-res dd.vl-stack { display: grid; }
.vl-res dd.vl-ok { color: var(--vl-a); }
.vp-doc .vl-hero .vl-note { margin: 8px 0 0; font-size: 12.5px; color: var(--vp-c-text-3); }
.vl-hero-cta { display: flex; flex-wrap: wrap; align-items: center; gap: 16px; margin-top: 18px; }
.vp-doc .vl-hero .vl-link { font-weight: 600; text-decoration: none; }
.vl-hero::before { content: ""; position: absolute; inset: 0; z-index: 1; pointer-events: none; background: linear-gradient(90deg, color-mix(in srgb, var(--vp-c-bg-soft) 65%, transparent) 0%, color-mix(in srgb, var(--vp-c-bg-soft) 30%, transparent) 45%, transparent 78%); }
.vl-hero > *:not(.vl-gl) { position: relative; z-index: 2; }
.vl-gl { position: absolute; z-index: 0; right: 14px; top: 50%; width: 480px; height: 480px; transform: translateY(-50%); }
.vl-gl canvas { position: absolute; left: -20%; top: -20%; width: 140%; height: 140%; display: block; }
.vl-hero > .vl-back { display: none; position: absolute; z-index: 3; right: 16px; top: 14px; padding: 5px 12px; border: 1px solid var(--vp-c-divider); border-radius: 999px; background: var(--vp-c-bg); color: var(--vp-c-text-1); font-size: 13px; font-weight: 600; cursor: pointer; }
.vl-hero > .vl-back:hover { border-color: var(--vp-c-brand-1); color: var(--vp-c-brand-1); }
.vl-rip > .vl-back { display: block; }
@media (min-width: 1280px) {
  .vl-hero { display: grid; grid-template-columns: minmax(0, 1fr) 380px; column-gap: 0; align-content: start; }
  .vl-hero > .vl-chip { grid-column: 1; grid-row: 1; justify-self: start; }
  .vl-hero > .vl-h { grid-column: 1 / -1; grid-row: 2; }
  .vl-hero > .vl-sub { grid-column: 1; grid-row: 3; }
  .vl-hero > .vl-tabs { grid-column: 1; grid-row: 4; }
  .vl-hero > .vl-hero-cta { grid-column: 1; grid-row: 5; margin-top: 8px; }
  .vl-hero > .vl-res { grid-column: 1 / -1; grid-row: 6; margin-top: 12px; max-width: none; }
  .vl-res dd.vl-use { max-width: 250px; }
  .vl-hero > .vl-note { grid-column: 1 / -1; grid-row: 7; }
  .vl-gl { width: 450px; height: 450px; right: -8px; top: 0; transform: none; }
  .vl-res dl { display: grid; grid-auto-flow: column; grid-template-rows: auto auto; grid-template-columns: none; grid-auto-columns: auto; column-gap: 28px; row-gap: 2px; align-items: start; }
}

@media (max-width: 1279px) {
  .vl-hero { display: flex; flex-direction: column; }
  .vl-hero::before { display: none; }
  .vl-hero > .vl-chip { order: 1; align-self: flex-start; }
  .vl-hero > .vl-h { order: 2; }
  .vl-hero > .vl-sub { order: 3; }
  .vl-hero > .vl-gl { order: 4; position: relative; z-index: 0; right: auto; top: auto; transform: none; width: 100%; height: 230px; margin: 2px 0 6px; }
  .vl-hero > .vl-tabs { order: 5; }
  .vl-hero > .vl-res { order: 6; }
  .vl-hero > .vl-note { order: 7; }
  .vl-hero > .vl-hero-cta { order: 8; }
}
@media (max-width: 820px) {
  .vl-desk { display: none; }
  .vl-hero > .vl-back { top: 70px; right: 14px; }
  .vl-res { grid-template-columns: 64px 1fr; gap: 12px; padding: 10px 12px; }
  .vl-res .vl-big { width: 64px; height: 43px; }
  .vl-res dl { gap: 2px 10px; font-size: 13px; }
  .vl-res dl > dt:nth-of-type(2), .vl-res dl > dd:nth-of-type(2) { display: none; }
  .vl-res dd.vl-use { font-size: 12.5px; line-height: 1.3; }
}
@media (max-width: 760px) { .vl-chip { border-radius: 14px; line-height: 1.3; } .vl-hero { padding: 20px 16px 18px; } }
@media (prefers-reduced-motion: reduce) { .vl-chip i, .vl-rot > span.vl-in { animation: none; } }
.vl-tiles { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 12px; margin: 18px 0 8px; }
.vl-tiles > div { padding: 14px 16px; border: 1px solid var(--vp-c-brand-1); border-radius: 14px; background: var(--vp-c-brand-softer, var(--vp-c-bg-soft)); }
.vl-tiles b { display: block; margin-bottom: 4px; font-size: 15px; }
.vl-tiles span { display: block; font-size: 13.5px; line-height: 1.45; color: var(--vp-c-text-2); }
.vl-two { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 14px; margin: 14px 0; }
.vl-two > div { padding: 4px 18px 8px; border-radius: 14px; border: 1px solid var(--vp-c-divider); }
.vl-two-yes { border-color: var(--vp-c-brand-1) !important; background: var(--vp-c-brand-softer, var(--vp-c-bg-soft)); }
.vl-two-note { background: var(--vp-c-bg-soft); }
.vl-two ul { padding-left: 18px; }
.vl-two li { margin: 6px 0; font-size: 14.5px; }
@media (max-width: 760px) { .vl-tiles, .vl-two { grid-template-columns: 1fr; } }
.vl-todo { padding: 1px 8px; border: 1px dashed #d97706; border-radius: 6px; background: rgba(245, 158, 11, .12); color: #b45309; font-size: .92em; }
html.dark .vl-todo { color: #fbbf24; }
.vl-todo-block { padding: 4px 16px; border: 1px dashed #d97706; border-radius: 12px; }
.vl-table-wrap { overflow-x: auto; }
.vl-cta { display: flex; align-items: center; justify-content: space-between; gap: 18px; margin: 22px 0; padding: 18px 20px; border: 1px solid var(--vp-c-brand-1); border-radius: 16px; background: var(--vp-c-brand-softer, var(--vp-c-bg-soft)); }
.vl-cta b { display: block; font-size: 18px; }
.vl-cta span { color: var(--vp-c-text-2); font-size: 14px; }
.vl-promo { margin-top: 8px; padding: 6px 10px; border-radius: 8px; background: var(--vp-c-bg); border: 1px dashed var(--vp-c-brand-1); font-size: 14px; }
.vl-promo[hidden] { display: none; }
.vl-promo b { display: inline; font-size: inherit; }
.vp-doc .vl-btn { flex: none; padding: 11px 22px; border-radius: 999px; background: linear-gradient(90deg, var(--vp-c-brand-1), #0ea5b7); color: #fff; font-weight: 700; text-decoration: none; white-space: nowrap; box-shadow: 0 8px 24px -8px color-mix(in srgb, var(--vp-c-brand-1) 70%, transparent); }
html.dark .vp-doc .vl-btn { background: linear-gradient(90deg, #35f069, #22d3ee); color: #04190b; }
.vp-doc .vl-btn:hover { filter: brightness(1.08); text-decoration: none; }
@media (max-width: 640px) { .vl-cta { flex-direction: column; align-items: stretch; } .vp-doc .vl-btn { text-align: center; } }
.vl-rot small { margin-left: 14px; padding: 3px 12px; border: 1px solid var(--vp-c-divider); border-radius: 999px; font-size: .34em; font-weight: 700; letter-spacing: 0; vertical-align: .55em; background-color: var(--vp-c-bg); -webkit-text-fill-color: var(--vp-c-text-2); }

/* ===== Оформление тела статьи ===== */
.vp-doc._virtual-location { counter-reset: vlsec; --vl-g: var(--vp-c-brand-1); --vl-glow: rgba(14, 165, 183, .07); }
html.dark .vp-doc._virtual-location { --vl-g: #35f069; --vl-glow: rgba(53, 240, 105, .07); }
._virtual-location .amz-section { position: relative; overflow: hidden; background: radial-gradient(520px 220px at 100% 0, var(--vl-glow), transparent 70%), var(--amz-card-bg); }
._virtual-location .amz-section::before { content: ""; position: absolute; left: 32px; right: 32px; top: 0; height: 2px; border-radius: 0 0 2px 2px; background: linear-gradient(90deg, var(--vl-g), #22d3ee 55%, transparent); opacity: .85; }
._virtual-location .amz-section > h2:first-child { display: flex; align-items: center; gap: 14px; margin: 26px 0 18px; font-size: 24px; line-height: 1.25; letter-spacing: -.02em; }
._virtual-location .amz-section > h2:first-child::before { counter-increment: vlsec; content: counter(vlsec, decimal-leading-zero); flex: none; display: inline-grid; place-items: center; min-width: 38px; height: 28px; padding: 0 8px; border: 1px solid color-mix(in srgb, var(--vl-g) 45%, transparent); border-radius: 999px; background: color-mix(in srgb, var(--vl-g) 10%, transparent); color: var(--vl-g); font: 700 13px/1 var(--vp-font-family-mono); letter-spacing: .02em; }
._virtual-location h2 .header-anchor { top: 50%; transform: translateY(-50%); }

/* схема «сервер → IP» */
.vl-flow { display: flex; align-items: stretch; gap: 0; margin: 18px 0 10px; }
.vl-node { flex: 1 1 0; display: flex; flex-direction: column; gap: 2px; padding: 14px 16px; border: 1px solid var(--vp-c-divider); border-radius: 14px; background: var(--vp-c-bg); }
.vl-node b { font-size: 16px; }
.vl-node > span:last-child { font-size: 13px; color: var(--vp-c-text-2); }
.vl-node-ip { border-color: color-mix(in srgb, var(--vl-g) 55%, transparent); background: color-mix(in srgb, var(--vl-g) 8%, var(--vp-c-bg)); }
.vl-ndot { width: 9px; height: 9px; margin-bottom: 6px; border-radius: 50%; background: #ffb547; box-shadow: 0 0 0 4px rgba(255, 181, 71, .22); }
.vl-node-ip .vl-ndot { background: var(--vl-g); box-shadow: 0 0 0 4px color-mix(in srgb, var(--vl-g) 25%, transparent); }
.vl-wire { flex: 0 0 auto; width: 26%; min-width: 120px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 6px; padding: 0 10px; }
.vl-wire i { position: relative; width: 100%; height: 2px; background: linear-gradient(90deg, #ffb547, var(--vl-g)); border-radius: 2px; }
.vl-wire i::after { content: ""; position: absolute; right: -1px; top: -4px; border: 5px solid transparent; border-left: 8px solid var(--vl-g); }
.vl-wire i::before { content: ""; position: absolute; left: 0; top: -3px; width: 8px; height: 8px; border-radius: 50%; background: #fff; box-shadow: 0 0 8px var(--vl-g); animation: vl-run 2.4s ease-in-out infinite; }
@keyframes vl-run { 0% { left: 0; opacity: 0; } 15% { opacity: 1; } 85% { opacity: 1; } 100% { left: calc(100% - 8px); opacity: 0; } }
.vl-wire em { font-size: 12px; font-style: normal; line-height: 1.3; text-align: center; color: var(--vp-c-text-2); }
@media (max-width: 640px) { .vl-flow { flex-direction: column; } .vl-wire { width: auto; min-width: 0; flex-direction: row; padding: 8px 4px; } .vl-wire i { width: 2px; height: 28px; background: linear-gradient(180deg, #ffb547, var(--vl-g)); } .vl-wire i::after { right: auto; left: -4px; top: auto; bottom: -1px; border: 5px solid transparent; border-top: 8px solid var(--vl-g); border-left-color: transparent; } .vl-wire i::before { display: none; } }

/* типы использования */
._virtual-location h3#ai, ._virtual-location h3#freelance, ._virtual-location h3#geo { display: flex; align-items: center; gap: 12px; margin-top: 30px; }
._virtual-location h3#ai::before, ._virtual-location h3#freelance::before, ._virtual-location h3#geo::before { content: ""; flex: none; width: 36px; height: 36px; border-radius: 11px; background-color: color-mix(in srgb, var(--vl-g) 14%, transparent); box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--vl-g) 35%, transparent); background-position: center; background-repeat: no-repeat; background-size: 20px 20px; }
._virtual-location h3#ai::before { background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%230a9aae' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Crect x='6' y='6' width='12' height='12' rx='2'/%3E%3Cpath d='M9 2v3M15 2v3M9 19v3M15 19v3M2 9h3M2 15h3M19 9h3M19 15h3'/%3E%3C/svg%3E"); }
html.dark ._virtual-location h3#ai::before { background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%2335f069' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Crect x='6' y='6' width='12' height='12' rx='2'/%3E%3Cpath d='M9 2v3M15 2v3M9 19v3M15 19v3M2 9h3M2 15h3M19 9h3M19 15h3'/%3E%3C/svg%3E"); }
._virtual-location h3#freelance::before { background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%230a9aae' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Crect x='3' y='7' width='18' height='13' rx='2'/%3E%3Cpath d='M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 13h18'/%3E%3C/svg%3E"); }
html.dark ._virtual-location h3#freelance::before { background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%2335f069' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Crect x='3' y='7' width='18' height='13' rx='2'/%3E%3Cpath d='M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 13h18'/%3E%3C/svg%3E"); }
._virtual-location h3#geo::before { background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%230a9aae' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Ccircle cx='12' cy='12' r='9'/%3E%3Cpath d='M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18'/%3E%3C/svg%3E"); }
html.dark ._virtual-location h3#geo::before { background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%2335f069' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Ccircle cx='12' cy='12' r='9'/%3E%3Cpath d='M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18'/%3E%3C/svg%3E"); }

/* блоки-подсказки */
._virtual-location .custom-block { border: 1px solid var(--vp-c-divider); border-left-width: 4px; border-radius: 12px; padding: 14px 16px; }
._virtual-location .custom-block.warning { border-color: rgba(245, 158, 11, .35); border-left-color: #f59e0b; background: rgba(245, 158, 11, .08); }
._virtual-location .custom-block.info { border-color: color-mix(in srgb, var(--vl-g) 30%, transparent); border-left-color: var(--vl-g); background: color-mix(in srgb, var(--vl-g) 6%, transparent); }
._virtual-location .custom-block .custom-block-title { font-weight: 700; margin-bottom: 4px; }

/* плюсы и ограничения */
.vl-two ul { list-style: none; padding: 0; }
.vl-two li { position: relative; margin: 10px 0; padding-left: 30px; line-height: 1.5; }
.vl-two li::before { position: absolute; left: 0; top: 1px; display: inline-grid; place-items: center; width: 20px; height: 20px; border-radius: 50%; font-size: 12px; font-weight: 800; }
.vl-two-yes li::before { content: "✓"; background: color-mix(in srgb, var(--vl-g) 22%, transparent); color: var(--vl-g); }
.vl-two-note li::before { content: "!"; background: rgba(245, 158, 11, .2); color: #d97706; }
html.dark .vl-two-note li::before { color: #fbbf24; }
.vl-two > div > p:first-child strong { display: inline-block; padding: 3px 12px; border-radius: 999px; font-size: 13px; letter-spacing: .02em; }
.vl-two-yes > p:first-child strong { background: color-mix(in srgb, var(--vl-g) 18%, transparent); color: var(--vl-g); }
.vl-two-note > p:first-child strong { background: rgba(245, 158, 11, .16); color: #d97706; }
html.dark .vl-two-note > p:first-child strong { color: #fbbf24; }

/* шаги подключения */
._virtual-location ol { list-style: none; padding: 0; margin: 14px 0 22px; counter-reset: vlst; }
._virtual-location ol > li { position: relative; margin: 0; padding: 4px 0 18px 52px; counter-increment: vlst; }
._virtual-location ol > li > p { margin: 0; }
._virtual-location ol > li::before { content: counter(vlst); position: absolute; left: 0; top: 0; display: grid; place-items: center; width: 34px; height: 34px; border-radius: 50%; background: linear-gradient(135deg, var(--vl-g), #22d3ee); color: #04190b; font-weight: 800; font-size: 15px; box-shadow: 0 0 0 4px color-mix(in srgb, var(--vl-g) 16%, transparent); }
._virtual-location ol > li::after { content: ""; position: absolute; left: 16px; top: 40px; bottom: 2px; width: 2px; background: linear-gradient(var(--vl-g), transparent); opacity: .4; }
._virtual-location ol > li:last-child { padding-bottom: 4px; }
._virtual-location ol > li:last-child::after { display: none; }

/* страны */
.vl-cards { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 12px; margin: 18px 0; }
.vl-cc { position: relative; display: flex; flex-direction: column; gap: 12px; padding: 16px; border: 1px solid var(--vp-c-divider); border-radius: 16px; background: var(--vp-c-bg); transition: transform .18s ease, border-color .18s ease, box-shadow .18s ease; }
.vl-cc:hover { transform: translateY(-3px); border-color: color-mix(in srgb, var(--vl-g) 55%, transparent); box-shadow: 0 10px 28px -14px var(--vl-g); }
.vl-cf { display: block; width: 52px; height: 35px; border-radius: 6px; overflow: hidden; box-shadow: 0 0 0 1px rgba(255, 255, 255, .25), 0 6px 14px -6px rgba(0, 0, 0, .5); }
.vl-cf svg { display: block; width: 100%; height: 100%; }
.vl-cn { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
.vl-cn b { font-size: 15.5px; line-height: 1.25; }
.vl-cok { align-self: flex-start; display: inline-flex; align-items: center; gap: 6px; padding: 3px 10px; border-radius: 999px; background: color-mix(in srgb, var(--vl-g) 14%, transparent); color: var(--vl-g); font-size: 12.5px; font-weight: 700; }
.vl-cok::before { content: ""; width: 7px; height: 7px; border-radius: 50%; background: var(--vl-g); box-shadow: 0 0 0 3px color-mix(in srgb, var(--vl-g) 28%, transparent); }
@media (max-width: 760px) { .vl-cards { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
@media (max-width: 420px) { .vl-cards { grid-template-columns: 1fr; } }

/* блок заказа */
.vl-cta { position: relative; overflow: hidden; padding: 22px 24px; border-color: color-mix(in srgb, var(--vl-g) 60%, transparent); background: radial-gradient(circle at 94% 50%, transparent 0 46px, color-mix(in srgb, var(--vl-g) 28%, transparent) 47px 48px, transparent 49px 84px, color-mix(in srgb, var(--vl-g) 20%, transparent) 85px 86px, transparent 87px 124px, color-mix(in srgb, var(--vl-g) 12%, transparent) 125px 126px, transparent 127px), linear-gradient(120deg, color-mix(in srgb, var(--vl-g) 14%, transparent), transparent 70%), var(--vp-c-bg); }
.vl-cta > * { position: relative; }
.vl-cta b { font-size: 20px; letter-spacing: -.01em; }

/* вопросы */
._virtual-location details.details { border: 1px solid var(--vp-c-divider); border-radius: 12px; background: var(--vp-c-bg); transition: border-color .15s ease; }
._virtual-location details.details:hover, ._virtual-location details.details[open] { border-color: color-mix(in srgb, var(--vl-g) 50%, transparent); }
._virtual-location details.details > summary { position: relative; padding: 14px 44px 14px 18px; cursor: pointer; font-weight: 700; list-style: none; }
._virtual-location details.details > summary::marker, ._virtual-location details.details > summary::-webkit-details-marker { display: none; content: ""; }
._virtual-location details.details > summary::after { content: "+"; position: absolute; right: 14px; top: 50%; width: 24px; height: 24px; margin-top: -12px; display: grid; place-items: center; border-radius: 50%; background: color-mix(in srgb, var(--vl-g) 16%, transparent); color: var(--vl-g); font-size: 17px; font-weight: 700; transition: transform .2s ease; }
._virtual-location details.details[open] > summary::after { content: "−"; transform: rotate(180deg); }
._virtual-location details.details > :not(summary) { margin-left: 18px; margin-right: 18px; }

/* быстрые ссылки под шапкой */
.vp-doc .vl-jump a { background: var(--vp-c-bg); }
.vp-doc .vl-jump a::before { content: "▸"; margin-right: 8px; font-size: 12px; color: var(--vl-g, var(--vp-c-brand-1)); }
.vp-doc .vl-jump a { transition: border-color .15s ease, transform .15s ease; }
.vp-doc .vl-jump a:hover { border-color: color-mix(in srgb, var(--vl-g, var(--vp-c-brand-1)) 60%, transparent); transform: translateY(-1px); }
@media (prefers-reduced-motion: reduce) { .vl-wire i::before { animation: none; display: none; } .vl-cc { transition: none; } }

/* перекрытия темы */
.vp-doc._virtual-location .vl-two ul, .vp-doc._virtual-location ol { list-style: none; padding-left: 0; }
.vp-doc._virtual-location .vl-two li, .vp-doc._virtual-location ol > li { list-style: none; }
.vp-doc._virtual-location .vl-two li { padding-left: 30px; }
.vp-doc._virtual-location ol > li { padding-left: 52px; }
.vp-doc._virtual-location ol > li::marker, .vp-doc._virtual-location .vl-two li::marker { content: ""; }
.vp-doc._virtual-location details.details { padding: 0; margin: 10px 0; }
.vp-doc._virtual-location details.details > summary { margin: 0; padding: 14px 48px 14px 18px; line-height: 1.4; min-height: 0; }
.vp-doc._virtual-location details.details > :not(summary) { margin-top: 0; margin-bottom: 14px; }
.vl-cn code { flex: none; white-space: nowrap; }
.vl-cn b { min-width: 0; }
@media (max-width: 420px) { .vl-cc { display: grid; grid-template-columns: 52px 1fr; column-gap: 14px; row-gap: 8px; align-items: center; } .vl-cc .vl-cf { grid-row: span 2; } .vl-cc .vl-cok { grid-column: 2; } }

.vp-doc._virtual-location details.details > :not(summary) { margin-left: 0 !important; margin-right: 0 !important; padding: 0 18px !important; box-sizing: border-box; }
.vp-doc._virtual-location details.details > :not(summary):last-child { padding-bottom: 4px !important; }

.vp-doc._virtual-location .vl-geo { margin: 16px 0; }
.vp-doc._virtual-location .vl-geo details.details { border-color: rgba(245, 158, 11, .45); background: color-mix(in srgb, #f59e0b 8%, var(--vp-c-bg)); }
.vp-doc._virtual-location .vl-geo details.details:hover, .vp-doc._virtual-location .vl-geo details.details[open] { border-color: rgba(245, 158, 11, .75); }
.vp-doc._virtual-location .vl-geo details.details > summary::after { background: rgba(245, 158, 11, .2); color: #b45309; }
html.dark .vp-doc._virtual-location .vl-geo details.details > summary::after { color: #fbbf24; }

.vp-doc._virtual-location .vl-geo details.details > summary { padding: 14px 18px 14px 46px; }
.vp-doc._virtual-location .vl-geo details.details > summary::after { display: none; }
.vp-doc._virtual-location .vl-geo details.details > summary::before { content: "›"; position: absolute; left: 14px; top: 50%; width: 24px; height: 24px; margin-top: -12px; display: grid; place-items: center; border-radius: 50%; background: rgba(245, 158, 11, .2); color: #b45309; font-size: 22px; font-weight: 700; line-height: 1; padding-bottom: 3px; box-sizing: border-box; transition: transform .2s ease; }
html.dark .vp-doc._virtual-location .vl-geo details.details > summary::before { color: #fbbf24; }
.vp-doc._virtual-location .vl-geo details.details[open] > summary::before { transform: rotate(90deg); }
</style>
