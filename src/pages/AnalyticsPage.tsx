import { useEffect, useRef, useState } from 'react';
import { supabase } from '../lib/supabase';
import { X, Maximize } from 'lucide-react';
import {
  Chart,
  BarController,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend,
  DoughnutController,
  ArcElement,
  Title,
} from 'chart.js';

Chart.register(
  BarController, BarElement, CategoryScale, LinearScale,
  Tooltip, Legend, DoughnutController, ArcElement, Title
);



interface BrandReview {
  brand_slug: string;
  rating: number;
}

interface BrandStat {
  name: string;
  slug: string;
  count: number;
  avgRating: number;
}

// ---- Expanded Modal (full-screen chart) ----
function ChartModal({ title, onClose, children }: {
  title: string;
  onClose: () => void;
  children: React.ReactNode;
}) {
  return (
    <div
      className="chart-modal-overlay"
      onClick={onClose}
    >
      <div className="chart-modal" onClick={e => e.stopPropagation()}>
        <div className="chart-modal__header">
          <h3>{title}</h3>
          <button className="chart-modal__close" onClick={onClose}><X size={24} /></button>
        </div>
        <div className="chart-modal__body">{children}</div>
      </div>
    </div>
  );
}

// ---- Single Chart Card ----
function ChartCard({
  title,
  onDownload,
  onExpand,
  children,
}: {
  title: string;
  onDownload: () => void;
  onExpand: () => void;
  children: React.ReactNode;
}) {
  return (
    <div className="chart-card">
      <div className="chart-card__header">
        <h3 className="chart-card__title">{title}</h3>
        <div className="chart-card__actions">
          <button className="chart-action-btn" onClick={onExpand} title="Büyüt">
            <Maximize size={16} />
          </button>
          <button className="chart-action-btn" onClick={onDownload} title="İndir">
            ⬇
          </button>
        </div>
      </div>
      <div className="chart-card__body">{children}</div>
    </div>
  );
}

// ---- Category Distribution Chart ----
function CategoryChart({ data }: { data: Record<string, number> }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const chartRef = useRef<Chart | null>(null);

  useEffect(() => {
    if (!canvasRef.current) return;
    chartRef.current?.destroy();

    chartRef.current = new Chart(canvasRef.current, {
      type: 'bar',
      data: {
        labels: ['Normal (Ekonomik)', 'Orta Düzey', 'Üst Düzey (Premium)'],
        datasets: [{
          label: 'Kullanıcı Sayısı',
          data: [data.budget || 0, data['mid-range'] || 0, data.premium || 0],
          backgroundColor: ['rgba(163,177,198,0.7)', 'rgba(194,194,194,0.7)', 'rgba(234,234,234,0.7)'],
          borderColor: ['#A3B1C6', '#C2C2C2', '#EAEAEA'],
          borderWidth: 2,
          borderRadius: 8,
        }],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
          tooltip: {
            callbacks: {
              label: ctx => ` ${ctx.parsed.y} kullanıcı`,
            },
          },
        },
        scales: {
          x: {
            grid: { color: 'rgba(255,255,255,0.06)' },
            ticks: { color: '#a0a0b0', font: { family: 'Inter', size: 12 } },
          },
          y: {
            grid: { color: 'rgba(255,255,255,0.06)' },
            ticks: { color: '#a0a0b0', precision: 0, font: { family: 'Inter', size: 12 } },
            beginAtZero: true,
          },
        },
      },
    });

    return () => { chartRef.current?.destroy(); };
  }, [data]);

  function download() {
    if (!canvasRef.current) return;
    const a = document.createElement('a');
    a.download = 'kategori-dagilimi.png';
    a.href = canvasRef.current.toDataURL('image/png');
    a.click();
  }

  const [expanded, setExpanded] = useState(false);

  return (
    <>
      <ChartCard title="Kullanıcı Kategori Dağılımı" onDownload={download} onExpand={() => setExpanded(true)}>
        <div style={{ height: 300 }}>
          <canvas ref={canvasRef} />
        </div>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.78rem', marginTop: 12, textAlign: 'center' }}>
          Toplam {Object.values(data).reduce((a, b) => a + b, 0)} kullanıcı testi tamamladı
        </p>
      </ChartCard>
      {expanded && (
        <ChartModal title="Kullanıcı Kategori Dağılımı" onClose={() => setExpanded(false)}>
          <div style={{ height: '60vh' }}>
            <CategoryChartExpanded data={data} />
          </div>
        </ChartModal>
      )}
    </>
  );
}

