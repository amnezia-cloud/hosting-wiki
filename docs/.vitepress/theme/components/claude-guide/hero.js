// Главный блок: вкладки тарифов и две консоли. L — тексты на языке страницы
export function initHero(L) {
  // HERO-BEGIN
  const root = document.querySelector('.cc-hero'); if (!root) return () => {}
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
  let alive = true; const timers = []
  const sleep = (ms) => new Promise((r) => timers.push(setTimeout(r, reduce ? 0 : ms)))
  const $ = (s) => root.querySelector(s)
  // живая сеть на фоне блока: чем дороже тариф, тем больше узлов (это образ, а не замер)
  const net = (() => {
    const tm = $('.cc-tmw'), cv = document.createElement('canvas')
    root.querySelectorAll('canvas.cc-net').forEach((c) => c.remove())
    cv.className = 'cc-net'; cv.setAttribute('aria-hidden', 'true'); root.prepend(cv)
    const g = cv.getContext('2d'), N = [110, 140, 180, 220, 270, 340]
    const DARK = [[190, 70, 255], [92, 86, 255], [110, 170, 255], [210, 235, 255], [70, 240, 160], [53, 240, 105]]
    const LIGHT = [[150, 50, 220], [70, 65, 210], [30, 120, 210], [40, 140, 170], [10, 150, 100], [15, 150, 60]]
    let W = 0, H = 0, P = [], mx = -999, my = -999, lx = 0, ly = 0, pow = 0, seen = true, plan = 0, raf = 0
    const born = performance.now()
    const rnd = (a = 1) => Math.random() * a, gauss = () => (rnd() + rnd() + rnd() - 1.5) / 1.5
    const col = (s, u) => { const x = Math.min(.999, Math.max(0, u)) * 5, i = x | 0, f = x - i; return s[i].map((v, k) => (v + (s[i + 1][k] - v) * f) | 0) }
    const node = () => {
      const u = rnd(), Z = Math.min(H, tm.offsetTop + 40), x = W * (u * 1.04 - .02) + gauss() * 40
      const y = Z * (.94 - .82 * u) + Math.sin(u * 9) * Z * .05 + gauss() * Z * (.1 + .09 * Math.sin(u * 3.14))
      return { hx: x, hy: y, x: x + gauss() * W * .4, y: y + gauss() * Z * .4, d: .35 + rnd(.65), c: col(DARK, u), l: col(LIGHT, u), a: rnd(7), b: rnd(7), s: .00025 + rnd(.0004) }
    }
    const fill = () => { const n = W < 500 ? (N[plan] * .65) | 0 : N[plan]; while (P.length < n) P.push(node()); P.length = n }
    const size = () => {
      const w = root.clientWidth, h = root.clientHeight; if (w === W && Math.abs(h - H) < 40) return
      const k = Math.min(devicePixelRatio || 1, 2); W = w; H = h; cv.width = W * k; cv.height = H * k; g.setTransform(k, 0, 0, k, 0, 0); P = []; fill()
    }
    const ro = new ResizeObserver(size); ro.observe(root); size()
    const io = new IntersectionObserver((e) => { seen = e[0].isIntersecting }); io.observe(root)
    const move = (e) => { const r = cv.getBoundingClientRect(); mx = e.clientX - r.left; my = e.clientY - r.top }
    const off = () => { mx = my = -999 }, up = (e) => { if (e.pointerType !== 'mouse') off() }
    const EV = [['pointermove', move], ['pointerleave', off], ['pointerup', up], ['pointercancel', off]]
    EV.forEach(([n, f]) => root.addEventListener(n, f))
    const frame = (now) => {
      raf = requestAnimationFrame(frame); if (!seen) return
      const t = reduce ? 9000 : now, dark = document.documentElement.classList.contains('dark')
      if (mx > -900) { lx = mx; ly = my } pow += ((mx > -900 ? 1 : 0) - pow) * .08
      g.clearRect(0, 0, W, H); g.globalCompositeOperation = dark ? 'lighter' : 'source-over'
      for (const p of P) {
        let tx = p.hx + Math.sin(t * p.s + p.a) * 34 * p.d, ty = p.hy + Math.cos(t * p.s * 1.3 + p.b) * 28 * p.d
        const dx = lx - tx, dy = ly - ty, q = Math.hypot(dx, dy)
        if (q < 170) { const f = (1 - q / 170) * .45 * pow; tx += dx * f; ty += dy * f }
        if (reduce) { p.x = tx; p.y = ty } else { p.x += (tx - p.x) * .035; p.y += (ty - p.y) * .035 }
      }
      const R = Math.min(115, Math.max(72, W * .1)), la = dark ? .75 : .4; g.lineWidth = .8
      for (let i = 0; i < P.length; i++) {
        const a = P[i], c = dark ? a.c : a.l
        for (let k = i + 1; k < P.length; k++) {
          const b = P[k], dx = a.x - b.x, dy = a.y - b.y, q = dx * dx + dy * dy
          if (q < R * R) { g.strokeStyle = `rgba(${c},${((1 - Math.sqrt(q) / R) * la * a.d).toFixed(3)})`; g.beginPath(); g.moveTo(a.x, a.y); g.lineTo(b.x, b.y); g.stroke() }
        }
      }
      for (const p of P) {
        const r = .8 + p.d * 1.5, c = dark ? p.c : p.l, o = dark ? 1 : .6
        g.fillStyle = `rgba(${c},${.12 * o})`; g.beginPath(); g.arc(p.x, p.y, r * 3.4, 0, 7); g.fill()
        g.fillStyle = `rgba(${c},${(.55 + .4 * p.d) * o})`; g.beginPath(); g.arc(p.x, p.y, r, 0, 7); g.fill()
        const q = Math.hypot(lx - p.x, ly - p.y)
        if (q < 165 && pow > .02) { g.strokeStyle = `rgba(${c},${(1 - q / 165) * .75 * pow * o})`; g.beginPath(); g.moveTo(lx, ly); g.lineTo(p.x, p.y); g.stroke() }
      }
    }
    raf = requestAnimationFrame(frame)
    return {
      plan: (k) => {
        const first = k === plan || performance.now() - born < 500; plan = k; fill(); if (first || reduce) return
        for (const p of P) { p.x = p.hx + gauss() * 45; p.y = p.hy + gauss() * 35 } // лёгкий сбор рядом со своим местом
      },
      stop: () => { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); EV.forEach(([n, f]) => root.removeEventListener(n, f)); cv.remove() }
    }
  })()
  // тарифы: вкладки меняют карточку и числа в правом окне
  const LOAD = [{ cpu: 31, ram: 38, n: 4 }, { cpu: 34, ram: 52, n: 7 }, { cpu: 40, ram: 45, n: 9 }, { cpu: 48, ram: 50, n: 14 }, { cpu: 50, ram: 40, n: 18 }, { cpu: 55, ram: 38, n: 28 }]
  let sel = 0, hw = () => {}
  const pick = (k) => { sel = k; root.querySelectorAll('.cc-tab').forEach((b, i) => b.setAttribute('aria-selected', i === k)); root.querySelectorAll('.cc-st').forEach((g) => [...g.children].forEach((x, i) => x.classList.toggle('on', i === k))); hw(); net.plan(k) }
  root.querySelectorAll('.cc-tab').forEach((b, i) => b.addEventListener('click', () => pick(i)))
  pick(2) // по умолчанию выбран Pro Plus: его мы рекомендуем
  // меняющееся слово
  const words = root.querySelectorAll('#cc-rot > span'); let w = 0
  if (!reduce) timers.push(setInterval(() => { words[w].classList.remove('on'); w = (w + 1) % words.length; words[w].classList.add('on') }, 2600))
  // консоль
  const mk = (el) => {
    const cur = document.createElement('span'); cur.className = 'cc-cur'
    const add = (c) => { const s = document.createElement('span'); s.className = c; el.insertBefore(s, cur); return s }
    const scroll = () => { el.scrollTop = el.scrollHeight }
    const put = async (c, t, sp, pause, mode) => {
      const s = add(c)
      if (mode === 'spin') { const f = '⠋⠙⠹⠸⠼⠴⠦⠧⠇⠏'; let i = 0; const iv = reduce ? 0 : setInterval(() => { s.textContent = f[i++ % 10] + ' ' + t }, 90); await sleep(pause); clearInterval(iv); s.textContent = '● ' + t + '\n'; return }
      if (sp && !reduce) { for (let i = 1; i <= t.length; i++) { if (!alive) return; s.textContent = t.slice(0, i); scroll(); await sleep(sp + Math.random() * 30) } } else { s.textContent = t; scroll() }
      await sleep(pause || 40)
      return s
    }
    return { cur, add, put, clear: () => { el.textContent = ''; el.appendChild(cur) }, scroll }
  }
  const bar = (p) => { const n = Math.round(p / 10); return '█'.repeat(n) + '░'.repeat(10 - n) }
  const j = (v, r) => Math.max(1, Math.round(v + (Math.random() - .5) * r))
  const A = mk($('#cc-a')), B = mk($('#cc-b'))
  ;(async () => {
    while (alive) {
      A.clear()
      for (const s of L.a) { if (!alive) return; await A.put(...s) }
      await sleep(5200)
    }
  })()
  // правая панель: настоящие команды, вывод оформлен как у docker и awg (значения примерные)
  const CORES = [2, 4, 4, 8, 8, 16], RAM = [4, 4, 8, 8, 16, 32]
  const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1))
  // при смене тарифа уже выведенные nproc и память меняются сразу
  let ncEl = null, memEl = null
  const mem = (k) => { const kb = Math.round(RAM[k] * 1048576 * 0.97); return 'MemTotal:' + String(kb).padStart(14) + ' kB\nMemAvailable:' + String(Math.round(kb * 0.66)).padStart(10) + ' kB\n' }
  hw = () => { if (ncEl) ncEl.textContent = CORES[sel] + '\n'; if (memEl) memEl.textContent = mem(sel) }
  ;(async () => {
    const sh = async (cmd, pause) => { await B.put('g', 'root@vps', 0, 0); await B.put('d', ':~# ', 0, 0); await B.put('u', cmd, 16, pause || 450); await B.put('d', '\n', 0, 0) }
    while (alive) {
      ncEl = memEl = null
      B.clear()
      await sh('docker ps --format "table {{.Names}}\\t{{.Image}}\\t{{.Status}}"')
      await B.put('c', 'NAMES          IMAGE          STATUS\namnezia-awg2   amnezia-awg2   Up 3 days\n', 0, 600)
      await sh('nproc'); ncEl = await B.put('c', CORES[sel] + '\n', 0, 500)
      await sh("awk '/MemTotal|MemAvail/' /proc/meminfo")
      memEl = await B.put('c', mem(sel), 0, 700)
      await B.put('g', 'root@vps', 0, 0); await B.put('d', ':~# ', 0, 0)
      await sleep(3500); B.clear()
      await sh("docker exec amnezia-awg2 awg show | grep -E 'port|handshake|transfer'")
      await B.put('d', '  listening port: 39729\n', 0, 250)
      const P = [[r(2, 9), `${(1 + Math.random()).toFixed(2)} GiB`, `${(8 + Math.random() * 3).toFixed(2)} GiB`], [r(10, 25), `${r(1, 9)}.${r(10, 99)} MiB`, `${(1.5 + Math.random()).toFixed(2)} GiB`], [r(30, 55), `${r(10, 99)}.${r(10, 99)} KiB`, `${r(1, 9)}.${r(10, 99)} MiB`]]
      for (const [s, rx, tx] of P) { await B.put('d', `  latest handshake: ${s} seconds ago\n`, 0, 250); await B.put('d', `  transfer: ${rx} received, ${tx} sent\n`, 0, 300) }
      await B.put('g', 'root@vps', 0, 0); await B.put('d', ':~# ', 0, 0)
      await sleep(5200)
    }
  })()
  // маскот
  const MAP = ['.......g......', '.......o......', '..oooooooooo..', '.obbbbbbbbbbo.', '.obEEbbbbEEbo.', '.obEEbbbbEEbo.', '.obbbbbbbbbbo.', '.obllllllllbo.', '.obbbbbbbbbbo.', '..oooooooooo..', '..oo......oo..']
  const COL = { o: '#35f069', g: '#35f069', b: '#202428', l: '#2e3a33', E: '#22d3ee' }
  const bot = $('#cc-bot'); let h = ''
  MAP.forEach((r, y) => [...r].forEach((ch, x) => { if (ch !== '.') h += `<rect ${ch === 'E' ? 'class="cc-eye"' : ch === 'g' ? 'class="cc-ant"' : ''} data-e="${ch === 'E' ? 1 : 0}" x="${x}" y="${y}" width="1" height="1" fill="${COL[ch]}"/>` }))
  bot.innerHTML = h
  const eyes = [...bot.querySelectorAll('[data-e="1"]')], LOOK = [-1, 1, 0, -1]; let si = 0
  const look = () => { const d = LOOK[si++ % LOOK.length]; eyes.forEach((e) => { e.style.translate = (d * 0.6) + 'px 0' }) }
  timers.push(setTimeout(() => { look(); timers.push(setInterval(look, 3600)) }, 1200))
  return () => { alive = false; net.stop(); timers.forEach((t) => { clearTimeout(t); clearInterval(t) }) }
  // HERO-END
}
