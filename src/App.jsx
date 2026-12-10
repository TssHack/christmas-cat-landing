import React, { useEffect, useState } from 'react';
import {
  CatBlob,
  CatBlobDefs,
  ChristmasTree,
  FairyLights,
  GrayAnnotation,
} from './components/CatBlob';
import { SnowCanvas } from './components/SnowCanvas';
import { CountdownStrip } from './components/CountdownStrip';
import { ComicStripSection } from './components/ComicStripSection';
import { GiftUnboxSection } from './components/GiftUnboxSection';
import { GreetingCardMaker } from './components/GreetingCardMaker';
import { WishWallSection } from './components/WishWallSection';
import { playChristmasChime } from './utils/chime';

const HERO_MOODS = [
  {
    en: 'merry christmas from iran!',
    fa: 'کریسمس مبارک از قلب ایران 🎄',
    blueExpr: 'excited',
    pinkExpr: 'happy',
  },
  {
    en: 'got a gift for you',
    fa: 'برات یه هدیه پاستلی آوردیم 🎁',
    blueExpr: 'neutral',
    pinkExpr: 'wink',
  },
  {
    en: 'this image only finds real iranians',
    fa: 'این صفحه فقط به ایرانی‌های واقعی می‌رسه ✨',
    blueExpr: 'happy',
    pinkExpr: 'excited',
  },
  {
    en: 'stay warm & happy this winter',
    fa: 'زمستونت گرم و دلت همیشه آروم ❤️',
    blueExpr: 'wink',
    pinkExpr: 'happy',
  },
];

