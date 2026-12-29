---
title: "Claude Code и свой VPN на одном VPS: пошаговая настройка"
description: "Разверните Claude Code рядом со своим VPN: агент работает, даже когда ноутбук закрыт. Нужен тариф от Advanced (4 ГБ). Пошаговая инструкция."
head:
  - - meta
    - name: keywords
      content: claude code и vpn, нейросеть на сервере, claude code, клод, claude на vps, claude на сервере, установка claude code, ssh, tmux, ubuntu, ии-агент, ai-агент, тариф для claude, anthropic
---

<script setup>
import { onMounted, onUnmounted } from 'vue'
import { initGuide } from './.vitepress/theme/components/claude-guide/guide.js'
import { byName as P } from './.vitepress/theme/components/plan-guide/plans.js'
// Доплата за Advanced считается из тех же цен, что и таблица тарифов
const num = (s) => parseFloat(s.replace(/[^\d.,]/g, '').replace(',', '.'))
const extra = (num(P.Advanced.price) - num(P.Basic.price)).toFixed(2)
const extraText = extra.replace('.', ',') + ' $'
// Тексты анимации в главном блоке
const L = {"ready": "Claude Code готов. Что делаем?", "task": "Собери Telegram-бота для заказов", "think": "Думаю…", "hs": "handshake", "ago": "с назад", "clients": "клиентов", "mbs": "МБ/с", "agent": "агент", "work": "работает", "up": "работает", "say": [["Пишу код здесь", -1], ["VPN на связи", 1], ["Файлы не вижу", 0], ["Тесты зелёные!", -1]], "a": [["g", "dev@vps", 0, 0], ["d", ":~/shop$ ", 0, 0], ["u", "claude", 55, 500], ["d", "\nClaude Code готов. Что делаем?\n\n", 0, 300], ["g", "› Собери Telegram-бота для заказов", 34, 800], ["d", "\n\n", 0, 0], ["y", "Думаю…", 0, 1300, "spin"], ["c", "● Write(bot.py)\n", 0, 500], ["gr", "  + async def on_order(msg):\n", 0, 160], ["gr", "  +     await db.save(msg)\n", 0, 160], ["rd", "  - pass\n", 0, 400], ["c", "● Bash(pytest -q)\n", 0, 700], ["d", "  ..                      [100%]\n  2 passed in 0.41s\n", 0, 500], ["c", "● Bash(git commit -am \"Add order bot\")\n", 0, 600], ["d", "  [main 3f2a1c9] Add order bot\n   2 files changed, 41 insertions(+)", 0, 0]]}
let stop
onMounted(() => { stop = initGuide(L) })
onUnmounted(() => stop && stop())
</script>

# 🧠 Claude Code и свой VPN на одном VPS: пошаговая настройка

Claude Code — это ИИ-агент от Anthropic, который пишет код, запускает команды и проверяет результат. Если установить его на VPS, он сможет работать над задачей, даже когда ваш ноутбук закрыт, а на том же сервере поместится и личный VPN.

В этой статье мы выберем тариф, создадим отдельного пользователя без прав администратора, установим Claude Code и запустим первый проект.

Опыт с Linux не нужен: все команды можно скопировать. Понадобятся сервер с памятью от 4 ГБ и платный доступ к Claude, настройка займёт около 20 минут.

<div class="cc-wrap">
<section class="cc-hero" id="hero" aria-label="Claude Code и VPN на одном сервере">
<div class="cc-top">
<div><span class="cc-chip"><i></i>Выбираем тариф</span><p class="cc-h">Сервер, который<br><span class="cc-rot" id="cc-rot"><span class=on>пишет код</span><span>держит ваш VPN</span><span>работает ночью</span></span></p></div>
<div><div class="cc-tabs" role="tablist" aria-label="Тариф"><button type="button" class="cc-tab" role="tab" aria-selected="true" data-i="0" data-sb="Advanced · 2 vCPU · 4 ГБ">Advanced<small class="cc-price">от 8,45 $/мес</small><em class="cc-sp">2 CPU · 4 ГБ</em></button><button type="button" class="cc-tab" role="tab" aria-selected="false" data-i="1" data-sb="Pro · 4 vCPU · 4 ГБ">Pro<small class="cc-price">от 10,84 $/мес</small><em class="cc-sp">4 CPU · 4 ГБ</em></button><button type="button" class="cc-tab" role="tab" aria-selected="false" title="Рекомендуем" data-i="2" data-sb="Pro Plus · 4 vCPU · 8 ГБ">Pro Plus<small class="cc-price">от 13,56 $/мес</small><em class="cc-sp">4 CPU · 8 ГБ</em><span class="cc-badge">Рекомендуем</span></button><button type="button" class="cc-tab" role="tab" aria-selected="false" data-i="3" data-sb="Power · 8 vCPU · 8 ГБ">Power<small class="cc-price">от 21,72 $/мес</small><em class="cc-sp">8 CPU · 8 ГБ</em></button><button type="button" class="cc-tab" role="tab" aria-selected="false" data-i="4" data-sb="Max · 8 vCPU · 16 ГБ">Max<small class="cc-price">от 27,16 $/мес</small><em class="cc-sp">8 CPU · 16 ГБ</em></button><button type="button" class="cc-tab" role="tab" aria-selected="false" data-i="5" data-sb="Ultra · 16 vCPU · 32 ГБ">Ultra<small class="cc-price">от 42,12 $/мес</small><em class="cc-sp">16 CPU · 32 ГБ</em></button></div>
<div class="cc-res"><dl><dt>Тариф</dt><dd class="cc-ok cc-st"><span class=on>минимум для Claude Code</span><span>сборка быстрее, места больше</span><span>комфортно: есть запас</span><span>тяжёлые сборки и тесты</span><span>несколько сессий сразу</span><span>команда и крупные проекты</span></dd><dt>Железо</dt><dd class="cc-st"><span class=on>2 vCPU · 4 ГБ · 40 ГБ SSD</span><span>4 vCPU · 4 ГБ · 80 ГБ SSD</span><span>4 vCPU · 8 ГБ · 80 ГБ SSD</span><span>8 vCPU · 8 ГБ · 160 ГБ SSD</span><span>8 vCPU · 16 ГБ · 160 ГБ SSD</span><span>16 vCPU · 32 ГБ · 200 ГБ SSD</span></dd><dt>Подойдёт</dt><dd class="cc-use cc-st"><span class=on>Скрипты, боты, небольшие сайты и VPN для себя и семьи</span><span>VPN для семьи и друзей, проекты собираются быстрее</span><span>База данных, тесты и VPN для друзей и команды</span><span>Тяжёлые проекты и VPN для большой команды</span><span>Несколько сессий, автотесты в браузере и VPN с тяжёлым трафиком</span><span>Крупные проекты и VPN для сообщества</span></dd></dl></div></div>
</div>
<div class="cc-tmw"><div class="cc-tm" aria-hidden="true"><div><div class="cc-pn"><svg class="cc-bot" id="cc-bot" viewBox="0 0 14 11" shape-rendering="crispEdges" aria-hidden="true"></svg><span>claude · пишет бота</span></div><div class="cc-wy" id="cc-a"></div></div><div><div class="cc-pn">amnezia · VPN</div><div class="cc-wy" id="cc-b"></div></div></div></div>
<div class="cc-hero-cta"><a class="cc-btn" href="https://storage.googleapis.com/amnezia/host?m-path=/ru#tariffs" target="_blank" rel="noreferrer">Оформить тариф →</a><a class="cc-link" href="#prepare">Сразу к установке</a></div>
<div class="cc-promo"><b>🎄 Новогодняя скидка 20%</b><code>HAPPYNEWCLOUD</code><span>на Pro, Pro Plus, Power, Max и Ultra · действует до 10 января</span></div>
</section>
</div>


