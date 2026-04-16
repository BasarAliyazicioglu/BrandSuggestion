import { useNavigate } from 'react-router-dom';
import { ExternalLink, Shirt, Footprints, Package, Tag, Wind } from 'lucide-react';
import type { Outfit, StyleProfile, Category } from '../data/outfits';
import { getOutfits } from '../data/outfits';

interface OutfitSectionProps {
  category: Category;
  styleProfile: StyleProfile;
}

const TYPE_ICONS: Record<string, React.ReactNode> = {
  'Üst':       <Shirt size={14} />,
  'Alt':       <Package size={14} />,
  'Ayakkabı':  <Footprints size={14} />,
  'Dış Giyim': <Wind size={14} />,
  'Aksesuar':  <Tag size={14} />,
};

const STYLE_LABEL: Record<StyleProfile, string> = {
  sporty: 'Sporty',
  casual: 'Casual',
  formal: 'Formal',
  smart:  'Smart',
};

function OutfitCard({ outfit }: { outfit: Outfit }) {
  const navigate = useNavigate();

  return (
    <div className="outfit-card">
      <div className="outfit-card__header">
        <span className="outfit-card__mood">{outfit.moodTag}</span>
        <h3 className="outfit-card__title">{outfit.title}</h3>
        <p className="outfit-card__subtitle">{outfit.subtitle}</p>
      </div>

      <div className="outfit-card__items">
        {outfit.items.map((item, i) => (
          /* Tüm satır: div + onClick ile dış siteye git */
          <div
            key={i}
            className="outfit-item"
            title={`${item.label} — ${item.brand} sitesinde görüntüle`}
            onClick={() => window.open(item.searchUrl, '_blank', 'noopener,noreferrer')}
            style={{ cursor: 'pointer' }}
          >
            <span className="outfit-item__type-icon">
              {TYPE_ICONS[item.type] ?? <Shirt size={14} />}
            </span>

            <span className="outfit-item__meta">
              <span className="outfit-item__type">{item.type}</span>
              <span className="outfit-item__label">{item.label}</span>
            </span>

            {/* Marka etiketi: tıklanınca site içi marka sayfasına git */}
            <button
              className="outfit-item__brand"
              title={`${item.brand} — site içinde incele`}
              onClick={e => {
                e.stopPropagation(); // satır onClick'i çalışmasın
                navigate(`/brand/${item.brandSlug}`);
              }}
            >
              {item.brand}
            </button>

            <ExternalLink size={13} className="outfit-item__arrow" />
          </div>
        ))}
      </div>
    </div>
  );
}

export default function OutfitSection({ category, styleProfile }: OutfitSectionProps) {
  const outfits = getOutfits(category, styleProfile);
  if (outfits.length === 0) return null;

  return (
    <div className="outfit-section">
      <div className="outfit-section__header">
        <p className="outfit-section__eyebrow">Sana Özel Kombinler</p>
        <h2 className="outfit-section__title">Stile Göre Hazırlandı</h2>
        <p className="outfit-section__desc">
          Cevaplarına göre <strong>{STYLE_LABEL[styleProfile]}</strong> profili tespit
          edildi. Satıra tıkla → <strong>markanın sitesine git</strong>.
          Marka etiketine tıkla → <strong>site içinde incele</strong>.
        </p>
      </div>

      <div className="outfit-cards-grid">
        {outfits.map(outfit => (
          <OutfitCard key={outfit.id} outfit={outfit} />
        ))}
      </div>
    </div>
  );
}
