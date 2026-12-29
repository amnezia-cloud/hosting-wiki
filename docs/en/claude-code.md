---
title: "Claude Code and your own VPN on one VPS: step-by-step setup"
description: "Run Claude Code next to your VPN: the agent keeps working even with your laptop closed. Needs the Advanced plan or higher (4 GB). Step-by-step guide."
head:
  - - meta
    - name: keywords
      content: claude code and vpn, ai on a server, claude code, claude on vps, claude on a server, install claude code, ssh, tmux, ubuntu, ai agent, plan for claude, anthropic
---

<script setup>
import { onMounted, onUnmounted } from 'vue'
import { initGuide } from '../.vitepress/theme/components/claude-guide/guide.js'
import { byName as P } from '../.vitepress/theme/components/plan-guide/plans.en.js'
// Доплата за Advanced считается из тех же цен, что и таблица тарифов
const num = (s) => parseFloat(s.replace(/[^\d.,]/g, '').replace(',', '.'))
const extra = (num(P.Advanced.price) - num(P.Basic.price)).toFixed(2)
const extraText = '$' + extra
// Тексты анимации в главном блоке
const L = {"ready": "Claude Code is ready. What are we building?", "task": "Build a Telegram bot for orders", "think": "Thinking…", "hs": "handshake", "ago": "s ago", "clients": "clients", "mbs": "MB/s", "agent": "agent", "work": "working", "up": "up", "say": [["Coding here", -1], ["VPN is online", 1], ["Files stay yours", 0], ["Tests are green!", -1]], "a": [["g", "dev@vps", 0, 0], ["d", ":~/shop$ ", 0, 0], ["u", "claude", 55, 500], ["d", "\nClaude Code is ready. What are we building?\n\n", 0, 300], ["g", "› Build a Telegram bot for orders", 34, 800], ["d", "\n\n", 0, 0], ["y", "Thinking…", 0, 1300, "spin"], ["c", "● Write(bot.py)\n", 0, 500], ["gr", "  + async def on_order(msg):\n", 0, 160], ["gr", "  +     await db.save(msg)\n", 0, 160], ["rd", "  - pass\n", 0, 400], ["c", "● Bash(pytest -q)\n", 0, 700], ["d", "  ..                      [100%]\n  2 passed in 0.41s\n", 0, 500], ["c", "● Bash(git commit -am \"Add order bot\")\n", 0, 600], ["d", "  [main 3f2a1c9] Add order bot\n   2 files changed, 41 insertions(+)", 0, 0]]}
let stop
onMounted(() => { stop = initGuide(L) })
onUnmounted(() => stop && stop())
</script>

# 🧠 Claude Code and your own VPN on one VPS: step-by-step setup

Claude Code is an AI agent from Anthropic that writes code, runs commands and checks the result. Installed on a VPS, it can keep working on a task while your laptop is closed, and your personal VPN fits on the same server.

In this guide we will choose a plan, create a separate user without administrator rights, install Claude Code and start a first project.

You need no Linux experience: every command can be copied. You will need a server with at least 4 GB of memory and paid access to Claude; setup takes about 20 minutes.

