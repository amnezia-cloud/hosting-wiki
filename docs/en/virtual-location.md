---
title: "Virtual Locations: an IP from another country on your physical server"
description: "What an Amnezia Hosting virtual location is: the server is physically in the Netherlands, while the IP is registered in the country you choose. What it is for, what it does not do, how to check the IP country and how to order."
head:
  - - meta
    - name: keywords
      content: virtual location, ip from another country, dedicated ip, geo ip, usa, finland, switzerland, poland, estonia, ip country check, webrtc, dns, amnezia hosting
---

<script setup>
import { onMounted, onUnmounted } from 'vue'
import { initHero } from '../components/vl-globe.js'

// The promo code is picked from the UTM tag of the link (draft: confirm the tag scheme)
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

# 🌍 Virtual Locations: an IP from another country on your physical server

<section class="vl-hero" aria-label="Virtual locations" data-lbl-server="Your server" data-lbl-ip="Your IP">
  <div class="vl-gl" aria-hidden="true"><canvas></canvas></div>
  <button type="button" class="vl-back">← All countries</button>
  <span class="vl-chip"><i></i>Beyond borders · 6 virtual locations</span>
  <p class="vl-h"><span class="vl-rot" id="vl-rot"><span class="on">USA<small>Los Angeles</small></span><span>USA<small>New York</small></span><span>Finland</span><span>Switzerland</span><span>Poland</span><span>Estonia</span></span></p>
  <p class="vl-sub">Choose a country for your IP: a dedicated address, not from a shared pool. Already have a server? We'll replace it with a new one in the country you need for $2.5.</p>
  <div class="vl-tabs" role="tablist" aria-label="IP country"><button type="button" class="vl-tab" role="tab" aria-selected="true" data-u="AI services, developer tools, US platforms" data-n="USA · Los Angeles" data-umami-event="vl-country" data-umami-event-country="USA · Los Angeles" data-g="USA"><span class="vl-tf"><svg viewBox="0 0 30 20" aria-hidden="true"><rect width="30" height="20" fill="#fff"/><g fill="#b22234"><rect y="0" width="30" height="2.86"/><rect y="5.71" width="30" height="2.86"/><rect y="11.43" width="30" height="2.86"/><rect y="17.14" width="30" height="2.86"/></g><rect width="13" height="10.8" fill="#3c3b6e"/><g fill="#fff"><circle cx="3" cy="2.6" r=".7"/><circle cx="6.5" cy="2.6" r=".7"/><circle cx="10" cy="2.6" r=".7"/><circle cx="4.7" cy="5.4" r=".7"/><circle cx="8.3" cy="5.4" r=".7"/><circle cx="3" cy="8.2" r=".7"/><circle cx="6.5" cy="8.2" r=".7"/><circle cx="10" cy="8.2" r=".7"/></g></svg></span>USA · Los Angeles</button><button type="button" class="vl-tab" role="tab" aria-selected="false" data-u="Same as Los Angeles: US services and platforms" data-n="USA · New York" data-umami-event="vl-country" data-umami-event-country="USA · New York" data-g="USA"><span class="vl-tf"><svg viewBox="0 0 30 20" aria-hidden="true"><rect width="30" height="20" fill="#fff"/><g fill="#b22234"><rect y="0" width="30" height="2.86"/><rect y="5.71" width="30" height="2.86"/><rect y="11.43" width="30" height="2.86"/><rect y="17.14" width="30" height="2.86"/></g><rect width="13" height="10.8" fill="#3c3b6e"/><g fill="#fff"><circle cx="3" cy="2.6" r=".7"/><circle cx="6.5" cy="2.6" r=".7"/><circle cx="10" cy="2.6" r=".7"/><circle cx="4.7" cy="5.4" r=".7"/><circle cx="8.3" cy="5.4" r=".7"/><circle cx="3" cy="8.2" r=".7"/><circle cx="6.5" cy="8.2" r=".7"/><circle cx="10" cy="8.2" r=".7"/></g></svg></span>USA · New York</button><button type="button" class="vl-tab" role="tab" aria-selected="false" data-u="Northern Europe, EU, regional services" data-n="Finland" data-umami-event="vl-country" data-umami-event-country="Finland" data-g="Finland"><span class="vl-tf"><svg viewBox="0 0 30 20" aria-hidden="true"><rect width="30" height="20" fill="#fff"/><rect x="8" width="4.4" height="20" fill="#003580"/><rect y="7.8" width="30" height="4.4" fill="#003580"/></svg></span>Finland</button><button type="button" class="vl-tab" role="tab" aria-selected="false" data-u="Neutral jurisdiction, financial and banking services" data-n="Switzerland" data-umami-event="vl-country" data-umami-event-country="Switzerland" data-g="Switzerland"><span class="vl-tf"><svg viewBox="0 0 30 20" aria-hidden="true"><rect width="30" height="20" fill="#d52b1e"/><rect x="13" y="4" width="4" height="12" fill="#fff"/><rect x="9" y="8" width="12" height="4" fill="#fff"/></svg></span>Switzerland</button><button type="button" class="vl-tab" role="tab" aria-selected="false" data-u="EU, services and platforms of Central Europe" data-n="Poland" data-umami-event="vl-country" data-umami-event-country="Poland" data-g="Poland"><span class="vl-tf"><svg viewBox="0 0 30 20" aria-hidden="true"><rect width="30" height="10" fill="#fff"/><rect y="10" width="30" height="10" fill="#dc143c"/></svg></span>Poland</button><button type="button" class="vl-tab" role="tab" aria-selected="false" data-u="EU, digital services and platforms of the Baltic states" data-n="Estonia" data-umami-event="vl-country" data-umami-event-country="Estonia" data-g="Estonia"><span class="vl-tf"><svg viewBox="0 0 30 20" aria-hidden="true"><rect width="30" height="6.67" fill="#0072ce"/><rect y="6.67" width="30" height="6.67" fill="#000"/><rect y="13.33" width="30" height="6.67" fill="#fff"/></svg></span>Estonia</button></div>
  <div class="vl-res"><span class="vl-big" id="vl-big"><svg viewBox="0 0 30 20" aria-hidden="true"><rect width="30" height="20" fill="#fff"/><g fill="#b22234"><rect y="0" width="30" height="2.86"/><rect y="5.71" width="30" height="2.86"/><rect y="11.43" width="30" height="2.86"/><rect y="17.14" width="30" height="2.86"/></g><rect width="13" height="10.8" fill="#3c3b6e"/><g fill="#fff"><circle cx="3" cy="2.6" r=".7"/><circle cx="6.5" cy="2.6" r=".7"/><circle cx="10" cy="2.6" r=".7"/><circle cx="4.7" cy="5.4" r=".7"/><circle cx="8.3" cy="5.4" r=".7"/><circle cx="3" cy="8.2" r=".7"/><circle cx="6.5" cy="8.2" r=".7"/><circle cx="10" cy="8.2" r=".7"/></g></svg></span>
    <dl><dt>IP country</dt><dd class="vl-ok vl-stack" id="vl-name"><span class="on">USA · Los Angeles</span><span>USA · New York</span><span>Finland</span><span>Switzerland</span><span>Poland</span><span>Estonia</span></dd><dt>Address type</dt><dd>dedicated</dd><dt>Used for</dt><dd class="vl-use" id="vl-use"><span class="on">AI services, developer tools, US platforms</span><span>Same as Los Angeles: US services and platforms</span><span>Northern Europe, EU, regional services</span><span>Neutral jurisdiction, financial and banking services</span><span>EU, services and platforms of Central Europe</span><span>EU, digital services and platforms of the Baltic states</span></dd></dl></div>
  <p class="vl-note">Click a flag or drag the globe.</p>
  <div class="vl-hero-cta">
    <a class="vl-btn" href="#countries" data-umami-event="vl-hero-cta">Choose a country →</a>
    <a class="vl-link" href="#what">How it works</a>
  </div>
