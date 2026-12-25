import { useEffect, useMemo, useRef, useState } from 'react'
import { useLang } from '../context/LanguageContext.jsx'
import { teamMembers } from '../data/site.js'
import SocialLinks from './SocialLinks.jsx'

const AUTOPLAY_MS = 3800

function useVisibleCount() {
  const [count, setCount] = useState(3)

  useEffect(() => {
    const update = () => {
      if (window.innerWidth <= 720) setCount(1)
      else if (window.innerWidth <= 980) setCount(2)
      else setCount(3)
    }

    update()
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [])

  return count
}

export default function AboutUsSlider() {
  const { tx } = useLang()
  const visible = useVisibleCount()
  const members = teamMembers
  const loopSlides = useMemo(
    () => [...members, ...members, ...members],
    [members],
  )
  const [index, setIndex] = useState(members.length)
  const [animate, setAnimate] = useState(true)
  const [paused, setPaused] = useState(false)
  const [hovered, setHovered] = useState(false)
  const startMember = ((index % members.length) + members.length) % members.length
  const thumbProgress = members.length <= 1 ? 0 : startMember / (members.length - 1)
  const indexRef = useRef(members.length)
  const locked = useRef(false)
  const pointerX = useRef(null)
  const reduceMotion = useRef(false)
  const settleTimer = useRef(null)
  const scrollRef = useRef(null)
  const dragging = useRef(false)

  function setSlide(next) {
    indexRef.current = next
    setIndex(next)
  }

  useEffect(() => {
    reduceMotion.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  }, [])

  useEffect(() => {
    return () => {
      if (settleTimer.current) window.clearTimeout(settleTimer.current)
    }
  }, [])

  useEffect(() => {
    locked.current = false
    if (settleTimer.current) {
      window.clearTimeout(settleTimer.current)
      settleTimer.current = null
    }
    setAnimate(false)
    setSlide(members.length)
  }, [members.length, visible])

  useEffect(() => {
    if (!animate) {
      const frame = window.requestAnimationFrame(() => setAnimate(true))
      return () => window.cancelAnimationFrame(frame)
    }
    return undefined
  }, [animate])

  useEffect(() => {
    if (paused || reduceMotion.current) return undefined
    const timer = window.setInterval(() => {
      go(1)
    }, AUTOPLAY_MS)
    return () => window.clearInterval(timer)
  }, [paused])

  function normalizeLoop() {
    if (settleTimer.current) {
      window.clearTimeout(settleTimer.current)
      settleTimer.current = null
    }
    const current = indexRef.current
    if (current >= members.length * 2) {
      setAnimate(false)
      setSlide(current - members.length)
    } else if (current < members.length) {
      setAnimate(false)
      setSlide(current + members.length)
    }
    locked.current = false
  }

  function go(step) {
    if (locked.current || step === 0) return
    locked.current = true
    setAnimate(true)
    setSlide(indexRef.current + step)
    if (settleTimer.current) window.clearTimeout(settleTimer.current)
    settleTimer.current = window.setTimeout(normalizeLoop, 700)
  }

  function currentMemberIndex() {
    const total = members.length
    return ((indexRef.current % total) + total) % total
  }

  function goToMember(memberIndex) {
    const total = members.length
    const nextMember = ((memberIndex % total) + total) % total
    if (nextMember === currentMemberIndex()) return

    if (dragging.current) {
      locked.current = false
      if (settleTimer.current) {
        window.clearTimeout(settleTimer.current)
        settleTimer.current = null
      }
      setAnimate(true)
      setSlide(total + nextMember)
      return
    }

    go(nextMember - currentMemberIndex())
  }

  function memberFromPointer(clientX) {
    const bar = scrollRef.current
    if (!bar) return currentMemberIndex()
    const rect = bar.getBoundingClientRect()
    const ratio = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width))
    return Math.round(ratio * (members.length - 1))
  }

  function onScrollPointerDown(event) {
    dragging.current = true
    setPaused(true)
    try {
      event.currentTarget.setPointerCapture(event.pointerId)
    } catch {
      // Some environments do not expose an active pointer to capture.
    }
    goToMember(memberFromPointer(event.clientX))
  }

  function onScrollPointerMove(event) {
    if (!dragging.current) return
    goToMember(memberFromPointer(event.clientX))
  }

  function onScrollPointerUp(event) {
    if (!dragging.current) return
    dragging.current = false
    try {
      if (event.currentTarget.hasPointerCapture(event.pointerId)) {
        event.currentTarget.releasePointerCapture(event.pointerId)
      }
    } catch {
      // Ignore release errors from synthetic pointer events.
    }
  }

  function handleTransitionEnd(event) {
    if (event.target !== event.currentTarget) return
    normalizeLoop()
  }

  function onPointerDown(event) {
    pointerX.current = event.clientX
  }

  function onPointerUp(event) {
    if (pointerX.current == null) return
    const delta = event.clientX - pointerX.current
    pointerX.current = null
    if (Math.abs(delta) < 40) return
    go(delta < 0 ? 1 : -1)
  }

  return (
    <div
      className={`team-slider${hovered ? ' is-hovered' : ''}`}
      onPointerEnter={() => {
        setPaused(true)
        setHovered(true)
      }}
      onPointerLeave={() => {
        setPaused(false)
        setHovered(false)
      }}
      onPointerDown={() => setPaused(true)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setPaused(false)
      }}
    >
      <div className="team-slider__stage">
        <button
          className="team-slider__btn team-slider__btn--prev"
          type="button"
          onClick={() => go(-1)}
          aria-label={tx('team.prev')}
        >
          <span aria-hidden="true" />
        </button>
        <div className="team-slider__viewport">
          <div
            id="team-slider-track"
            className={`team-slider__track${animate ? ' is-animated' : ''}`}
            style={{
              '--visible': visible,
              transform: `translateX(calc(${-index} * (100% / var(--visible))))`,
            }}
            onTransitionEnd={handleTransitionEnd}
            onPointerDown={onPointerDown}
            onPointerUp={onPointerUp}
          >
            {loopSlides.map((member, slideIndex) => (
              <article className="team-card" key={`${member.id}-${slideIndex}`}>
                <div className="team-card__photo">
                  <img src={member.photo} alt={member.name} width="168" height="168" />
                </div>
                <div className="team-card__body">
                  <p className="team-card__role">{member.role}</p>
                  <h3>{member.name}</h3>
                  <p>{member.bio}</p>
                  <SocialLinks className="team-card__social" links={member.socials} />
                </div>
              </article>
            ))}
          </div>
        </div>
        <button
          className="team-slider__btn team-slider__btn--next"
          type="button"
          onClick={() => go(1)}
          aria-label={tx('team.next')}
        >
          <span aria-hidden="true" />
        </button>
      </div>
      <div className="team-slider__bar">
        <div
          className="team-slider__scroll"
          ref={scrollRef}
          role="scrollbar"
          tabIndex={0}
          aria-label={tx('team.scroll')}
          aria-controls="team-slider-track"
          aria-orientation="horizontal"
          aria-valuemin={1}
          aria-valuemax={members.length}
          aria-valuenow={startMember + 1}
          onPointerDown={onScrollPointerDown}
          onPointerMove={onScrollPointerMove}
          onPointerUp={onScrollPointerUp}
          onPointerCancel={onScrollPointerUp}
          onKeyDown={(event) => {
            if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
              event.preventDefault()
              go(1)
            } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
              event.preventDefault()
              go(-1)
            } else if (event.key === 'Home') {
              event.preventDefault()
              goToMember(0)
            } else if (event.key === 'End') {
              event.preventDefault()
              goToMember(members.length - 1)
            }
          }}
        >
          <div
            className={`team-slider__thumb${animate ? ' is-animated' : ''}`}
            style={{
              left: `calc(${thumbProgress} * (100% - 22px))`,
            }}
          />
        </div>
      </div>
    </div>
  )
}
