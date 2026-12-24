---
title: "Split tunneling: Russian services go direct"
description: "How to set up split tunneling in AmneziaVPN: a ready-made list of Russian websites, excluding apps on Android and Windows, your own list on iplist. Banks and Gosuslugi keep working, and your server is not exposed."
head:
  - - meta
    - name: keywords
      content: split tunneling, amneziavpn, russian websites without vpn, vpn exclusions, amnezia.json, amnezia-ip-lite, iplist, banks vpn russia, gosuslugi vpn, app split tunneling
---

<script setup>
import { onMounted, onUnmounted } from 'vue'

// Enlarge screenshots on click: works on this page only.
let detach
onMounted(() => {
  const open = (img) => {
    const box = document.createElement('div')
    box.className = 'st-lightbox'
    box.setAttribute('role', 'dialog')
    box.setAttribute('aria-label', img.alt)
    box.innerHTML = '<button type="button" aria-label="Close">Close ✕</button>'
    const big = document.createElement('img')
    big.src = img.src
    big.alt = img.alt
    box.appendChild(big)
    const close = () => { box.remove(); document.removeEventListener('keydown', onKey) }
    const onKey = (e) => { if (e.key === 'Escape') close() }
    box.addEventListener('click', close)
    document.addEventListener('keydown', onKey)
    document.body.appendChild(box)
    box.querySelector('button').focus()
  }
  const onClick = (e) => {
    const img = e.target.closest('.st-shot img')
    if (img) open(img)
  }
  document.addEventListener('click', onClick)
  detach = () => document.removeEventListener('click', onClick)
})
onUnmounted(() => detach && detach())
</script>


# 🚦 Split tunneling: Russian services go direct

Split tunneling divides your traffic into two streams. Russian websites and apps — banks, Gosuslugi (the government services portal), marketplaces, Yandex, VK — go **directly**, through your own internet provider. Everything else goes **through the VPN** to your server.

<div class="amz-important">

::: warning Important information: what most often gets servers blocked
In the vast majority of cases, the main reason for blocks is **not weak protocol masking**, but poor split tunneling setup or none at all.

Russian websites and apps see that you are connecting through a VPN and record the server's address. This data reaches the regulator, and **the server's address gets blocked**.

**Setting up split tunneling by sites is only half of the job.** Setting it up by apps is just as important: without it, banking and other Russian apps keep "exposing" your server.

**Split tunneling by sites and apps must be set up on every device you share your VPN with.**

