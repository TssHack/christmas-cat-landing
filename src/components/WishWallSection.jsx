import React, { useEffect, useState } from 'react';
import { CatBlob, CatBlobDefs } from './CatBlob';

const STORAGE_KEY = 'pastel_xmas_wishes_v1';

const INITIAL_WISHES = [
  {
    id: 'w1',
    name: 'سارا از تهران',
    text: 'کریسمس مبارک! آرزو می‌کنم امسال برف واقعی بباره و دل همه هم‌وطنامون شاد باشه ❄️🇮🇷',
    color: '#ffe2ec',
    expr: 'happy',
    acc: 'pink-bow',
    likes: 14,
  },
  {
    id: 'w2',
    name: 'امیر از اصفهان',
    text: 'merry christmas everyone! ایشالا سال نو میلادی پر از صلح، سلامتی و کادوهای خفن باشه 🎁',
    color: '#b5daff',
    expr: 'excited',
    acc: 'santa-hat',
    likes: 21,
  },
  {
    id: 'w3',
    name: 'نیلوفر از شیراز',
    text: 'هر چقدر هم سال سختی بود، minor setback, ill be ok! سال جدید رو با انرژی شروع می‌کنیم ✨',
    color: '#e2f8b8',
    expr: 'wink',
    acc: 'santa-hat',
    likes: 18,
  },
  {
    id: 'w4',
    name: 'آرش از تبریز',
    text: 'سلامتی برای همه خانواده‌ها و یک زمستون گرم و پر از عشق کنار عزیزانتون 🎄❤️',
    color: '#f5ecff',
    expr: 'neutral',
    acc: 'purple-bow',
    likes: 11,
  },
];

const AVATAR_COLORS = ['#b5daff', '#ffe2ec', '#e2f8b8', '#f5ecff', '#fff3b8'];

export function WishWallSection() {
  const [wishes, setWishes] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) return JSON.parse(saved);
    } catch {
      // ignore storage errors
    }
    return INITIAL_WISHES;
  });

  const [name, setName] = useState('');
  const [text, setText] = useState('');
  const [color, setColor] = useState('#b5daff');
  const [likedIds, setLikedIds] = useState([]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(wishes));
    } catch {
      // ignore
    }
  }, [wishes]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    const newWish = {
      id: `w-${Date.now()}`,
      name: name.trim() || 'دوست پاستلی از ایران',
      text: text.trim(),
      color,
      expr: 'happy',
      acc: color === '#ffe2ec' ? 'pink-bow' : 'santa-hat',
      likes: 1,
    };
    setWishes((prev) => [newWish, ...prev]);
    setName('');
    setText('');
  };

  const toggleLike = (id) => {
    const already = likedIds.includes(id);
    setLikedIds((prev) => (already ? prev.filter((x) => x !== id) : [...prev, id]));
    setWishes((prev) =>
      prev.map((w) => (w.id === id ? { ...w, likes: w.likes + (already ? -1 : 1) } : w))
    );
  };

  return (
    <section id="wishes" className="section">
      <div className="container">
        <div className="section-head">
          <span className="section-tag" style={{ background: 'var(--cat-lilac)' }}>
            دیوار آرزوهای کریسمسی
          </span>
          <h2>آرزوی کریسمسی خودت رو روی دیوار بچسبون!</h2>
          <p>یک پیام کوتاه و صمیمی برای ایران و دوستانت بنویس تا با گربه پاستلی ثبت بشه</p>
        </div>

        <div className="wish-layout">
          {/* Add Wish Form */}
          <form className="doodle-card wish-form" onSubmit={handleSubmit}>
            <h3 style={{ fontSize: '1.05rem', fontWeight: 900, marginBottom: 4 }}>
              ✍️ ثبت آرزوی جدید
            </h3>
            <p style={{ fontSize: '0.82rem', color: 'var(--muted)', marginBottom: 12 }}>
              رنگ گربه‌ات رو انتخاب کن و پیامت رو بنویس
            </p>

            <div style={{ marginBottom: 12 }}>
              <label className="field-label" htmlFor="wishName">
                نام و شهر (اختیاری)
              </label>
              <input
                id="wishName"
                type="text"
                className="doodle-input"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="مثلاً: مریم از رشت"
                maxLength={40}
              />
            </div>

            <div style={{ marginBottom: 12 }}>
              <label className="field-label" htmlFor="wishText">
                پیام تبریک یا آرزوی تو
              </label>
              <textarea
                id="wishText"
                rows={3}
                className="doodle-input"
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="کریسمس مبارک! آرزو می‌کنم..."
                maxLength={180}
                required
              />
            </div>

            <div style={{ marginBottom: 16 }}>
              <span className="field-label">رنگ یادداشت و گربه</span>
              <div className="swatch-row">
                {AVATAR_COLORS.map((hex) => (
                  <button
                    key={hex}
                    type="button"
                    className={`swatch-dot ${color === hex ? 'active' : ''}`}
                    style={{ background: hex }}
                    onClick={() => setColor(hex)}
                    aria-label={`انتخاب رنگ ${hex}`}
                  />
                ))}
              </div>
            </div>

            <button type="submit" className="doodle-btn lime" style={{ width: '100%' }}>
              📌 چسباندن به دیوار آرزوها
            </button>
          </form>

          {/* Wishes Grid */}
          <div className="wish-grid">
            {wishes.map((w, idx) => {
              const isLiked = likedIds.includes(w.id);
              return (
                <article
                  key={w.id}
                  className="doodle-card doodle-card-hover wish-note"
                  style={{ background: '#ffffff' }}
                >
                  <div className="wish-note-top" style={{ background: w.color }}>
                    <div className="wish-avatar">
                      <svg viewBox="0 0 180 160" width="54" height="48">
                        <CatBlobDefs idPrefix={`wa-${idx}`} wobble={1.8} />
                        <g filter={`url(#wa-${idx}-wobble)`}>
                          <CatBlob
                            color={w.color}
                            expr={w.expr}
                            pose="resting"
                            acc={w.acc}
                            x={92}
                            y={114}
                            scale={0.44}
                            idPrefix={`wa-${idx}`}
                          />
                        </g>
                      </svg>
                    </div>
                    <span className="wish-author">{w.name}</span>
                  </div>

                  <p className="wish-body">{w.text}</p>

                  <div className="wish-footer">
                    <button
                      type="button"
                      className={`wish-like-btn ${isLiked ? 'liked' : ''}`}
                      onClick={() => toggleLike(w.id)}
                    >
                      {isLiked ? '❤️' : '🤍'} <span>{w.likes}</span>
                    </button>
                    <span className="en-meme" style={{ fontSize: '0.74rem', color: 'var(--muted)' }}>
                      merry xmas
                    </span>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
