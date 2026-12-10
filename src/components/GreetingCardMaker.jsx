import React, { useRef, useState } from 'react';
import { CatBlob, CatBlobDefs, ChristmasTree, GrayAnnotation } from './CatBlob';

const PASTEL_COLORS = [
  { name: 'آبی پاستلی', hex: '#b5daff' },
  { name: 'صورتی پاستلی', hex: '#ffe2ec' },
  { name: 'سبز پاستلی', hex: '#e2f8b8' },
  { name: 'یاسی روشن', hex: '#f5ecff' },
  { name: 'زرد کره‌ای', hex: '#fff3b8' },
];

const CARD_TEMPLATES = [
  { id: 'iran-santa', label: 'بابانوئل + پرچم ایران', pose: 'raise-flag', acc: 'santa-hat', expr: 'excited' },
  { id: 'gift-bow', label: 'پاپیون صورتی + هدیه', pose: 'holding-gift', acc: 'pink-bow', expr: 'happy' },
  { id: 'santa-chill', label: 'بابانوئل خونسرد', pose: 'idle', acc: 'santa-hat', expr: 'neutral' },
  { id: 'thumbs-ok', label: 'شست بالا (اوکیه 👍)', pose: 'thumbs', acc: 'santa-hat', expr: 'wink' },
];

const QUICK_WISHES = [
  'کریسمس مبارک، دلت همیشه شاد!',
  'merry christmas from iran!',
  'got a christmas gift for you',
  'سال نو میلادی پر از برکت و لبخند',
];

