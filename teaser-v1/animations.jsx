// animations.jsx — Stage / Scene / Sprite / animation primitives for Mind the Money teasers
// React UMD globals expected on window.
const { useState, useEffect, useRef, useMemo, useContext, createContext, useLayoutEffect } = React;

// ─────────────────────────────────────────────────────────────────────────────
// Easing
// ─────────────────────────────────────────────────────────────────────────────
const Easing = {
  linear: (t) => t,
  easeOutCubic: (t) => 1 - Math.pow(1 - t, 3),
  easeInCubic: (t) => t * t * t,
  easeInOutCubic: (t) => t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2,
  easeOutQuart: (t) => 1 - Math.pow(1 - t, 4),
  easeOutExpo: (t) => t === 1 ? 1 : 1 - Math.pow(2, -10 * t),
};

const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
const lerp = (a, b, t) => a + (b - a) * t;

// ─────────────────────────────────────────────────────────────────────────────
// Stage — top-level timeline driver
// ─────────────────────────────────────────────────────────────────────────────
const StageContext = createContext({ time: 0, duration: 25, playing: true });
const SceneContext = createContext({ startAt: 0, endAt: 25, localTime: 0, active: false });

function useStage() { return useContext(StageContext); }
function useScene() { return useContext(SceneContext); }

// useTime() — current elapsed seconds within the *active* scene
function useTime() {
  const { localTime } = useScene();
  return localTime;
}