</section>

<div class="vl-jump">
  <a href="#ai">AI and development</a>
  <a href="#freelance">Freelance platforms</a>
  <a href="#geo">Geo checks</a>
  <a href="#countries">Countries and ordering</a>
</div>

## What it is, in plain words {#what}

Every IP address has a "country", and services determine it not by where the server stands but by **IP address databases**. We host the server in a data center in the Netherlands, but the address you get is registered to another country in those databases. To websites and services, you reach the internet "from the USA", "from Switzerland" and so on.

Your traffic still physically goes through the Netherlands. That means **speed and latency are the same as on a Dutch server**, not the same as on a server inside the chosen country. The Netherlands is also one of the fastest and most stable locations in Europe today, so speed and connection stability stay high.

<div class="vl-flow" aria-hidden="true">
  <div class="vl-node"><span class="vl-ndot"></span><b>Server</b><span>Netherlands</span></div>
  <div class="vl-wire"><i></i><em>The IP is registered in another country</em></div>
  <div class="vl-node vl-node-ip"><span class="vl-ndot"></span><b>IP address</b><span>USA · Finland · Switzerland · Poland · Estonia</span></div>
</div>

::: details How it works
The country of an IP address is determined by geolocation databases. They take data from the address registry (for Europe, RIPE) and from the Geofeed file published by the network owner. We update this data, and the databases pick it up as they refresh. That is why a new country may not appear in every database at the same moment: more on this below, in the section about checking.
:::

