import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { Star, CheckCircle, MessageSquare, Send, Loader2 } from 'lucide-react';
import StarRating from './StarRating';

interface Review {
  id: number;
  brand_slug: string;
  reviewer_name: string;
  rating: number;
  comment: string | null;
  created_at: string;
}

interface ReviewsSectionProps {
  brandSlug: string;
  brandName: string;
}

function timeAgo(dateStr: string): string {
  const diff = (Date.now() - new Date(dateStr).getTime()) / 1000;
  if (diff < 60) return 'Az önce';
  if (diff < 3600) return `${Math.floor(diff / 60)} dakika önce`;
  if (diff < 86400) return `${Math.floor(diff / 3600)} saat önce`;
  if (diff < 2592000) return `${Math.floor(diff / 86400)} gün önce`;
  return new Date(dateStr).toLocaleDateString('tr-TR');
}

export default function ReviewsSection({ brandSlug, brandName }: ReviewsSectionProps) {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);
  const [avgRating, setAvgRating] = useState(0);

  // Form state
  const [name, setName] = useState('');
  const [comment, setComment] = useState('');
  const [hoverRating, setHoverRating] = useState(0);
  const [selectedRating, setSelectedRating] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  async function loadReviews() {
    const { data } = await supabase
      .from('brand_reviews')
      .select('*')
      .eq('brand_slug', brandSlug)
      .order('created_at', { ascending: false });

    if (data) {
      setReviews(data as Review[]);
      if (data.length > 0) {
        const avg = data.reduce((sum, r) => sum + r.rating, 0) / data.length;
        setAvgRating(Math.round(avg * 10) / 10);
      }
    }
    setLoading(false);
  }

  useEffect(() => {
    loadReviews();
  }, [brandSlug]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!selectedRating) { setError('Lütfen bir puan seçin.'); return; }
    if (!name.trim()) { setError('Lütfen adınızı girin.'); return; }

    setSubmitting(true);
    setError('');

    const { error: dbErr } = await supabase.from('brand_reviews').insert({
      brand_slug: brandSlug,
      reviewer_name: name.trim(),
      rating: selectedRating,
      comment: comment.trim() || null,
    });

    if (dbErr) {
      setError('Yorum gönderilirken hata oluştu. Tekrar deneyin.');
    } else {
      setSubmitted(true);
      setName('');
      setComment('');
      setSelectedRating(0);
      await loadReviews();
    }
    setSubmitting(false);
  }

  const ratingDistribution = [5, 4, 3, 2, 1].map(star => ({
    star,
    count: reviews.filter(r => r.rating === star).length,
    percent: reviews.length > 0
      ? Math.round((reviews.filter(r => r.rating === star).length / reviews.length) * 100)
      : 0,
  }));

  return (
    <div className="reviews-section">
      <div className="reviews-header">
        <h2 className="reviews-title">Kullanıcı Yorumları</h2>
        {reviews.length > 0 && (
          <div className="reviews-summary">
            <div className="reviews-avg">
              <span className="reviews-avg-number">{avgRating.toFixed(1)}</span>
              <div>
                <StarRating rating={avgRating} size={20} />
                <p className="reviews-count">{reviews.length} değerlendirme</p>
              </div>
            </div>
            <div className="reviews-distribution">
              {ratingDistribution.map(({ star, count, percent }) => (
                <div key={star} className="reviews-dist-row">
                  <span className="reviews-dist-label" style={{ display: 'flex', alignItems: 'center', gap: 4 }}>{star} <Star size={12} fill="currentColor" /></span>
                  <div className="reviews-dist-bar">
                    <div
                      className="reviews-dist-fill"
                      style={{ width: `${percent}%` }}
                    />
                  </div>
                  <span className="reviews-dist-count">{count}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Write Review Form */}
      <div className="review-form-card">
        <h3 className="review-form-title">
          {brandName} için değerlendirme yaz
        </h3>

        {submitted ? (
          <div className="review-success">
            <span><CheckCircle size={16} color="green" /></span>
            <p>Yorumun başarıyla eklendi! Paylaşım için teşekkürler.</p>
            <button className="btn btn--secondary" style={{ marginTop: 12, fontSize: '0.85rem', padding: '8px 16px' }}
              onClick={() => setSubmitted(false)}>
              Başka yorum yaz
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="review-form">
            {/* Star picker */}
            <div className="review-form-group">
              <label className="review-label">Puanınız *</label>
              <div className="star-picker">
                {[1, 2, 3, 4, 5].map(star => (
                  <button
                    key={star}
                    type="button"
                    className={`star-btn ${(hoverRating || selectedRating) >= star ? 'active' : ''}`}
                    onMouseEnter={() => setHoverRating(star)}
                    onMouseLeave={() => setHoverRating(0)}
                    onClick={() => setSelectedRating(star)}
                  >
                    <Star size={24} fill={(hoverRating || selectedRating) >= star ? "#FFB800" : "none"} color={(hoverRating || selectedRating) >= star ? "#FFB800" : "var(--border-hover)"} />
                  </button>
                ))}
                {(hoverRating || selectedRating) > 0 && (
                  <span className="star-picker-label">
                    {['', 'Çok Kötü', 'Kötü', 'Orta', 'İyi', 'Mükemmel'][hoverRating || selectedRating]}
                  </span>
                )}
              </div>
            </div>

            <div className="review-form-row">
              <div className="review-form-group">
                <label className="review-label" htmlFor="reviewer-name">İsminiz *</label>
                <input
                  id="reviewer-name"
                  className="review-input"
                  type="text"
                  placeholder="Adınız"
                  value={name}
                  onChange={e => setName(e.target.value)}
                  maxLength={40}
                />
              </div>
            </div>

            <div className="review-form-group">
              <label className="review-label" htmlFor="reviewer-comment">Yorumunuz</label>
              <textarea
                id="reviewer-comment"
                className="review-textarea"
                placeholder={`${brandName} hakkında düşüncelerinizi paylaşın...`}
                value={comment}
                onChange={e => setComment(e.target.value)}
                rows={3}
                maxLength={500}
              />
              <span className="review-char-count">{comment.length}/500</span>
            </div>

            {error && <p className="review-error">{error}</p>}

            <button
              type="submit"
              className="btn btn--primary"
              disabled={submitting}
              style={{ opacity: submitting ? 0.7 : 1 }}
            >
              <span style={{ display: 'flex', alignItems: 'center', gap: 8 }}>{submitting ? <><Loader2 size={16} className="spin" /> Gönderiliyor...</> : <><Send size={16} /> Yorumu Gönder</>}</span>
            </button>
          </form>
        )}
      </div>

      {/* Reviews List */}
      <div className="reviews-list">
        {loading ? (
          <div className="loading-container" style={{ minHeight: 120 }}>
            <div className="loading-spinner" />
          </div>
        ) : reviews.length === 0 ? (
          <div className="empty-state" style={{ padding: '40px 20px' }}>
            <div className="empty-state__icon"><MessageSquare size={48} color="var(--text-secondary)" /></div>
            <h3 className="empty-state__title">Henüz yorum yok</h3>
            <p className="empty-state__text">Bu marka için ilk yorumu sen yaz!</p>
          </div>
        ) : (
          reviews.map(review => (
            <div key={review.id} className="review-card">
              <div className="review-card__header">
                <div className="review-card__avatar">
                  {review.reviewer_name.charAt(0).toUpperCase()}
                </div>
                <div className="review-card__meta">
                  <span className="review-card__name">{review.reviewer_name}</span>
                  <span className="review-card__time">{timeAgo(review.created_at)}</span>
                </div>
                <StarRating rating={review.rating} size={15} />
              </div>
              {review.comment && (
                <p className="review-card__comment">{review.comment}</p>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}