<div class="cc-wrap">
<section class="cc-hero" id="hero" aria-label="Claude Code and VPN on one server">
<div class="cc-top">
<div><span class="cc-chip"><i></i>Choosing a plan</span><p class="cc-h">A server that<br><span class="cc-rot" id="cc-rot"><span class=on>writes code</span><span>runs your VPN</span><span>works at night</span></span></p></div>
<div><div class="cc-tabs" role="tablist" aria-label="Plan"><button type="button" class="cc-tab" role="tab" aria-selected="true" data-i="0" data-sb="Advanced · 2 vCPU · 4 GB">Advanced<small class="cc-price">from $8.45/mo</small><em class="cc-sp">2 CPU · 4 GB</em></button><button type="button" class="cc-tab" role="tab" aria-selected="false" data-i="1" data-sb="Pro · 4 vCPU · 4 GB">Pro<small class="cc-price">from $10.84/mo</small><em class="cc-sp">4 CPU · 4 GB</em></button><button type="button" class="cc-tab" role="tab" aria-selected="false" title="Recommended" data-i="2" data-sb="Pro Plus · 4 vCPU · 8 GB">Pro Plus<small class="cc-price">from $13.56/mo</small><em class="cc-sp">4 CPU · 8 GB</em><span class="cc-badge">Recommended</span></button><button type="button" class="cc-tab" role="tab" aria-selected="false" data-i="3" data-sb="Power · 8 vCPU · 8 GB">Power<small class="cc-price">from $21.72/mo</small><em class="cc-sp">8 CPU · 8 GB</em></button><button type="button" class="cc-tab" role="tab" aria-selected="false" data-i="4" data-sb="Max · 8 vCPU · 16 GB">Max<small class="cc-price">from $27.16/mo</small><em class="cc-sp">8 CPU · 16 GB</em></button><button type="button" class="cc-tab" role="tab" aria-selected="false" data-i="5" data-sb="Ultra · 16 vCPU · 32 GB">Ultra<small class="cc-price">from $42.12/mo</small><em class="cc-sp">16 CPU · 32 GB</em></button></div>
<div class="cc-res"><dl><dt>Plan</dt><dd class="cc-ok cc-st"><span class=on>the minimum for Claude Code</span><span>faster builds, more disk</span><span>comfortable: room to spare</span><span>heavy builds and tests</span><span>several sessions at once</span><span>a team and big projects</span></dd><dt>Hardware</dt><dd class="cc-st"><span class=on>2 vCPU · 4 GB · 40 GB SSD</span><span>4 vCPU · 4 GB · 80 GB SSD</span><span>4 vCPU · 8 GB · 80 GB SSD</span><span>8 vCPU · 8 GB · 160 GB SSD</span><span>8 vCPU · 16 GB · 160 GB SSD</span><span>16 vCPU · 32 GB · 200 GB SSD</span></dd><dt>Good for</dt><dd class="cc-use cc-st"><span class=on>Scripts, bots, small sites and a VPN for you and your family</span><span>A VPN for family and friends, faster builds</span><span>A database, tests and a VPN for friends and a team</span><span>Heavy projects and a VPN for a big team</span><span>Several sessions, browser tests and a VPN with heavy traffic</span><span>Big projects and a VPN for a community</span></dd></dl></div></div>
</div>
<div class="cc-tmw"><div class="cc-tm" aria-hidden="true"><div><div class="cc-pn"><svg class="cc-bot" id="cc-bot" viewBox="0 0 14 11" shape-rendering="crispEdges" aria-hidden="true"></svg><span>claude · building a bot</span></div><div class="cc-wy" id="cc-a"></div></div><div><div class="cc-pn">amnezia · VPN</div><div class="cc-wy" id="cc-b"></div></div></div></div>
<div class="cc-hero-cta"><a class="cc-btn" href="https://storage.googleapis.com/amnezia/host?m-path=/en#tariffs" target="_blank" rel="noreferrer">Order a plan →</a><a class="cc-link" href="#prepare">Jump to install</a></div>
<div class="cc-promo"><b>🎄 20% New Year discount</b><code>HAPPYNEWCLOUD</code><span>on Pro, Pro Plus, Power, Max and Ultra · valid until January 10</span></div>
</section>
</div>


## What you get {#why}

* **An agent that works without you.** Claude Code reads and edits files, runs commands and checks the result on its own. Give it a task and close your laptop: the work continues on the server, and you can return to it from any computer.
* **A place where your project runs right away.** A bot, website or script starts on the same server and is available around the clock. If something breaks, the agent reads the logs, finds the cause and checks the fix.
* **A personal VPN on the same server.** You get your own IP address and a separate key for each device. No second server is needed, and if the project grows, you can upgrade the plan and keep your data and IP address.

## Why a VPS if Claude runs in the browser? {#browser}

<p class="cc-br-lead">In the browser the agent sees a copy of your code. On a server it sees how the program actually behaves.</p>
<div class="cc-br">
<div class="cc-br-b"><small>In the browser</small><strong class="h">The agent writes</strong><div class="cc-br-flow">idea → code → <s>runs 24/7</s> → <s>live check</s></div><p>It sees a copy of your project from GitHub. Enough for asking, drafting or fixing code.</p></div>
<div class="cc-br-b lit"><small>On your own VPS</small><strong class="h">The agent writes code and runs it right away</strong><div class="cc-br-flow">idea → code → <b>runs 24/7</b> → <b>live check</b></div><p><strong>Something broke?</strong> The agent reads your program's logs, finds the cause, fixes it and checks the result right away.</p><ul><li>Your bot, site or script runs around the clock</li><li>Its own permanent address</li><li>Schedules as often as every minute</li><li>A finished program uses none of your subscription limits</li><li>Your own VPN on the same server</li></ul></div>
</div>

## Why this is safer {#safer}

An AI agent runs real commands, so it matters where it works and what it can reach.

| Common setup | What you risk | On your own server |
| :--- | :--- | :--- |
| **An agent on your home computer** | Personal photos, documents and passwords are next to it | The agent runs on the VPS and cannot see your computer |
| **An agent with administrator rights** | One wrong command breaks the whole system | The agent has a separate user without administrator rights and cannot reach the VPN settings |
| **Someone else's free VPN** | You do not know who runs the server or what they do with your data | You control the server and the keys and can revoke access at any time |

