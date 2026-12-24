---
title: "Быстрый старт: VPN за 5 минут"
description: "Пошаговая инструкция для новичков: возьмите данные сервера, установите AmneziaVPN, поставьте VPN на сервер, подключитесь и настройте раздельное туннелирование."
head:
  - - meta
    - name: keywords
      content: быстрый старт, vpn за 5 минут, для новичков, amneziavpn, установка vpn, первое подключение, раздельное туннелирование
---

<script setup>
import { onMounted, onUnmounted } from 'vue'
import { initQuickStart } from './components/quick-start-progress.js'
import './components/quick-start.css'

const L = {"path": "Ваш путь", "of": "из", "required": "Обязательно", "short": ["Данные сервера", "Установить AmneziaVPN", "VPN на сервер", "Обновить пакеты", "Подключиться и проверить", "Раздельное туннелирование"], "skipNote": "✕ — шаг пропущен: вернитесь к нему или отметьте, когда сделаете", "skipTitle": "Шаг пропущен: вернитесь к нему или отметьте, когда сделаете", "mark": "Отметить: у меня так", "markSplit": "Отметить: настроил(а)", "marked": "✓ Отмечено", "toastAll": "Все шесть шагов пройдены. Готово!", "fin": [["Остался последний шаг", "Раздельное туннелирование — и всё готово", "Когда настроите и отметите шаг, путь будет пройден."], ["Готово", "VPN настроен и защищён", "Банки и Госуслуги работают, а адрес вашего сервера не светится."]], "hrefs": ["#s1", "#s2", "#s3", "#s4", "#s5", "/split-tunneling"], "stepOf_tpl": ""}
L.toastN = (n, t) => "Отмечено: пройдено " + n + " из " + t + " шагов"

let off
onMounted(() => { off = initQuickStart(L) })
onUnmounted(() => off && off())
</script>

# 🚀 Быстрый старт: VPN за 5 минут

<p class="qs-lead">Поставим VPN на ваш сервер и подключим первое устройство. Командная строка не понадобится: приложение <b>AmneziaVPN</b> само всё установит. После каждого шага нажимайте «Отметить»: карточка «Ваш путь» покажет, что уже сделано, и запомнит это в вашем браузере.</p>

<nav class="qs-bp" aria-label="Я только начинаю"><div class="qs-hd"><span class="qs-ey">Я только начинаю</span><b class="qs-now">6 шагов · ~15 мин</b></div><ol><li class="" data-n="1"><a href="#s1"><span class="qs-n">1</span><span class="qs-t">Возьмите данные сервера</span><span class="qs-m">~1 мин</span></a></li><li class="" data-n="2"><a href="#s2"><span class="qs-n">2</span><span class="qs-t">Установите AmneziaVPN</span><span class="qs-m">~2 мин</span></a></li><li class="" data-n="3"><a href="#s3"><span class="qs-n">3</span><span class="qs-t">Установите VPN на сервер</span><span class="qs-m">~5 мин</span></a></li><li class="" data-n="4"><a href="#s4"><span class="qs-n">4</span><span class="qs-t">Обновите пакеты на сервере</span><span class="qs-m">~1 мин</span></a></li><li class="" data-n="5"><a href="#s5"><span class="qs-n">5</span><span class="qs-t">Подключитесь и проверьте</span><span class="qs-m">~1 мин</span></a></li><li class="req" data-n="6"><a href="/split-tunneling"><span class="qs-alert" aria-hidden="true"><svg viewBox="0 0 24 24" width="100%" height="100%" aria-hidden="true"><path d="M12 3.2 22 20.5H2z" fill="currentColor" fill-opacity=".18" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M12 9.5v5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><circle cx="12" cy="17.6" r="1.25" fill="currentColor"/></svg></span><span class="qs-n">6</span><span class="qs-t">Настройте раздельное туннелирование</span><span class="qs-m">обязательно</span></a></li></ol></nav>

<div id="qs-pin" class="qs-pin"></div>

