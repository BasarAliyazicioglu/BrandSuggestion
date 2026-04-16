import { useState, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Search } from 'lucide-react';
import { supabase, type Brand, type Category } from '../lib/supabase';
import BrandLogo from '../components/BrandLogo';
import StarRating from '../components/StarRating';

const CATEGORY_META: Record<string, { label: string; color: string }> = {
  budget: { label: 'Normal (Ekonomik)', color: 'var(--budget-color)' },
  'mid-range': { label: 'Orta Düzey', color: 'var(--mid-color)' },
  premium: { label: 'Üst Düzey', color: 'var(--premium-color)' },
};

type BrandWithRating = Brand & { avgRating?: number; reviewCount?: number };

function BrandCard({ brand }: { brand: BrandWithRating }) {
  const meta = CATEGORY_META[brand.category_slug] || CATEGORY_META['budget'];
  return (
    <Link to={`/brand/${brand.slug}`} className="brand-card" data-cat={brand.category_slug}>
      <div className="brand-card__top">
        <BrandLogo brand={brand} size={54} />
        <span className="brand-card__badge">{meta.label}</span>
      </div>
      <h3 className="brand-card__name">{brand.name}</h3>
      <p className="brand-card__country">{brand.country}</p>
      <p className="brand-card__desc">{brand.description}</p>

      {/* Rating row */}
      {brand.avgRating !== undefined && brand.reviewCount! > 0 && (
        <div className="brand-card__rating">
          <StarRating rating={brand.avgRating} size={13} />
          <span className="brand-card__rating-score">
            {brand.avgRating.toFixed(1)} ({brand.reviewCount})
          </span>
        </div>
      )}

      <div className="brand-card__footer" style={{ marginTop: 14 }}>
        <span className="brand-card__price">
          ₺{brand.price_min.toLocaleString('tr-TR')} – ₺{brand.price_max.toLocaleString('tr-TR')}
        </span>
      </div>
      {brand.tags && brand.tags.length > 0 && (
        <div className="brand-card__tags">
          {brand.tags.slice(0, 3).map(tag => <span key={tag} className="tag">{tag}</span>)}
        </div>
      )}
    </Link>
  );
}

export default function BrandsPage({ categories }: { categories: Category[] }) {
  const { category } = useParams<{ category?: string }>();
  const [brands, setBrands] = useState<BrandWithRating[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeFilter, setActiveFilter] = useState<string>(category || 'all');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    if (category) setActiveFilter(category);
  }, [category]);

  useEffect(() => {
    async function fetchBrands() {
      setLoading(true);
      let query = supabase.from('brands').select('*').order('name');
      if (activeFilter !== 'all') query = query.eq('category_slug', activeFilter);
      const { data, error } = await query;

      if (!error && data) {
        // Fetch ratings
        const { data: reviews } = await supabase
          .from('brand_reviews').select('brand_slug, rating');

        const ratingMap: Record<string, { sum: number; count: number }> = {};
        if (reviews) {
          reviews.forEach((r: any) => {
            if (!ratingMap[r.brand_slug]) ratingMap[r.brand_slug] = { sum: 0, count: 0 };
            ratingMap[r.brand_slug].sum += r.rating;
            ratingMap[r.brand_slug].count++;
          });
        }

        const enriched: BrandWithRating[] = (data as Brand[]).map(b => ({
          ...b,
          avgRating: ratingMap[b.slug]
            ? Math.round((ratingMap[b.slug].sum / ratingMap[b.slug].count) * 10) / 10
            : undefined,
          reviewCount: ratingMap[b.slug]?.count,
        }));

        setBrands(enriched);
      }
      setLoading(false);
    }
    fetchBrands();
  }, [activeFilter]);

  const activeCatMeta = activeFilter !== 'all' ? CATEGORY_META[activeFilter] : null;
  const activeCat = categories.find(c => c.slug === activeFilter);

  return (
    <div className="brands-page">
      <div className="container">
        <div className="brands-page__header">
          <p className="section__eyebrow">
            {activeCatMeta ? activeCatMeta.label : 'Tüm Markalar'}
          </p>
          <h1 className="section__title" style={{ textAlign: 'left', fontSize: 'clamp(1.6rem, 3.5vw, 2.4rem)' }}>
            {activeCat ? activeCat.name : 'Tüm Giyim Markaları'}
          </h1>
          {activeCat && (
            <p style={{ color: 'var(--text-secondary)', marginTop: 8, fontSize: '0.95rem' }}>
              {activeCat.description}{' · '}
              <span style={{ color: activeCatMeta?.color, fontWeight: 600 }}>
                {activeCat.max_price
                  ? `₺${activeCat.min_price?.toLocaleString('tr-TR')} – ₺${activeCat.max_price.toLocaleString('tr-TR')}/ay`
                  : `₺${activeCat.min_price?.toLocaleString('tr-TR')}+/ay`}
              </span>
            </p>
          )}

          <div className="brands-filter">
            <button className={`filter-btn ${activeFilter === 'all' ? 'active' : ''}`} onClick={() => setActiveFilter('all')}>
              Tümü ({brands.length || '...'})
            </button>
            {categories.map(cat => (
              <button
                key={cat.slug}
                className={`filter-btn ${activeFilter === cat.slug ? 'active' : ''}`}
                data-cat={cat.slug}
                onClick={() => setActiveFilter(cat.slug)}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>

        {loading ? (
          <div className="loading-container">
            <div className="loading-spinner" /><p className="loading-text">Markalar yükleniyor...</p>
          </div>
        ) : (
          <>
            <div className="search-container">
              <input
                type="text"
                placeholder="Marka veya stil ara..."
                className="search-input"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <Search className="search-icon" size={20} />
            </div>

            {brands.filter(b => 
              b.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
              b.tags?.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()))
            ).length === 0 ? (
              <div className="empty-state">
                <h3 className="empty-state__title">Sonuç bulunamadı</h3>
                <p style={{ color: 'var(--text-muted)', marginTop: 8 }}>
                  "{searchQuery}" aramasına uygun marka bulunamadı.
                </p>
              </div>
            ) : (
              <div className="brands-grid">
                {brands
                  .filter(b => 
                    b.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                    b.tags?.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()))
                  )
                  .map(brand => <BrandCard key={brand.id} brand={brand} />)
                }
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
