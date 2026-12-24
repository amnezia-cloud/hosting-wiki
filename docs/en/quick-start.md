---
title: "Quick start: a VPN in 5 minutes"
description: "A step-by-step guide for beginners: get your server details, install AmneziaVPN, set up a VPN on the server, connect, and configure split tunneling."
head:
  - - meta
    - name: keywords
      content: quick start, vpn in 5 minutes, beginners, amneziavpn, vpn setup, first connection, split tunneling
---

<script setup>
import { onMounted, onUnmounted } from 'vue'
import { initQuickStart } from '../components/quick-start-progress.js'
import '../components/quick-start.css'

const L = {"path": "Your progress", "of": "of", "required": "Required", "short": ["Server details", "Install AmneziaVPN", "VPN on the server", "Update packages", "Connect and check", "Split tunneling"], "skipNote": "✕ — step skipped: go back to it, or mark it when you are done", "skipTitle": "Step skipped: go back to it, or mark it when you are done", "mark": "Mark: this is what I see", "markSplit": "Mark: done", "marked": "✓ Marked", "toastAll": "All six steps are done. You are ready!", "fin": [["One step left", "Split tunneling — and you are done", "Once you set it up and mark the step, your path is complete."], ["Done", "Your VPN is set up and protected", "Banks and government services work, and your server address stays hidden."]], "hrefs": ["#s1", "#s2", "#s3", "#s4", "#s5", "/en/split-tunneling"], "stepOf_tpl": ""}
L.toastN = (n, t) => "Marked: " + n + " of " + t + " steps done"

let off
onMounted(() => { off = initQuickStart(L) })
onUnmounted(() => off && off())
</script>

# 🚀 Quick start: a VPN in 5 minutes

<p class="qs-lead">We will set up a VPN on your server and connect your first device. You won't need the command line: the <b>AmneziaVPN</b> app installs everything for you. After each step, click “Mark”: the “Your progress” card shows what is done and remembers it in your browser.</p>

<nav class="qs-bp" aria-label="I'm just getting started"><div class="qs-hd"><span class="qs-ey">I'm just getting started</span><b class="qs-now">6 steps · ~15 min</b></div><ol><li class="" data-n="1"><a href="#s1"><span class="qs-n">1</span><span class="qs-t">Get your server details</span><span class="qs-m">~1 min</span></a></li><li class="" data-n="2"><a href="#s2"><span class="qs-n">2</span><span class="qs-t">Install AmneziaVPN</span><span class="qs-m">~2 min</span></a></li><li class="" data-n="3"><a href="#s3"><span class="qs-n">3</span><span class="qs-t">Set up a VPN on the server</span><span class="qs-m">~5 min</span></a></li><li class="" data-n="4"><a href="#s4"><span class="qs-n">4</span><span class="qs-t">Update the server packages</span><span class="qs-m">~1 min</span></a></li><li class="" data-n="5"><a href="#s5"><span class="qs-n">5</span><span class="qs-t">Connect and check</span><span class="qs-m">~1 min</span></a></li><li class="req" data-n="6"><a href="/en/split-tunneling"><span class="qs-alert" aria-hidden="true"><svg viewBox="0 0 24 24" width="100%" height="100%" aria-hidden="true"><path d="M12 3.2 22 20.5H2z" fill="currentColor" fill-opacity=".18" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M12 9.5v5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><circle cx="12" cy="17.6" r="1.25" fill="currentColor"/></svg></span><span class="qs-n">6</span><span class="qs-t">Set up split tunneling</span><span class="qs-m">required</span></a></li></ol></nav>

<div id="qs-pin" class="qs-pin"></div>