::: info Что нужно
Сервер на Linux и телефон или компьютер. Сервер можно взять у любого подходящего хостинга. В качестве примера настройки мы использовали сервер [Amnezia Hosting](https://storage.googleapis.com/amnezia/host). Если сервер у другого хостинга, проверьте [требования к серверу](/vpn-setup#requirements).
:::

## Шаг 1. Возьмите данные сервера {#s1}

<p>Данные сервера приходят на почту, указанную при заказе. Найдите письмо с данными сервера. Те же значения есть в личном кабинете: сервер появляется в разделе <b>Server</b>. Нужны три значения:</p>
<ul><li><b>IP-адрес</b> сервера (<code>IP address</code>);</li><li><b>имя пользователя</b> (<code>Username</code>, обычно <code>root</code>);</li><li><b>пароль</b> (<code>Password</code>; в личном кабинете, чтобы увидеть его, нажмите значок глаза).</li></ul>

<figure class="qs-fig" style="max-width:560px"><img src="/img/quick-start/cabinet.webp" alt="Раздел Server в личном кабинете: рамки и номера 1–3 показывают, какие значения копировать" width="965" height="432" loading="lazy"><figcaption>Раздел «Server» в личном кабинете (значения в примере условные). Рамки и номера <b>1–3</b>: что копировать. Изображение можно увеличить.</figcaption></figure>

<div class="qs-check"><div class="qs-bt"><span class="qs-mk">i</span>Что копировать и когда</div><ol class="qs-nbl"><li><span class="qs-nb">1</span><span><b>IP address</b>: нажмите значок копирования ⧉ справа от значения и вставьте его в приложении в поле «IP-адрес[:порт] сервера» (шаг 3).</span></li><li><span class="qs-nb">2</span><span><b>Username</b>: обычно <code>root</code>. Его можно скопировать значком ⧉ рядом.</span></li><li><span class="qs-nb">3</span><span><b>Password</b>: значок ⧉ копирует пароль, значок глаза показывает его на экране.</span></li></ol><p>Копируйте и вставляйте <b>по одному значению</b>: скопировали, переключились в приложение, вставили в поле с тем же номером.</p></div>

::: warning Никому не передавайте эти данные
Поддержка никогда не попросит ваш пароль.
:::

<div class="qs-check" data-cp="c1"><div class="qs-bt"><span class="qs-mk">✓</span>Что вы должны увидеть</div><p>Три значения у вас под рукой: IP-адрес, имя пользователя и пароль.</p><button class="qs-done-btn" type="button" data-done="c1">Отметить: у меня так</button></div>

## Шаг 2. Установите приложение AmneziaVPN {#s2}

Скачайте **AmneziaVPN** для вашей системы с [официального сайта amnezia.org](https://storage.googleapis.com/amnezia/amnezia.org?m-path=/ru/downloads) (ссылка ведёт на зеркало сайта, оно открывается без VPN) или со [страницы релизов на GitHub](https://github.com/amnezia-vpn/amnezia-client/releases), где выходят все обновления, и установите. Если приложение уже есть, обновите его до последней версии: в новых версиях стабильнее работает AmneziaWG.

::: info iPhone и iPad
Скачайте приложение из [App Store](https://apps.apple.com/app/amneziavpn/id1600529900). В российском App Store AmneziaVPN скрыто, поэтому понадобится аккаунт Apple другого региона: смена региона или новый аккаунт. Как это сделать пошагово, описано в [инструкции Amnezia по установке на iOS](https://docs.amnezia.org/ru/documentation/instructions/installing-amneziavpn-on-ios/).
:::

<div class="qs-check" data-cp="c2"><div class="qs-bt"><span class="qs-mk">✓</span>Что вы должны увидеть</div><p>Приложение открылось и предлагает начать настройку: кнопка <b>«Приступим»</b> или значок <b>➕</b>.</p><button class="qs-done-btn" type="button" data-done="c2">Отметить: у меня так</button></div>

## Шаг 3. Установите VPN на сервер {#s3}

1. Нажмите **«Приступим»** (или значок **➕** внизу) и в списке нажмите **«VPN на своём сервере»** (пункт обведён, указатель показывает, куда нажать).
2. Заполните три поля данными из письма или кабинета (номера **1–3** совпадают с номерами на скриншоте кабинета) и нажмите **«Продолжить»** (номер **4**).

<div class="qs-figrow"><figure class="qs-fig" style="max-width:300px"><img src="/img/quick-start/connection.webp" alt="Экран «Соединение» в AmneziaVPN: пункт «VPN на своём сервере» обведён" width="378" height="679" loading="lazy"><figcaption>Экран «Соединение»: нажмите на пункт «VPN на своём сервере».</figcaption></figure><figure class="qs-fig" style="max-width:300px"><img src="/img/quick-start/server.webp" alt="Экран «Настроить ваш сервер»: поля заполнены значениями из кабинета, обведены и пронумерованы" width="381" height="677" loading="lazy"><figcaption>Экран «Настроить ваш сервер»: поля заполнены условными значениями.</figcaption></figure></div>

<div class="qs-check"><div class="qs-bt"><span class="qs-mk">i</span>Что куда вставлять и когда нажимать</div><ol class="qs-nbl"><li><span class="qs-nb">1</span><span>Поле <b>«IP-адрес[:порт] сервера»</b>: вставьте <b>IP address</b>. Порт указывать не нужно, если он стандартный (22). Если порт другой, добавьте его через двоеточие: <code>203.0.113.10:2221</code>.</span></li><li><span class="qs-nb">2</span><span>Поле <b>«Имя пользователя SSH»</b>: введите <code>root</code> (Username).</span></li><li><span class="qs-nb">3</span><span>Поле <b>«Пароль или закрытый ключ SSH»</b>: вставьте пароль (Password). Значок глаза справа показывает введённое.</span></li><li><span class="qs-nb">4</span><span><b>Когда все три поля заполнены</b>, нажмите <b>«Продолжить»</b>.</span></li></ol></div>

3. Выберите тип установки **«Автоматическая»** и нажмите **«Продолжить»**. Установится протокол **AmneziaWG**, другие протоколы можно добавить позже.
4. Дождитесь окончания установки.

<div class="qs-check" data-cp="c3"><div class="qs-bt"><span class="qs-mk">✓</span>Что вы должны увидеть</div><p>В приложении появилось готовое VPN-подключение.</p><button class="qs-done-btn" type="button" data-done="c3">Отметить: у меня так</button></div>

<div class="qs-help"><div class="qs-bt"><span class="qs-mk">?</span>Не получается?</div><ul><li>Приложение не принимает данные или пишет об ошибке: проверьте IP-адрес и пароль. Нужен пароль <b>от сервера</b>, а не от личного кабинета. Разбор: <a href="/connection-error">«Ошибка подключения к серверу»</a>.</li><li>Особые случаи (сервер другого хостинга, порт AmneziaWG, «Пропустить настройку»): <a href="/vpn-setup">«Установка VPN: особые случаи»</a>.</li></ul></div>

## Шаг 4. Обновите пакеты на сервере {#s4}

Новый сервер приходит с набором системных пакетов, который мог устареть. В Linux регулярно находят опасные уязвимости (например, [CVE-2026-98432](/update-server)), поэтому **обновите сервер сразу после аренды**, ещё до подключения. Командная строка не нужна: обновление запускается из приложения.

::: warning Нужна версия AmneziaVPN 5.1.0.6 или новее
Кнопка «Обновить пакеты на сервере» появилась в этой версии. Если у вас старее, обновите приложение на шаге 2.
:::

1. На главном экране нажмите на название сервера, затем на значок **⚙️** рядом с ним. Откроется страница сервера с вкладками **Протоколы**, **Сервисы** и **Управление**.
2. Откройте вкладку **Управление** (рамка **1**) и нажмите **Обновить пакеты на сервере** (рамка **2**).
3. Нажмите **Продолжить** и дождитесь сообщения об успешном обновлении.
4. Когда приложение предложит перезагрузить сервер, нажмите **Перезагрузить** и дождитесь запуска. Сервер можно перезагрузить и вручную: кнопка **Перезагрузить сервер** (рамка **3**) на той же вкладке. **Перезагрузка обязательна**: без неё сервер продолжит работать на старом ядре.

<div class="qs-figrow"><figure class="qs-fig" style="max-width:300px"><img src="/img/quick-start/update-tabs.webp" alt="Страница сервера в AmneziaVPN: вкладка «Управление» обведена и отмечена номером 1" width="379" height="668" loading="lazy"><figcaption>Страница сервера: откройте вкладку «Управление» (рамка 1). Адрес в примере условный.</figcaption></figure><figure class="qs-fig" style="max-width:300px"><img src="/img/quick-start/update-manage.webp" alt="Вкладка «Управление»: «Обновить пакеты на сервере» обведено и отмечено номером 2, «Перезагрузить сервер» номером 3" width="378" height="680" loading="lazy"><figcaption>Вкладка «Управление»: «Обновить пакеты на сервере» (рамка 2) и «Перезагрузить сервер» (рамка 3).</figcaption></figure></div>

<div class="qs-check" data-cp="c4"><div class="qs-bt"><span class="qs-mk">✓</span>Что вы должны увидеть</div><p>Приложение показало сообщение об успешном обновлении, и вы перезагрузили сервер.</p><button class="qs-done-btn" type="button" data-done="c4">Отметить: у меня так</button></div>

<div class="qs-help"><div class="qs-bt"><span class="qs-mk">?</span>Не получается?</div><ul><li>Нет кнопки «Обновить пакеты на сервере»: обновите AmneziaVPN до версии 5.1.0.6 или новее.</li><li>Обновление не снимает все уязвимости (например, в Ubuntu исправление бывает только в тестовом репозитории). Подробности: <a href="/update-server">«Обновление сервера: CVE-2026-98432»</a>.</li></ul></div>

## Шаг 5. Подключитесь и проверьте {#s5}

1. Нажмите **«Подключиться»** в приложении.
2. Откройте в браузере [Amnezia CheckUp](https://amnezia.org/ru/checkup): он показывает IP-адрес, который видят сайты, то есть адрес вашего VPN-сервера.

<div class="qs-check" data-cp="c5"><div class="qs-bt"><span class="qs-mk">✓</span>Что вы должны увидеть</div><p>Вы видите IP-адрес вашего сервера, а не домашний.</p><button class="qs-done-btn" type="button" data-done="c5">Отметить: у меня так</button></div>

<div class="qs-help"><div class="qs-bt"><span class="qs-mk">?</span>Не получается?</div><ul><li>Подключение не устанавливается: <a href="/vpn-troubleshooting">«Не подключается VPN»</a>.</li><li>Подключилось, но нет интернета: <a href="/no-internet">«Подключился, но интернета нет»</a>.</li></ul></div>

<div class="qs-must" data-cp="c6"><div class="qs-mt">Дальше обязательно: раздельное туннелирование</div><p>Российские сервисы (банки, Госуслуги и другие) при включённом VPN видят IP вашего сервера и могут его заблокировать. Раздельное туннелирование отправляет их трафик напрямую, а всё остальное идёт через VPN. Настройка занимает около 5 минут. На Android и Windows настройте не только сайты, но и приложения.</p><a class="qs-go" href="/split-tunneling">Настроить раздельное туннелирование →</a><button class="qs-done-btn" type="button" data-done="c6">Отметить: настроил(а)</button></div>

## Что дальше {#next}

<div class="qs-fin"><span><span class="qs-k">Остался последний шаг</span><span class="qs-tt">Раздельное туннелирование — и всё готово</span><span class="qs-sub">Когда настроите и отметите шаг, путь будет пройден.</span></span><span class="qs-ar" aria-hidden="true">6</span></div>

<div class="qs-after"><b class="qs-at">Что дальше (по желанию)</b><a class="qs-arow" href="/access"><span class="qs-ai" aria-hidden="true">👥</span><span class="qs-atx"><b>Подключить свои устройства и близких</b><small>Свой ключ каждому. На каждом устройстве раздельное туннелирование настраивается отдельно.</small></span><span class="qs-ao" aria-hidden="true">→</span></a><a class="qs-arow" href="/awg-generator"><span class="qs-ai" aria-hidden="true">⚙️</span><span class="qs-atx"><b>Генератор параметров AmneziaWG</b><small>Лучше скрыть VPN: свои параметры обфускации и мимикрии за минуту</small></span><span class="qs-ao" aria-hidden="true">→</span></a><a class="qs-arow" href="/vpn-troubleshooting"><span class="qs-ai" aria-hidden="true">🩺</span><span class="qs-atx"><b>Если что-то не подключается</b><small>Диагностика по симптомам</small></span><span class="qs-ao" aria-hidden="true">→</span></a></div>