Set up split tunneling: [by sites](#sites) and [by apps](#apps).
:::

</div>

::: tip Set this up right after installing the VPN
This is not an "extra option for advanced users" but a basic setting we recommend to everyone. It takes 5 minutes, and after it the VPN works more reliably and lasts longer.
:::

<div class="st-summary">
<div><b>Banks and Gosuslugi</b><span>work without captchas, login blocks and calls from the bank's security service</span></div>
<div><b>Server stays hidden</b><span>Russian services see your home address, not the server's IP</span></div>
<div><b>Faster</b><span>local sites open without a detour through another country</span></div>
<div><b>~5 minutes</b><span>to set up with this guide</span></div>
</div>

## Why you need it {#why}

<figure class="st-scheme" aria-label="Diagram: Russian services go direct, all other traffic goes through the VPN server">
<svg class="st-scheme-svg" viewBox="0 0 800 250" role="img">
  <rect class="st-s-box st-s-accent" x="20" y="95" width="150" height="60" rx="12"/>
  <text class="st-s-t" x="95" y="122">Your device</text>
  <text class="st-s-sub" x="95" y="141">AmneziaVPN</text>

  <path class="st-s-line st-s-direct" d="M170 112 C 260 112, 280 55, 380 55" fill="none"/>
  <path class="st-s-line st-s-ok" d="M170 138 C 260 138, 280 195, 380 195" fill="none"/>

  <rect class="st-s-box" x="380" y="25" width="170" height="60" rx="12"/>
  <text class="st-s-t" x="465" y="51">Your ISP</text>
  <text class="st-s-sub" x="465" y="70">your normal address</text>

  <rect class="st-s-box st-s-accent" x="380" y="165" width="170" height="60" rx="12"/>
  <text class="st-s-t" x="465" y="191">VPN server</text>
  <text class="st-s-sub" x="465" y="210">encrypted tunnel</text>

  <path class="st-s-line st-s-direct" d="M550 55 L 590 55" fill="none"/>
  <path class="st-s-line st-s-ok" d="M550 195 L 590 195" fill="none"/>

  <text class="st-s-head" x="600" y="44">Russian services</text>
  <text class="st-s-sub st-s-left" x="600" y="64">banks, Gosuslugi,</text>
  <text class="st-s-sub st-s-left" x="600" y="80">marketplaces, Yandex, VK</text>

  <text class="st-s-head" x="600" y="184">Everything else</text>
  <text class="st-s-sub st-s-left" x="600" y="204">foreign sites</text>
  <text class="st-s-sub st-s-left" x="600" y="220">and apps</text>
</svg>
<div class="st-scheme-m">
<div><b>Russian services</b><span>banks, Gosuslugi, marketplaces, Yandex, VK</span><i>→ direct, through your ISP</i></div>
<div class="st-m-vpn"><b>Everything else</b><span>foreign sites and apps</span><i>→ through the VPN server</i></div>
</div>
</figure>

- **Banks, Gosuslugi and the tax service work as usual.** They see your familiar home address, not a "login from abroad" — no captchas, blocked transfers or calls from the security service.
- **Your server shows up in other people's logs less often.** Russian websites and apps keep detailed records of where connections come from. When their traffic goes around the VPN, they simply cannot see your server's address — so the server stays unnoticed for longer.
- **Local sites are faster.** You don't need to send video from RuTube or Kinopoisk to another country and back.
- **Saves server traffic.** Heavy Russian content doesn't use up your VPN's bandwidth.

::: info Sites and apps — set up both
The rule for addresses applies to both a service's website and its app: if Sber's addresses go direct, both the Sber website and the Sber app bypass the VPN. But lists don't cover everything. Where possible (Android and Windows), additionally exclude Russian apps entirely — that is the most reliable way.
:::

## What your device supports {#platforms}

| Platform | By sites | By apps |
| --- | --- | --- |
| **Android** | ✅ | ✅ both modes |
| **Windows** | ✅ | ✅ only the "without VPN" mode — which is the one you need |
| **iOS, macOS, Linux** | ✅ | ❌ — so the site list matters especially here |

On Android and Windows you can turn on both kinds of tunneling at once — do exactly that.

## Which list to download {#lists}

We check the ready-made lists of Russian services ourselves: addresses of general foreign CDNs, which could let ChatGPT, Codex, GitHub and other services bypass the VPN, have been removed. Download them below.

| List | What's inside | When to choose it |
| --- | --- | --- |
| **[amnezia.json](/lists/amnezia.json){download}** ⭐ | 2000+ domains of Russian services | **recommended** — fits most people |
| **[amnezia-ip-lite.json](/lists/amnezia-ip-lite.json){download}** | ~650 IP subnets of Russian services | weak or old device: a VPN with a large list connects slowly or fails to connect |

::: details Update the list once a month
When you import a domain list, the app looks up these sites' IP addresses once and does not refresh them afterwards. Services sometimes move to new addresses — so download a fresh file once a month and load it again via **⋮ → "Replace site list"**.
:::

## Setting up by sites {#sites}

Works on all devices: Windows, macOS, Linux, Android and iOS.

*The screenshots below are from the Russian-language app. The English interface has the same screens in the same places; the labels are given in the text.*

### Download the list {#st-step-1}

Download **[amnezia.json](/lists/amnezia.json){download}** — or **[amnezia-ip-lite.json](/lists/amnezia-ip-lite.json){download}** for a weak device.

### Open split tunneling {#st-step-2}

In AmneziaVPN, on the main screen tap the **"Split tunneling disabled"** line under the connect button (or **Settings** → **Connection**). A window with two items opens — choose **"Site-based split tunneling"**.

<div class="st-row st-row-1"><figure class="st-shot"><img src="/img/split-tunneling/01.webp" alt="Split tunneling window: items for sites and for apps" width="370" height="675" loading="lazy"><figcaption>Split tunneling window: items for sites and for apps</figcaption></figure></div>

### Choose the mode and load the file {#st-step-3}

1. Choose the mode where addresses from the list **bypass the VPN**. The caption under it says "Addresses from the list should not be accessed via VPN". (In the Russian-language app this mode is called «Напрямую», "Directly".)
2. Tap **⋮** to the right of the input field → **"Replace site list"** and select the downloaded file. If the list already has your own addresses that you want to keep, choose **"Add imported sites to existing ones"** instead.
3. Turn on the **"Site-based split tunneling"** switch.

::: danger Make sure it is the "bypass the VPN" mode
In the opposite mode ("Only addresses from the list should be accessed via VPN", «Через VPN» in the Russian-language app) it works the other way round: only the Russian sites go through the server, and everything else bypasses the VPN.
:::

<div class="st-row st-row-2"><figure class="st-shot"><img src="/img/split-tunneling/02.webp" alt="Bypass mode selected and the ⋮ menu with the list import" width="368" height="678" loading="lazy"><figcaption>Bypass mode selected and the ⋮ menu with the list import</figcaption></figure><figure class="st-shot"><img src="/img/split-tunneling/03.webp" alt="List loaded, the switch is on" width="370" height="677" loading="lazy"><figcaption>List loaded, the switch is on</figcaption></figure></div>

Loading a large list on a weak device can take up to a minute — that is normal.

### Connect {#st-step-4}

A **"Split tunneling enabled"** line appears under the connect button — you're done.

<div class="st-row st-row-1"><figure class="st-shot"><img src="/img/split-tunneling/04.webp" alt="VPN connected, split tunneling enabled" width="372" height="681" loading="lazy"><figcaption>VPN connected, split tunneling enabled</figcaption></figure></div>

## Setting up by apps {#apps}

Available on **Android** and **Windows**. Turn it on together with the site setup, not instead of it.

### Android

1. Open **Split tunneling** → **App-based split tunneling**.
2. Choose the mode where apps from the list **bypass the VPN**.
3. Add the Russian apps and turn the switch on.

What to add (the app's name on your phone is the Russian one, given in brackets):

<div class="st-check">

- **Banks:** Sberbank Online (СберБанк Онлайн), T-Bank (Т-Банк, formerly Tinkoff), VTB (ВТБ), Alfa-Bank (Альфа-Банк), Gazprombank (Газпромбанк) and any others you use.
- **Government services:** Gosuslugi (Госуслуги), Nalogi FL (Налоги ФЛ, the personal tax account), Mos.ru (Мос.ру), EMIAS (ЕМИАС, doctor appointments in Moscow).
- **Marketplaces and delivery:** Wildberries, Ozon, Yandex Market (Яндекс Маркет), Avito (Авито), Samokat (Самокат), Kuper (Купер).
- **Yandex:** Yandex Go (Яндекс Go), Yandex Maps (Яндекс Карты), Yandex Music (Яндекс Музыка), Yandex Eda (Яндекс Еда), Yandex Browser (Яндекс Браузер) — if you use it for Russian sites.
- **VK and social networks:** VKontakte (ВКонтакте), MAX, Odnoklassniki (Одноклассники), VK Video (VK Видео).
- **Operators and services:** the apps of MTS (МТС), Beeline (Билайн), MegaFon (МегаФон), T2, Rostelecom (Ростелеком); RuTube, Kinopoisk (Кинопоиск), 2GIS (2ГИС).

</div>

::: warning Don't add apps that need the VPN
Do not add Telegram, YouTube, Instagram or the browser you use for foreign sites to this list — otherwise they will bypass the VPN.
:::

### Windows

Windows has one mode — **apps from the list work without the VPN**, which is exactly what you need. You will need to add the programs' `.exe` files.

::: tip A separate browser for Russian sites
A convenient setup for a computer: keep a separate browser only for Russian sites (for example, Yandex Browser) and add its `.exe` to the exclusions. Your main browser stays inside the VPN, and for banks and Gosuslugi you open the second one.
:::

## Your own list on iplist {#iplist}

If the service you need is not in the ready-made list, or you want to build a list yourself, use **[russia.iplist.opencck.org](https://russia.iplist.opencck.org/)** — it has the IP addresses of Russian services, split into groups.

1. **Format** — `Amnezia`, **Data type** — `IPv4 IP zones (CIDR)`.
2. On the **"Portals"** tab, tick the groups you need (`russia`, `vk`, `yandex`) or individual services.
3. Turn on **"Save as file"** and press **"Submit"** — a file for Amnezia is downloaded.
4. In the app: **⋮** → **"Add imported sites to existing ones"** — the addresses are added to the list you already loaded instead of replacing it.

<div class="st-row st-row-1 st-row-wide"><figure class="st-shot"><img src="/img/split-tunneling/05.webp" alt="iplist: Amnezia format, IPv4 IP zones (CIDR), the groups russia, vk and yandex ticked" width="552" height="849" loading="lazy"><figcaption>Amnezia format, IPv4 IP zones (CIDR), the groups russia, vk and yandex ticked (the iplist site is in Russian)</figcaption></figure></div>

You can also add a single site by hand: type the address into the **"website or IP"** field at the bottom of the screen and press **+**.

## How to check {#check}

With the VPN on, open two sites:

| Site | What it should show |
| --- | --- |
| [yandex.ru/internet](https://yandex.ru/internet) (a Russian-language page: look for the line with your IP address) | your **home** IP — Russian traffic goes direct |
| [Amnezia CheckUp](https://amnezia.org/checkup) | the IP of **your server** — all other traffic goes through the VPN |

If both show the same address, check the mode ("bypass the VPN") and whether the switch is turned on.

## FAQ {#faq}

**A Russian site still opens through the VPN.** It is probably not in the list. Add the address by hand in the "website or IP" field, or build a file on [iplist](#iplist).

**The VPN won't connect after loading the list.** The list is too large for the device. Replace it with [amnezia-ip-lite.json](/lists/amnezia-ip-lite.json){download} via **⋮ → "Replace site list"**.

**A site used to work directly, and now it doesn't.** The service changed its IP addresses. Load a fresh list — [once a month](#lists) is enough.

**An app says a VPN is on, even though I added it to the exclusions.** Android tells apps that a VPN is running on the device, and settings cannot hide this. What matters is that this app's traffic goes around your server.

::: info About third-party lists
Our lists are built on the open amnezia-tunneling-ru project and cleaned of general-purpose addresses. Iplist is run by an independent project — we do not control it. If a service you need is missing, add it by hand.
:::

<style>
/* Styles for this page only (classes prefixed with st-) */
.st-summary{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px;margin:22px 0}
.st-summary div{padding:14px;border:1.5px solid var(--vp-c-brand-1);border-radius:12px;background:var(--vp-c-brand-soft)}
.st-summary b{display:block;color:var(--vp-c-brand-1);font-size:16px;line-height:1.3;margin-bottom:4px}
.st-summary span{display:block;font-size:13px;line-height:1.45;color:var(--vp-c-text-1)}
@media (max-width:760px){.st-summary{grid-template-columns:1fr 1fr}}

.st-scheme{margin:20px 0;padding:18px;border:1px solid var(--vp-c-divider);border-radius:12px;background:var(--vp-c-bg-soft)}
.st-scheme-svg{width:100%;height:auto;display:block}
.st-scheme-m{display:none}
@media (max-width:640px){.st-scheme-svg{display:none}.st-scheme-m{display:grid;gap:10px}
.st-scheme-m div{padding:12px 14px;border:1.5px dashed var(--vp-c-text-3);border-radius:12px;background:var(--vp-c-bg)}
.st-scheme-m .st-m-vpn{border:1.5px solid var(--vp-c-brand-1);background:var(--vp-c-brand-soft)}
.st-scheme-m b{display:block;font-size:15px}.st-scheme-m span{display:block;font-size:13px;color:var(--vp-c-text-2)}
.st-scheme-m i{display:block;font-style:normal;font-size:13px;font-weight:600;margin-top:4px;color:var(--vp-c-brand-1)}}
.st-s-box{fill:var(--vp-c-bg);stroke:var(--vp-c-divider);stroke-width:1.5}
.st-s-accent{stroke:var(--vp-c-brand-1);stroke-width:2;fill:var(--vp-c-brand-soft)}
.st-s-t{font:600 14px var(--vp-font-family-base);fill:var(--vp-c-text-1);text-anchor:middle}
.st-s-head{font:600 14px var(--vp-font-family-base);fill:var(--vp-c-text-1)}
.st-s-sub{font:12px var(--vp-font-family-base);fill:var(--vp-c-text-2);text-anchor:middle}
.st-s-left{text-anchor:start}
.st-s-line{stroke-width:2.5}
.st-s-ok{stroke:var(--vp-c-brand-1)}
.st-s-direct{stroke:var(--vp-c-text-3);stroke-dasharray:6 6}

.st-check ul{list-style:none;padding-left:0}
.st-check li{position:relative;padding-left:30px}
.st-check li::before{content:"";position:absolute;left:0;top:4px;width:18px;height:18px;border-radius:5px;background:var(--vp-c-brand-soft);border:1.5px solid var(--vp-c-brand-1)}
.st-check li::after{content:"";position:absolute;left:6px;top:7px;width:5px;height:9px;border:solid var(--vp-c-brand-1);border-width:0 2px 2px 0;transform:rotate(45deg)}

/* Step numbering: green circles before the step headings */
.vp-doc h2#sites{counter-reset:ststep}
.vp-doc h3[id^="st-step-"]{counter-increment:ststep;position:relative;padding-left:48px;margin-top:40px;min-height:36px;display:flex;align-items:center}
.vp-doc h3[id^="st-step-"]::before{content:counter(ststep);position:absolute;left:0;top:50%;transform:translateY(-50%);width:36px;height:36px;border-radius:50%;background:var(--vp-button-brand-bg);color:var(--vp-button-brand-text);font-weight:700;font-size:17px;display:grid;place-items:center}

.st-shot{margin:14px 0}
.st-shot img{display:block;width:100%;height:auto;border:1px solid var(--vp-c-divider);border-radius:10px;background:#111;cursor:zoom-in}
.st-shot figcaption{font-size:13px;color:var(--vp-c-text-2);margin-top:6px;line-height:1.45}
.st-row{display:grid;gap:12px;align-items:start}
.st-row .st-shot{margin:8px 0}
.st-row-2{grid-template-columns:1fr 1fr;max-width:600px} .st-row-1{max-width:300px} .st-row-wide{max-width:440px}

.st-lightbox{position:fixed;inset:0;z-index:200;background:rgba(0,0,0,.86);display:flex;align-items:center;justify-content:center;padding:16px;cursor:zoom-out}
.st-lightbox img{max-width:100%;max-height:100%;border-radius:8px}
.st-lightbox button{position:absolute;top:12px;right:16px;background:rgba(255,255,255,.15);color:#fff;border:0;border-radius:20px;padding:6px 14px;font-size:14px;cursor:pointer}
.amz-important .custom-block.warning .custom-block-title{position:relative;padding-left:32px}
.amz-important .custom-block.warning .custom-block-title::before{
  content:'';position:absolute;left:0;top:50%;width:22px;height:22px;margin-top:-11px;
  background:var(--vp-c-brand-1);
  -webkit-mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M12 3.2 22 20.5H2z' fill='none' stroke='%23000' stroke-width='2' stroke-linejoin='round'/%3E%3Cpath d='M12 9.5v5' stroke='%23000' stroke-width='2' stroke-linecap='round'/%3E%3Ccircle cx='12' cy='17.6' r='1.25'/%3E%3C/svg%3E") center/contain no-repeat;
  mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M12 3.2 22 20.5H2z' fill='none' stroke='%23000' stroke-width='2' stroke-linejoin='round'/%3E%3Cpath d='M12 9.5v5' stroke='%23000' stroke-width='2' stroke-linecap='round'/%3E%3Ccircle cx='12' cy='17.6' r='1.25'/%3E%3C/svg%3E") center/contain no-repeat;
  animation:amz-wiggle 4s ease-in-out infinite}
.amz-important .custom-block.warning .custom-block-title::after{
  content:'';position:absolute;left:-5px;top:50%;width:32px;height:32px;margin-top:-16px;
  border:2px solid var(--vp-c-brand-1);border-radius:50%;opacity:0;animation:amz-ring 2s ease-out infinite}
@keyframes amz-wiggle{
  0%,62%,100%{transform:rotate(0)}
  66%{transform:rotate(-14deg)}71%{transform:rotate(12deg)}
  76%{transform:rotate(-9deg)}81%{transform:rotate(6deg)}86%{transform:rotate(0)}
}
@keyframes amz-ring{0%{transform:scale(.6);opacity:.7}100%{transform:scale(1.5);opacity:0}}
@media (prefers-reduced-motion:reduce){.amz-important .custom-block.warning .custom-block-title::before,.amz-important .custom-block.warning .custom-block-title::after{animation:none}}
</style>