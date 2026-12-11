import { useEffect, useRef } from 'react'
import { t, type Lang } from '../utils/i18n'
import { css } from '../utils/css'

const CLIENTS = [
  { title: 'Çapa LPS', src: '/assets/client-capa.webp', alt: 'Çapa LPS' },
  { title: 'Aksan Pano', src: '/assets/client-aksan-pano.png', alt: 'Aksan Pano' },
  { title: 'ERGU Enerji', src: '/assets/client-ergu.webp', alt: 'ERGU Enerji' },
  { title: 'Green Pi', src: '/assets/client-green-pi.png', alt: 'Green Pi' },
  { title: 'Alpkar Enerji', src: '/assets/client-alpkar.webp', alt: 'Alpkar Enerji' },
  { title: 'Ankara Siteler Sanayici ve İş İnsanları Derneği', src: '/assets/client-ankara-siteler.png', alt: 'Ankara Siteler Derneği' },
  { title: 'Adanex', src: '/assets/client-adanex.webp', alt: 'Adanex' },
  { title: 'Agora Sanat Galerisi Müzayede Evi', src: '/assets/client-agora-sanat-crop.jpg', alt: 'Agora Sanat Galerisi' },
  { title: 'LOON Dijital Ajans', src: '/assets/client-loon.webp', alt: 'LOON Dijital Ajans' },
  { title: 'Şahbaz Pano', src: '/assets/client-sahbaz-pano.png', alt: 'Şahbaz Pano' },
]

// 10 müşteri x 2 tekrar = 20 logo (geniş ekranlarda boşluk kalmasın diye)
const GROUP = [...CLIENTS, ...CLIENTS]

// Otomatik akış hızı (px/sn, sola). Logo sayısından bağımsızdır.
const AUTO_SPEED = 94
// Bırakıldıktan sonra fırlatma hızının otomatik hıza dönme sertliği (büyüdükçe daha çabuk)
const VELOCITY_EASE = 2.5

function Group({ hidden }: { hidden?: boolean }) {
  return (
    <div className="trusted-marquee-group" aria-hidden={hidden ? 'true' : undefined}>
      {GROUP.map((c, i) => (
        <div className="trusted-brand-pill" title={c.title} key={i}>
          <img src={c.src} alt={c.alt} className="trusted-brand-img" loading="lazy" />
        </div>
      ))}
    </div>
  )
}

export default function Trusted({ lang }: { lang: Lang }) {
  const containerRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const container = containerRef.current
    const track = trackRef.current
    if (!container || !track) return

    const firstGroup = track.firstElementChild as HTMLElement
    let groupWidth = firstGroup.offsetWidth
    const ro = new ResizeObserver(() => (groupWidth = firstGroup.offsetWidth))
    ro.observe(firstGroup)

    let offset = 0 // px, (-groupWidth, 0] aralığında tutulur
    let velocity = -AUTO_SPEED // px/sn
    let dragging = false
    let pointerId = -1
    let lastX = 0
    let lastMoveTime = 0
    let dragVelocity = 0
    let raf = 0
    let prev = performance.now()

    const wrap = () => {
      if (groupWidth <= 0) return
      offset %= groupWidth
      if (offset > 0) offset -= groupWidth
    }
    const render = () => {
      track.style.transform = `translate3d(${offset}px,0,0)`
    }

    const tick = (now: number) => {
      const dt = Math.min((now - prev) / 1000, 0.05) // sekme arkadayken büyük sıçramayı önle
      prev = now
      if (!dragging) {
        // Fırlatma hızı yavaşça otomatik akış hızına yaklaşır
        velocity += (-AUTO_SPEED - velocity) * Math.min(1, VELOCITY_EASE * dt)
        offset += velocity * dt
        wrap()
        render()
      }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)

    const onDown = (e: PointerEvent) => {
      if (e.pointerType === 'mouse' && e.button !== 0) return
      dragging = true
      pointerId = e.pointerId
      lastX = e.clientX
      lastMoveTime = performance.now()
      dragVelocity = 0
      container.classList.add('is-dragging')
      container.setPointerCapture(e.pointerId)
    }
    const onMove = (e: PointerEvent) => {
      if (!dragging || e.pointerId !== pointerId) return
      const now = performance.now()
      const dx = e.clientX - lastX
      const dtMove = Math.max((now - lastMoveTime) / 1000, 0.001)
      // Son hareketlerin yumuşatılmış hızı (bırakınca fırlatma için)
      dragVelocity = dragVelocity * 0.6 + (dx / dtMove) * 0.4
      lastX = e.clientX
      lastMoveTime = now
      offset += dx
      wrap()
      render()
    }
    const onUp = (e: PointerEvent) => {
      if (!dragging || e.pointerId !== pointerId) return
      dragging = false
      container.classList.remove('is-dragging')
      // Bırakmadan önce bir süre durduysa fırlatma yok
      const idle = performance.now() - lastMoveTime > 100
      velocity = idle ? 0 : Math.max(-3000, Math.min(3000, dragVelocity))
      prev = performance.now()
    }

    container.addEventListener('pointerdown', onDown)
    container.addEventListener('pointermove', onMove)
    container.addEventListener('pointerup', onUp)
    container.addEventListener('pointercancel', onUp)
    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      container.removeEventListener('pointerdown', onDown)
      container.removeEventListener('pointermove', onMove)
      container.removeEventListener('pointerup', onUp)
      container.removeEventListener('pointercancel', onUp)
    }
  }, [])

  return (
    <section className="section trusted" id="trusted">
      <div className="container" style={css('text-align:center;')}>
        <span className="trusted__label" {...t(lang, 'trusted_label')} />
      </div>
      <div className="trusted-marquee-container" aria-hidden="true" ref={containerRef}>
        <div className="trusted-marquee-track" ref={trackRef}>
          <Group />
          {/* Group 2: kesintisiz akış için aynı 20 logo */}
          <Group hidden />
        </div>
      </div>
    </section>
  )
}
