import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { SearchX } from 'lucide-react';
import { supabase, type Brand } from '../lib/supabase';
import BrandLogo from '../components/BrandLogo';
import StarRating from '../components/StarRating';
import ReviewsSection from '../components/ReviewsSection';

const CATEGORY_META: Record<string, { label: string; color: string; glow: string }> = {
  budget:     { label: 'Normal (Ekonomik)', color: 'var(--budget-color)', glow: 'rgba(78,205,196,0.12)' },
  'mid-range':{ label: 'Orta Düzey',       color: 'var(--mid-color)',     glow: 'rgba(212,168,68,0.12)'  },
  premium:    { label: 'Üst Düzey',       color: 'var(--premium-color)', glow: 'rgba(29, 29, 31, 0.1)' },
};

function getPricePercent(priceMax: number, category: string) {
  const maxMap: Record<string, number> = { budget: 2000, 'mid-range': 6000, premium: 150000 };
  const max = maxMap[category] || 20000;
  return Math.min((priceMax / max) * 100, 100);
}

export default function BrandDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const [brand, setBrand] = useState<Brand | null>(null);
  const [loading, setLoading] = useState(true);
  const [relatedBrands, setRelatedBrands] = useState<Brand[]>([]);
  const [avgRating, setAvgRating] = useState(0);
  const [reviewCount, setReviewCount] = useState(0);

  useEffect(() => {
    async function fetchAll() {
      setLoading(true);
      const { data, error } = await supabase
        .from('brands').select('*').eq('slug', slug).single();

      if (!error && data) {
        setBrand(data as Brand);

        // Related
        const { data: related } = await supabase
          .from('brands').select('*')
          .eq('category_slug', data.category_slug)
          .neq('slug', slug).limit(4);
        if (related) setRelatedBrands(related as Brand[]);

        // Avg rating
        const { data: reviews } = await supabase
          .from('brand_reviews').select('rating').eq('brand_slug', slug);
        if (reviews && reviews.length > 0) {
          const avg = reviews.reduce((s: number, r: any) => s + r.rating, 0) / reviews.length;
          setAvgRating(Math.round(avg * 10) / 10);
          setReviewCount(reviews.length);
        }

        // Increment views (fire-and-forget)
        try {
          await supabase.rpc('increment_brand_views', { brand_slug_param: slug });
        } catch (_) { /* ignore */ }
      }
      setLoading(false);
    }
    fetchAll();
  }, [slug]);

  if (loading) {
    return (
      <div className="brand-detail">
        <div className="loading-container">
          <div className="loading-spinner" />
          <p className="loading-text">Marka bilgileri yükleniyor...</p>
        </div>
      </div>
    );
  }

  if (!brand) {
    return (
      <div className="brand-detail">
        <div className="container" style={{ paddingTop: 120 }}>
          <div className="empty-state">
            <div className="empty-state__icon"><SearchX size={48} color="var(--text-secondary)" /></div>
            <h3 className="empty-state__title">Marka bulunamadı</h3>
            <p className="empty-state__text">Bu marka mevcut değil.</p>
            <Link to="/brands" className="btn btn--primary" style={{ marginTop: 24, display: 'inline-flex' }}>
              Markalara Dön
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const meta = CATEGORY_META[brand.category_slug] || CATEGORY_META['budget'];
  const pricePercent = getPricePercent(brand.price_max, brand.category_slug);

  return (
    <div className="brand-detail">
      {/* Hero */}
      <div className="brand-detail__hero">
        <div className="brand-detail__bg-glow" style={{ background: meta.glow }} />
        <div className="container">
          <button className="back-btn" onClick={() => navigate(-1)}>← Geri Dön</button>
          <div className="brand-detail__meta">
            <BrandLogo brand={brand} size={110} />
            <div className="brand-detail__info">
              <span
                className="brand-detail__category-badge"
                style={{ background: `${meta.color}20`, color: meta.color }}
              >
                {meta.label}
              </span>
              <h1 className="brand-detail__name">{brand.name}</h1>
              <p className="brand-detail__tagline">{brand.description}</p>

              {/* Rating display */}
              {reviewCount > 0 && (
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
                  <StarRating rating={avgRating} size={20} />
                  <span style={{ fontWeight: 700, fontSize: '1rem', color: '#FFB800' }}>{avgRating.toFixed(1)}</span>
                  <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>({reviewCount} değerlendirme)</span>
                </div>
              )}

              <div className="brand-detail__meta-row">
                <div className="brand-detail__meta-item">
                  <span className="brand-detail__meta-label">Menşei</span>
                  <span className="brand-detail__meta-value">{brand.country}</span>
                </div>
                <div className="brand-detail__meta-item">
                  <span className="brand-detail__meta-label">Fiyat Aralığı</span>
                  <span className="brand-detail__meta-value" style={{ color: meta.color }}>
                    ₺{brand.price_min.toLocaleString('tr-TR')} – ₺{brand.price_max.toLocaleString('tr-TR')}
                  </span>
                </div>
                <div className="brand-detail__meta-item">
                  <span className="brand-detail__meta-label">Kategori</span>
                  <span className="brand-detail__meta-value">{meta.label}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Body */}
      <div className="brand-detail__body">
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 40 }}>
            {/* Left */}
            <div>
              <div className="brand-detail__section">
                <p className="brand-detail__section-title">Fiyat Skalası</p>
                <div className="brand-detail__price-scale">
                  <div className="price-scale__header">
                    <span style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
                      ₺{brand.price_min.toLocaleString('tr-TR')} (başlangıç)
                    </span>
                    <span style={{ color: meta.color, fontWeight: 700, fontSize: '0.9rem' }}>
                      ₺{brand.price_max.toLocaleString('tr-TR')} (üst)
                    </span>
                  </div>
                  <div className="price-scale__bar">
                    <div
                      className="price-scale__fill"
                      style={{ width: `${pricePercent}%`, background: `linear-gradient(90deg, ${meta.color}80, ${meta.color})` }}
                    />
                  </div>
                  <p style={{ marginTop: 10, fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                    * Fiyatlar mevsim ve koleksiyona göre değişebilir.
                  </p>
                </div>
              </div>

              {brand.tags && brand.tags.length > 0 && (
                <div className="brand-detail__section">
                  <p className="brand-detail__section-title">Özellikler & Stiller</p>
                  <div className="brand-detail__tags-large">
                    {brand.tags.map(tag => <span key={tag} className="tag-large">{tag}</span>)}
                  </div>
                </div>
              )}
            </div>

            {/* Right */}
            <div>
              <div className="brand-detail__section">
                <p className="brand-detail__section-title">Resmi Web Sitesi</p>
                <a href={brand.website_url} target="_blank" rel="noopener noreferrer" className="brand-detail__visit-btn">
                  {brand.name} Sitesini Ziyaret Et ↗
                </a>
              </div>
              <div className="brand-detail__section">
                <p className="brand-detail__section-title">Hakkında</p>
                <div style={{
                  background: 'var(--bg-card)', border: '1px solid var(--border)',
                  borderRadius: 'var(--radius-lg)', padding: 24, fontSize: '0.9rem',
                  color: 'var(--text-secondary)', lineHeight: 1.8,
                }}>
                  <p>{brand.description}</p>
                  <p style={{ marginTop: 12, color: meta.color, fontWeight: 600 }}>
                    {brand.country} menfleili {meta.label} kategorisi markası
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Related */}
          {relatedBrands.length > 0 && (
            <div style={{ marginTop: 60 }}>
              <p className="brand-detail__section-title" style={{ marginBottom: 24 }}>Benzer Markalar</p>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: 14 }}>
                {relatedBrands.map(rb => (
                  <Link key={rb.id} to={`/brand/${rb.slug}`} className="brand-card" data-cat={rb.category_slug} style={{ padding: 18 }}>
                    <div className="brand-card__top">
                      <BrandLogo brand={rb} size={40} />
                    </div>
                    <h4 className="brand-card__name" style={{ fontSize: '0.95rem', marginBottom: 4 }}>{rb.name}</h4>
                    <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                      ₺{rb.price_min.toLocaleString('tr-TR')} – ₺{rb.price_max.toLocaleString('tr-TR')}
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* Reviews */}
          <ReviewsSection brandSlug={brand.slug} brandName={brand.name} />

          <div style={{ marginTop: 60, paddingBottom: 80 }}>
            <Link to="/brands" className="btn btn--secondary">← Tüm Markalara Dön</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