## What a virtual location is for {#use}

One product, different tasks. Pick yours.

### AI and development {#ai}

AI services (ChatGPT, Claude, Midjourney and others) look not only at the country but also at the **IP reputation**: addresses of shared VPNs end up on blocklists, which means captchas, extra checks and account restrictions. For an AI service what matters is the **final IP** you sign in from, and ideally its **geolocation should stay constant**. An IP that changes mid-session or every day looks more suspicious than a single stable one: it is easier to get blocked or asked to verify again.

- **Constant geolocation:** the same IP from one country on every sign-in, not a "jumping" address.
- **Fewer verification problems:** your account does not see a change of country on every sign-in.
- **A dedicated IP** means you do not share its reputation with thousands of strangers.
- **One address for all your tools:** browser, code editor, generators, terminal.
- **Set up in a few minutes:** the country is chosen when you order.

### Freelance platforms {#freelance}

Platforms that pay you are sensitive to a mismatch between IP, time zone and account country. **An IP in the country of your main market** reduces the number of extra checks.

- A stable connection is part of good hygiene, just like a strong password and two-factor authentication.
- One country on a permanent basis is better than switching addresses now and then.
- An IP does not replace everything else: platforms also look at payment details, behavior and browser fingerprint.

### Geo checks {#geo}

How search results, ads, prices and content availability look in another country. You choose a country, connect and see it through the eyes of a user there: handy for checking ad campaigns, websites and apps.

## What you get and what to keep in mind {#limits}

<div class="vl-two">
<div class="vl-two-yes">

**What you get**

- A dedicated IP address of the chosen country.
- **Ping does not suffer:** the server is physically in the Netherlands, so latency is the same as on a regular Dutch server, not like on a server on another continent.
- The same address for all your tools.
- The usual plans, app and protocols.
- Set up in a few minutes.
- Already have a server? We'll replace it with a new one with an IP of the country you need for $2.5, and you carry on as usual.

</div>
<div class="vl-two-note">

**What to keep in mind**

