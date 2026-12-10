import React from 'react';
import { CatBlob, CatBlobDefs, GrayAnnotation } from './CatBlob';

export function ComicStripSection() {
  return (
    <section id="comics" className="section section-alt">
      <div className="container">
        <div className="section-head">
          <span className="section-tag" style={{ background: 'var(--cat-pink)' }}>
            کمیک‌های ۱:۱ کریسمسی
          </span>
          <h2>لحظه‌های پاستلی کریسمس با چاشنی ایران</h2>
          <p>
            سه‌گانه کارت‌های کمیک با همان کادر مربعی، دورخط ضخیم و تضاد کیوت و بامزه
          </p>
        </div>

        <div className="comic-grid">
          {/* Panel 1: Iran Flag + Santa Hat */}
          <article className="doodle-card doodle-card-hover comic-card">
            <div className="comic-panel">
              <svg viewBox="0 0 500 500" width="100%" height="100%">
                <CatBlobDefs idPrefix="c1" wobble={2.8} />
                <rect width="500" height="500" fill="#ffffff" />
                <text
                  x="250"
                  y="74"
                  textAnchor="middle"
                  fontFamily="Fredoka, Calibri, sans-serif"
                  fontSize="24"
                  fontWeight="700"
                  fill="#000000"
                >
                  this image only finds real iranians
                </text>
                <text
                  x="250"
                  y="108"
                  textAnchor="middle"
                  fontFamily="Fredoka, Calibri, sans-serif"
                  fontSize="20"
                  fontWeight="600"
                  fill="#6b7280"
                >
                  (merry christmas edition)
                </text>
                <g filter="url(#c1-wobble)">
                  <CatBlob
                    color="#b5daff"
                    expr="excited"
                    pose="raise-flag"
                    acc="santa-hat"
                    fx="sparkles"
                    x={224}
                    y={334}
                    scale={0.98}
                    idPrefix="c1"
                  />
                </g>
              </svg>
            </div>
            <div className="comic-footer" style={{ background: 'var(--cat-blue)' }}>
              <h3>تبریک کریسمس با پرچم ایران</h3>
              <p>هر جای دنیا که هستی، دلت گرم و سالِ نوت پر از لبخند باشه.</p>
            </div>
          </article>

          {/* Panel 2: Pink Cat buried under Christmas presents (homage to barbell image 3) */}
          <article className="doodle-card doodle-card-hover comic-card">
            <div className="comic-panel">
              <svg viewBox="0 0 500 500" width="100%" height="100%">
                <CatBlobDefs idPrefix="c2" wobble={2.8} />
                <rect width="500" height="500" fill="#ffffff" />
                <text
                  x="250"
                  y="82"
                  textAnchor="middle"
                  fontFamily="Fredoka, Calibri, sans-serif"
                  fontSize="25"
                  fontWeight="700"
                  fill="#000000"
                >
                  too many gifts, send help
                </text>
                <g filter="url(#c2-wobble)">
                  <CatBlob
                    color="#ffe2ec"
                    expr="crying"
                    pose="under-gifts"
                    acc="pink-bow"
                    fx="strain"
                    x={252}
                    y={316}
                    scale={1.04}
                    idPrefix="c2"
                  />
                </g>
              </svg>
            </div>
            <div className="comic-footer" style={{ background: 'var(--cat-pink)' }}>
              <h3>زیر بار کادوهای کریسمس</h3>
              <p>وقتی دوستانت زیادی دست‌ودلبازن و زیر هدیه‌ها کبود می‌شی!</p>
            </div>
          </article>

          {/* Panel 3: Whole Pastel Family (homage to image 1) */}
          <article className="doodle-card doodle-card-hover comic-card">
            <div className="comic-panel">
              <svg viewBox="0 0 500 500" width="100%" height="100%">
                <CatBlobDefs idPrefix="c3" wobble={2.6} />
                <rect width="500" height="500" fill="#ffffff" />
                <text
                  x="250"
                  y="74"
                  textAnchor="middle"
                  fontFamily="Fredoka, Calibri, sans-serif"
                  fontSize="25"
                  fontWeight="700"
                  fill="#000000"
                >
                  merry christmas everyone!
                </text>
                <GrayAnnotation text="خانواده پاستلی" x={368} y={142} rotate={6} arrowDir="left" />
                <g filter="url(#c3-wobble)">
                  {/* Back row: Lime & Lilac parents */}
                  <CatBlob
                    color="#e2f8b8"
                    expr="shocked"
                    pose="resting"
                    acc="santa-hat"
                    x={318}
                    y={284}
                    scale={0.62}
                    idPrefix="c3"
                  />
                  <CatBlob
                    color="#f5ecff"
                    expr="neutral"
                    pose="resting"
                    acc="purple-bow"
                    x={396}
                    y={318}
                    scale={0.62}
                    idPrefix="c3"
                  />
                  {/* Front row: Blue & Pink duo */}
                  <CatBlob
                    color="#b5daff"
                    expr="happy"
                    pose="resting"
                    acc="santa-hat"
                    x={116}
                    y={326}
                    scale={0.68}
                    idPrefix="c3"
                  />
                  <CatBlob
                    color="#ffe2ec"
                    expr="wink"
                    pose="holding-gift"
                    acc="pink-bow"
                    x={224}
                    y={340}
                    scale={0.64}
                    idPrefix="c3"
                  />
                </g>
              </svg>
            </div>
            <div className="comic-footer" style={{ background: 'var(--cat-lime)' }}>
              <h3>دورهمی گرم زمستونی</h3>
              <p>آرزوی آرامش، صلح و لحظه‌های شیرین برای همه خانواده‌ها.</p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
