import { initHero } from './hero.js'
import { initDemos } from './demos.js'
import './guide.css'

function initFold() {
  // FOLD: если переход по якорю ведёт внутрь закрытого блока, раскрываем его
  const openFold = () => { const t = location.hash && document.getElementById(decodeURIComponent(location.hash.slice(1))); const d = t && t.closest('details.cc-fold'); if (d && !d.open) { d.open = true; t.scrollIntoView() } }
  openFold(); window.addEventListener('hashchange', openFold); return () => window.removeEventListener('hashchange', openFold)
}

// Галочка в финальной карточке рисуется, когда доходит до экрана
function initDone() {
  const ring = document.querySelector('.cc-done-ring')
  if (!ring || typeof IntersectionObserver !== 'function' || matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { ring.classList.add('go'); io.disconnect() } }), { threshold: 0.6 })
  io.observe(ring)
  return () => io.disconnect()
}

// Поле «ваш IP»: подставляет адрес в команды. Значение нигде не сохраняется и не отправляется
function initIp() {
  const box = document.querySelector('.cc-ip'); const input = box?.querySelector('input'); if (!input) return
  const doc = box.closest('.vp-doc') || document.body
  const orig = new WeakMap()
  const apply = () => {
    const v = input.value.trim(); const ok = /^[A-Za-z0-9.:-]{4,60}$/.test(v)
    box.dataset.v = ok ? v : ''; box.classList.toggle('bad', !!v && !ok)
    const walk = document.createTreeWalker(doc, NodeFilter.SHOW_TEXT)
    for (let n; (n = walk.nextNode());) {
      const el = n.parentElement; if (el.closest('.cc-ip, .cc-casc')) continue
      const src = el._o ?? orig.get(n) ?? n.nodeValue
      if (!/IP_СЕРВЕРА|SERVER_IP|203\.0\.113\.10/.test(src)) continue
      orig.set(n, src); n.nodeValue = ok ? src.replace(/IP_СЕРВЕРА|SERVER_IP|203\.0\.113\.10/g, v) : src
    }
  }
  input.value = ''; input.addEventListener('input', apply)
  return () => input.removeEventListener('input', apply)
}

// Запускает всё интерактивное на странице и возвращает функцию остановки
export function initGuide(texts) {
  const stops = [initHero(texts), initFold(), initDemos(), initDone(), initIp()]
  return () => stops.forEach((stop) => stop && stop())
}