function CategoryChartExpanded({ data }: { data: Record<string, number> }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    if (!canvasRef.current) return;
    const chart = new Chart(canvasRef.current, {
      type: 'bar',
      data: {
        labels: ['Normal (Ekonomik)', 'Orta Düzey', 'Üst Düzey (Premium)'],
        datasets: [{
          label: 'Kullanıcı Sayısı',
          data: [data.budget || 0, data['mid-range'] || 0, data.premium || 0],
          backgroundColor: ['rgba(163,177,198,0.7)', 'rgba(194,194,194,0.7)', 'rgba(234,234,234,0.7)'],
          borderColor: ['#A3B1C6', '#C2C2C2', '#EAEAEA'],
          borderWidth: 2,
          borderRadius: 10,
        }],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
          tooltip: { callbacks: { label: ctx => ` ${ctx.parsed.y} kullanıcı` } },
          title: {
            display: true,
            text: 'Hangi Segment Daha Popüler?',
            color: '#f0f0f5',
            font: { size: 16, family: 'Inter' },
          },
        },
        scales: {
          x: { grid: { color: 'rgba(255,255,255,0.06)' }, ticks: { color: '#a0a0b0', font: { size: 14 } } },
          y: { grid: { color: 'rgba(255,255,255,0.06)' }, ticks: { color: '#a0a0b0', precision: 0, font: { size: 14 } }, beginAtZero: true },
        },
      },
    });
    return () => chart.destroy();
  }, [data]);
  return <canvas ref={canvasRef} />;
}

// ---- Brand Ratings Chart ----
function BrandRatingsChart({ brands }: { brands: BrandStat[] }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const chartRef = useRef<Chart | null>(null);
  const top10 = [...brands].sort((a, b) => b.count - a.count).slice(0, 10);

  useEffect(() => {
    if (!canvasRef.current || top10.length === 0) return;
    chartRef.current?.destroy();
    chartRef.current = new Chart(canvasRef.current, {
      type: 'bar',
      data: {
        labels: top10.map(b => b.name),
        datasets: [{
          label: 'Yorum Sayısı',
          data: top10.map(b => b.count),
          backgroundColor: top10.map((_, i) =>
            `hsla(${200 + i * 18}, 70%, 60%, 0.75)`
          ),
          borderColor: top10.map((_, i) =>
            `hsl(${200 + i * 18}, 70%, 60%)`
          ),
          borderWidth: 2,
          borderRadius: 6,
        }],
      },
      options: {
        indexAxis: 'y',
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
          tooltip: { callbacks: { label: ctx => ` ${ctx.parsed.x} değerlendirme` } },
        },
        scales: {
          x: { grid: { color: 'rgba(255,255,255,0.06)' }, ticks: { color: '#a0a0b0', precision: 0 } },
          y: { grid: { display: false }, ticks: { color: '#f0f0f5', font: { size: 12 } } },
        },
      },
    });
    return () => { chartRef.current?.destroy(); };
  }, [brands]);

  const [expanded, setExpanded] = useState(false);

  function download() {
    if (!canvasRef.current) return;
    const a = document.createElement('a');
    a.download = 'marka-popülerlik.png';
    a.href = canvasRef.current.toDataURL('image/png');
    a.click();
  }

  return (
    <>
      <ChartCard title="En Çok Değerlendirilen Markalar" onDownload={download} onExpand={() => setExpanded(true)}>
        <div style={{ height: Math.max(260, top10.length * 36) }}>
          <canvas ref={canvasRef} />
        </div>
      </ChartCard>
      {expanded && (
        <ChartModal title="En Çok Değerlendirilen Markalar" onClose={() => setExpanded(false)}>
          <div style={{ height: '65vh' }}>
            <BrandRatingsChartExpanded brands={brands} />
          </div>
        </ChartModal>
      )}
    </>
  );
}