function Stage({ duration = 25, loop = true, fps = 60, children }) {
  const [time, setTime] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [showBar, setShowBar] = useState(true);
  const rafRef = useRef(null);
  const lastRef = useRef(null);
  const timeRef = useRef(0);
  const playingRef = useRef(true);

  useEffect(() => { playingRef.current = playing; }, [playing]);

  // Frame loop
  useEffect(() => {
    const step = (now) => {
      if (lastRef.current == null) lastRef.current = now;
      const dt = (now - lastRef.current) / 1000;
      lastRef.current = now;

      if (playingRef.current) {
        let next = timeRef.current + dt;
        if (next >= duration) {
          if (loop) next = next % duration;
          else { next = duration; playingRef.current = false; setPlaying(false); }
        }
        timeRef.current = next;
        setTime(next);
      }
      rafRef.current = requestAnimationFrame(step);
    };
    rafRef.current = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafRef.current);
  }, [duration, loop]);

  // Hotkeys
  useEffect(() => {
    const onKey = (e) => {
      if (e.code === 'Space') {
        e.preventDefault();
        setPlaying((p) => !p);
      } else if (e.key === 'h' || e.key === 'H') {
        setShowBar((b) => !b);
      } else if (e.key === 'r' || e.key === 'R') {
        timeRef.current = 0;
        lastRef.current = null;
        setTime(0);
        setPlaying(true);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const ctx = useMemo(() => ({ time, duration, playing }), [time, duration, playing]);

  // Determine active scene for the bar
  let activeIdx = 0;
  let activeStart = 0;
  let activeEnd = duration;
  React.Children.forEach(children, (child, i) => {
    if (!child || !child.props) return;
    const { startAt = 0, endAt = duration } = child.props;
    if (time >= startAt && time < endAt) {
      activeIdx = i;
      activeStart = startAt;
      activeEnd = endAt;
    }
  });

  return (
    <StageContext.Provider value={ctx}>
      <div className="stage-root">
        <div className="stage-canvas">{children}</div>
        {showBar && (
          <PlaybackBar
            time={time}
            duration={duration}
            sceneNumber={activeIdx + 1}
            totalScenes={React.Children.count(children)}
            playing={playing}
          />
        )}
      </div>
    </StageContext.Provider>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Scene — visible only within [startAt, endAt). Cross-fades at boundaries.
// ─────────────────────────────────────────────────────────────────────────────
function Scene({ startAt = 0, endAt = 5, fade = 0.4, children, style }) {
  const { time } = useStage();
  const localTime = time - startAt;
  const active = time >= startAt && time < endAt;

  // Cross-fade opacity: fade in across first `fade` seconds, fade out across last `fade` seconds.
  let opacity = 0;
  if (time >= startAt - fade && time < startAt) {
    opacity = (time - (startAt - fade)) / fade;
  } else if (time >= startAt && time < endAt - fade) {
    opacity = 1;
  } else if (time >= endAt - fade && time < endAt) {
    opacity = 1 - ((time - (endAt - fade)) / fade);
  } else {
    opacity = 0;
  }
  opacity = clamp(opacity, 0, 1);

  const ctx = useMemo(() => ({ startAt, endAt, localTime, active }), [startAt, endAt, localTime, active]);

  if (opacity <= 0) return null;

  return (
    <SceneContext.Provider value={ctx}>
      <div className="scene" style={{ opacity, ...style }}>
        {children}
      </div>
    </SceneContext.Provider>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// CountUp — animated number, eases out, NEVER counts down
// ─────────────────────────────────────────────────────────────────────────────
function CountUp({ from = 0, to = 100, duration = 1.5, delay = 0, format, easing = Easing.easeOutCubic }) {
  const t = useTime();
  const local = clamp((t - delay) / duration, 0, 1);
  const eased = easing(local);
  const value = lerp(from, to, eased);
  const formatted = format ? format(value) : String(Math.round(value));
  return <span className="tabular">{formatted}</span>;
}

// ─────────────────────────────────────────────────────────────────────────────
// WipeIn — left-to-right reveal via clip-path
// ─────────────────────────────────────────────────────────────────────────────
function WipeIn({ delay = 0, duration = 0.8, easing = Easing.easeOutQuart, children, style }) {
  const t = useTime();
  const p = clamp((t - delay) / duration, 0, 1);
  const eased = easing(p);
  const inset = (1 - eased) * 100;
  return (
    <span style={{
      display: 'inline-block',
      clipPath: `inset(0 ${inset}% 0 0)`,
      WebkitClipPath: `inset(0 ${inset}% 0 0)`,
      ...style,
    }}>
      {children}
    </span>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// FadeIn — opacity ramp
// ─────────────────────────────────────────────────────────────────────────────
function FadeIn({ delay = 0, duration = 0.4, easing = Easing.easeOutCubic, children, style, as: As = 'div' }) {
  const t = useTime();
  const p = clamp((t - delay) / duration, 0, 1);
  const opacity = easing(p);
  return <As style={{ opacity, ...style }}>{children}</As>;
}

// ─────────────────────────────────────────────────────────────────────────────
// SlideUp — translateY from below + fade
// ─────────────────────────────────────────────────────────────────────────────
function SlideUp({ delay = 0, duration = 0.5, distance = 40, easing = Easing.easeOutCubic, children, style, as: As = 'div' }) {
  const t = useTime();
  const p = clamp((t - delay) / duration, 0, 1);
  const eased = easing(p);
  const ty = (1 - eased) * distance;
  return (
    <As style={{ opacity: eased, transform: `translateY(${ty}px)`, ...style }}>
      {children}
    </As>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// StaggerLetters — wipe-in letter by letter
// ─────────────────────────────────────────────────────────────────────────────
function StaggerLetters({ text, delay = 0, stagger = 0.03, duration = 0.3, style }) {
  const t = useTime();
  return (
    <span style={style}>
      {text.split('').map((ch, i) => {
        const start = delay + i * stagger;
        const p = clamp((t - start) / duration, 0, 1);
        const eased = Easing.easeOutCubic(p);
        return (
          <span key={i} style={{
            display: 'inline-block',
            opacity: eased,
            transform: `translateY(${(1 - eased) * 12}px)`,
            whiteSpace: 'pre',
          }}>{ch}</span>
        );
      })}
    </span>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// TypeIn — type-on letter by letter
// ─────────────────────────────────────────────────────────────────────────────
function TypeIn({ text, delay = 0, perChar = 0.04, style }) {
  const t = useTime();
  const elapsed = Math.max(0, t - delay);
  const chars = Math.floor(elapsed / perChar);
  return <span style={style}>{text.slice(0, chars)}</span>;
}

// ─────────────────────────────────────────────────────────────────────────────
// Playback bar — bottom fixed footer
// ─────────────────────────────────────────────────────────────────────────────
function PlaybackBar({ time, duration, sceneNumber, totalScenes, playing }) {
  const pct = (time / duration) * 100;
  const fmt = (s) => {
    const m = Math.floor(s / 60);
    const sec = Math.floor(s % 60);
    return `${m}:${String(sec).padStart(2, '0')}`;
  };
  return (
    <div className="playback-bar">
      <div className="pb-row">
        <span className="pb-label">SCENE {String(sceneNumber).padStart(2, '0')} / {String(totalScenes).padStart(2, '0')}</span>
        <span className="pb-time">{fmt(time)} / {fmt(duration)}</span>
        <span className="pb-state">{playing ? '▶ PLAYING' : '❚❚ PAUSED'}</span>
        <span className="pb-hint">SPACE · H · R</span>
      </div>
      <div className="pb-track"><div className="pb-fill" style={{ width: `${pct}%` }} /></div>
    </div>
  );
}

// Expose to window so scenes.jsx (separate script tag) can use these.
Object.assign(window, {
  Stage, Scene, CountUp, WipeIn, FadeIn, SlideUp, StaggerLetters, TypeIn,
  Easing, useTime, useStage, useScene,
});