## Что вы получите {#why}

* **Агента, который работает без вас.** Claude Code сам читает и правит файлы, запускает команды и проверяет результат. Поставьте задачу и закройте ноутбук: работа продолжится на сервере, а вернуться к ней можно с любого компьютера.
* **Место, где проект сразу работает.** Бот, сайт или скрипт запускается на том же сервере и доступен круглосуточно. Если что-то сломается, агент прочитает логи, найдёт причину и проверит исправление.
* **Личный VPN на том же сервере.** У вас будет свой IP-адрес и отдельный ключ для каждого устройства. Второй сервер не нужен, а если проект вырастет, тариф можно повысить с сохранением данных и IP-адреса.

## Зачем VPS, если Claude есть в браузере? {#browser}

<p class="cc-br-lead">В браузере агент видит копию кода. На сервере он видит, как программа работает на самом деле.</p>
<div class="cc-br">
<div class="cc-br-b"><small>В браузере</small><strong class="h">Агент пишет</strong><div class="cc-br-flow">идея → код → <s>работает 24/7</s> → <s>проверка вживую</s></div><p>Видит копию проекта с GitHub. Хватит, чтобы спросить, набросать или поправить код.</p></div>
<div class="cc-br-b lit"><small>На своём VPS</small><strong class="h">Агент пишет код и сразу его запускает</strong><div class="cc-br-flow">идея → код → <b>работает 24/7</b> → <b>проверка вживую</b></div><p><strong>Что-то сломалось?</strong> Агент читает логи вашей программы, находит причину, чинит и тут же проверяет.</p><ul><li>Бот, сайт или скрипт работают круглосуточно</li><li>Свой постоянный адрес</li><li>Расписание хоть каждую минуту</li><li>Готовая программа не тратит лимиты подписки</li><li>Свой VPN на том же сервере</li></ul></div>
</div>

## Почему так безопаснее {#safer}

ИИ-агент запускает настоящие команды, поэтому важно, где он работает и к чему у него есть доступ.

| Как бывает | Чем рискуете | Как на своём сервере |
| :--- | :--- | :--- |
| **Агент на домашнем компьютере** | Рядом с ним личные фото, документы и пароли | Агент работает на VPS и не видит ваш компьютер |
| **Агент с правами администратора** | Одна ошибочная команда ломает всю систему | У агента отдельный пользователь без прав администратора: настройки VPN ему недоступны |
| **Чужой бесплатный VPN** | Неизвестно, кто управляет сервером и что делает с вашими данными | Сервером и ключами управляете вы, доступ можно отозвать в любой момент |

