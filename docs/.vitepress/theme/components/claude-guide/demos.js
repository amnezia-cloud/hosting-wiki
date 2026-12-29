// Анимированные примеры команд (.cc-demo)
export function initDemos() {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
  // DEMO-BEGIN
  // анимированные примеры команд: .cc-demo воспроизводится при появлении на экране
  // ожидание, которое замирает, пока консоль стоит на паузе
  const hold = async (box, ms) => { let left = ms; while (left > 0 && !demoStopped) { const step = Math.min(left, 50); await dwait(step); if (!box._paused) left -= step } }
  const ICONS = { start: '<path d="M3 2l9 5-9 5z"/>', pause: '<path d="M3 2h3v10H3zM8 2h3v10H8z"/>', stop: '<path d="M3 3h8v8H3z"/>' }
  // IP из поля в шаге 1 подставляется и в примеры консолей
  const sub = (t) => { const v = document.querySelector('.cc-ip')?.dataset.v; return v ? t.replace(/IP_СЕРВЕРА|SERVER_IP|203\.0\.113\.10/g, v) : t }
  const demoBoxes = [...document.querySelectorAll('.cc-demo')]; const demoTimers = []; let demoStopped = false
  const dwait = (ms) => new Promise((r) => demoTimers.push(setTimeout(r, ms)))
  const io = typeof IntersectionObserver === 'function' ? new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { io.unobserve(e.target); e.target._play() } }), { threshold: 0.2 }) : null
  demoBoxes.forEach((box) => {
    const pre = box.querySelector('pre'); if (!pre) return
    const items = []
    pre.childNodes.forEach((n) => { if (n.nodeType === 3) { if (n.textContent.includes('\n')) items.push({ k: 'n' }) } else items.push({ k: n.className, t: n.textContent, ms: +(n.dataset.ms || 0) }) })
    pre.style.minHeight = pre.offsetHeight + 'px'
    let state = 'idle'
    const btns = {}
    const setState = (next) => {
      state = next; box._paused = next === 'pause'; box.classList.toggle('cc-paused', box._paused)
      for (const key in btns) btns[key].setAttribute('aria-pressed', String((key === 'start' && next === 'play') || key === next))
    }
    const stop = () => {
      box._r = (box._r || 0) + 1; setState('stop'); pre.textContent = ''
      const cur = document.createElement('i'); cur.className = 'cc-dcur'; pre.appendChild(cur)
    }
    const play = async () => {
      const my = box._r = (box._r || 0) + 1; pre.textContent = ''; setState('play')
      const cur = document.createElement('i'); cur.className = 'cc-dcur'; pre.appendChild(cur)
      const add = (cls, txt) => { const s = document.createElement('span'); s.className = cls; s._o = txt; s.textContent = txt && sub(txt); pre.insertBefore(s, cur); return s }
      let ran = false
      const dl = +(box.dataset.delay || 0); if (dl) { await hold(box, dl); if (my !== box._r || demoStopped) return }
      for (const it of items) {
        if (my !== box._r || demoStopped) return
        if (it.k === 'n') { pre.insertBefore(document.createTextNode('\n'), cur); await hold(box, ran ? 350 : 200) }
        else if (it.k === 'c') { const s = add('c', ''); s._o = it.t; await hold(box, 800); const sp = it.t.length > 30 ? 45 : 75; for (const ch of sub(it.t)) { if (my !== box._r || demoStopped) return; s.textContent += ch; await hold(box, sp) } await hold(box, 1000); ran = true }
        else if (it.k === 'v') { await hold(box, 900); add('v', it.t); await hold(box, 1300); ran = true }
        else if (it.k === 's') await hold(box, it.ms || 500)
        else { if ((it.k === 'o' || it.k === 'e') && ran) { await hold(box, 1300); ran = false } add(it.k, it.t); if (it.k === 'o' || it.k === 'e') await hold(box, 280) }
      }
      if (my === box._r) setState('idle')
    }
    box._play = play
    const replay = box.querySelector('.cc-drp')
    // кнопки могли остаться от прошлого запуска: убираем, чтобы не задвоились
    const old = box.querySelector('.cc-ctl'); if (old) { old.before(replay); old.remove() }
    replay?.addEventListener('click', () => { io && io.unobserve(box); const w = box.closest('.cc-two'); w ? w._play() : play() })
    // старт, пауза и стоп есть только у консолей в шагах
    if (replay && !box.closest('.cc-two')) {
      const ru = /[а-я]/i.test(replay.textContent)
      const group = document.createElement('div'); group.className = 'cc-ctl'
      const actions = {
        start: [ru ? 'старт' : 'start', () => { if (state === 'pause') setState('play'); else if (state !== 'play') play() }],
        pause: [ru ? 'пауза' : 'pause', () => { if (state === 'play') setState('pause') }],
        stop: [ru ? 'стоп' : 'stop', stop]
      }
      for (const key in actions) {
        const [label, run] = actions[key]
        const b = document.createElement('button'); b.type = 'button'; b.className = 'cc-cb'; b.dataset.act = key; b.title = label; b.setAttribute('aria-label', label)
        b.innerHTML = `<svg viewBox="0 0 14 14" aria-hidden="true">${ICONS[key]}</svg><em>${label}</em>`
        b.addEventListener('click', () => { io && io.unobserve(box); run() })
        btns[key] = b; group.appendChild(b)
      }
      replay.before(group); group.appendChild(replay)
    }
    if (reduce || !io) return
    if (!box.closest('.cc-two')) io.observe(box)
  })
  document.querySelectorAll('.cc-two').forEach((w) => { w._play = () => w.querySelectorAll('.cc-demo').forEach((b) => b._play()); if (!reduce && io) io.observe(w) })
  return () => { demoStopped = true; io && io.disconnect(); demoTimers.forEach((t) => clearTimeout(t)) }
  // DEMO-END
}