- This is a data center IP, not a home (non-residential) one.
- Account safety and platform checks also depend on payment, behavior and browser fingerprint, not only on the IP.
- IP databases do not update instantly: after an order some databases may still show the old country. [More](#check).

</div>
</div>

DNS, WebRTC and the time zone must be checked separately: how, shown below.

## How to check which country a service sees {#check}

Connect to the server and check which country a service sees.

::: info Check with Amnezia CheckUp
[Amnezia CheckUp](https://amnezia.org/checkup) shows what websites see about your connection: your public IP and its country, as well as DNS, IPv6 and WebRTC leaks. Open it with the VPN on: the IP country should match the chosen one, and there should be no leaks.
:::

<div class="vl-geo">

::: details Why some services may show a different country
We pin the country of the IP address in the RIPE registry and in the Geofeed file that we publish as the network owner. Major GeoIP databases, for example MaxMind, IP2Location and DB-IP, use this data, so most services show the chosen country.

There is no single source of geolocation: some services take the country from their own databases or other sources and update them with a delay. We cannot influence how a particular service determines the country.

**If a service you need shows a different country:**

1. Open Amnezia CheckUp and compare the result with other GeoIP services: if most of them show the chosen country, the address is set up correctly.
2. Wait: databases do not update instantly, especially after an order.
3. If the service still shows the wrong country, write to [support](/en/support): say which service it is and what it shows, and we will see what can be done.
:::

</div>

## How to connect {#how}

There are two ways, choose yours.

**You have a new server**

1. Choose the IP country when ordering a server on [our website](https://storage.googleapis.com/amnezia/host?m-path=/en#tariffs).
2. Pay and wait for an email with the server details (usually a few minutes).
3. Install the VPN on the server: [step-by-step guide](/en/quick-start).
4. Run the checks from the section above.

**You already have a server**

If you already have a server, we will replace it with a new one with an IP of the country you need. This costs **$2.5**. Choose the country and we will do the rest.

1. Contact [support](/en/support) and tell us which country's IP address you need.
2. We will replace your server with a new one with an IP of that country.
3. Install the VPN on the new server: [step-by-step guide](/en/quick-start). Issue new configurations to your clients.
4. Run the checks from the section above.

Plans and features are the same as on regular servers, only the IP country differs. The page [«Which plan to choose»](https://storage.googleapis.com/amnezia/wiki.host?m-path=/en/choose-plan.html) will help you pick a plan.

## Terms of use {#rules}

A virtual location is intended for lawful use. The full rules are in the [User Agreement](https://storage.googleapis.com/amnezia/host?m-path=/en/terms-of-use).

In case of violations we may restrict or disable the server. The rules and restrictions of the services you use remain in force.

## Available countries {#countries}

In all cases the server is physically located in the Netherlands, only the country the IP is registered to differs.

<div class="vl-cards">
  <div class="vl-cc"><span class="vl-cf"><svg viewBox="0 0 30 20" aria-hidden="true"><rect width="30" height="20" fill="#fff"/><g fill="#b22234"><rect y="0" width="30" height="2.86"/><rect y="5.71" width="30" height="2.86"/><rect y="11.43" width="30" height="2.86"/><rect y="17.14" width="30" height="2.86"/></g><rect width="13" height="10.8" fill="#3c3b6e"/><g fill="#fff"><circle cx="3" cy="2.6" r=".7"/><circle cx="6.5" cy="2.6" r=".7"/><circle cx="10" cy="2.6" r=".7"/><circle cx="4.7" cy="5.4" r=".7"/><circle cx="8.3" cy="5.4" r=".7"/><circle cx="3" cy="8.2" r=".7"/><circle cx="6.5" cy="8.2" r=".7"/><circle cx="10" cy="8.2" r=".7"/></g></svg></span><div class="vl-cn"><b>USA, Los Angeles</b><code>US-LA</code></div><span class="vl-cok">Available</span></div>
  <div class="vl-cc"><span class="vl-cf"><svg viewBox="0 0 30 20" aria-hidden="true"><rect width="30" height="20" fill="#fff"/><g fill="#b22234"><rect y="0" width="30" height="2.86"/><rect y="5.71" width="30" height="2.86"/><rect y="11.43" width="30" height="2.86"/><rect y="17.14" width="30" height="2.86"/></g><rect width="13" height="10.8" fill="#3c3b6e"/><g fill="#fff"><circle cx="3" cy="2.6" r=".7"/><circle cx="6.5" cy="2.6" r=".7"/><circle cx="10" cy="2.6" r=".7"/><circle cx="4.7" cy="5.4" r=".7"/><circle cx="8.3" cy="5.4" r=".7"/><circle cx="3" cy="8.2" r=".7"/><circle cx="6.5" cy="8.2" r=".7"/><circle cx="10" cy="8.2" r=".7"/></g></svg></span><div class="vl-cn"><b>USA, New York</b><code>US-NY</code></div><span class="vl-cok">Available</span></div>
  <div class="vl-cc"><span class="vl-cf"><svg viewBox="0 0 30 20" aria-hidden="true"><rect width="30" height="20" fill="#fff"/><rect x="8" width="4.4" height="20" fill="#003580"/><rect y="7.8" width="30" height="4.4" fill="#003580"/></svg></span><div class="vl-cn"><b>Finland</b><code>FI</code></div><span class="vl-cok">Available</span></div>
  <div class="vl-cc"><span class="vl-cf"><svg viewBox="0 0 30 20" aria-hidden="true"><rect width="30" height="20" fill="#d52b1e"/><rect x="13" y="4" width="4" height="12" fill="#fff"/><rect x="9" y="8" width="12" height="4" fill="#fff"/></svg></span><div class="vl-cn"><b>Switzerland</b><code>CH</code></div><span class="vl-cok">Available</span></div>
  <div class="vl-cc"><span class="vl-cf"><svg viewBox="0 0 30 20" aria-hidden="true"><rect width="30" height="10" fill="#fff"/><rect y="10" width="30" height="10" fill="#dc143c"/></svg></span><div class="vl-cn"><b>Poland</b><code>PL</code></div><span class="vl-cok">Available</span></div>
  <div class="vl-cc"><span class="vl-cf"><svg viewBox="0 0 30 20" aria-hidden="true"><rect width="30" height="6.67" fill="#0072ce"/><rect y="6.67" width="30" height="6.67" fill="#000"/><rect y="13.33" width="30" height="6.67" fill="#fff"/></svg></span><div class="vl-cn"><b>Estonia</b><code>EE</code></div><span class="vl-cok">Available</span></div>
</div>

<div class="vl-cta" id="vl-cta">
  <div>
    <b>Choose a country and a plan</b>
    <span>The IP country is chosen when you order. Already have a server? We'll replace it with a new one in the country you need for $2.5.</span>
    <div class="vl-promo" id="vl-promo" hidden>Your promo code: <b class="vl-code"></b> · discount <b class="vl-off"></b> until December 30, 2026</div>
  </div>
  <a class="vl-btn" href="https://storage.googleapis.com/amnezia/host?m-path=/en#tariffs" data-umami-event="vl-order-cta">Amnezia Cloud Hosting →</a>
</div>

## FAQ {#faq}

::: details Is this a residential IP?
No. It is a data center IP address with the geolocation of the chosen country. Services that tell such addresses apart from home ones will see it.
:::

::: details Will my account be blocked?
We do not guarantee or promise that. The state of an account depends on the service's rules, payment details, behavior and browser fingerprint. A virtual location gives you a stable dedicated IP of the chosen country, and its role is limited to that.
:::

::: details Will ping suffer because the IP is from another country?
No. The server is physically located in the Netherlands, and the IP country is determined by address databases and does not change the traffic route. Ping and speed will be the same as on a regular Dutch server and do not depend on the chosen country.
:::

::: details Why does a service show the wrong country?
We pin the country of the IP in the RIPE registry and in the Geofeed file, and most GeoIP databases show it. But some services take the country from their own sources and update them with a delay. What to check and what to do is described [above](#check).
:::

::: details Can I move to a virtual location if I already have a server?
Yes. We will replace your server with a new one with an IP of the country you need for **$2.5**. Contact [support](/en/support) and we will arrange everything.
:::

::: details Which plan should I choose?
The same way as for a regular server: see the page [«Which plan to choose»](https://storage.googleapis.com/amnezia/wiki.host?m-path=/en/choose-plan.html).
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
.vp-doc[class*='_virtual-location'] { counter-reset: vlsec; --vl-g: var(--vp-c-brand-1); --vl-glow: rgba(14, 165, 183, .07); }
html.dark .vp-doc[class*='_virtual-location'] { --vl-g: #35f069; --vl-glow: rgba(53, 240, 105, .07); }
[class*='_virtual-location'] .amz-section { position: relative; overflow: hidden; background: radial-gradient(520px 220px at 100% 0, var(--vl-glow), transparent 70%), var(--amz-card-bg); }
[class*='_virtual-location'] .amz-section::before { content: ""; position: absolute; left: 32px; right: 32px; top: 0; height: 2px; border-radius: 0 0 2px 2px; background: linear-gradient(90deg, var(--vl-g), #22d3ee 55%, transparent); opacity: .85; }
[class*='_virtual-location'] .amz-section > h2:first-child { display: flex; align-items: center; gap: 14px; margin: 26px 0 18px; font-size: 24px; line-height: 1.25; letter-spacing: -.02em; }
[class*='_virtual-location'] .amz-section > h2:first-child::before { counter-increment: vlsec; content: counter(vlsec, decimal-leading-zero); flex: none; display: inline-grid; place-items: center; min-width: 38px; height: 28px; padding: 0 8px; border: 1px solid color-mix(in srgb, var(--vl-g) 45%, transparent); border-radius: 999px; background: color-mix(in srgb, var(--vl-g) 10%, transparent); color: var(--vl-g); font: 700 13px/1 var(--vp-font-family-mono); letter-spacing: .02em; }
[class*='_virtual-location'] h2 .header-anchor { top: 50%; transform: translateY(-50%); }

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
[class*='_virtual-location'] h3#ai, [class*='_virtual-location'] h3#freelance, [class*='_virtual-location'] h3#geo { display: flex; align-items: center; gap: 12px; margin-top: 30px; }
[class*='_virtual-location'] h3#ai::before, [class*='_virtual-location'] h3#freelance::before, [class*='_virtual-location'] h3#geo::before { content: ""; flex: none; width: 36px; height: 36px; border-radius: 11px; background-color: color-mix(in srgb, var(--vl-g) 14%, transparent); box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--vl-g) 35%, transparent); background-position: center; background-repeat: no-repeat; background-size: 20px 20px; }
[class*='_virtual-location'] h3#ai::before { background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%230a9aae' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Crect x='6' y='6' width='12' height='12' rx='2'/%3E%3Cpath d='M9 2v3M15 2v3M9 19v3M15 19v3M2 9h3M2 15h3M19 9h3M19 15h3'/%3E%3C/svg%3E"); }
html.dark [class*='_virtual-location'] h3#ai::before { background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%2335f069' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Crect x='6' y='6' width='12' height='12' rx='2'/%3E%3Cpath d='M9 2v3M15 2v3M9 19v3M15 19v3M2 9h3M2 15h3M19 9h3M19 15h3'/%3E%3C/svg%3E"); }
[class*='_virtual-location'] h3#freelance::before { background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%230a9aae' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Crect x='3' y='7' width='18' height='13' rx='2'/%3E%3Cpath d='M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 13h18'/%3E%3C/svg%3E"); }
html.dark [class*='_virtual-location'] h3#freelance::before { background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%2335f069' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Crect x='3' y='7' width='18' height='13' rx='2'/%3E%3Cpath d='M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 13h18'/%3E%3C/svg%3E"); }
[class*='_virtual-location'] h3#geo::before { background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%230a9aae' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Ccircle cx='12' cy='12' r='9'/%3E%3Cpath d='M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18'/%3E%3C/svg%3E"); }
html.dark [class*='_virtual-location'] h3#geo::before { background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%2335f069' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Ccircle cx='12' cy='12' r='9'/%3E%3Cpath d='M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18'/%3E%3C/svg%3E"); }

/* блоки-подсказки */
[class*='_virtual-location'] .custom-block { border: 1px solid var(--vp-c-divider); border-left-width: 4px; border-radius: 12px; padding: 14px 16px; }
[class*='_virtual-location'] .custom-block.warning { border-color: rgba(245, 158, 11, .35); border-left-color: #f59e0b; background: rgba(245, 158, 11, .08); }
[class*='_virtual-location'] .custom-block.info { border-color: color-mix(in srgb, var(--vl-g) 30%, transparent); border-left-color: var(--vl-g); background: color-mix(in srgb, var(--vl-g) 6%, transparent); }
[class*='_virtual-location'] .custom-block .custom-block-title { font-weight: 700; margin-bottom: 4px; }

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
[class*='_virtual-location'] ol { list-style: none; padding: 0; margin: 14px 0 22px; counter-reset: vlst; }
[class*='_virtual-location'] ol > li { position: relative; margin: 0; padding: 4px 0 18px 52px; counter-increment: vlst; }
[class*='_virtual-location'] ol > li > p { margin: 0; }
[class*='_virtual-location'] ol > li::before { content: counter(vlst); position: absolute; left: 0; top: 0; display: grid; place-items: center; width: 34px; height: 34px; border-radius: 50%; background: linear-gradient(135deg, var(--vl-g), #22d3ee); color: #04190b; font-weight: 800; font-size: 15px; box-shadow: 0 0 0 4px color-mix(in srgb, var(--vl-g) 16%, transparent); }
[class*='_virtual-location'] ol > li::after { content: ""; position: absolute; left: 16px; top: 40px; bottom: 2px; width: 2px; background: linear-gradient(var(--vl-g), transparent); opacity: .4; }
[class*='_virtual-location'] ol > li:last-child { padding-bottom: 4px; }
[class*='_virtual-location'] ol > li:last-child::after { display: none; }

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
[class*='_virtual-location'] details.details { border: 1px solid var(--vp-c-divider); border-radius: 12px; background: var(--vp-c-bg); transition: border-color .15s ease; }
[class*='_virtual-location'] details.details:hover, [class*='_virtual-location'] details.details[open] { border-color: color-mix(in srgb, var(--vl-g) 50%, transparent); }
[class*='_virtual-location'] details.details > summary { position: relative; padding: 14px 44px 14px 18px; cursor: pointer; font-weight: 700; list-style: none; }
[class*='_virtual-location'] details.details > summary::marker, [class*='_virtual-location'] details.details > summary::-webkit-details-marker { display: none; content: ""; }
[class*='_virtual-location'] details.details > summary::after { content: "+"; position: absolute; right: 14px; top: 50%; width: 24px; height: 24px; margin-top: -12px; display: grid; place-items: center; border-radius: 50%; background: color-mix(in srgb, var(--vl-g) 16%, transparent); color: var(--vl-g); font-size: 17px; font-weight: 700; transition: transform .2s ease; }
[class*='_virtual-location'] details.details[open] > summary::after { content: "−"; transform: rotate(180deg); }
[class*='_virtual-location'] details.details > :not(summary) { margin-left: 18px; margin-right: 18px; }

/* быстрые ссылки под шапкой */
.vp-doc .vl-jump a { background: var(--vp-c-bg); }
.vp-doc .vl-jump a::before { content: "▸"; margin-right: 8px; font-size: 12px; color: var(--vl-g, var(--vp-c-brand-1)); }
.vp-doc .vl-jump a { transition: border-color .15s ease, transform .15s ease; }
.vp-doc .vl-jump a:hover { border-color: color-mix(in srgb, var(--vl-g, var(--vp-c-brand-1)) 60%, transparent); transform: translateY(-1px); }
@media (prefers-reduced-motion: reduce) { .vl-wire i::before { animation: none; display: none; } .vl-cc { transition: none; } }

/* перекрытия темы */
.vp-doc[class*='_virtual-location'] .vl-two ul, .vp-doc[class*='_virtual-location'] ol { list-style: none; padding-left: 0; }
.vp-doc[class*='_virtual-location'] .vl-two li, .vp-doc[class*='_virtual-location'] ol > li { list-style: none; }
.vp-doc[class*='_virtual-location'] .vl-two li { padding-left: 30px; }
.vp-doc[class*='_virtual-location'] ol > li { padding-left: 52px; }
.vp-doc[class*='_virtual-location'] ol > li::marker, .vp-doc[class*='_virtual-location'] .vl-two li::marker { content: ""; }
.vp-doc[class*='_virtual-location'] details.details { padding: 0; margin: 10px 0; }
.vp-doc[class*='_virtual-location'] details.details > summary { margin: 0; padding: 14px 48px 14px 18px; line-height: 1.4; min-height: 0; }
.vp-doc[class*='_virtual-location'] details.details > :not(summary) { margin-top: 0; margin-bottom: 14px; }
.vl-cn code { flex: none; white-space: nowrap; }
.vl-cn b { min-width: 0; }
@media (max-width: 420px) { .vl-cc { display: grid; grid-template-columns: 52px 1fr; column-gap: 14px; row-gap: 8px; align-items: center; } .vl-cc .vl-cf { grid-row: span 2; } .vl-cc .vl-cok { grid-column: 2; } }

.vp-doc[class*='_virtual-location'] details.details > :not(summary) { margin-left: 0 !important; margin-right: 0 !important; padding: 0 18px !important; box-sizing: border-box; }
.vp-doc[class*='_virtual-location'] details.details > :not(summary):last-child { padding-bottom: 4px !important; }

.vp-doc[class*='_virtual-location'] .vl-geo { margin: 16px 0; }
.vp-doc[class*='_virtual-location'] .vl-geo details.details { border-color: rgba(245, 158, 11, .45); background: color-mix(in srgb, #f59e0b 8%, var(--vp-c-bg)); }
.vp-doc[class*='_virtual-location'] .vl-geo details.details:hover, .vp-doc[class*='_virtual-location'] .vl-geo details.details[open] { border-color: rgba(245, 158, 11, .75); }
.vp-doc[class*='_virtual-location'] .vl-geo details.details > summary::after { background: rgba(245, 158, 11, .2); color: #b45309; }
html.dark .vp-doc[class*='_virtual-location'] .vl-geo details.details > summary::after { color: #fbbf24; }

.vp-doc[class*='_virtual-location'] .vl-geo details.details > summary { padding: 14px 18px 14px 46px; }
.vp-doc[class*='_virtual-location'] .vl-geo details.details > summary::after { display: none; }
.vp-doc[class*='_virtual-location'] .vl-geo details.details > summary::before { content: "›"; position: absolute; left: 14px; top: 50%; width: 24px; height: 24px; margin-top: -12px; display: grid; place-items: center; border-radius: 50%; background: rgba(245, 158, 11, .2); color: #b45309; font-size: 22px; font-weight: 700; line-height: 1; padding-bottom: 3px; box-sizing: border-box; transition: transform .2s ease; }
html.dark .vp-doc[class*='_virtual-location'] .vl-geo details.details > summary::before { color: #fbbf24; }
.vp-doc[class*='_virtual-location'] .vl-geo details.details[open] > summary::before { transform: rotate(90deg); }
</style>
