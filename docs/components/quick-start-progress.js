// Прогресс «Быстрого старта»: отметки шагов, карточка «Ваш путь», полоса шагов.
// Работает только на страницах quick-start (RU и EN), состояние хранится в браузере человека.
const KEY = 'amz-quick-start-v1'
const N = 6

export function initQuickStart(L) {
  let DONE = {}
  try { DONE = JSON.parse(localStorage.getItem(KEY) || '{}') || {} } catch (e) {}
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(DONE)) } catch (e) {} }
  const $ = (s, r) => (r || document).querySelector(s)
  const $$ = (s, r) => [].slice.call((r || document).querySelectorAll(s))
  const doneCount = () => { let c = 0; for (let n = 1; n <= N; n++) if (DONE['c' + n]) c++; return c }
  const maxDone = () => { let m = 0; for (let n = 1; n <= N; n++) if (DONE['c' + n]) m = n; return m }
  const skipped = (n, step) => !DONE['c' + n] && (n < step || n < maxDone())
  const ALERT = '<svg viewBox="0 0 24 24" width="100%" height="100%" aria-hidden="true"><path d="M12 3.2 22 20.5H2z" fill="currentColor" fill-opacity=".18" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M12 9.5v5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><circle cx="12" cy="17.6" r="1.25" fill="currentColor"/></svg>'

  let step = 1
  function curStep() {
    const y = window.scrollY + 160
    let st = 1
    for (let n = 1; n <= 5; n++) { const e = document.getElementById('s' + n); if (e && e.getBoundingClientRect().top + window.scrollY <= y) st = n }
    return st
  }

  function rows(inline) {
    let h = ''
    for (let n = 1; n <= N; n++) {
      const d = !!DONE['c' + n], c = n === step, sk = skipped(n, step), req = n === N
      const cls = 'qs-prow' + (d ? ' done' : '') + (c ? ' cur' : '') + (sk ? ' skip' : '')
      const inner = '<span class="qs-pcc">' + (d ? '✓' : (sk ? '✕' : n)) + '</span><span class="qs-ptt">' + L.short[n - 1] + '</span>' +
        (req && !d ? '<span class="qs-alert" aria-hidden="true">' + ALERT + '</span>' : '') +
        (inline && req && !d ? '<span class="qs-badge">' + L.required + '</span>' : '')
      h += d
        ? '<span class="' + cls + '" aria-disabled="true">' + inner + '</span>'
        : '<a class="' + cls + '" href="' + L.hrefs[n - 1] + '"' + (sk ? ' title="' + L.skipTitle + '"' : '') + '>' + inner + '</a>'
    }
    return h
  }
  const anySkip = () => { for (let n = 1; n <= N; n++) if (skipped(n, step)) return true; return false }

  let side = null
  function ensureSide() {
    if (side && document.body.contains(side)) return
    const ref = $('.VPDocAside')
    if (!ref || !ref.parentNode) { side = null; return }
    side = document.createElement('div')
    side.className = 'qs-pcard'
    side.id = 'qs-side'
    ref.parentNode.insertBefore(side, ref)
  }

  function renderPath() {
    ensureSide()
    if (side) {
      side.classList.toggle('has-skip', anySkip())
      side.innerHTML = '<b>' + L.path + '</b><div class="qs-plist">' + rows(false) + '</div><div class="qs-pnote">' + L.skipNote + '</div>'
    }
    const pin = $('#qs-pin')
    if (pin) {
      const open = pin.classList.contains('open')
      let dots = ''
      for (let n = 1; n <= N; n++) dots += '<i class="' + (DONE['c' + n] ? 'd' : (skipped(n, step) ? 's' : (n === step ? 'c' : ''))) + '"></i>'
      pin.innerHTML = '<button class="qs-pin-h" type="button" aria-expanded="' + open + '"><span><b>' + L.path + '</b> · <b class="qs-cnt">' + doneCount() + ' ' + L.of + ' ' + N + '</b></span><span class="qs-dots">' + dots + '</span><span class="qs-chev">⌄</span></button><div class="qs-pin-b">' + rows(true) + '</div>'
    }
  }

  function renderStatic() {
    $$('[data-cp]').forEach((bx) => {
      const id = bx.getAttribute('data-cp'), dn = !!DONE[id]
      bx.classList.toggle('is-done', dn)
      const bt = $('.qs-done-btn', bx)
      if (bt) bt.textContent = dn ? L.marked : (id === 'c6' ? L.markSplit : L.mark)
    })
    $$('.qs-bp li').forEach((li) => {
      const n = +li.getAttribute('data-n')
      li.classList.toggle('done', !!DONE['c' + n])
      li.classList.toggle('cur', n === step || (n === N && false))
      const nn = $('.qs-n', li); if (nn) nn.textContent = DONE['c' + n] ? '✓' : n
    })
    const r = !!DONE.c6, fin = $('.qs-fin')
    if (fin) {
      fin.classList.toggle('ready', r)
      const t = r ? L.fin[1] : L.fin[0]
      $('.qs-k', fin).textContent = t[0]; $('.qs-tt', fin).textContent = t[1]; $('.qs-sub', fin).textContent = t[2]
      $('.qs-ar', fin).textContent = r ? '✓' : '6'
    }
  }

  function refresh() { step = curStep(); renderStatic(); renderPath() }

  function flash() {
    if (!side) return
    side.classList.remove('flash'); void side.offsetWidth; side.classList.add('flash')
    setTimeout(() => side && side.classList.remove('flash'), 1100)
  }
  let tt
  function toast(t) {
    let e = $('#qs-toast')
    if (!e) { e = document.createElement('div'); e.id = 'qs-toast'; e.setAttribute('role', 'status'); document.body.appendChild(e) }
    e.textContent = t; e.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => e.classList.remove('on'), 2200)
  }

  const onClick = (e) => {
    const h = e.target.closest('.qs-pin-h')
    if (h) { const pin = $('#qs-pin'); pin.classList.toggle('open'); h.setAttribute('aria-expanded', pin.classList.contains('open')); return }
    const pin0 = $('#qs-pin')
    if (pin0 && pin0.classList.contains('open') && (!e.target.closest('#qs-pin') || e.target.closest('a.qs-prow'))) { pin0.classList.remove('open'); renderPath() }
    const d = e.target.closest('[data-done]')
    if (d) {
      const id = d.getAttribute('data-done')
      DONE[id] = !DONE[id]; if (!DONE[id]) delete DONE[id]
      save(); refresh()
      if (DONE[id]) { flash(); const n = doneCount(); toast(n === N ? L.toastAll : L.toastN(n, N)) }
    }
  }
  let ticking = false
  const onScroll = () => {
    if (ticking) return; ticking = true
    requestAnimationFrame(() => {
      ticking = false
      const s = curStep(); if (s !== step) { step = s; renderStatic(); renderPath() }
      const pin = $('#qs-pin'); if (pin) pin.classList.toggle('stuck', pin.getBoundingClientRect().top <= 65)
      ensureSide(); if (side && !side.innerHTML) renderPath()
    })
  }
  document.addEventListener('click', onClick)
  window.addEventListener('scroll', onScroll, { passive: true })
  setTimeout(refresh, 0)
  setTimeout(refresh, 400)

  return () => {
    document.removeEventListener('click', onClick)
    window.removeEventListener('scroll', onScroll)
    if (side) side.remove()
    const e = $('#qs-toast'); if (e) e.remove()
  }
}