Чтобы это работало, создайте отдельного пользователя, как описано в [шаге 2](#user). Без него агент сможет изменить и VPN.

## Какой тариф выбрать {#plan}

Claude Code — это программа на вашем VPS. Сама нейросеть Claude работает на серверах Anthropic, поэтому видеокарта не нужна. А программе и всему, что она запускает (сборка, тесты, базы данных), нужна память вашего сервера. VPN в это же время нужен свободный процессор.

[Официальные требования](https://code.claude.com/docs/en/setup) — от 4 ГБ оперативной памяти и процессор x64 или ARM64. Поэтому отсчёт начинается с Advanced:



<p class="cc-per">Цены в месяц при оплате за год</p>

<div class="cc-tl">
<div class="h no">Не хватит памяти для Claude Code</div>
<div class="r off"><div class="n">Start</div><div class="c">1 vCPU · 1 ГБ · 20 ГБ</div><div class="w">Мало памяти, только VPN</div><div class="pr">от 4,70 $</div></div>
<div class="r off"><div class="n">Basic</div><div class="c">1 vCPU · 2 ГБ · 20 ГБ</div><div class="w">Мало памяти, только VPN</div><div class="pr">от 5,50 $</div></div>
<div class="h ok">Подойдёт</div>
<div class="r"><div class="n">Advanced</div><div class="c">2 vCPU · 4 ГБ · 40 ГБ</div><div class="w">Скрипты, боты, небольшие сайты</div><div class="pr">от 8,45 $</div></div>
<div class="r"><div class="n">Pro</div><div class="c">4 vCPU · 4 ГБ · 80 ГБ</div><div class="w">Сборка быстрее, места вдвое больше</div><div class="pr">от 10,84 $</div></div>
<div class="h rec">Рекомендуем</div>
<div class="r best"><div class="n">Pro Plus</div><div class="c">4 vCPU · 8 ГБ · 80 ГБ</div><div class="w">Запас на базу данных и тесты</div><div class="pr">от 13,56 $</div></div>
<div class="r best"><div class="n">Power</div><div class="c">8 vCPU · 8 ГБ · 160 ГБ</div><div class="w">Тяжёлые сборки и тесты</div><div class="pr">от 21,72 $</div></div>
<div class="r best"><div class="n">Max</div><div class="c">8 vCPU · 16 ГБ · 160 ГБ</div><div class="w">Несколько сессий сразу, автотесты в браузере</div><div class="pr">от 27,16 $</div></div>
<div class="r best"><div class="n">Ultra</div><div class="c">16 vCPU · 32 ГБ · 200 ГБ</div><div class="w">Команда или несколько крупных проектов</div><div class="pr">от 42,12 $</div></div>
</div>

<div class="cc-key"><span aria-hidden="true">🧠</span><p><b>Чем больше памяти, тем больше задач агент выполняет одновременно.</b></p></div>

<div class="cc-fine">Цены указаны в месяц при оплате за год. Для Pro и выше учтена новогодняя скидка 20% (действует до 10 января). Актуальные цены — на <a href="https://storage.googleapis.com/amnezia/host?m-path=/ru#tariffs" target="_blank" rel="noreferrer">странице тарифов</a>. Требование к памяти установила Anthropic, остальное — наши рекомендации.</div>

<div class="cc-why">

<div class="cc-why-card">

### Почему не ниже Advanced {#advanced}

На младших тарифах не больше 2 ГБ памяти: для VPN этого достаточно, для нейросети уже нет. Claude Code по официальным требованиям нужно от 4 ГБ.

**Советуем брать Pro Plus или выше:** 8 ГБ и больше, с запасом и для агента, и для VPN.

</div>

<div class="cc-why-card">

### Что даёт Pro Plus и выше {#pro-plus}

- Запас под базу данных, тесты и несколько сервисов.
- VPN пользуются несколько человек, пока Claude собирает проект.
- Большие задачи можно оставлять на ночь.
- На Max и Ultra: несколько сессий агента сразу.

</div>

</div>

::: info Уже есть Start или Basic с VPN?
Новый сервер не нужен. Повысьте тариф и добавьте Claude Code. Смена тарифа занимает пару минут, а данные, IP-адрес и ключи VPN сохраняются: **[Изменение тарифа](/change-plan)**.
:::

## Что подготовить {#prepare}

1. **VPS** с Ubuntu (на нашем хостинге по умолчанию ставится 24.04) и памятью от 4 ГБ. Подойдёт тариф [Advanced и выше](#hero).
2. **Данные сервера** из письма или личного кабинета: IP-адрес, имя пользователя (обычно `root`) и пароль. Где их найти — в **[Быстром старте](/quick-start#s1)**.
3. **Платный доступ к Claude** (для Claude Code): подписка Pro, Max, Ultra, Team или Enterprise либо аккаунт Claude Console с оплатой по расходу. На бесплатном тарифе Claude Code не работает. Для другой нейросети нужен доступ к ней: её подписка или API-ключ.
4. **Компьютер с терминалом и браузером.** Браузер понадобится один раз, для входа в аккаунт.

## Шаг 1. Подключитесь и подготовьте сервер {#ssh}

Откройте терминал: в Windows 10/11 нажмите `Win + X` и выберите **Терминал**, в macOS и Linux запустите **Терминал**. Подключитесь, подставив IP-адрес сервера (если меняли порт SSH, добавьте `-p 2222`):

<div class="cc-ip" data-bad="Проверьте адрес: только цифры, латинские буквы, точки, двоеточия и дефис."><label>Необязательно: впишите IP вашего сервера, и команды в статье подстроятся под него<input type="text" placeholder="например, 203.0.113.10" autocomplete="off" spellcheck="false" maxlength="60"></label><small>🔒 Мы не храним и не собираем адреса: введённый IP никуда не отправляется и нужен только для удобства. Обновите страницу, и поле очистится.</small></div>

```bash
ssh root@IP_СЕРВЕРА
```

Каждая команда выполняется нажатием Enter. При первом входе напечатайте `yes` и вставьте пароль. В cmd и PowerShell текст вставляется правой кнопкой мыши (в Windows Terminal также работает `Ctrl + Shift + V`), а в macOS — `Cmd + V`. **Символы пароля не отображаются — это нормально.** Затем обновите систему и поставьте нужные программы \*:

```bash
apt update && apt upgrade -y && apt install -y curl git tmux ca-certificates
```

<p class="cc-foot">* Во время обновления Ubuntu может открыть цветное окно с вопросом. Если оно спрашивает, какие службы перезапустить (<code>Which services should be restarted?</code>), ничего не меняйте и нажмите Enter. Если спрашивает про изменённый файл настроек (например, <code>sshd_config</code>), оставьте текущий: <code>keep the local version currently installed</code>. При перезапуске служб VPN может ненадолго прерваться.</p>

`curl` скачает установщик, `git` хранит историю проекта, `tmux` не даст сессии прерваться при обрыве связи. Когда команда закончится, проверьте систему, память и то, не нужна ли перезагрузка:

```bash
cat /etc/os-release | head -n 1   # должна быть Ubuntu
free -h                           # в столбце total около 4 ГБ (3.8Gi подходит) или больше
[ -f /var/run/reboot-required ] && echo "Нужна перезагрузка"
```

Если появилась надпись «Нужна перезагрузка», выполните `reboot` и подключитесь снова: VPN на сервере на это время отключится.

<div class="cc-demo"><div class="cc-dbar"><i></i><i></i><i></i><span>терминал · шаг 1</span><button type="button" class="cc-drp" aria-label="Повторить">↻ повтор</button></div>
<pre><span class="p">you@pc:~$ </span><span class="c">ssh root@203.0.113.10</span>
<span class="o">The authenticity of host '203.0.113.10 (203.0.113.10)' can't be established.</span>
<span class="o">ED25519 key fingerprint is SHA256:aB3d…xYz9.</span>
<span class="q">Are you sure you want to continue connecting (yes/no/[fingerprint])? </span><span class="c">yes</span>
<span class="o">Warning: Permanently added '203.0.113.10' (ED25519) to the list of known hosts.</span>
<span class="q">root@203.0.113.10's password: </span><span class="s" data-ms="1200"></span>
<span class="o">Welcome to Ubuntu 24.04.5 LTS (GNU/Linux 6.8.0-generic x86_64)</span>
<span class="p">root@vps:~# </span><span class="v">apt update &amp;&amp; apt upgrade -y &amp;&amp; apt install -y curl git tmux ca-certificates</span>
<span class="o">Hit:1 http://archive.ubuntu.com/ubuntu noble InRelease</span>
<span class="o">12 upgraded, 0 newly installed, 0 to remove and 0 not upgraded.</span>
<span class="o">Setting up git ...</span>
<span class="o">Setting up tmux ...</span>
<span class="p">root@vps:~# </span><span class="v">cat /etc/os-release | head -n 1   # должна быть Ubuntu
free -h                           # в столбце total около 4 ГБ (3.8Gi подходит) или больше
[ -f /var/run/reboot-required ] &amp;&amp; echo "Нужна перезагрузка"</span>
<span class="o">PRETTY_NAME="Ubuntu 24.04.5 LTS"</span>
<span class="o">               total        used        free      shared  buff/cache   available</span>
<span class="o">Mem:           3.8Gi       412Mi       2.9Gi       1.0Mi       680Mi       3.4Gi</span>
<span class="o">Swap:             0B          0B          0B</span>
<span class="p">root@vps:~# </span></pre></div>

Не подключается? Разбор ошибок — в статье **[Управление сервером и SSH](/server-management#ssh)**.

## Шаг 2. Создайте отдельного пользователя {#user}

Claude Code выполняет команды с правами того, кто его запустил. Под `root` ошибочная команда может сломать весь сервер вместе с VPN, поэтому работайте под обычным пользователем:

```bash
adduser dev
```

<p class="cc-foot"><code>dev</code> — имя пользователя: можно придумать своё (маленькими латинскими буквами). Тогда в следующих командах пишите его вместо <code>dev</code>.</p>

Придумайте пароль, на остальные вопросы можно нажимать Enter. Затем отключитесь командой `exit` и зайдите под новым пользователем, введя пароль, который только что придумали:

```bash
ssh dev@IP_СЕРВЕРА
```

<div class="cc-demo"><div class="cc-dbar"><i></i><i></i><i></i><span>adduser dev</span><button type="button" class="cc-drp" aria-label="Повторить">↻ повтор</button></div>
<pre><span class="p">root@vps:~# </span><span class="c">adduser dev</span>
<span class="o">Adding user `dev' ...</span>
<span class="o">Adding new group `dev' (1001) ...</span>
<span class="o">Adding new user `dev' (1001) with group `dev' ...</span>
<span class="o">Creating home directory `/home/dev' ...</span>
<span class="o">Copying files from `/etc/skel' ...</span>
<span class="q">New password: </span><span class="s" data-ms="1100"></span>
<span class="q">Retype new password: </span><span class="s" data-ms="1100"></span>
<span class="o">passwd: password updated successfully</span>
<span class="o">Changing the user information for dev</span>
<span class="o">Enter the new value, or press ENTER for the default</span>
<span class="q">        Full Name []: </span><span class="s" data-ms="500"></span>
<span class="q">        Room Number []: </span><span class="s" data-ms="400"></span>
<span class="q">        Work Phone []: </span><span class="s" data-ms="400"></span>
<span class="q">        Home Phone []: </span><span class="s" data-ms="400"></span>
<span class="q">        Other []: </span><span class="s" data-ms="400"></span>
<span class="q">Is the information correct? [Y/n] </span><span class="s" data-ms="600"></span>
<span class="p">root@vps:~# </span><span class="c">exit</span>
<span class="o">logout</span>
<span class="o">Connection to 203.0.113.10 closed.</span>
<span class="p">you@pc:~$ </span><span class="c">ssh dev@203.0.113.10</span>
<span class="q">dev@203.0.113.10's password: </span><span class="s" data-ms="1100"></span>
<span class="o">Welcome to Ubuntu 24.04.5 LTS (GNU/Linux 6.8.0-generic x86_64)</span>
<span class="p">dev@vps:~$ </span></pre></div>

::: warning Не давайте `dev` права sudo
Не добавляйте его в группы `sudo` и `docker`: обе фактически дают права `root`. Нужна системная программа — поставьте её сами из-под `root`. Пользователь с `sudo` без пароля из статьи о [безопасности](/security#user) тоже не подходит.

Если вход по паролю отключён, сначала добавьте пользователю `dev` свой ключ: **[Вход по SSH-ключу](/security#ssh-keys)**.
:::

## Шаг 3. Установите Claude Code и войдите в аккаунт {#install}

Выполняйте под пользователем `dev`, без `sudo`:

```bash
curl -fsSL https://claude.ai/install.sh | bash
```

Пока идёт загрузка, на экране может ничего не меняться. Когда установка закончится, отключитесь командой `exit` и снова зайдите как `dev`: при новом входе сервер увидит только что установленную команду `claude`. Введите пароль этого пользователя (при входе по SSH-ключу он не понадобится):

```bash
ssh dev@IP_СЕРВЕРА
```

Проверьте установку:

```bash
claude --version
```

Должен появиться номер версии и надпись `(Claude Code)`. Если видите `command not found`, посмотрите [решение ниже](#troubleshooting). Node.js не нужен, обновления ставятся автоматически.

<div class="cc-demo"><div class="cc-dbar"><i></i><i></i><i></i><span>терминал · шаг 3</span><button type="button" class="cc-drp" aria-label="Повторить">↻ повтор</button></div>
<pre><span class="p">dev@vps:~$ </span><span class="v">curl -fsSL https://claude.ai/install.sh | bash</span>
<span class="o">Setting up Claude Code...</span>
<span class="o">✔ Claude Code successfully installed!</span>
<span class="o">  Version: 2.1.302</span>
<span class="o">  Location: ~/.local/bin/claude</span>
<span class="p">dev@vps:~$ </span><span class="c">exit</span>
<span class="o">logout</span>
<span class="o">Connection to 203.0.113.10 closed.</span>
<span class="p">you@pc:~$ </span><span class="c">ssh dev@203.0.113.10</span>
<span class="q">dev@203.0.113.10's password: </span><span class="s" data-ms="1100"></span>
<span class="p">dev@vps:~$ </span><span class="v">claude --version</span>
<span class="o">2.1.302 (Claude Code)</span>
<span class="p">dev@vps:~$ </span></pre></div>

### Вход в аккаунт {#login}

Запустите `claude`, выберите оформление и способ входа: подписка Claude или Claude Console. Браузера на сервере нет, поэтому вход проходит через ваш компьютер:

1. Скопируйте ссылку из терминала (если она разорвана на строки, нажмите `c`, а если не скопировалось, выделите ссылку мышью) и откройте её в браузере на своём компьютере.
2. Войдите в аккаунт и скопируйте показанный код полностью, включая символ `#`.
3. Вставьте код в терминал после `Paste code here` и нажмите Enter. Надпись `Login successful` значит, что всё готово.
4. Откроется главный экран Claude Code: сверху версия, модель и папка, ниже поле для ввода (строка, которая начинается с `>`). Введите в нём `/exit` и нажмите Enter: в шаге 4 мы запустим Claude Code в отдельной папке проекта.

<div class="cc-demo"><div class="cc-dbar"><i></i><i></i><i></i><span>терминал · вход в аккаунт</span><button type="button" class="cc-drp" aria-label="Повторить">↻ повтор</button></div>
<pre><span class="p">dev@vps:~$ </span><span class="c">claude</span>
<span class="o">Select login method:</span>
<span class="o">❯ 1. Claude account with subscription</span>
<span class="o">  2. Anthropic Console account · API usage billing</span>
<span class="k"># выбираете способ входа (здесь первый)</span>
<span class="o">Browser didn't open? Use the url below to sign in (c to copy)</span>
<span class="o">https://claude.ai/oauth/authorize?code=true&amp;client_id=00000000-0000-0000-0000-000000000000&amp;response_type=code&amp;redirect_uri=https%3A%2F%2Fconsole.anthropic.com%2Foauth%2Fcode%2Fcallback&amp;scope=user%3Ainference&amp;code_challenge=EXAMPLE&amp;state=EXAMPLE</span>
<span class="k"># ссылка длинная, в терминале она переносится на несколько строк: нажмите c, чтобы скопировать её целиком</span>
<span class="k"># открываете ссылку в браузере на своём компьютере, входите в аккаунт, и браузер показывает код (пример вымышлен):</span>
<span class="k">Ab12Cd34Ef56Gh78Ij90Kl12Mn34Op56Qr78#Wx34Yz56Ab78Cd90Ef12Gh34Ij56Kl78</span>
<span class="k"># копируете его целиком, включая символ #</span>
<span class="q">Paste code here if prompted > </span><span class="v">Ab12Cd34Ef56Gh78Ij90Kl12Mn34Op56Qr78#Wx34Yz56Ab78Cd90Ef12Gh34Ij56Kl78</span><span class="s" data-ms="700"></span>
<span class="o">Login successful</span>
<span class="k"># открылся главный экран: сверху версия, модель и папка, ниже поле ввода</span>
<span class="q">> </span><span class="c">/exit</span>
<span class="p">dev@vps:~$ </span></pre></div>

::: danger Не передавайте файл с данными входа
Они хранятся в `~/.claude/.credentials.json`. Не отправляйте файл никому, в том числе в поддержку, и не добавляйте его в git.
:::

## Шаг 4. Запустите первый проект {#first-project}

**Один раз настройте git**, чтобы изменения можно было сохранять. Без имени и почты git на новом сервере отвечает `Author identity unknown`. Впишите свои данные вместо примера:

```bash
git config --global user.name "Ваше имя"
git config --global user.email "you@example.com"
```

Claude Code работает с папкой, из которой запущен, поэтому создайте для проекта отдельную папку, а не запускайте его в домашней:

```bash
mkdir -p ~/projects/hello && cd ~/projects/hello
git init
claude
```

<div class="cc-expl">

::: details Что делает каждая строка и где название папки

1. `mkdir -p ~/projects/hello` создаёт папку, а `cd ~/projects/hello` заходит в неё. Знаки `&&` между ними означают: выполнить вторую команду, если первая прошла без ошибок.
2. `git init` включает в этой папке историю изменений. Так можно увидеть, что поменял Claude, и вернуть всё назад после сохранения (коммита).
3. `claude` запускает Claude Code. Обычно включается режим Auto: агент сам создаёт файлы и запускает команды, а опасные действия блокирует отдельная проверка.

**Где здесь название папки.** Это `hello`, последнее слово в пути `~/projects/hello`:

- `~` — домашняя папка пользователя `dev`;
- `projects` — общая папка для всех ваших проектов;
- `hello` — папка этого проекта.

Вместо `hello` можно придумать своё название (латиницей, без пробелов), например `my-bot`. Тогда замените его **в обоих местах** первой строки:

`mkdir -p ~/projects/my-bot && cd ~/projects/my-bot`

И дальше пишите `my-bot` везде, где в статье встречается `hello`: в шаге 5 и в команде скачивания файлов.
:::

</div>

Когда Claude Code спросит, доверяете ли вы папке, выберите «Yes, proceed» и нажмите Enter. Затем напишите задачу обычными словами и снова нажмите Enter. Такой запрос ещё называют промптом; пример ниже.

::: info Пример запроса: можно написать свой
```text
Напиши скрипт на bash, который показывает свободное место на диске и загрузку памяти. Запусти его и покажи результат.
```
:::

::: details Пример: что ещё можно поручить Claude
* Написать Telegram-бота, скрипт или небольшой сайт и запустить его.
* Найти и исправить ошибку в коде.
* Разобрать логи и объяснить, что сломалось. Нужный файл скопируйте в папку проекта.
* Написать тесты и документацию.
* Подготовить или перевести тексты в файлах.

Это только примеры. Вы можете давать любые свои запросы: просто напишите обычными словами, что нужно сделать.
:::

<div class="cc-demo"><div class="cc-dbar"><i></i><i></i><i></i><span>терминал · шаг 4</span><button type="button" class="cc-drp" aria-label="Повторить">↻ повтор</button></div>
<pre><span class="p">dev@vps:~$ </span><span class="v">mkdir -p ~/projects/hello &amp;&amp; cd ~/projects/hello
git init
claude</span>
<span class="o">Initialized empty Git repository in /home/dev/projects/hello/.git/</span>
<span class="o">Do you trust the files in this folder?</span>
<span class="o">❯ 1. Yes, proceed</span>
<span class="o">  2. No, exit</span>
<span class="k"># выбираете «Yes, proceed» и нажимаете Enter, затем вводите запрос (здесь пример, можно свой) и нажимаете Enter</span>
<span class="q">> </span><span class="v">Напиши скрипт на bash, который показывает свободное место на диске и загрузку памяти. Запусти его и покажи результат.</span>
<span class="o">● Write(disk.sh)</span>
<span class="o">● Bash(bash disk.sh)</span>
<span class="k"># Claude сам создаёт и запускает скрипт. Перед шагом 5 выйдите из него:</span>
<span class="q">> </span><span class="c">/exit</span>
<span class="p">dev@vps:~/projects/hello$ </span></pre></div>

Обычно Claude Code стартует в режиме **Auto**: он не спрашивает о каждом шаге. Проверка может ошибиться, поэтому следите, что он делает. Хотите подтверждать каждое действие — запускайте `claude --permission-mode manual`.

::: details Режимы разрешений и полезные команды
Режим можно выбрать при запуске или переключить клавишами `Shift + Tab`.

| Режим | Как работает | Когда выбирать |
| :--- | :--- | :--- |
| **Manual** | Спрашивает перед изменениями и большинством команд | Важные проекты (`claude --permission-mode manual`) |
| **Auto** | Действия проверяет отдельная модель, опасные блокирует | Долгие задачи, пока вас нет рядом. Проверка может ошибиться, поэтому держите копию проекта |
| **Plan** | Сначала изучает код и предлагает план | Незнакомый проект (`claude --permission-mode plan`) |

| Действие | Как |
| :--- | :--- |
| Прервать ответ | `Esc` |
| Переключить режим разрешений | `Shift + Tab` |
| Создать файл с описанием проекта | `/init` |
| Начать разговор заново | `/clear` |
| Узнать, какой аккаунт используется | `/status` |
| Выйти | `/exit` |
| Продолжить последний разговор | `claude --continue` |
:::

После этого можно попросить Claude: «сделай коммит».

**Перед шагом 5 выйдите из Claude Code:** введите `/exit` в поле ввода и нажмите Enter. Следующие команды набираются в обычной строке сервера (`$`), а не внутри Claude.

## Шаг 5. Оставьте Claude работать без вас {#tmux}

Если просто закрыть терминал, Claude остановится. Запускайте его внутри `tmux`:

```bash
cd ~/projects/hello
tmux new -s claude
```

Когда откроется окно `tmux`, запустите в нём `claude`, как в шаге 4.

- **Отключиться, не останавливая работу:** нажмите `Ctrl + B`, отпустите, затем `D`. Терминал можно закрыть.
- **Вернуться:** зайдите по SSH как `dev` (пароль нужен, если вход не по ключу) и выполните `tmux attach -t claude`.

<div class="cc-demo"><div class="cc-dbar"><i></i><i></i><i></i><span>терминал · шаг 5</span><button type="button" class="cc-drp" aria-label="Повторить">↻ повтор</button></div>
<pre><span class="p">dev@vps:~$ </span><span class="v">cd ~/projects/hello
tmux new -s claude</span>
<span class="k"># открылось окно tmux. Запускаете в нём claude:</span>
<span class="p">dev@vps:~/projects/hello$ </span><span class="c">claude</span>
<span class="k"># ставите задачу, затем Ctrl + B, отпускаете, D</span>
<span class="o">[detached (from session claude)]</span>
<span class="p">dev@vps:~/projects/hello$ </span><span class="k"># терминал можно закрыть. Позже заходите по SSH и возвращаетесь:</span>
<span class="p">dev@vps:~$ </span><span class="c">tmux attach -t claude</span>
<span class="k"># вы снова внутри, Claude продолжает работу</span></pre></div>

Для работы без вас подходит Auto. Он спрашивает редко, но тоже может остановиться, если проверка несколько раз подряд заблокировала действие. Перезагрузку сервера сессия `tmux` не переживёт, но разговор можно продолжить командой `claude --continue` из той же папки.

**Боту или сайту нужен автозапуск.** Сами после перезагрузки сервера они не поднимутся. Попросите Claude: «настрой автозапуск этого проекта через crontab (@reboot)». Права администратора для этого не нужны.

## Поздравляем! ИИ-агент работает на вашем VPS {#done}

<div class="cc-done-top"><svg class="cc-done-ring" viewBox="0 0 80 80" aria-hidden="true"><circle cx="40" cy="40" r="34"/><path d="M25 41l10 10 21-22"/></svg></div>

<p class="cc-done-sub">Теперь задачи выполняются на сервере, даже когда ноутбук закрыт.</p>

### Как вернуться к проекту в следующий раз {#return}

Заново создавать папку и вводить `git init` не нужно.

**1.** Подключитесь к серверу под пользователем `dev`:

```bash
ssh dev@IP_СЕРВЕРА
```

**2.** Откройте сессию, в которой остался Claude:

```bash
tmux attach -t claude
```

::: details Пишет, что такой сессии нет?

Так бывает, если вы вышли из Claude и закрыли сессию или сервер перезагружался. Запустите сессию заново из папки проекта:

```bash
cd ~/projects/hello
tmux new -s claude
```

В открывшемся окне `tmux` продолжите прошлый разговор:

```bash
claude --continue
```

Для нового разговора введите просто `claude`. Если забыли название папки, посмотрите список проектов командой `ls ~/projects`.

:::


## Свой VPN на этом же сервере {#vpn}

Сервер, на котором работает Claude Code, может одновременно быть и вашим VPN. Всё ставит приложение **AmneziaVPN**, командная строка не нужна: **[Быстрый старт, шаг 3](/quick-start#s3)**. Если VPN на сервере уже стоит, ничего переустанавливать не нужно.

### Раздельное туннелирование: банки напрямую, остальное через VPN

Включите **раздельное туннелирование**: российские сервисы идут напрямую, а через сервер только то, что действительно нужно.

- **Банки и Госуслуги работают как обычно.** Они видят привычный домашний адрес, а не «вход из-за границы».
- **Ваш сервер реже попадает в чужие логи.** Трафик российских сервисов не идёт через его адрес.
- **Местные сайты открываются быстрее.** Видео и маркетплейсы не нужно гонять через другую страну.
- **Трафик сервера расходуется экономнее.** Тяжёлый российский контент не нагружает канал вашего VPN.

::: info Как настроить
**[Инструкция: раздельное туннелирование →](https://storage.googleapis.com/amnezia/wiki.host?m-path=/split-tunneling.html)**
:::

Каждому устройству выдавайте **[отдельный ключ](/access#separate-keys)**: так любой доступ можно отозвать, не трогая остальные.

### Если IP-адрес сервера заблокируют

Иногда IP-адрес сервера становится недоступен из вашего региона, например из-за блокировки. Тогда VPN перестаёт подключаться, а вместе с ним может пропасть и SSH-доступ к серверу, где работает Claude Code. Переезжать на новый сервер и переносить проекты не нужно: для этого есть **Каскад**.

Каскад даёт серверу **два новых адреса** из разных подсетей:

- **SSH-адрес** (TCP, нестандартный порт). По нему вы заходите на сервер, чтобы работать с Claude Code.
- **VPN-адрес** (UDP). По нему подключается ваш VPN.

Сервер, проекты и `tmux`-сессии остаются на месте. Оба адреса и порт SSH показывает личный кабинет после оплаты.

<div class="cc-vs"><div class="cc-vs-col n"><div class="cc-vs-h"><span>🧳</span>Переезд на новый сервер</div><ul><li>Купить второй сервер</li><li>Заново поставить Claude Code</li><li>Перенести проекты и заново запустить сессии</li><li>Заново настроить VPN</li></ul><div class="cc-vs-price"><b>+ оплата сервера</b><small>например, Advanced: от 8,45 $ в месяц</small></div></div><div class="cc-vs-col y"><div class="cc-vs-h"><span>🚀</span>Каскад</div><ul><li>Сервер тот же</li><li>Проекты и tmux остаются на месте</li><li>Два новых адреса: VPN (UDP) и SSH (TCP)</li><li>Адреса и порт SSH в личном кабинете</li></ul><div class="cc-vs-price"><a class="cc-vs-buy" href="https://storage.googleapis.com/amnezia/wiki.host?m-path=/cascade.html" target="_blank" rel="noopener"><span>Подключить за</span><b>2 $ в месяц →</b></a><small>вместо оплаты второго сервера</small></div></div></div>
<div class="cc-vs-need"><span class="t">Что нужно</span><span>Сервер в Amnezia Cloud Hosting</span><span>AmneziaVPN 5.1.1.10 и выше</span><span>AmneziaWG 3.1 (рекомендуем)</span></div>
<div class="cc-vs-note">⚠️ Ключи для VPN, выданные до подключения Каскада, через него не работают: выдайте новые.</div>


## Правила безопасности {#safety}

- **Входящие порты не нужны.** Claude Code сам подключается к серверам Anthropic, поэтому открывать для него порты в UFW не требуется.
- **Не отключайте проверки полностью.** С флагом `--dangerously-skip-permissions` команды выполняются почти без проверок. Он рассчитан на изолированные машины, где нечего терять, а не на сервер с VPN и рабочими данными.
- **Осторожно с чужими текстами.** На сайте, в письме или в чужом коде может быть спрятана команда для ИИ, например «удали все файлы». С такими материалами работайте в режиме Manual и не подтверждайте действия, которых вы не просили и не понимаете.
- **Проверяйте плагины, навыки и MCP-серверы.** Это чужой код на вашем сервере. Ставьте только те, чьему автору доверяете.
- **Не храните в папке проекта лишние секреты.** Claude может прочитать файлы, доступные пользователю `dev`, а прочитанное отправляется в Anthropic для обработки. Пароли и коммерческую тайну ему не давайте.
- **Ограничьте расходы.** Если платите по расходу через Claude Console, задайте там лимит трат и никому не показывайте API-ключ.
- **Сохраняйте изменения в git** и держите копию проекта вне сервера, например в закрытом репозитории.
- **Для критичных данных нужен отдельный сервер.** Личный VPN и свои проекты спокойно уживаются рядом. Но если на сервере рабочий сайт с данными клиентов, вынесите Claude Code на другой VPS.
- **Защитите сам сервер:** вход по ключу, UFW и fail2ban — в статье **[Безопасность сервера](/security)**.

### Как посмотреть сайт, не открывая порт {#tunnel}

Если Claude запустил сайт или панель на сервере, не открывайте порт для всего интернета: на странице может не быть пароля. Подключитесь через SSH-туннель. Выполните на своём компьютере, заменив `3000` на порт вашей программы:

```bash
ssh -L 3000:localhost:3000 dev@IP_СЕРВЕРА
```

Пока это окно открыто, сайт открывается у вас в браузере по адресу `http://localhost:3000`. Чтобы его не увидели другие, попросите Claude запускать сайт только на `127.0.0.1` и включите [файрвол UFW](/security#ufw).

## Если что-то не работает {#troubleshooting}

| Что видите | Что делать |
| :--- | :--- |
| `claude: command not found` | Папка с программой не добавлена в PATH. Выполните [команды ниже](#path) |
| `Killed` или `exit code 137` при установке | Не хватило памяти. Перейдите на тариф выше |
| `403` или `syntax error near unexpected token '<'` при установке | Сервер не получил установщик. [Проверьте доступ](#network) |
| Код входа не вставляется | Попробуйте правую кнопку мыши или `Shift + Insert`. Не помогло — закройте Claude и выполните `claude auth login` |
| `Invalid code` | Код устарел или скопирован не полностью. Нажмите Enter и войдите ещё раз |
| `API Error: 403` после входа | Проверьте, что подписка активна: [claude.ai/settings](https://claude.ai/settings) |
| Claude работает медленно или вылетает | Проверьте память (`free -h`) и нагрузку (`top`). Если память занята полностью, нужен тариф выше |

Общая проверка установки: `claude doctor`. Остальные ошибки разобраны в [документации Anthropic](https://code.claude.com/docs/en/troubleshoot-install).

### Команда claude не найдена {#path}

Под пользователем `dev`:

```bash
echo 'export PATH="$HOME/.local/bin:$PATH"' >> ~/.bashrc
source ~/.bashrc
claude --version
```

### Проверить доступ к серверу установки {#network}

```bash
curl -sI https://downloads.claude.ai/claude-code-releases/latest | head -n 1
```

Ответ с кодом `200` — доступ есть, повторите установку. Код `403` — запрос отклонён: сетевым фильтром или из-за региона.

## Обновление и удаление {#update}

Claude Code обновляется сам. Обновить вручную:

```bash
claude update
```

Удалить программу:

```bash
rm -f ~/.local/bin/claude
rm -rf ~/.local/share/claude ~/.local/state/claude ~/.cache/claude
```

Удалить также настройки, данные входа и историю разговоров:

```bash
rm -rf ~/.claude ~/.claude.json
```

## Частые вопросы {#faq}

::: details Можно ли держать Claude Code и VPN на одном сервере?
Да, для этого и написана статья. Для себя и семьи хватит Advanced, но во время сборки или тестов скорость VPN на нём может просесть. Если VPN постоянно пользуются несколько человек, берите Pro Plus. Запускайте Claude под отдельным пользователем без `sudo`, как в [шаге 2](#user), чтобы он не мог изменить настройки VPN.
:::

::: details Входит ли подписка Claude в стоимость сервера?
Нет. Сервер оплачивается у нас, доступ к Claude — у Anthropic. Мы не продаём подписки Claude и не управляем аккаунтами.
:::

::: details Подойдёт ли Debian, AlmaLinux или Rocky Linux?
Debian 10 и новее подойдёт, все команды из статьи те же. AlmaLinux и Rocky Linux в списке поддерживаемых систем Anthropic не указаны, поэтому для Claude Code советуем Ubuntu.
:::

::: details Можно ли запустить саму модель Claude на своём сервере?
Нет. На VPS работает только программа Claude Code, а запросы обрабатывает Anthropic. Без интернета и активного аккаунта она не работает.
:::

::: details Как скачать готовый проект на компьютер?
Выполните на своём компьютере, а не на сервере:

```bash
scp -r dev@IP_СЕРВЕРА:~/projects/hello .
```

Точка в конце команды обязательна: она означает папку на вашем компьютере, из которой вы запускаете команду.

Если порт SSH изменён, добавьте `-P 2222` (заглавная P).
:::

::: details Подойдут ли вместо Claude Code другие нейросети?
Инструкция написана на примере Claude Code от Anthropic. Сервер подготавливается одинаково для любого ИИ-агента, поэтому те же шаги (тариф, SSH, пользователь, tmux, VPN рядом) подойдут и для других инструментов, которые работают из терминала и обращаются к модели по API. Отличаются только команда установки и вход в аккаунт, их смотрите в документации выбранного агента.

Модели, которые запускаются на самом сервере (например, через Ollama), требуют заметно больше памяти и без видеокарты работают медленно, поэтому выбирайте тариф с запасом.
:::

::: info С чем поможет поддержка
Мы отвечаем за работу сервера: доступ по SSH, сеть, тариф. По вопросам подписки, лимитов и блокировки аккаунта Claude обращайтесь в [поддержку Anthropic](https://support.claude.com).
:::