function BrandRatingsChartExpanded({ brands }: { brands: BrandStat[] }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const top10 = [...brands].sort((a, b) => b.count - a.count).slice(0, 10);
  useEffect(() => {
    if (!canvasRef.current || top10.length === 0) return;
    const chart = new Chart(canvasRef.current, {
      type: 'bar',
      data: {
        labels: top10.map(b => b.name),
        datasets: [{
          label: 'Yorum Sayısı',
          data: top10.map(b => b.count),
          backgroundColor: top10.map((_, i) => `hsla(${200 + i * 18}, 70%, 60%, 0.75)`),
          borderColor: top10.map((_, i) => `hsl(${200 + i * 18}, 70%, 60%)`),
          borderWidth: 2,
          borderRadius: 8,
        }],
      },
      options: {
        indexAxis: 'y',
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
          title: { display: true, text: 'En Popüler Markalar (Yorum Sayısına Göre)', color: '#f0f0f5', font: { size: 16 } },
          tooltip: { callbacks: { label: ctx => ` ${ctx.parsed.x} değerlendirme` } },
        },
        scales: {
          x: { grid: { color: 'rgba(255,255,255,0.06)' }, ticks: { color: '#a0a0b0', precision: 0, font: { size: 13 } } },
          y: { grid: { display: false }, ticks: { color: '#f0f0f5', font: { size: 13 } } },
        },
      },
    });
    return () => chart.destroy();
  }, [brands]);
  return <canvas ref={canvasRef} />;
}

// ---- Top Rated Brands Chart ----
function TopRatedChart({ brands }: { brands: BrandStat[] }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const chartRef = useRef<Chart | null>(null);
  const top8 = [...brands].filter(b => b.count > 0).sort((a, b) => b.avgRating - a.avgRating).slice(0, 8);

  useEffect(() => {
    if (!canvasRef.current || top8.length === 0) return;
    chartRef.current?.destroy();
    chartRef.current = new Chart(canvasRef.current, {
      type: 'bar',
      data: {
        labels: top8.map(b => b.name),
        datasets: [{
          label: 'Ortalama Puan',
          data: top8.map(b => b.avgRating),
          backgroundColor: top8.map(b => {
            if (b.avgRating >= 4.5) return 'rgba(163,177,198,0.75)';
            if (b.avgRating >= 3.5) return 'rgba(194,194,194,0.75)';
            return 'rgba(234,234,234,0.75)';
          }),
          borderColor: top8.map(b => {
            if (b.avgRating >= 4.5) return '#A3B1C6';
            if (b.avgRating >= 3.5) return '#C2C2C2';
            return '#EAEAEA';
          }),
          borderWidth: 2,
          borderRadius: 6,
        }],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
          tooltip: {
            callbacks: {
              label: ctx => ` ${(ctx.parsed.y as number).toFixed(1)} / 5.0`,
            },
          },
        },
        scales: {
          x: { grid: { display: false }, ticks: { color: '#f0f0f5', font: { size: 11 }, maxRotation: 30 } },
          y: {
            grid: { color: 'rgba(255,255,255,0.06)' },
            ticks: { color: '#a0a0b0', font: { size: 12 } },
            min: 0, max: 5,
          },
        },
      },
    });
    return () => { chartRef.current?.destroy(); };
  }, [brands]);

  const [expanded, setExpanded] = useState(false);

  function download() {
    if (!canvasRef.current) return;
    const a = document.createElement('a');
    a.download = 'en-yüksek-puanli-markalar.png';
    a.href = canvasRef.current.toDataURL('image/png');
    a.click();
  }

  return (
    <>
      <ChartCard title="En Yüksek Puanlı Markalar" onDownload={download} onExpand={() => setExpanded(true)}>
        <div style={{ height: 300 }}>
          <canvas ref={canvasRef} />
        </div>
      </ChartCard>
      {expanded && (
        <ChartModal title="En Yüksek Puanlı Markalar" onClose={() => setExpanded(false)}>
          <div style={{ height: '60vh' }}>
            <TopRatedChartExpanded brands={brands} />
          </div>
        </ChartModal>
      )}
    </>
  );
}