For this to work, create a separate user as described in [step 2](#user). Without it, the agent could change the VPN too.

## Which plan to choose {#plan}

Claude Code is a program on your VPS. The Claude model itself runs on Anthropic's servers, so you do not need a graphics card. But the program and everything it launches (builds, tests, databases) need your server's memory. At the same time, the VPN needs spare CPU.

The [official requirements](https://code.claude.com/docs/en/setup) are 4 GB of RAM or more and an x64 or ARM64 processor, so suitable plans start with Advanced:



<p class="cc-per">Per month, paid yearly</p>

<div class="cc-tl">
<div class="h no">Not enough memory for Claude Code</div>
<div class="r off"><div class="n">Start</div><div class="c">1 vCPU · 1 GB · 20 GB</div><div class="w">Not enough memory, VPN only</div><div class="pr">from $4.70</div></div>
<div class="r off"><div class="n">Basic</div><div class="c">1 vCPU · 2 GB · 20 GB</div><div class="w">Not enough memory, VPN only</div><div class="pr">from $5.50</div></div>
<div class="h ok">Will do</div>
<div class="r"><div class="n">Advanced</div><div class="c">2 vCPU · 4 GB · 40 GB</div><div class="w">Scripts, bots, small websites</div><div class="pr">from $8.45</div></div>
<div class="r"><div class="n">Pro</div><div class="c">4 vCPU · 4 GB · 80 GB</div><div class="w">Faster builds, twice the disk space</div><div class="pr">from $10.84</div></div>
<div class="h rec">Recommended</div>
<div class="r best"><div class="n">Pro Plus</div><div class="c">4 vCPU · 8 GB · 80 GB</div><div class="w">Headroom for a database and tests</div><div class="pr">from $13.56</div></div>
<div class="r best"><div class="n">Power</div><div class="c">8 vCPU · 8 GB · 160 GB</div><div class="w">Heavy builds and tests</div><div class="pr">from $21.72</div></div>
<div class="r best"><div class="n">Max</div><div class="c">8 vCPU · 16 GB · 160 GB</div><div class="w">Several sessions at once, browser tests</div><div class="pr">from $27.16</div></div>
<div class="r best"><div class="n">Ultra</div><div class="c">16 vCPU · 32 GB · 200 GB</div><div class="w">A team or several large projects</div><div class="pr">from $42.12</div></div>
</div>

<div class="cc-key"><span aria-hidden="true">🧠</span><p><b>The more memory, the more tasks the agent can run at once.</b></p></div>

<div class="cc-fine">Prices are per month when paid yearly. Pro and above include the 20% New Year discount (valid until January 10). For current prices, see the <a href="https://storage.googleapis.com/amnezia/host?m-path=/en#tariffs" target="_blank" rel="noreferrer">plans page</a>. The memory requirement comes from Anthropic; the rest is our recommendation.</div>

<div class="cc-why">

<div class="cc-why-card">

### Why nothing below Advanced {#advanced}

The lower plans have 2 GB of memory at most: enough for a VPN, not enough for an AI agent. The official Claude Code requirement is 4 GB or more.

**We suggest Pro Plus or higher:** 8 GB and up, with headroom for both the agent and the VPN.

</div>

<div class="cc-why-card">

### What Pro Plus and higher give you {#pro-plus}

- Headroom for a database, tests and several services.
- Several people use the VPN while Claude builds a project.
- Big tasks can be left running overnight.
- On Max and Ultra: several agent sessions at once.

</div>

</div>

::: info Already have Start or Basic with a VPN?
You do not need a new server. Upgrade your plan and add Claude Code. Changing the plan takes a couple of minutes, and your data, IP address and VPN keys are kept: **[Changing the plan](/en/change-plan)**.
:::

## What to prepare {#prepare}

1. **A VPS** with Ubuntu (our hosting installs 24.04 by default) and at least 4 GB of memory. The [Advanced plan or higher](#hero) works well.
2. **Server details** from the email or your account: IP address, username (usually `root`) and password. The **[Quick Start](/en/quick-start#s1)** shows where to find them.
3. **Paid access to Claude** (for Claude Code): a Pro, Max, Ultra, Team or Enterprise subscription, or a pay-as-you-go Claude Console account. Claude Code does not work on the free plan. For another AI agent you need access to it: its subscription or an API key.
4. **A computer with a terminal and a browser.** You need the browser once, to sign in.

## Step 1. Connect and prepare the server {#ssh}

Open a terminal: on Windows 10/11 press `Win + X` and choose **Terminal**; on macOS and Linux open the **Terminal** app. Connect with your server's IP address (if you changed the SSH port, add `-p 2222`):

<div class="cc-ip" data-bad="Check the address: digits, Latin letters, dots, colons and hyphens only."><label>Optional: enter your server IP and the commands in this guide will adjust to it<input type="text" placeholder="for example, 203.0.113.10" autocomplete="off" spellcheck="false" maxlength="60"></label><small>🔒 We don't store or collect addresses: the IP you enter isn't sent anywhere and is only used for your convenience. Reload the page and the field is cleared.</small></div>

```bash
ssh root@SERVER_IP
```

Every command runs when you press Enter. On the first connection type `yes` and paste the password. In cmd and PowerShell, paste with a right mouse click (Windows Terminal also accepts `Ctrl + Shift + V`), and on macOS use `Cmd + V`. **The password characters are not displayed — this is normal.** Then update the system and install the tools \*:

```bash
apt update && apt upgrade -y && apt install -y curl git tmux ca-certificates
```

<p class="cc-foot">* During the upgrade Ubuntu may open a colored window with a question. If it asks which services to restart (<code>Which services should be restarted?</code>), change nothing and press Enter. If it asks about a modified configuration file (for example <code>sshd_config</code>), keep the current one: <code>keep the local version currently installed</code>. The VPN may drop briefly while services restart.</p>

`curl` downloads the installer, `git` keeps the history of your project, and `tmux` keeps the session alive if the connection drops. When the command finishes, check the system, the memory and whether a reboot is needed:

```bash
cat /etc/os-release | head -n 1   # should mention Ubuntu
free -h                           # total about 4 GB (3.8Gi is fine) or more
[ -f /var/run/reboot-required ] && echo "Reboot needed"
```

If you see "Reboot needed", run `reboot` and connect again: a VPN on the server will be down during the reboot.

<div class="cc-demo"><div class="cc-dbar"><i></i><i></i><i></i><span>terminal · step 1</span><button type="button" class="cc-drp" aria-label="Replay">↻ replay</button></div>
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
<span class="p">root@vps:~# </span><span class="v">cat /etc/os-release | head -n 1   # should mention Ubuntu
free -h                           # total about 4 GB (3.8Gi is fine) or more
[ -f /var/run/reboot-required ] &amp;&amp; echo "Reboot needed"</span>
<span class="o">PRETTY_NAME="Ubuntu 24.04.5 LTS"</span>
<span class="o">               total        used        free      shared  buff/cache   available</span>
<span class="o">Mem:           3.8Gi       412Mi       2.9Gi       1.0Mi       680Mi       3.4Gi</span>
<span class="o">Swap:             0B          0B          0B</span>
<span class="p">root@vps:~# </span></pre></div>

Cannot connect? See the error table in **[Server management and SSH](/en/server-management#ssh)**.

## Step 2. Create a separate user {#user}

Claude Code runs commands with the permissions of the user who started it. Under `root`, one wrong command can break the whole server along with the VPN, so work as a regular user:

```bash
adduser dev
```

<p class="cc-foot"><code>dev</code> is the user name: you can choose your own (lowercase Latin letters). If you do, type it instead of <code>dev</code> in the commands that follow.</p>

Set a password; you can press Enter for the other questions. Then disconnect with `exit` and log in as the new user, entering the password you just set:

```bash
ssh dev@SERVER_IP
```

<div class="cc-demo"><div class="cc-dbar"><i></i><i></i><i></i><span>adduser dev</span><button type="button" class="cc-drp" aria-label="Replay">↻ replay</button></div>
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

::: warning Do not give `dev` sudo
Do not add it to the `sudo` or `docker` groups: both effectively grant `root` permissions. If a project needs a system package, install it yourself as `root`. The user with passwordless `sudo` from the [security](/en/security#user) article is not suitable either.

If password login is disabled on the server, add your SSH key for `dev` first: **[Key-based login](/en/security#ssh-keys)**.
:::

## Step 3. Install Claude Code and sign in {#install}

Run this as `dev`, without `sudo`:

```bash
curl -fsSL https://claude.ai/install.sh | bash
```

The screen may not change while the download is running. When the installation finishes, disconnect with `exit` and log in as `dev` again: on a new login the server picks up the freshly installed `claude` command. Enter this user's password (not needed if you log in with an SSH key):

```bash
ssh dev@SERVER_IP
```

Check the installation:

```bash
claude --version
```

You should see a version number and `(Claude Code)`. If you see `command not found`, use [the fix below](#troubleshooting). Node.js is not needed, and updates install automatically.

<div class="cc-demo"><div class="cc-dbar"><i></i><i></i><i></i><span>terminal · step 3</span><button type="button" class="cc-drp" aria-label="Replay">↻ replay</button></div>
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

### Sign in {#login}

Run `claude`, choose a theme and a sign-in method: a Claude subscription or Claude Console. The server has no browser, so you sign in through your own computer:

1. Copy the link from the terminal (if it is split across lines, press `c`; if nothing gets copied, select the link with your mouse) and open it in the browser on your computer.
2. Sign in and copy the code that appears, all of it, including the `#` character.
3. Paste the code into the terminal after `Paste code here` and press Enter. `Login successful` means you are done.
4. The main Claude Code screen opens: the version, the model and the folder at the top, and an input field below (the line that starts with `>`). Type `/exit` in it and press Enter: in step 4 we will start Claude Code in a separate project folder.

<div class="cc-demo"><div class="cc-dbar"><i></i><i></i><i></i><span>terminal · sign in</span><button type="button" class="cc-drp" aria-label="Replay">↻ replay</button></div>
<pre><span class="p">dev@vps:~$ </span><span class="c">claude</span>
<span class="o">Select login method:</span>
<span class="o">❯ 1. Claude account with subscription</span>
<span class="o">  2. Anthropic Console account · API usage billing</span>
<span class="k"># choose a sign-in method (the first one here)</span>
<span class="o">Browser didn't open? Use the url below to sign in (c to copy)</span>
<span class="o">https://claude.ai/oauth/authorize?code=true&amp;client_id=00000000-0000-0000-0000-000000000000&amp;response_type=code&amp;redirect_uri=https%3A%2F%2Fconsole.anthropic.com%2Foauth%2Fcode%2Fcallback&amp;scope=user%3Ainference&amp;code_challenge=EXAMPLE&amp;state=EXAMPLE</span>
<span class="k"># the link is long and wraps over several lines: press c to copy all of it</span>
<span class="k"># open the link in the browser on your computer, sign in, and the browser shows a code (this example is made up):</span>
<span class="k">Ab12Cd34Ef56Gh78Ij90Kl12Mn34Op56Qr78#Wx34Yz56Ab78Cd90Ef12Gh34Ij56Kl78</span>
<span class="k"># copy all of it, including the # character</span>
<span class="q">Paste code here if prompted > </span><span class="v">Ab12Cd34Ef56Gh78Ij90Kl12Mn34Op56Qr78#Wx34Yz56Ab78Cd90Ef12Gh34Ij56Kl78</span><span class="s" data-ms="700"></span>
<span class="o">Login successful</span>
<span class="k"># the main screen opened: version, model and folder at the top, an input field below</span>
<span class="q">> </span><span class="c">/exit</span>
<span class="p">dev@vps:~$ </span></pre></div>

::: danger Do not share the credentials file
Your sign-in data is stored in `~/.claude/.credentials.json`. Do not send the file to anyone, including support, and do not add it to git.
:::

## Step 4. Start your first project {#first-project}

**Set up git once** so that changes can be saved. Without a name and email, git on a new server answers `Author identity unknown`. Replace the example with your own details:

```bash
git config --global user.name "Your Name"
git config --global user.email "you@example.com"
```

Claude Code works with the folder it was started from, so create a separate folder for the project instead of running it in your home directory:

```bash
mkdir -p ~/projects/hello && cd ~/projects/hello
git init
claude
```

<div class="cc-expl">

::: details What each line does and where the folder name is

1. `mkdir -p ~/projects/hello` creates the folder and `cd ~/projects/hello` moves into it. The `&&` between them means: run the second command only if the first one succeeded.
2. `git init` turns on change history in this folder. You can then see what Claude changed and roll it back once you have saved a commit.
3. `claude` starts Claude Code. It usually starts in Auto mode: the agent creates files and runs commands by itself, and a separate check blocks dangerous actions.

**Where the folder name is.** It is `hello`, the last word of the path `~/projects/hello`:

- `~` is the home folder of the `dev` user;
- `projects` is a common folder for all your projects;
- `hello` is the folder of this project.

You can use your own name instead of `hello` (Latin letters, no spaces), for example `my-bot`. Then replace it **in both places** of the first line:

`mkdir -p ~/projects/my-bot && cd ~/projects/my-bot`

From then on, type `my-bot` wherever this article says `hello`: in step 5 and in the file download command.
:::

</div>

When Claude Code asks whether you trust the folder, choose “Yes, proceed” and press Enter. Then describe the task in plain words and press Enter again. Such a request is also called a prompt; an example is below.

::: info Example request: you can write your own
```text
Write a bash script that shows free disk space and memory usage. Run it and show me the result.
```
:::

::: details Example: what else you can ask Claude to do
* Write a Telegram bot, a script or a small website and run it.
* Find and fix a bug in the code.
* Go through logs and explain what broke. Copy the file you need into the project folder.
* Write tests and documentation.
* Prepare or translate texts in files.

These are only examples. You can ask for anything of your own: just describe in plain words what you need.
:::

<div class="cc-demo"><div class="cc-dbar"><i></i><i></i><i></i><span>terminal · step 4</span><button type="button" class="cc-drp" aria-label="Replay">↻ replay</button></div>
<pre><span class="p">dev@vps:~$ </span><span class="v">mkdir -p ~/projects/hello &amp;&amp; cd ~/projects/hello
git init
claude</span>
<span class="o">Initialized empty Git repository in /home/dev/projects/hello/.git/</span>
<span class="o">Do you trust the files in this folder?</span>
<span class="o">❯ 1. Yes, proceed</span>
<span class="o">  2. No, exit</span>
<span class="k"># choose “Yes, proceed” and press Enter, then type a request (this one is an example, use your own) and press Enter</span>
<span class="q">> </span><span class="v">Write a bash script that shows free disk space and memory usage. Run it and show me the result.</span>
<span class="o">● Write(disk.sh)</span>
<span class="o">● Bash(bash disk.sh)</span>
<span class="k"># Claude creates and runs the script itself. Exit it before step 5:</span>
<span class="q">> </span><span class="c">/exit</span>
<span class="p">dev@vps:~/projects/hello$ </span></pre></div>

Claude Code usually starts in **Auto** mode: it does not ask about every step. The check can be wrong, so keep an eye on what it does. To approve each action yourself, run `claude --permission-mode manual`.

::: details Permission modes and useful commands
Choose the mode at launch or switch it with `Shift + Tab`.

| Mode | How it works | When to choose it |
| :--- | :--- | :--- |
| **Manual** | Asks before changes and most commands | Important projects (`claude --permission-mode manual`) |
| **Auto** | A separate model checks actions and blocks dangerous ones | Long tasks while you are away. The check can be wrong, so keep a copy of the project |
| **Plan** | Studies the code and proposes a plan first | An unfamiliar project (`claude --permission-mode plan`) |

| Action | How |
| :--- | :--- |
| Interrupt a reply | `Esc` |
| Switch the permission mode | `Shift + Tab` |
| Create a project description file | `/init` |
| Start a new conversation | `/clear` |
| See which account is in use | `/status` |
| Exit | `/exit` |
| Continue the last conversation | `claude --continue` |
:::

After that you can ask Claude to "make a commit".

**Exit Claude Code before step 5:** type `/exit` in the input field and press Enter. The next commands go into the normal server prompt (`$`), not into Claude.

## Step 5. Leave Claude working without you {#tmux}

If you simply close the terminal, Claude stops. Run it inside `tmux`:

```bash
cd ~/projects/hello
tmux new -s claude
```

When the `tmux` window opens, run `claude` in it, as in step 4.

- **Detach without stopping the work:** press `Ctrl + B`, release, then `D`. You can now close the terminal.
- **Come back:** connect over SSH as `dev` (a password is needed unless you use a key) and run `tmux attach -t claude`.

<div class="cc-demo"><div class="cc-dbar"><i></i><i></i><i></i><span>terminal · step 5</span><button type="button" class="cc-drp" aria-label="Replay">↻ replay</button></div>
<pre><span class="p">dev@vps:~$ </span><span class="v">cd ~/projects/hello
tmux new -s claude</span>
<span class="k"># a tmux window opened. Start claude inside it:</span>
<span class="p">dev@vps:~/projects/hello$ </span><span class="c">claude</span>
<span class="k"># give it a task, then Ctrl + B, release, D</span>
<span class="o">[detached (from session claude)]</span>
<span class="p">dev@vps:~/projects/hello$ </span><span class="k"># you can close the terminal. Later, connect over SSH and come back:</span>
<span class="p">dev@vps:~$ </span><span class="c">tmux attach -t claude</span>
<span class="k"># you are back inside and Claude keeps working</span></pre></div>

Auto is better for working without you. It rarely asks, but it can also pause if the check blocks several actions in a row. A `tmux` session does not survive a server reboot, but you can resume the conversation with `claude --continue` from the same folder.

**A bot or website needs autostart.** It will not come back on its own after a server reboot. Ask Claude: "set up autostart for this project with crontab (@reboot)". No administrator rights are needed for this.

## Congratulations! Your AI agent runs on your VPS {#done}

<div class="cc-done-top"><svg class="cc-done-ring" viewBox="0 0 80 80" aria-hidden="true"><circle cx="40" cy="40" r="34"/><path d="M25 41l10 10 21-22"/></svg></div>

<p class="cc-done-sub">Tasks now run on the server even when your laptop is closed.</p>

### How to get back to your project next time {#return}

You do not need to create the folder or run `git init` again.

**1.** Connect to the server as the `dev` user:

```bash
ssh dev@SERVER_IP
```

**2.** Open the session where Claude is still running:

```bash
tmux attach -t claude
```

::: details It says there is no such session?

This happens if you left Claude and closed the session, or the server was rebooted. Start the session again from the project folder:

```bash
cd ~/projects/hello
tmux new -s claude
```

In the `tmux` window that opens, continue the previous conversation:

```bash
claude --continue
```

For a new conversation type just `claude`. If you forgot the folder name, list your projects with `ls ~/projects`.

:::


## Your own VPN on the same server {#vpn}

The server that runs Claude Code can also be your VPN at the same time. The **AmneziaVPN** app does everything, and you do not need the command line: **[Quick Start, step 3](/en/quick-start#s3)**. If the server already has a VPN, there is nothing to reinstall.

### Split tunneling: banks go direct, the rest goes through the VPN

Turn on **split tunneling**: local services go directly, and only what really needs it goes through the server.

- **Banks and government services work as usual.** They see your familiar home address, not a login "from abroad".
- **Your server appears in other people's logs less often.** Traffic to local services does not go through its address.
- **Local sites open faster.** Video and marketplaces do not have to travel through another country and back.
- **Server traffic is used more economically.** Heavy local content does not load your VPN channel.

::: info How to set it up
**[Guide: split tunneling →](https://storage.googleapis.com/amnezia/wiki.host?m-path=/en/split-tunneling.html)**
:::

Give **[each device its own key](/en/access#separate-keys)**: this way you can revoke access for one device without touching the others.

### If the server's IP address gets blocked

Sometimes a server's IP address becomes unreachable from your region, for example because of a block. Then the VPN stops connecting, and SSH access to the server that runs Claude Code can disappear with it. You do not need to move to a new server and transfer your projects: that is what **Cascade** is for.

Cascade gives your server **two new addresses** from different subnets:

- **SSH address** (TCP, non-standard port). You log in to the server through it to work with Claude Code.
- **VPN address** (UDP). Your VPN connects through it.

The server, your projects and `tmux` sessions stay where they are. Your account shows both addresses and the SSH port after payment.

<div class="cc-vs"><div class="cc-vs-col n"><div class="cc-vs-h"><span>🧳</span>Moving to a new server</div><ul><li>Buy a second server</li><li>Install Claude Code again</li><li>Move your projects and start the sessions again</li><li>Set up the VPN again</li></ul><div class="cc-vs-price"><b>+ the cost of a server</b><small>for example, Advanced: from $8.45 a month</small></div></div><div class="cc-vs-col y"><div class="cc-vs-h"><span>🚀</span>Cascade</div><ul><li>The same server</li><li>Projects and tmux stay in place</li><li>Two new addresses: VPN (UDP) and SSH (TCP)</li><li>Addresses and the SSH port in your account</li></ul><div class="cc-vs-price"><a class="cc-vs-buy" href="https://storage.googleapis.com/amnezia/wiki.host?m-path=/en/cascade.html" target="_blank" rel="noopener"><span>Connect for</span><b>$2 a month →</b></a><small>instead of paying for a second server</small></div></div></div>
<div class="cc-vs-need"><span class="t">You need</span><span>A server at Amnezia Cloud Hosting</span><span>AmneziaVPN 5.1.1.10 or later</span><span>AmneziaWG 3.1 (recommended)</span></div>
<div class="cc-vs-note">⚠️ VPN keys issued before Cascade was connected do not work through it: issue new ones.</div>


## Security rules {#safety}

- **No inbound ports are needed.** Claude Code connects to Anthropic's servers itself, so you do not have to open any ports for it in UFW.
- **Do not turn checks off completely.** With `--dangerously-skip-permissions`, commands run with almost no checks. The flag is meant for isolated machines with nothing to lose, not for a server with a VPN and working data.
- **Be careful with other people's texts.** A website, an email or someone else's code may hide an instruction for the AI, such as "delete all files". Work with such material in Manual mode and do not approve actions you did not ask for or do not understand.
- **Check plugins, skills and MCP servers.** They are someone else's code on your server. Install only those whose author you trust.
- **Keep unnecessary secrets out of the project folder.** Claude can read the files available to `dev`, and what it reads is sent to Anthropic for processing. Do not give it passwords or trade secrets.
- **Limit your spending.** If you pay by usage through Claude Console, set a spend limit there and never show anyone your API key.
- **Commit changes to git** and keep a copy of the project outside the server, for example in a private repository.
- **Critical data needs a separate server.** A personal VPN and your own projects live side by side without trouble. But if the server hosts a live website with customer data, move Claude Code to another VPS.
- **Protect the server itself:** key-based login, UFW and fail2ban are covered in **[Server security](/en/security)**.

### How to view a website without opening a port {#tunnel}

If Claude started a website or a panel on the server, do not open the port to the whole internet: the page may have no password. Use an SSH tunnel instead. Run this on your computer, replacing `3000` with your program's port:

```bash
ssh -L 3000:localhost:3000 dev@SERVER_IP
```

While this window is open, the site opens in your browser at `http://localhost:3000`. To keep others out, ask Claude to run the site on `127.0.0.1` only and turn on the [UFW firewall](/en/security#ufw).

## If something does not work {#troubleshooting}

| What you see | What to do |
| :--- | :--- |
| `claude: command not found` | The program folder is not in PATH. Run [the commands below](#path) |
| `Killed` or `exit code 137` during installation | Not enough memory. Move to a higher plan |
| `403` or `syntax error near unexpected token '<'` during installation | The server did not receive the installer. [Check access](#network) |
| The sign-in code does not paste | Try the right mouse button or `Shift + Insert`. If that fails, close Claude and run `claude auth login` |
| `Invalid code` | The code expired or was not copied in full. Press Enter and sign in again |
| `API Error: 403` after signing in | Check that your subscription is active: [claude.ai/settings](https://claude.ai/settings) |
| Claude is slow or crashes | Check memory (`free -h`) and load (`top`). If memory is full, you need a higher plan |

For a general check of the installation, run `claude doctor`. Other errors are covered in the [Anthropic documentation](https://code.claude.com/docs/en/troubleshoot-install).

### The claude command is not found {#path}

As `dev`:

```bash
echo 'export PATH="$HOME/.local/bin:$PATH"' >> ~/.bashrc
source ~/.bashrc
claude --version
```

### Check access to the download server {#network}

```bash
curl -sI https://downloads.claude.ai/claude-code-releases/latest | head -n 1
```

A `200` response means access works: run the installer again. A `403` means the request was rejected by a network filter or because of the region.

## Updating and removing {#update}

Claude Code updates itself. To update manually:

```bash
claude update
```

Remove the program:

```bash
rm -f ~/.local/bin/claude
rm -rf ~/.local/share/claude ~/.local/state/claude ~/.cache/claude
```

Also remove settings, sign-in data and conversation history:

```bash
rm -rf ~/.claude ~/.claude.json
```

## FAQ {#faq}

::: details Can I run Claude Code and a VPN on the same server?
Yes, that is what this article is about. Advanced is enough for you and your family, but VPN speed on it may drop during builds or tests. If several people use the VPN all the time, choose Pro Plus. Run Claude as a separate user without `sudo`, as in [step 2](#user), so that it cannot change the VPN settings.
:::

::: details Is a Claude subscription included in the server price?
No. You pay us for the server and Anthropic for access to Claude. We do not sell Claude subscriptions or manage accounts.
:::

::: details Will Debian, AlmaLinux or Rocky Linux work?
Debian 10 and newer works with the same commands. AlmaLinux and Rocky Linux are not on Anthropic's list of supported systems, so we recommend Ubuntu for Claude Code.
:::

::: details Can I run the Claude model itself on my server?
No. Only the Claude Code program runs on the VPS, while Anthropic processes the requests. It does not work without an internet connection and an active account.
:::

::: details How do I download a finished project to my computer?
Run this on your computer, not on the server:

```bash
scp -r dev@SERVER_IP:~/projects/hello .
```

The dot at the end is required: it means the folder on your computer that you run the command from.

If you changed the SSH port, add `-P 2222` (capital P).
:::

::: details Can I use another AI agent instead of Claude Code?
The steps are written for Claude Code from Anthropic. Preparing the server is the same for any AI agent, so the same steps (plan, SSH, user, tmux, a VPN next to it) work for other terminal tools that talk to a model over an API. Only the install command and the sign-in differ: check the documentation of the agent you choose.

Models that run on the server itself (for example, through Ollama) need noticeably more memory and are slow without a GPU, so pick a plan with some headroom.
:::

::: info What support can help with
We are responsible for the server: SSH access, network and plan. For questions about a Claude subscription, limits or a blocked account, contact [Anthropic support](https://support.claude.com).
:::