export function GreetingCardMaker() {
  const svgRef = useRef(null);
  const [recipient, setRecipient] = useState('دوست عزیزم');
  const [message, setMessage] = useState('کریسمس مبارک، دلت همیشه شاد!');
  const [catColor, setCatColor] = useState('#b5daff');
  const [templateId, setTemplateId] = useState('iran-santa');
  const [duoMode, setDuoMode] = useState(false);
  const [showTree, setShowTree] = useState(true);
  const [showScarf, setShowScarf] = useState(false);
  const [showIranBadge, setShowIranBadge] = useState(true);
  const [copied, setCopied] = useState(false);

  const activeTemplate = CARD_TEMPLATES.find((t) => t.id === templateId) || CARD_TEMPLATES[0];

  const handleDownloadPng = () => {
    const svgEl = svgRef.current;
    if (!svgEl) return;
    const serializer = new XMLSerializer();
    const svgStr = serializer.serializeToString(svgEl);
    const blob = new Blob([svgStr], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);

    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = 1080;
      canvas.height = 1080;
      const ctx = canvas.getContext('2d');
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, 1080, 1080);
      ctx.drawImage(img, 0, 0, 1080, 1080);
      URL.revokeObjectURL(url);

      const link = document.createElement('a');
      link.download = `christmas-card-${recipient.trim() || 'iran'}.png`;
      link.href = canvas.toDataURL('image/png');
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    };
    img.src = url;
  };

  const handleDownloadSvg = () => {
    const svgEl = svgRef.current;
    if (!svgEl) return;
    const serializer = new XMLSerializer();
    const svgStr = serializer.serializeToString(svgEl);
    const blob = new Blob([svgStr], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.download = `christmas-card-${recipient.trim() || 'iran'}.svg`;
    link.href = url;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleCopyText = async () => {
    const fullText = `${message}\nتقدیم به ${recipient || 'تو'} 🎄🇮🇷\nMerry Christmas from Iran!`;
    try {
      await navigator.clipboard.writeText(fullText);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore clipboard errors
    }
  };

  return (
    <section id="card-maker" className="section section-alt">
      <div className="container">
        <div className="section-head">
          <span className="section-tag" style={{ background: 'var(--cat-lime)' }}>
            کارت‌ساز اختصاصی ۱:۱
          </span>
          <h2>کارت تبریک کریسمس خودت رو بساز و دانلود کن</h2>
          <p>
            حالت تک‌نفره یا دونفره، درخت کریسمس پاستلی، شال‌گردن سه‌رنگ ایران و خروجی باکیفیت PNG / SVG
          </p>
        </div>

        <div className="maker-grid">
          {/* Live 1:1 SVG Greeting Card */}
          <div className="maker-preview-col">
            <div className="maker-preview">
              <svg
                ref={svgRef}
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 600 600"
                width="100%"
                height="100%"
              >
                <CatBlobDefs idPrefix="maker" wobble={2.7} />
                <rect width="600" height="600" fill="#ffffff" />

                {/* Subtle pastel snow dots inside card */}
                <g opacity="0.6">
                  <circle cx="62" cy="86" r="6" fill="#b5daff" />
                  <circle cx="536" cy="96" r="7" fill="#ffe2ec" />
                  <circle cx="90" cy="212" r="5" fill="#e2f8b8" />
                  <circle cx="520" cy="236" r="6" fill="#b5daff" />
                  <circle cx="72" cy="492" r="7" fill="#ffe2ec" />
                  <circle cx="528" cy="508" r="6" fill="#e2f8b8" />
                </g>

                {/* Top Main Message */}
                <text
                  x="300"
                  y="82"
                  textAnchor="middle"
                  fontFamily="Vazirmatn, Fredoka, Calibri, sans-serif"
                  fontSize="27"
                  fontWeight="800"
                  fill="#111111"
                >
                  {message || 'کریسمس مبارک!'}
                </text>

                {/* Recipient Gray Annotation */}
                {recipient.trim() && (
                  <GrayAnnotation
                    text={`تقدیم به ${recipient.trim()}`}
                    x={436}
                    y={152}
                    rotate={6}
                    arrowDir="left"
                  />
                )}

                {/* Scene Artwork */}
                <g filter="url(#maker-wobble)">
                  {showTree && <ChristmasTree x={106} y={388} scale={0.92} />}

                  {duoMode ? (
                    <>
                      <CatBlob
                        color={catColor}
                        expr={activeTemplate.expr}
                        pose={activeTemplate.pose}
                        acc={activeTemplate.acc}
                        scarf={showScarf}
                        fx="sparkles"
                        x={248}
                        y={386}
                        scale={0.84}
                        idPrefix="maker"
                      />
                      <CatBlob
                        color={catColor === '#ffe2ec' ? '#b5daff' : '#ffe2ec'}
                        expr="happy"
                        pose="holding-gift"
                        acc="pink-bow"
                        fx="blush"
                        x={448}
                        y={396}
                        scale={0.78}
                        idPrefix="maker"
                      />
                    </>
                  ) : (
                    <CatBlob
                      color={catColor}
                      expr={activeTemplate.expr}
                      pose={activeTemplate.pose}
                      acc={activeTemplate.acc}
                      scarf={showScarf}
                      fx="sparkles"
                      x={showTree ? 336 : activeTemplate.pose === 'raise-flag' ? 270 : 300}
                      y={380}
                      scale={0.98}
                      idPrefix="maker"
                    />
                  )}
                </g>

                {/* Optional Mini Iran Flag Festive Ribbon Footer inside Card */}
                {showIranBadge && (
                  <g transform="translate(300, 550)">
                    <rect
                      x="-122"
                      y="-21"
                      width="244"
                      height="38"
                      rx="14"
                      fill="#fafbfc"
                      stroke="#111111"
                      strokeWidth="3.5"
                    />
                    <g transform="translate(-100, -10)">
                      <rect x="0" y="0" width="26" height="5.5" fill="#239f40" />
                      <rect x="0" y="5.5" width="26" height="5.5" fill="#ffffff" />
                      <rect x="0" y="11" width="26" height="5.5" fill="#da0000" />
                      <circle cx="13" cy="8.25" r="2.2" fill="#e6a800" />
                      <rect
                        x="0"
                        y="0"
                        width="26"
                        height="16.5"
                        rx="2"
                        fill="none"
                        stroke="#111"
                        strokeWidth="2"
                      />
                    </g>
                    <text
                      x="18"
                      y="3"
                      textAnchor="middle"
                      fontFamily="Fredoka, Vazirmatn, sans-serif"
                      fontSize="16"
                      fontWeight="700"
                      fill="#111111"
                    >
                      Merry Christmas • Iran
                    </text>
                  </g>
                )}
              </svg>
            </div>
          </div>

          {/* Controls */}
          <div className="doodle-card maker-controls">
            <div>
              <label className="field-label" htmlFor="recipientInput">
                ۱. نام گیرنده (برچسب خاکستری با فلش)
              </label>
              <input
                id="recipientInput"
                type="text"
                className="doodle-input"
                value={recipient}
                onChange={(e) => setRecipient(e.target.value)}
                placeholder="مثلاً: سارا، مامان، رفیق جان..."
              />
            </div>

            <div>
              <label className="field-label" htmlFor="wishInput">
                ۲. متن تبریک بالای کارت
              </label>
              <input
                id="wishInput"
                type="text"
                className="doodle-input"
                dir="auto"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="پیام تبریک خودت رو بنویس..."
              />
              <div className="option-row" style={{ marginTop: 8 }}>
                {QUICK_WISHES.map((w) => (
                  <button
                    key={w}
                    type="button"
                    className={`option-chip ${message === w ? 'active' : ''}`}
                    onClick={() => setMessage(w)}
                  >
                    {w}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <span className="field-label">۳. ژست و اکسسوری کاراکتر اصلی</span>
              <div className="option-row">
                {CARD_TEMPLATES.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    className={`option-chip ${templateId === t.id ? 'active' : ''}`}
                    onClick={() => setTemplateId(t.id)}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <span className="field-label">۴. رنگ پاستلی گربه</span>
              <div className="swatch-row">
                {PASTEL_COLORS.map((c) => (
                  <button
                    key={c.hex}
                    type="button"
                    title={c.name}
                    className={`swatch-dot ${catColor === c.hex ? 'active' : ''}`}
                    style={{ background: c.hex }}
                    onClick={() => setCatColor(c.hex)}
                  />
                ))}
              </div>
            </div>

            {/* Extra Toggles Grid */}
            <div className="maker-toggles">
              <label className="mini-toggle">
                <input
                  type="checkbox"
                  checked={duoMode}
                  onChange={(e) => setDuoMode(e.target.checked)}
                />
                <span>حالت دونفره (۲ گربه)</span>
              </label>
              <label className="mini-toggle">
                <input
                  type="checkbox"
                  checked={showTree}
                  onChange={(e) => setShowTree(e.target.checked)}
                />
                <span>درخت کریسمس پاستلی</span>
              </label>
              <label className="mini-toggle">
                <input
                  type="checkbox"
                  checked={showScarf}
                  onChange={(e) => setShowScarf(e.target.checked)}
                />
                <span>شال‌گردن سه‌رنگ ایران</span>
              </label>
              <label className="mini-toggle">
                <input
                  type="checkbox"
                  checked={showIranBadge}
                  onChange={(e) => setShowIranBadge(e.target.checked)}
                />
                <span>نشان پرچم ایران پایین</span>
              </label>
            </div>

            {/* Export Actions */}
            <div className="maker-actions">
              <button type="button" className="doodle-btn blue" onClick={handleDownloadPng}>
                🖼️ ذخیره PNG (1080×1080)
              </button>
              <button type="button" className="doodle-btn lime" onClick={handleDownloadSvg}>
                ⬇️ دانلود SVG
              </button>
              <button type="button" className="doodle-btn pink" onClick={handleCopyText}>
                {copied ? '✅ متن کپی شد!' : '📋 کپی متن تبریک'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
