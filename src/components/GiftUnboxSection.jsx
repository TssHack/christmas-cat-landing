import React, { useState } from 'react';
import { CatBlob, CatBlobDefs, GiftBox } from './CatBlob';
import { playChristmasChime } from '../utils/chime';

const GIFTS = [
  {
    id: 'peace',
    label: 'هدیه اول',
    boxColor: '#ffe2ec',
    ribbonColor: '#d62828',
    bgOpen: '#fff5f8',
    title: 'آرامش و صلح برای ایران',
    text: 'آرزو می‌کنیم زمستان امسال پر از خبرهای خوب، دل‌های آرام و لبخندهای واقعی برای همه هم‌وطنان باشد.',
    catExpr: 'happy',
    catFx: 'hearts',
  },
  {
    id: 'joy',
    label: 'هدیه دوم',
    boxColor: '#e2f8b8',
    ribbonColor: '#239f40',
    bgOpen: '#f5fde8',
    title: 'شادیِ بی‌دلیل و برفِ پاستلی',
    text: 'یک فنجان شکلات داغ، یک آهنگ کریسمسی و کلی لحظه قشنگ کنار آدم‌هایی که دوستشان داری!',
    catExpr: 'excited',
    catFx: 'sparkles',
  },
  {
    id: 'magic',
    label: 'هدیه سوم',
    boxColor: '#f5ecff',
    ribbonColor: '#7c3aed',
    bgOpen: '#faf5ff',
    title: 'سال نو پر از موفقیت',
    text: 'هر چقدر هم مسیر سخت بود، با روحیه «minor setback, ill be ok» سال جدید را پرقدرت شروع کن!',
    catExpr: 'wink',
    catFx: 'blush',
  },
];

export function GiftUnboxSection() {
  const [openedIds, setOpenedIds] = useState([]);
  const [lastGift, setLastGift] = useState(null);

  const handleOpen = (gift) => {
    if (!openedIds.includes(gift.id)) {
      setOpenedIds((prev) => [...prev, gift.id]);
      playChristmasChime();
    }
    setLastGift(gift);
  };

  return (
    <section id="gifts" className="section">
      <div className="container">
        <div className="section-head">
          <span className="section-tag" style={{ background: 'var(--cat-blue)' }}>
            <span className="en-meme">got a gift for you</span>
          </span>
          <h2>گربه بابانوئل برات ۳ تا هدیه آورده!</h2>
          <p>روی هر جعبه کادو کلیک کن تا باز بشه و پیام کریسمسی‌ات رو ببینی</p>
        </div>

        <div className="gift-stage">
          {/* Interactive Santa Cat reacting to opened gifts */}
          <div className="doodle-card" style={{ padding: '14px', textAlign: 'center' }}>
            <div className="en-meme" style={{ fontWeight: 700, fontSize: '1.05rem', marginBottom: 4 }}>
              {openedIds.length === 0
                ? 'got a gift for you'
                : openedIds.length === 3
                ? 'all opened! merry xmas!'
                : 'open the next one!'}
            </div>
            <svg viewBox="0 0 360 320" width="100%" height="230">
              <CatBlobDefs idPrefix="gift-cat" wobble={2.8} />
              <g filter="url(#gift-cat-wobble)">
                <CatBlob
                  color="#b5daff"
                  expr={lastGift ? lastGift.catExpr : 'neutral'}
                  pose={openedIds.length === 3 ? 'raise-flag' : 'idle'}
                  acc="santa-hat"
                  fx={lastGift ? lastGift.catFx : 'none'}
                  x={172}
                  y={212}
                  scale={0.85}
                  idPrefix="gift-cat"
                />
              </g>
            </svg>
            <div style={{ fontSize: '0.82rem', color: 'var(--muted)', fontWeight: 700 }}>
              {openedIds.length} از ۳ هدیه باز شده
            </div>
          </div>

          {/* 3 Clickable Gift Boxes */}
          <div className="gift-boxes-grid">
            {GIFTS.map((gift) => {
              const isOpen = openedIds.includes(gift.id);
              return (
                <button
                  key={gift.id}
                  type="button"
                  className={`gift-box-card ${isOpen ? 'opened boop-anim' : ''}`}
                  style={{ background: isOpen ? gift.bgOpen : '#ffffff' }}
                  onClick={() => handleOpen(gift)}
                >
                  {!isOpen ? (
                    <>
                      <svg viewBox="0 0 140 130" width="108" height="100" className="float-gentle">
                        <CatBlobDefs idPrefix={`gb-${gift.id}`} wobble={2.2} />
                        <g filter={`url(#gb-${gift.id}-wobble)`}>
                          <GiftBox
                            x={70}
                            y={78}
                            scale={0.95}
                            boxColor={gift.boxColor}
                            ribbonColor={gift.ribbonColor}
                          />
                        </g>
                      </svg>
                      <span
                        style={{
                          marginTop: 8,
                          fontWeight: 900,
                          fontSize: '0.95rem',
                          color: 'var(--ink)',
                        }}
                      >
                        {gift.label}
                      </span>
                      <span style={{ fontSize: '0.78rem', color: 'var(--muted)', marginTop: 2 }}>
                        کلیک کن برای باز کردن 🎁
                      </span>
                    </>
                  ) : (
                    <>
                      <div style={{ fontSize: '1.8rem', marginBottom: 8 }}>✨🎄✨</div>
                      <div className="gift-reveal-title">{gift.title}</div>
                      <p className="gift-reveal-text">{gift.text}</p>
                    </>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
