// scenes.jsx — five Swiss-Poster scenes for the Mind the Money 25s teaser.
const { Stage, Scene, CountUp, WipeIn, FadeIn, SlideUp, StaggerLetters, TypeIn, Easing } = window;

// ─────────────────────────────────────────────────────────────────────────────
// Scene 01 — Title (0–5s)
// ─────────────────────────────────────────────────────────────────────────────
function SceneTitle() {
  return (
    <div className="scene-inner" style={{ background: '#000000', color: '#FFFFFF' }}>
      <div className="frame">
        <div className="title-stack">
          <FadeIn delay={1.0} duration={0.5} style={{ color: '#FF0000' }}>
            <span className="kicker">Q1 2026 · LEGAL TECH FUNDING</span>
          </FadeIn>
          <div className="hero-display">
            <div className="display-line">
              <WipeIn delay={0.0} duration={0.8}>MIND THE</WipeIn>
            </div>
            <div className="display-line">
              <WipeIn delay={0.35} duration={0.8}>MONEY</WipeIn>
            </div>
          </div>
          <FadeIn delay={1.6} duration={0.5}>
            <span className="kicker-sub">A TEASER · 25 SECONDS</span>
          </FadeIn>
        </div>
        <div className="corner-mark tl">№ 01 / 05</div>
        <div className="corner-mark br">MTM · 2026</div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Scene 02 — Headline number (5–10s)
// ─────────────────────────────────────────────────────────────────────────────
function SceneHeadline() {
  return (
    <div className="scene-inner" style={{ background: '#0057B8', color: '#FFFFFF' }}>
      <div className="frame">
        <div className="centered-stack">
          <FadeIn delay={0.0} duration={0.4}>
            <span className="kicker">TOTAL RAISED</span>
          </FadeIn>
          <div className="hero-num">
            <CountUp
              from={0}
              to={2.34}
              delay={0.2}
              duration={1.5}
              format={(v) => `$${v.toFixed(2)}B`}
            />
          </div>
          <SlideUp delay={1.8} duration={0.6} distance={36}>
            <span className="subline">RAISED · 103 DEALS · Q1 2026</span>
          </SlideUp>
        </div>
        <div className="corner-mark tl" style={{ color: '#FFCC00' }}>№ 02 / 05</div>
        <div className="corner-mark br">MTM · 2026</div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Scene 03 — Concentration (10–15s)
// ─────────────────────────────────────────────────────────────────────────────
function SceneConcentration() {
  return (
    <div className="scene-inner" style={{ background: '#FFFFFF', color: '#000000' }}>
      <div className="frame">
        <div className="centered-stack">
          <FadeIn delay={0.0} duration={0.4} style={{ color: '#FF0000' }}>
            <span className="kicker">THE CONCENTRATION</span>
          </FadeIn>
          <div className="hero-num" style={{ color: '#FF0000' }}>
            <CountUp from={0} to={63} delay={0.2} duration={1.5} format={(v) => `${Math.round(v)}%`} />
          </div>
          <FadeIn delay={1.8} duration={0.5}>
            <p className="caption-body">Three companies took 63 cents of every dollar.</p>
          </FadeIn>
          <div className="company-row">
            <FadeIn delay={2.2} duration={0.35}><span className="company">RELATIVITY</span></FadeIn>
            <span className="dot">·</span>
            <FadeIn delay={2.35} duration={0.35}><span className="company">LEGORA</span></FadeIn>
            <span className="dot">·</span>
            <FadeIn delay={2.50} duration={0.35}><span className="company">HARVEY</span></FadeIn>
          </div>
        </div>
        <div className="corner-mark tl" style={{ color: '#FF0000' }}>№ 03 / 05</div>
        <div className="corner-mark br" style={{ color: '#000000' }}>MTM · 2026</div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Scene 04 — The gap (15–20s)
// ─────────────────────────────────────────────────────────────────────────────
function SceneGap() {
  return (
    <div className="scene-inner" style={{ background: '#000000', color: '#FFFFFF' }}>
      <div className="frame">
        <div className="centered-stack">
          <FadeIn delay={0.0} duration={0.4} style={{ color: '#FFCC00' }}>
            <span className="kicker">THE GAP</span>
          </FadeIn>
          <div className="hero-num" style={{
            color: '#FFCC00',
            WebkitTextStroke: '2px #000000',
          }}>
            <CountUp from={0} to={979} delay={0.2} duration={1.5} format={(v) => String(Math.round(v))} />
          </div>
          <div style={{ color: '#FFCC00', marginTop: '0.4em' }}>
            <StaggerLetters text="SEED COMPANIES STALLED" delay={1.6} stagger={0.025} duration={0.3}
              style={{ fontWeight: 900, fontSize: '18px', letterSpacing: '0.4em' }} />
          </div>
          <FadeIn delay={2.4} duration={0.5} style={{ marginTop: '0.6em' }}>
            <p className="caption-body" style={{ color: '#FFFFFF', fontWeight: 300 }}>
              Raised seed 2023&ndash;2025. None raised again.
            </p>
          </FadeIn>
        </div>
        <div className="corner-mark tl" style={{ color: '#FFCC00' }}>№ 04 / 05</div>
        <div className="corner-mark br">MTM · 2026</div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Scene 05 — CTA (20–25s)
// ─────────────────────────────────────────────────────────────────────────────
function SceneCTA() {
  return (
    <div className="scene-inner" style={{ background: '#FF0000', color: '#FFFFFF' }}>
      <div className="frame">
        <FadeIn delay={0.0} duration={0.4}>
          <span className="kicker" style={{ color: '#000000' }}>THE TAKEAWAY</span>
        </FadeIn>
        <div className="cta-statement">
          <div><WipeIn delay={0.2} duration={0.7}>The category</WipeIn></div>
          <div><WipeIn delay={0.6} duration={0.7}>just split</WipeIn></div>
          <div><WipeIn delay={1.0} duration={0.7}>in two.</WipeIn></div>
        </div>
        <SlideUp delay={1.8} duration={0.6} distance={120} style={{ position: 'absolute', left: 0, right: 0, bottom: 0 }}>
          <div className="cta-band">
            <div className="cta-url">
              <TypeIn text="mindthemoney.kenpriore.ai" delay={2.5} perChar={0.04} />
              <span className="cursor" />
            </div>
            <div className="cta-byline">KEN PRIORE · KENPRIORE.AI</div>
          </div>
        </SlideUp>
        <div className="corner-mark tl" style={{ color: '#000000' }}>№ 05 / 05</div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// App — composes the timeline
// ─────────────────────────────────────────────────────────────────────────────
function App() {
  return (
    <Stage duration={25} loop={true} fps={60}>
      <Scene startAt={0}  endAt={5}  fade={0.4}><SceneTitle /></Scene>
      <Scene startAt={5}  endAt={10} fade={0.4}><SceneHeadline /></Scene>
      <Scene startAt={10} endAt={15} fade={0.4}><SceneConcentration /></Scene>
      <Scene startAt={15} endAt={20} fade={0.4}><SceneGap /></Scene>
      <Scene startAt={20} endAt={25} fade={0.4}><SceneCTA /></Scene>
    </Stage>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
