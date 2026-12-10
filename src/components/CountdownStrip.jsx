import React, { useEffect, useState } from 'react';
import { CatBlob, CatBlobDefs } from './CatBlob';

function getTimeLeft() {
  const now = new Date();
  const year = now.getMonth() === 11 && now.getDate() > 25 ? now.getFullYear() + 1 : now.getFullYear();
  const target = new Date(year, 11, 25, 0, 0, 0);
  const diff = target - now;

  if (now.getMonth() === 11 && now.getDate() === 25) {
    return { isToday: true, days: 0, hours: 0, minutes: 0, seconds: 0 };
  }

  const totalSec = Math.max(0, Math.floor(diff / 1000));
  return {
    isToday: false,
    days: Math.floor(totalSec / 86400),
    hours: Math.floor((totalSec % 86400) / 3600),
    minutes: Math.floor((totalSec % 3600) / 60),
    seconds: totalSec % 60,
  };
}

const pad = (n) => String(n).padStart(2, '0');

export function CountdownStrip() {
  const [time, setTime] = useState(getTimeLeft);

  useEffect(() => {
    const id = setInterval(() => setTime(getTimeLeft()), 1000);
    return () => clearInterval(id);
  }, []);

  const units = [
    { label: 'روز', value: pad(time.days), bg: 'var(--cat-blue)' },
    { label: 'ساعت', value: pad(time.hours), bg: 'var(--cat-pink)' },
    { label: 'دقیقه', value: pad(time.minutes), bg: 'var(--cat-lime)' },
    { label: 'ثانیه', value: pad(time.seconds), bg: 'var(--cat-lilac)' },
  ];

  return (
    <section className="countdown-section" aria-label="شمارش معکوس کریسمس">
      <div className="container">
        <div className="countdown-card doodle-card">
          <div className="countdown-left">
            <svg viewBox="0 0 180 150" width="112" height="94" className="countdown-cat" aria-hidden="true">
              <CatBlobDefs idPrefix="cd" wobble={2.2} />
              <g filter="url(#cd-wobble)">
                <CatBlob
                  color="#b5daff"
                  expr="excited"
                  pose="resting"
                  acc="santa-hat"
                  scarf
                  x={92}
                  y={104}
                  scale={0.48}
                  idPrefix="cd"
                />
              </g>
            </svg>
            <div>
              <span className="countdown-pill en-meme">countdown to christmas</span>
              <h3>
                {time.isToday
                  ? 'امروز کریسمسه! سال نو پیشاپیش مبارک 🎉'
                  : 'چقدر تا شب کریسمس مونده؟'}
              </h3>
              <p>تا رسیدن بابانوئلِ پاستلی به ایران، کارت تبریکت رو آماده کن!</p>
            </div>
          </div>

          <div className="countdown-boxes" dir="ltr">
            {units.map((u) => (
              <div key={u.label} className="cd-unit" style={{ background: u.bg }}>
                <span className="cd-num en-meme">{u.value}</span>
                <span className="cd-label">{u.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