::: info What you need
A Linux server and a phone or computer. You can rent a server from any suitable hosting provider. As an example we used a server from [Amnezia Cloud Hosting](https://amnezia.host/). If your server is with another provider, check the [server requirements](/en/vpn-setup#requirements).
:::

## Step 1. Get your server details {#s1}

<p>Your server details are sent to the email address you used when ordering. Find the email with your server details. The same values are in your <a href="https://my.amnezia.host/">account</a>: the server appears in the <b>Server</b> section. You need three values:</p>
<ul><li>the server <b>IP address</b> (<code>IP address</code>);</li><li>the <b>username</b> (<code>Username</code>, usually <code>root</code>);</li><li>the <b>password</b> (<code>Password</code>; in your account, click the eye icon to reveal it).</li></ul>

<figure class="qs-fig" style="max-width:560px"><img src="/img/quick-start/cabinet.webp" alt="The Server section in the account: frames and numbers 1–3 show which values to copy" width="965" height="432" loading="lazy"><figcaption>The “Server” section in the account (values in the example are placeholders). Frames and numbers <b>1–3</b> show what to copy. Click the image to enlarge it. <i>The screenshot is in Russian.</i></figcaption></figure>

<div class="qs-check"><div class="qs-bt"><span class="qs-mk">i</span>What to copy and when</div><ol class="qs-nbl"><li><span class="qs-nb">1</span><span><b>IP address</b>: click the copy icon ⧉ next to the value and paste it into the “Server IP address [:port]” field in the app (step 3).</span></li><li><span class="qs-nb">2</span><span><b>Username</b>: usually <code>root</code>. You can copy it with the ⧉ icon next to it.</span></li><li><span class="qs-nb">3</span><span><b>Password</b>: the ⧉ icon copies the password, the eye icon shows it on screen.</span></li></ol><p>Copy and paste <b>one value at a time</b>: copy it, switch to the app, paste it into the field with the same number.</p></div>

::: warning Do not share these details with anyone
Support will never ask for your password.
:::

<div class="qs-check" data-cp="c1"><div class="qs-bt"><span class="qs-mk">✓</span>What you should see</div><p>You have three values at hand: the IP address, the username and the password.</p><button class="qs-done-btn" type="button" data-done="c1">Mark: this is what I see</button></div>

## Step 2. Install the AmneziaVPN app {#s2}

Download **AmneziaVPN** for your system from the [official amnezia.org website](https://storage.googleapis.com/amnezia/amnezia.org?m-path=/en/downloads) (the link goes to a mirror that opens without a VPN) or from the [GitHub releases page](https://github.com/amnezia-vpn/amnezia-client/releases), where all updates are published, and install it. If you already have the app, update it to the latest version: AmneziaWG is more stable in newer versions.

::: info iPhone and iPad
Get the app from the [App Store](https://apps.apple.com/app/amneziavpn/id1600529900). AmneziaVPN is hidden in the Russian App Store, so you will need an Apple account from another region: change the region or create a new account. The step-by-step process is described in [Amnezia's iOS installation guide](https://docs.amnezia.org/documentation/instructions/installing-amneziavpn-on-ios/).
:::

<div class="qs-check" data-cp="c2"><div class="qs-bt"><span class="qs-mk">✓</span>What you should see</div><p>The app is open and offers to start setup: the <b>“Let's get started”</b> button or the <b>➕</b> icon.</p><button class="qs-done-btn" type="button" data-done="c2">Mark: this is what I see</button></div>

## Step 3. Set up a VPN on the server {#s3}

1. Click **“Let's get started”** (or the **➕** icon at the bottom) and select **“Self-hosted VPN”** in the list.
2. Fill in the three fields with the details from the email or your account and click **“Continue”**.

<div class="qs-figrow"><figure class="qs-fig" style="max-width:300px"><img src="/img/quick-start/connection.webp" alt="The Connection screen in AmneziaVPN: the self-hosted VPN item is outlined" width="378" height="679" loading="lazy"><figcaption>The Connection screen: tap the self-hosted VPN item. <i>The screenshot is in Russian.</i></figcaption></figure><figure class="qs-fig" style="max-width:300px"><img src="/img/quick-start/server.webp" alt="The server setup screen: the fields are filled in with values from the account, outlined and numbered" width="381" height="677" loading="lazy"><figcaption>The server setup screen: the fields are filled in with placeholder values. <i>The screenshot is in Russian.</i></figcaption></figure></div>

<div class="qs-check"><div class="qs-bt"><span class="qs-mk">i</span>What goes where and when to click</div><ol class="qs-nbl"><li><span class="qs-nb">1</span><span>The <b>“Server IP address [:port]”</b> field: paste the <b>IP address</b>. You don't need to specify the port if it is the default (22). If the port is different, add it after a colon: <code>203.0.113.10:2221</code>.</span></li><li><span class="qs-nb">2</span><span>The <b>“SSH Username”</b> field: enter <code>root</code> (the Username).</span></li><li><span class="qs-nb">3</span><span>The <b>“Password or SSH private key”</b> field: paste the password. The eye icon on the right shows what you typed.</span></li><li><span class="qs-nb">4</span><span><b>Once all three fields are filled in</b>, click <b>“Continue”</b>.</span></li></ol></div>

3. Choose the **“Automatic”** installation type and click **“Continue”**. The **AmneziaWG** protocol will be installed; you can add other protocols later.
4. Wait for the installation to finish.

<div class="qs-check" data-cp="c3"><div class="qs-bt"><span class="qs-mk">✓</span>What you should see</div><p>A ready VPN connection has appeared in the app.</p><button class="qs-done-btn" type="button" data-done="c3">Mark: this is what I see</button></div>

<div class="qs-help"><div class="qs-bt"><span class="qs-mk">?</span>Not working?</div><ul><li>The app doesn't accept the details or shows an error: check the IP address and password. You need the password <b>for the server</b>, not for your account. See <a href="/en/connection-error">“The app says Server Connection Error”</a>.</li><li>Special cases (a server from another provider, AmneziaWG port, skipping setup): <a href="/en/vpn-setup">“Set up a VPN: special cases”</a>.</li></ul></div>

## Step 4. Update the server packages {#s4}

A new server comes with system packages that may already be out of date. Dangerous vulnerabilities are found in Linux regularly (for example, [CVE-2026-98432](/en/update-server)), so **update the server right after you rent it**, before you connect. You do not need the command line: the update runs from the app.

::: warning You need AmneziaVPN 5.1.0.6 or later
The “Update server packages” button appeared in this version. If yours is older, update the app in step 2.
:::

1. On the main screen tap the server name, then the **⚙️** icon next to it. The server page opens with the **Protocols**, **Services** and **Management** tabs.
2. Open the **Management** tab (frame **1**) and tap **Update server packages** (frame **2**).
3. Tap **Continue** and wait for the message that the update succeeded.
4. When the app offers to restart the server, tap **Reboot** and wait for it to come back. You can also restart the server yourself with the **Reboot server** button (frame **3**) on the same tab. **The restart is required**: without it the server keeps running on the old kernel.

<div class="qs-figrow"><figure class="qs-fig" style="max-width:300px"><img src="/img/quick-start/update-tabs.webp" alt="Server page in AmneziaVPN: the Management tab is framed and marked 1 (Russian interface)" width="379" height="668" loading="lazy"><figcaption>Server page: open the Management tab (frame 1). The address is an example; the app is shown in Russian.</figcaption></figure><figure class="qs-fig" style="max-width:300px"><img src="/img/quick-start/update-manage.webp" alt="Management tab: “Update server packages” is framed and marked 2, “Reboot server” is marked 3 (Russian interface)" width="378" height="680" loading="lazy"><figcaption>Management tab: “Update server packages” (frame 2) and “Reboot server” (frame 3).</figcaption></figure></div>

<div class="qs-check" data-cp="c4"><div class="qs-bt"><span class="qs-mk">✓</span>What you should see</div><p>The app showed a message that the update succeeded, and you restarted the server.</p><button class="qs-done-btn" type="button" data-done="c4">Mark: this is what I see</button></div>

<div class="qs-help"><div class="qs-bt"><span class="qs-mk">?</span>Not working?</div><ul><li>No “Update server packages” button: update AmneziaVPN to 5.1.0.6 or later.</li><li>The update does not close every vulnerability (on Ubuntu, for example, a fix may exist only in a test repository). Details: <a href="/en/update-server">“Updating Your Server to Address CVE-2026-98432”</a>.</li></ul></div>

## Step 5. Connect and check {#s5}

1. Click **“Connect”** in the app.
2. Open [Amnezia CheckUp](https://amnezia.org/checkup) in a browser: it shows the IP address that websites see, that is, the address of your VPN server.

<div class="qs-check" data-cp="c5"><div class="qs-bt"><span class="qs-mk">✓</span>What you should see</div><p>You see your server's IP address, not your home one.</p><button class="qs-done-btn" type="button" data-done="c5">Mark: this is what I see</button></div>

<div class="qs-help"><div class="qs-bt"><span class="qs-mk">?</span>Not working?</div><ul><li>The connection won't establish: <a href="/en/vpn-troubleshooting">VPN connection issues</a>.</li><li>Connected, but no internet: <a href="/en/no-internet">VPN connects but there is no internet</a>.</li></ul></div>

<div class="qs-must" data-cp="c6"><div class="qs-mt">Next, a required step: split tunneling</div><p>Russian services (banks, government services and others) see your server's IP when the VPN is on and may block it. Split tunneling sends their traffic directly, while everything else goes through the VPN. Setup takes about 5 minutes. On Android and Windows, configure apps as well as websites.</p><a class="qs-go" href="/en/split-tunneling">Set up split tunneling →</a><button class="qs-done-btn" type="button" data-done="c6">Mark: done</button></div>

## What's next {#next}

<div class="qs-fin"><span><span class="qs-k">One step left</span><span class="qs-tt">Split tunneling — and you are done</span><span class="qs-sub">Once you set it up and mark the step, your path is complete.</span></span><span class="qs-ar" aria-hidden="true">6</span></div>

<div class="qs-after"><b class="qs-at">What next (optional)</b><a class="qs-arow" href="/en/access"><span class="qs-ai" aria-hidden="true">👥</span><span class="qs-atx"><b>Connect your other devices and family</b><small>A separate key for each person. Split tunneling is set up separately on every device.</small></span><span class="qs-ao" aria-hidden="true">→</span></a><a class="qs-arow" href="/en/awg-generator"><span class="qs-ai" aria-hidden="true">⚙️</span><span class="qs-atx"><b>AmneziaWG parameter generator</b><small>Hide your VPN better: your own obfuscation and mimicry parameters in a minute</small></span><span class="qs-ao" aria-hidden="true">→</span></a><a class="qs-arow" href="/en/vpn-troubleshooting"><span class="qs-ai" aria-hidden="true">🩺</span><span class="qs-atx"><b>If something won't connect</b><small>Troubleshooting by symptom</small></span><span class="qs-ao" aria-hidden="true">→</span></a></div>