function TopRatedChartExpanded({ brands }: { brands: BrandStat[] }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const top8 = [...brands].filter(b => b.count > 0).sort((a, b) => b.avgRating - a.avgRating).slice(0, 8);
  useEffect(() => {
    if (!canvasRef.current || top8.length === 0) return;
    const chart = new Chart(canvasRef.current, {
      type: 'bar',
      data: {
        labels: top8.map(b => b.name),
        datasets: [{
          label: 'Ortalama Puan',
          data: top8.map(b => b.avgRating),
          backgroundColor: top8.map(b => b.avgRating >= 4.5 ? 'rgba(163,177,198,0.75)' : b.avgRating >= 3.5 ? 'rgba(194,194,194,0.75)' : 'rgba(234,234,234,0.75)'),
          borderColor: top8.map(b => b.avgRating >= 4.5 ? '#A3B1C6' : b.avgRating >= 3.5 ? '#C2C2C2' : '#EAEAEA'),
          borderWidth: 2,
          borderRadius: 8,
        }],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
          title: { display: true, text: 'En Yüksek Puanlı Markalar (Kullanıcı Oylamasına Göre)', color: '#f0f0f5', font: { size: 16 } },
          tooltip: { callbacks: { label: ctx => ` ${(ctx.parsed.y as number).toFixed(1)} / 5.0` } },
        },
        scales: {
          x: { grid: { display: false }, ticks: { color: '#f0f0f5', font: { size: 13 } } },
          y: { grid: { color: 'rgba(255,255,255,0.06)' }, ticks: { color: '#a0a0b0', font: { size: 13 } }, min: 0, max: 5 },
        },
      },
    });
    return () => chart.destroy();
  }, [brands]);
  return <canvas ref={canvasRef} />;
}