export default function App() {
  const [snowOn, setSnowOn] = useState(true);
  const [moodIdx, setMoodIdx] = useState(0);
  const [booping, setBooping] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [showTopBtn, setShowTopBtn] = useState(false);

  const mood = HERO_MOODS[moodIdx];

  useEffect(() => {
    const onScroll = () => setShowTopBtn(window.scrollY > 420);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleHeroBoop = () => {
    setMoodIdx((prev) => (prev + 1) % HERO_MOODS.length);
    setBooping(true);
    playChristmasChime();
    setTimeout(() => setBooping(false), 450);
  };

  const navItems = [
    { href: '#comics', label: 'کمیک‌ها' },
    { href: '#gifts', label: 'هدیه‌ها' },
    { href: '#card-maker', label: 'کارت‌ساز' },
    { href: '#wishes', label: 'دیوار آرزوها' },
  ];

  return (
    <>
      <SnowCanvas enabled={snowOn} />

      {/* Top Navigation */}
      <header className="navbar">
        <div className="navbar-inner">
          <a href="#top" className="nav-brand" onClick={() => setMenuOpen(false)}>
            <div className="nav-brand-logo" aria-hidden="true">
              <svg viewBox="0 0 44 44" width="30" height="30">
                <path
                  d="M9 35 C7 24 9 16 12 10 L18 15 Q22 13 26 15 L32 10 C35 16 37 24 35 35 Z"
                  fill="#b5daff"
                  stroke="#111"
                  strokeWidth="3.5"
                  strokeLinejoin="round"
                />
                <path
                  d="M10 13 C12 3 22 2 27 9 Z"
                  fill="#d62828"
                  stroke="#111"
                  strokeWidth="2.8"
                  strokeLinejoin="round"
                />
                <circle cx="17" cy="23" r="2" fill="#111" />
                <circle cx="27" cy="23" r="2" fill="#111" />
                <path
                  d="M19.5 25 Q21 27.5 22 25 Q23 27.5 24.5 25"
                  fill="none"
                  stroke="#111"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
              </svg>
            </div>
            <div>
              <div className="nav-brand-title">کریسمسِ پاستلی</div>
              <div className="nav-brand-sub en-meme">pastel xmas • iran</div>
            </div>
          </a>

          <nav className="nav-links desktop-only" aria-label="منوی اصلی">
            {navItems.map((item) => (
              <a key={item.href} href={item.href} className="nav-pill">
                {item.label}
              </a>
            ))}
          </nav>

          <div className="nav-controls">
            <button
              type="button"
              className={`icon-btn ${snowOn ? 'active' : ''}`}
              onClick={() => setSnowOn((s) => !s)}
              aria-label="تغییر وضعیت بارش برف"
            >
              ❄️ <span className="hide-xs">{snowOn ? 'برف روشن' : 'برف خاموش'}</span>
            </button>
            <button
              type="button"
              className="icon-btn"
              onClick={playChristmasChime}
              aria-label="پخش ملودی کریسمس"
            >
              🔔 <span className="hide-xs">زنگ کریسمس</span>
            </button>
            <button
              type="button"
              className="icon-btn mobile-menu-btn"
              onClick={() => setMenuOpen((o) => !o)}
              aria-expanded={menuOpen}
              aria-label="باز کردن منو"
            >
              {menuOpen ? '✕' : '☰'}
            </button>
          </div>
        </div>

        {/* Mobile Drawer Menu */}
        {menuOpen && (
          <nav className="mobile-drawer" aria-label="منوی موبایل">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="mobile-drawer-link"
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </a>
            ))}
          </nav>
        )}
      </header>

      {/* Festive Fairy Lights Garland */}
      <FairyLights />

      {/* Main Content */}
      <main id="top">
        {/* Hero Section */}
        <section className="hero">
          <div className="container">
            <div className="hero-grid">
              {/* Hero Copy */}
              <div>
                <div className="hero-badge">
                  <span className="iran-mini-flag" aria-hidden="true">
                    <span style={{ background: '#239f40' }} />
                    <span style={{ background: '#ffffff', display: 'grid', placeItems: 'center' }}>
                      <i
                        style={{
                          width: 4,
                          height: 4,
                          borderRadius: '50%',
                          background: '#e6a800',
                          display: 'block',
                        }}
                      />
                    </span>
                    <span style={{ background: '#da0000' }} />
                  </span>
                  <span>ویژه تبریک کریسمس و سال نو میلادی</span>
                </div>

                <h1 className="hero-title">
                  کریسمس <span className="highlight-blue">مبارک</span> با حال‌وهوای{' '}
                  <span className="highlight-pink">پاستلی</span> از ایران!
                </h1>

                <p className="hero-desc">
                  با گربه‌های تپلِ دورخط‌ضخیم و پرچم ایران، شادیِ کریسمس و سال نو را به
                  دوستانت تبریک بگو؛ هدیه‌ها را باز کن، آرزویت را روی دیوار بچسبان و کارت
                  تبریک اختصاصی خودت را بساز.
                </p>

                <div className="hero-actions">
                  <a href="#card-maker" className="doodle-btn blue">
                    🎨 ساخت کارت تبریک اختصاصی
                  </a>
                  <a href="#gifts" className="doodle-btn pink">
                    🎁 باز کردن هدیه‌ها
                  </a>
                </div>

                <div className="hero-hint">
                  💡 روی گربه‌ها کلیک کن تا واکنش نشون بدن و آهنگ «جینگل بلز» پخش بشه!
                </div>
              </div>

              {/* Hero Illustration Stage */}
              <div
                className="hero-stage"
                onClick={handleHeroBoop}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleHeroBoop();
                  }
                }}
                aria-label="کلیک برای تعامل با گربه‌های کریسمسی"
              >
                <div className="hero-stage-caption en-meme">{mood.en}</div>
                <div className="hero-stage-sub">{mood.fa}</div>

                <svg
                  viewBox="0 0 640 440"
                  width="100%"
                  height="auto"
                  className={booping ? 'boop-anim' : ''}
                >
                  <CatBlobDefs idPrefix="hero" wobble={2.9} />
                  <rect width="640" height="440" fill="#ffffff" />

                  {/* Gray hand-drawn annotations (signature style from image 1) */}
                  <GrayAnnotation text="پرچم بالاست!" x={392} y={58} rotate={-6} arrowDir="left" />
                  <GrayAnnotation text="هدیه برای تو" x={538} y={136} rotate={7} arrowDir="left" />

                  <g filter="url(#hero-wobble)">
                    {/* Pastel Christmas Tree on far left */}
                    <ChristmasTree x={84} y={292} scale={0.95} />

                    {/* Main Blue Cat-Blob with Santa Hat + Raising Iran Flag + Scarf */}
                    <CatBlob
                      color="#b5daff"
                      expr={mood.blueExpr}
                      pose="raise-flag"
                      acc="santa-hat"
                      scarf
                      fx="sparkles"
                      x={236}
                      y={292}
                      scale={0.96}
                      idPrefix="hero"
                    />

                    {/* Pink Cat-Blob with Lineless Bow + Holding Christmas Gift */}
                    <CatBlob
                      color="#ffe2ec"
                      expr={mood.pinkExpr}
                      pose="holding-gift"
                      acc="pink-bow"
                      fx="blush"
                      x={482}
                      y={310}
                      scale={0.84}
                      idPrefix="hero"
                    />
                  </g>
                </svg>
              </div>
            </div>
          </div>
        </section>

        {/* Live Countdown Strip */}
        <CountdownStrip />

        {/* 1:1 Comic Strip Section */}
        <ComicStripSection />

        {/* Interactive Gift Unboxing Section */}
        <GiftUnboxSection />

        {/* Interactive Christmas Greeting Card Builder */}
        <GreetingCardMaker />

        {/* Interactive Wish Wall */}
        <WishWallSection />
      </main>

      {/* Festive Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-cats">
            <svg viewBox="0 0 560 175" width="100%" style={{ maxWidth: 390, height: 'auto' }} aria-hidden="true">
              <CatBlobDefs idPrefix="foot" wobble={2.4} />
              <g filter="url(#foot-wobble)">
                <CatBlob
                  color="#b5daff"
                  expr="excited"
                  pose="raise-flag"
                  acc="santa-hat"
                  scarf
                  x={125}
                  y={114}
                  scale={0.48}
                  idPrefix="foot"
                />
                <CatBlob
                  color="#ffe2ec"
                  expr="happy"
                  pose="holding-gift"
                  acc="pink-bow"
                  x={265}
                  y={118}
                  scale={0.46}
                  idPrefix="foot"
                />
                <CatBlob
                  color="#e2f8b8"
                  expr="wink"
                  pose="resting"
                  acc="santa-hat"
                  x={385}
                  y={118}
                  scale={0.46}
                  idPrefix="foot"
                />
                <CatBlob
                  color="#f5ecff"
                  expr="neutral"
                  pose="thumbs"
                  acc="purple-bow"
                  x={485}
                  y={118}
                  scale={0.44}
                  idPrefix="foot"
                />
              </g>
            </svg>
          </div>
          <p className="footer-note">
            کریسمس مبارک و سال نو میلادی سرشار از صلح، سلامتی و لبخند — با عشق از ایران 🇮🇷🎄
          </p>
          <div className="designer-badge">
            <span>طراحی و توسعه توسط</span>
            <strong>احسان فضلی</strong>
            <span className="designer-sep">•</span>
            <span className="en-meme">Designed by Ehsan Fazli</span>
          </div>
          <p className="footer-sub en-meme">
            built with react • pastel cat-blob doodle theme
          </p>
        </div>
      </footer>

      {/* Back to Top Floating Button */}
      {showTopBtn && (
        <button
          type="button"
          className="back-to-top doodle-btn blue"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="بازگشت به بالای صفحه"
        >
          ⬆️ بالا
        </button>
      )}
    </>
  );
}
