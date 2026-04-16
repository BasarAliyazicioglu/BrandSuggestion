import { Link } from 'react-router-dom';
import { type Category } from '../lib/supabase';

const CATEGORY_STYLES = {
  budget:     { label: 'Normal', sublabel: 'Ekonomik Segment', marker: 'I' },
  'mid-range':{ label: 'Orta Düzey', sublabel: 'Dengeli Segment', marker: 'II' },
  premium:    { label: 'Üst Düzey', sublabel: 'Premium Segment', marker: 'III' },
};

export default function HomePage({ categories }: { categories: Category[] }) {
  return (
    <>
      {/* ===================== HERO ===================== */}
      <section className="hero-luxury">
        {/* Corner ornaments */}
        <div className="corner-ornament corner-ornament--tl" />
        <div className="corner-ornament corner-ornament--tr" />
        <div className="corner-ornament corner-ornament--bl" />
        <div className="corner-ornament corner-ornament--br" />

        {/* Horizontal rule accent lines */}
        <div className="hero-luxury__line hero-luxury__line--top" />
        <div className="hero-luxury__line hero-luxury__line--bottom" />

        <div className="container">
          <div className="hero-luxury__inner">
            <div className="hero-luxury__content">
              <div className="hero-luxury__eyebrow">
                <span className="hero-luxury__eyebrow-line" />
                <span>Türkiye'nin Marka Rehberi</span>
                <span className="hero-luxury__eyebrow-line" />
              </div>

              <h1 className="hero-luxury__title">
                <span className="hero-luxury__title-thin">Bütçene Uygun</span>
                <span className="hero-luxury__title-bold">Markayı Keşfet</span>
              </h1>

              <p className="hero-luxury__desc">
                Her bütçe için en iyi giyim markalarını keşfet. Kısa bir test ile
                sana en uygun kategoriye yönlen.
              </p>

              <div className="hero-luxury__actions">
                <Link to="/quiz" className="btn-luxury btn-luxury--primary">
                  Kişilik Testini Başlat
                </Link>
                <Link to="/brands" className="btn-luxury btn-luxury--ghost">
                  Tüm Markalar
                </Link>
              </div>

              <div className="hero-luxury__stats">
                <div className="hero-luxury__stat">
                  <span className="hero-luxury__stat-num">200+</span>
                  <span className="hero-luxury__stat-lbl">Marka</span>
                </div>
                <div className="hero-luxury__stat-divider" />
                <div className="hero-luxury__stat">
                  <span className="hero-luxury__stat-num">3</span>
                  <span className="hero-luxury__stat-lbl">Segment</span>
                </div>
              </div>
            </div>

            <div className="hero-luxury__visual">
              <div className="visual-card visual-card--main floating-1">
                <div className="visual-card__badge">Premium</div>
                <div className="visual-card__title">Old Money</div>
                <div className="visual-card__meta">Klasik & Sofistike</div>
              </div>
              
              <div className="visual-pill floating-2">
                <span className="visual-pill__dot" />
                Loro Piana
              </div>
              
              <div className="visual-pill visual-pill--gold floating-3">
                <span className="visual-pill__dot" />
                Brunello Cucinelli
              </div>

              <div className="visual-card visual-card--glass floating-4">
                <div className="visual-card__score">9.8</div>
                <div className="visual-card__label">Style Match</div>
              </div>

              <div className="visual-circle" />
            </div>
          </div>
        </div>
      </section>

      {/* ===================== CATEGORIES ===================== */}
      <section className="section-luxury">
        <div className="container">
          <div className="section-luxury__header">
            <div className="section-luxury__eyebrow">
              <span className="section-luxury__eyebrow-line" />
              <span>Kategoriler</span>
              <span className="section-luxury__eyebrow-line" />
            </div>
            <h2 className="section-luxury__title">Hangi Segment Size Uygun?</h2>
            <p className="section-luxury__subtitle">
              Her bütçe için özenle seçilmiş üç farklı segment
            </p>
          </div>

          <div className="cat-grid">
            {categories.map((cat) => {
              const style = CATEGORY_STYLES[cat.slug as keyof typeof CATEGORY_STYLES];
              return (
                <Link
                  key={cat.slug}
                  to={`/brands/${cat.slug}`}
                  className="cat-card"
                  data-cat={cat.slug}
                >
                  <div className="cat-card__corner cat-card__corner--tl" />
                  <div className="cat-card__corner cat-card__corner--br" />

                  <div className="cat-card__marker">{style?.marker ?? 'I'}</div>
                  <h3 className="cat-card__name">{cat.name}</h3>
                  <div className="cat-card__sub">{style?.sublabel}</div>

                  <div className="cat-card__rule" />

                  <span className="cat-card__price">
                    {cat.max_price
                      ? `₺${cat.min_price?.toLocaleString('tr-TR')} — ₺${cat.max_price.toLocaleString('tr-TR')} / ay`
                      : `₺${cat.min_price?.toLocaleString('tr-TR')}+ / ay`}
                  </span>
                  <p className="cat-card__desc">{cat.description}</p>
                  <div className="cat-card__cta">Keşfet →</div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* ===================== HOW IT WORKS ===================== */}
      <section className="section-luxury section-luxury--dark">
        <div className="container">
          <div className="section-luxury__header">
            <div className="section-luxury__eyebrow">
              <span className="section-luxury__eyebrow-line" />
              <span>Süreç</span>
              <span className="section-luxury__eyebrow-line" />
            </div>
            <h2 className="section-luxury__title">Üç Adımda Rehberiniz</h2>
          </div>

          <div className="steps-luxury">
            {[
              { num: '01', title: 'Testi Doldurun', desc: 'Bütçeniz ve stil tercihlerinize göre kısa bir anketi yanıtlayın.' },
              { num: '02', title: 'Segmentinizi Öğrenin', desc: 'Cevaplarınıza göre hangi bütçe segmentine girdiğinizi görün.' },
              { num: '03', title: 'Markaları İnceleyin', desc: 'Segmentinize özel markaları keşfedin, yorum yapın, puan verin.' },
            ].map((s, i) => (
              <div key={s.num} className="step-luxury">
                {i < 2 && <div className="step-luxury__connector" />}
                <div className="step-luxury__num">{s.num}</div>
                <h3 className="step-luxury__title">{s.title}</h3>
                <p className="step-luxury__desc">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===================== CTA ===================== */}
      <section className="cta-luxury">
        <div className="corner-ornament corner-ornament--tl corner-ornament--sm" />
        <div className="corner-ornament corner-ornament--br corner-ornament--sm" />
        <div className="container" style={{ textAlign: 'center', position: 'relative', zIndex: 1 }}>
          <div className="section-luxury__eyebrow" style={{ justifyContent: 'center', marginBottom: 24 }}>
            <span className="section-luxury__eyebrow-line" />
            <span>Başlamaya Hazır mısınız?</span>
            <span className="section-luxury__eyebrow-line" />
          </div>
          <h2 className="section-luxury__title" style={{ marginBottom: 16 }}>
            Tarzınızı Keşfedin
          </h2>
          <p style={{ color: 'var(--text-secondary)', marginBottom: 40, maxWidth: 480, margin: '0 auto 40px' }}>
            Birkaç soruyla size en uygun giyim markalarını anında keşfedin.
          </p>
          <Link to="/quiz" className="btn-luxury btn-luxury--primary" style={{ fontSize: '1rem', padding: '16px 44px' }}>
            Testi Başlat
          </Link>
        </div>
      </section>
    </>
  );
}