// ============================================================
//  MAIN ANALYTICS PAGE
// ============================================================
export default function AnalyticsPage() {
  const [catData, setCatData] = useState<Record<string, number>>({});
  const [brandStats, setBrandStats] = useState<BrandStat[]>([]);
  const [loading, setLoading] = useState(true);
  const [totalReviews, setTotalReviews] = useState(0);
  const [activeStat, setActiveStat] = useState<string | null>(null);

  useEffect(() => {
    async function load() {
      const { data: qr } = await supabase.from('quiz_results').select('category');
      if (qr) {
        const counts: Record<string, number> = {};
        qr.forEach((r: { category: string }) => { counts[r.category] = (counts[r.category] || 0) + 1; });
        setCatData(counts);
      }

      // Brand reviews aggregation
      const { data: reviews } = await supabase.from('brand_reviews').select('brand_slug, rating');
      const { data: brands } = await supabase.from('brands').select('slug, name');

      if (reviews && brands) {
        setTotalReviews(reviews.length);
        const statsMap: Record<string, { count: number; totalRating: number }> = {};
        (reviews as BrandReview[]).forEach(r => {
          if (!statsMap[r.brand_slug]) statsMap[r.brand_slug] = { count: 0, totalRating: 0 };
          statsMap[r.brand_slug].count++;
          statsMap[r.brand_slug].totalRating += r.rating;
        });

        const stats: BrandStat[] = brands
          .filter(b => statsMap[b.slug])
          .map(b => ({
            name: b.name,
            slug: b.slug,
            count: statsMap[b.slug].count,
            avgRating: Math.round((statsMap[b.slug].totalRating / statsMap[b.slug].count) * 10) / 10,
          }));
        setBrandStats(stats);
      }
      setLoading(false);
    }
    load();
  }, []);

  const totalQuizzes = Object.values(catData).reduce((a, b) => a + b, 0);

  return (
    <div style={{ paddingTop: 100, minHeight: '100vh', paddingBottom: 80 }}>
      <div className="container">
        {/* Header */}
        <div style={{ paddingTop: 60, marginBottom: 60 }}>
          <p className="section__eyebrow">Veriler & İstatistikler</p>
          <h1 className="section__title" style={{ textAlign: 'left', fontSize: 'clamp(1.6rem, 3.5vw, 2.4rem)', marginBottom: 16 }}>
            Platform Analitiği
          </h1>
          <p style={{ color: 'var(--text-secondary)' }}>
            Kullanıcıların hangi segmentte yer aldığı, markalara verilen puanlar ve popülerlik verileri.
          </p>

          {/* Stats Row */}
          <div className="analytics-stats-row">
            {[
              { id: 'quizzes', label: 'Test Tamamlayan', value: totalQuizzes },
              { id: 'reviews', label: 'Marka Yorumu',    value: totalReviews },
              { id: 'brands',  label: 'Değerlendirilen Marka', value: brandStats.length },
            ].map(stat => (
              <div 
                key={stat.id} 
                className="analytics-stat-card analytics-stat-card--clickable" 
                style={{ cursor: 'pointer' }}
                onClick={() => setActiveStat(stat.id)}
              >
                <span className="analytics-stat-value">{stat.value}</span>
                <span className="analytics-stat-label">{stat.label}</span>
              </div>
            ))}
          </div>

          {activeStat === 'quizzes' && (
            <ChartModal title="Test Tamamlayan Segmentler" onClose={() => setActiveStat(null)}>
              <div style={{ padding: '10px 20px 30px' }}>
                <p><strong>Bütçe Dostu (Normal):</strong> {catData.budget || 0}</p>
                <p style={{ marginTop: 12 }}><strong>Orta Düzey:</strong> {catData['mid-range'] || 0}</p>
                <p style={{ marginTop: 12 }}><strong>Üst Düzey (Premium):</strong> {catData.premium || 0}</p>
              </div>
            </ChartModal>
          )}

          {(activeStat === 'reviews' || activeStat === 'brands') && (
            <ChartModal title="Değerlendirilen Tüm Markalar" onClose={() => setActiveStat(null)}>
              <div style={{ maxHeight: '60vh', overflowY: 'auto', padding: '0 20px 20px' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                  <thead>
                    <tr style={{ borderBottom: '1px solid var(--border)', color: 'var(--text-secondary)' }}>
                      <th style={{ padding: '16px 8px' }}>Marka</th>
                      <th style={{ padding: '16px 8px' }}>Yorum Sayısı</th>
                      <th style={{ padding: '16px 8px' }}>Ort. Puan</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[...brandStats].sort((a,b) => b.count - a.count).map(b => (
                      <tr key={b.slug} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                        <td style={{ padding: '16px 8px', color: 'var(--text-primary)' }}>{b.name}</td>
                        <td style={{ padding: '16px 8px', color: 'var(--text-secondary)' }}>{b.count}</td>
                        <td style={{ padding: '16px 8px', color: '#EAEAEA', fontWeight: 600 }}>{b.avgRating.toFixed(1)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </ChartModal>
          )}
        </div>

        {loading ? (
          <div className="loading-container">
            <div className="loading-spinner" />
            <p className="loading-text">Veriler yükleniyor...</p>
          </div>
        ) : (
          <div className="charts-grid">
            <CategoryChart data={catData} />
            {brandStats.length > 0 && <BrandRatingsChart brands={brandStats} />}
            {brandStats.length > 0 && <TopRatedChart brands={brandStats} />}
          </div>
        )}
      </div>
    </div>
  );
}
