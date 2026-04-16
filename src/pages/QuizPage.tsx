import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, RefreshCcw, CheckCircle, Sparkles, Gem, Diamond } from 'lucide-react';
import { supabase } from '../lib/supabase';
import OutfitSection from '../components/OutfitSection';
import { detectStyleProfile, type StyleProfile } from '../data/outfits';

type QuizOption = {
  label: string;
  score: number; // 1=budget, 2=mid, 3=premium
};

type QuizQuestion = {
  id: number;
  category: string; // tema grupları
  text: string;
  options: QuizOption[];
};

// =========================================================
//  BÜYÜK SORU HAVUZU – Her çalıştırmada 5 tanesi rastgele seçilir
// =========================================================
const QUESTION_POOL: QuizQuestion[] = [
  // -- BÜTÇE --
  {
    id: 1,
    category: 'budget',
    text: 'Aylık kıyafet alışverişine ne kadar bütçe ayırıyorsunuz?',
    options: [
      { label: '₺0 – ₺1.000', score: 1 },
      { label: '₺1.000 – ₺3.000', score: 2 },
      { label: '₺3.000 – ₺6.000', score: 2.5 },
      { label: '₺6.000 ve üzeri', score: 3 },
    ],
  },
  {
    id: 2,
    category: 'budget',
    text: 'Yıllık kıyafet harcamanız yaklaşık ne kadar?',
    options: [
      { label: '₺5.000 altı', score: 1 },
      { label: '₺5.000 – ₺15.000', score: 1.5 },
      { label: '₺15.000 – ₺40.000', score: 2.5 },
      { label: '₺40.000 üzeri', score: 3 },
    ],
  },
  {
    id: 3,
    category: 'budget',
    text: 'Bir tek parça kıyafete (örn. gömlek, pantolon) maksimum ne kadar harcarsınız?',
    options: [
      { label: '₺300 altı', score: 1 },
      { label: '₺300 – ₺1.000', score: 1.5 },
      { label: '₺1.000 – ₺3.500', score: 2.5 },
      { label: '₺3.500 üzeri', score: 3 },
    ],
  },
  {
    id: 16,
    category: 'budget',
    text: 'Kaliteli bir kışlık mont/kaban için ne kadar bir bütçe ayırırsınız?',
    options: [
      { label: '₺1.000 – ₺2.500', score: 1 },
      { label: '₺2.500 – ₺6.000', score: 2 },
      { label: '₺6.000 – ₺15.000', score: 2.5 },
      { label: 'Fiyat sınırım yok, ₺15.000+', score: 3 },
    ],
  },
  {
    id: 23,
    category: 'budget',
    text: 'Acil bir davet çıktı, en ufak detayı bile harika olan bir parça alacaksınız:',
    options: [
      { label: 'Bütçemi yormayacak güzel bir parçayı çabucak bulurum', score: 1 },
      { label: 'Fiyatını hak eden güvendiğim bir markaya yönelirim', score: 2 },
      { label: 'Prestijli ve saygın mağazalarda ararım', score: 2.5 },
      { label: 'Tasarımcı butiklerine bakarım', score: 3 },
    ],
  },

  // -- STİL / TERCİH --
  {
    id: 4,
    category: 'style',
    text: 'Hangi tarzdaki kıyafetleri tercih edersiniz?',
    options: [
      { label: 'Günlük & rahat (Casual / Streetwear)', score: 1.5 },
      { label: 'Ofise uygun rahat ama şık (Smart Casual)', score: 2 },
      { label: 'Ciddi, fit ve klasik (Formal)', score: 2.5 },
      { label: 'Lüks, minimal ve zarif (Sartorial)', score: 3 },
    ],
  },
  {
    id: 5,
    category: 'style',
    text: 'Modelinizi en iyi hangi ifade tanımlar?',
    options: [
      { label: 'Sportif, dinamik ve renkli', score: 1.5 },
      { label: 'Minimalist ve trendlere duyarlı', score: 2 },
      { label: 'Klasik, asil ve geleneksel (Old Money)', score: 3 },
      { label: 'Avant-garde, farklı kumaş yapılarıyla cesur', score: 2.5 },
    ],
  },
  {
    id: 6,
    category: 'style',
    text: 'Renk paletiniz genelde nasıldır?',
    options: [
      { label: 'Bol desen, cesur grafikler, logolar', score: 1.5 },
      { label: 'Mevsimine göre canlanan nötr tonlar', score: 2 },
      { label: 'Lacivert, siyah ve gri; jilet gibi net', score: 2.5 },
      { label: 'Krem, bej, ekru gibi sessiz renkler', score: 3 },
    ],
  },
  {
    id: 17,
    category: 'style',
    text: 'Rahat bir cumartesi sabahı kahvesine giderken ne giyersiniz?',
    options: [
      { label: 'Bir eşofman altı, kapüşonlu ve sneaker', score: 1 },
      { label: 'Şık bir denim, temiz tişört veya gömlek', score: 2 },
      { label: 'Keten bir takım veya kaşmir triko takım', score: 2.5 },
      { label: 'Özel kesim dikim ipek karışımlı ince kazak', score: 3 },
    ],
  },
  {
    id: 24,
    category: 'style',
    text: 'Gardırobunuzda ne tip pantolonlar çoğunluktadır?',
    options: [
      { label: 'Rahat kesim kotlar, joggerlar', score: 1 },
      { label: 'Chino pantolonlar, denimler', score: 2 },
      { label: 'Kaliteli yün pantolonlar ve flaneller', score: 3 },
      { label: 'Kişiye özel dikim, kumaş garantili pantolonlar', score: 3 },
    ],
  },

  // -- KALİTE / DEĞER --
  {
    id: 7,
    category: 'quality',
    text: 'Kıyafet denediğinizde ilk neye dokunur veya dikkat edersiniz?',
    options: [
      { label: 'Öncelikle fiyat etiketine bakarım', score: 1 },
      { label: 'Üzerimde duruşuna, fitine ve rengine', score: 2 },
      { label: 'Dikiş sıklığına ve iplik kalitesine', score: 2.5 },
      { label: 'Tamamen doğal materyal olup olmadığına (İpek, Yün)', score: 3 },
    ],
  },
  {
    id: 8,
    category: 'quality',
    text: 'Bir kıyafetin kaç yıl kullanılabilir olmasını beklersiniz?',
    options: [
      { label: '1 sezon tutsun yeter, seneye yeni trend çıkar', score: 1 },
      { label: '2-3 yıl formunu korumasını isterim', score: 2 },
      { label: '5-10 yıl sürecek sağlam temellere yatırım yaparım', score: 3 },
      { label: 'Ömürlük yatırım, hatta miras kalacak kalite ararım', score: 3 },
    ],
  },
  {
    id: 9,
    category: 'quality',
    text: 'Kumaş kalitesi hakkında ne düşünüyorsunuz?',
    options: [
      { label: 'Ütü gerektirmeyen sentetik kullanışlıdır', score: 1 },
      { label: 'Pamuk-polyester karışımları dengelidir', score: 2 },
      { label: 'Tercihim hep \%100 pamuk veya ketendir', score: 2.5 },
      { label: 'Asla kaşmir, alpaka ya da yüksek bükümlü yünden şaşmam', score: 3 },
    ],
  },
  {
    id: 18,
    category: 'quality',
    text: 'Deri ceket veya çanta/ayakkabı alırken yaklaşımınız nedir?',
    options: [
      { label: 'Suni veya vegan deri daha ulaşılabilirdir', score: 1.5 },
      { label: 'Yumuşak orta kalite gerçek deriyi tercih ederim', score: 2 },
      { label: 'Yıllandıkça güzelleşen hakiki deri ararım', score: 2.5 },
      { label: 'Lüks İtalyan meşinleri ve tam el işçiliği şart', score: 3 },
    ],
  },

  // -- ALIŞVERİŞ SIKLIĞI --
  {
    id: 10,
    category: 'frequency',
    text: 'Ne sıklıkla alışveriş yaparsınız?',
    options: [
      { label: 'Her hafta / Sürekli bir şeyler alırım', score: 1 },
      { label: 'Ortalama ayda bir yeni parça katarım', score: 1.5 },
      { label: 'Sezon geçişlerinde topluca alırım', score: 2.5 },
      { label: 'Yılda 1-2 kere ama en seçkin parçaları alırım', score: 3 },
    ],
  },
  {
    id: 27,
    category: 'frequency',
    text: 'Dolabınızda "bunu sadece 1 kez giydim" dediğiniz kıyafet oranı nedir?',
    options: [
      { label: 'Çok fazla, trendlere çabuk kapılırım', score: 1 },
      { label: 'Birkaç tane var, bazen hevesle alıyorum', score: 1.5 },
      { label: 'Neredeyse hiç yok, gardırobum optimize', score: 2.5 },
      { label: 'Hiç yok, attığım her adım bilinçli bir yatırımdır', score: 3 },
    ],
  },

  // -- MARKA BİLİNCİ --
  {
    id: 12,
    category: 'brand',
    text: 'Üzerinizdeki kıyafette marka logosu ne kadar belirgin olmalı?',
    options: [
      { label: 'Büyük logolar ve marka isimleri severim', score: 1.5 },
      { label: 'Ufak, kibar ve zarif logolar tercih ederim', score: 2 },
      { label: 'Logoya gerek yok, kalitesi uzaktan anlaşılsın (Sessiz Lüks)', score: 3 },
      { label: 'Markadan ziyade terzilik konuşmalı', score: 2.5 },
    ],
  },
  {
    id: 15,
    category: 'brand',
    text: '"Sessiz Lüks" (Quiet Luxury) tarzı hakkında ne düşünüyorsunuz?',
    options: [
      { label: 'Çok cansız, kıyafet biraz hareketli olmalı', score: 1 },
      { label: 'Güzel ama fiyatları bana hitap etmiyor', score: 1.5 },
      { label: 'Zarif buluyorum, dolabımı bu yönde şekillendiriyorum', score: 2.5 },
      { label: 'Kesinlikle, hayat mottom ve gardırobum bu temeldedir', score: 3 },
    ],
  },
  {
    id: 19,
    category: 'brand',
    text: 'Değer verdiğiniz birine hediye kıyafet alırken neyi seçersiniz?',
    options: [
      { label: 'Şık ve kolay ulaşılır, popüler ve uygun markaları', score: 1 },
      { label: 'Görünüşü pahalı duran orta segment markaları', score: 2 },
      { label: 'Zanaatkarlığı bilinen köklü markaları', score: 2.5 },
      { label: 'Dünyaca ünlü miras (heritage) moda evlerini', score: 3 },
    ],
  },
  {
    id: 28,
    category: 'brand',
    text: 'Moda trendlerini nasıl takip edersiniz?',
    options: [
      { label: 'Hızlı moda markalarından en son çıkanları kaparak', score: 1 },
      { label: 'Kendime yakışanı alıp trendi kendi stilime uydurarak', score: 2 },
      { label: 'Trendler umrumda değil, kendi imzam olan kalıplarım var', score: 2.5 },
      { label: 'Trend yerine zamansız, decadelere (on yıllara) meydan okuyan stiller seçerim', score: 3 },
    ],
  },

  // -- YAŞAM STİLİ & KİŞİSEL İMAJ --
  {
    id: 20,
    category: 'lifestyle',
    text: 'Günlük hayatınızı genelde tam olarak nasıl bir ortamda geçiriyorsunuz?',
    options: [
      { label: 'Okul kampüsü, serbest meslek, sokak arası', score: 1 },
      { label: 'Klasik ancak rahat (casual) izinli bir ofis', score: 2 },
      { label: 'Dress-code olan ciddi bir iş ortamı, banka/ajans vb.', score: 2.5 },
      { label: 'Üst düzey yöneticilik, premium davetler, kulüpler', score: 3 },
    ],
  },
  {
    id: 29,
    category: 'lifestyle',
    text: 'Eğer bir moda başkenti olsaydınız, hangisi olurdunuz?',
    options: [
      { label: 'Tokyo / Berlin – Hızlı, renkli ve sokak ağırlıklı', score: 1 },
      { label: 'New York – Pratik, smart casual, hareket halinde', score: 2 },
      { label: 'Paris – Avangart, iddialı ve son derece estetik', score: 2.5 },
      { label: 'Milano / Londra – Kökler, zanaat ve kusursuz terzilik', score: 3 },
    ],
  },
  {
    id: 30,
    category: 'lifestyle',
    text: 'Giyim sizin için derinlemesine ne ifade ediyor?',
    options: [
      { label: 'Sadece örtünme, hava durumuna ayak uydurma', score: 1 },
      { label: 'Kendimi iyi hissetme, biraz da karşıya hoş görünme', score: 2 },
      { label: 'Profesyonelliğin bir imzası ve saygı uyandırma aracı', score: 2.5 },
      { label: 'Kişisel heykeltıraşlık, ustalık takdiri ve sosyal bir zırh', score: 3 },
    ],
  },
  {
    id: 31,
    category: 'lifestyle',
    text: 'Kol saati kullanımı tercihiniz nedir?',
    options: [
      { label: 'Akıllı saat (Apple Watch vb) kullanırım, tamamen pratik', score: 1.5 },
      { label: 'Günlük kombinlerimle uyumlu tasarım saatler (Moda markaları)', score: 1.5 },
      { label: 'Giriş/orta düzey sağlam otomatik mekanik saatler (Seiko, Tissot)', score: 2.5 },
      { label: 'Üst düzey mekanik İsviçre saatleri; saat bir yatırımdır', score: 3 },
    ],
  }
];

// =========================================================
//  Yardımcı: Her oturumda 6 soruyu DENGELİ ve RASTGELE seç
// =========================================================
function pickRandomQuestions(pool: QuizQuestion[], count = 6): QuizQuestion[] {
  const chosen = new Set<number>();
  const result: QuizQuestion[] = [];
  const categories = [...new Set(pool.map(q => q.category))];

  function pick1(arr: QuizQuestion[]): QuizQuestion | undefined {
    if (!arr || arr.length === 0) return undefined;
    return arr[Math.floor(Math.random() * arr.length)];
  }

  // Adım 1: Her kategoriden rastgele 1 adet soru al
  for (const cat of categories) {
    const catQs = pool.filter(q => q.category === cat && !chosen.has(q.id));
    const p = pick1(catQs);
    if (p) { result.push(p); chosen.add(p.id); }
  }

  // Adım 2: Geri kalanları havuzdan rastgele çek
  const remaining = pool.filter(q => !chosen.has(q.id));
  const shuffled = [...remaining].sort(() => Math.random() - 0.5);
  for (const q of shuffled) {
    if (result.length >= count) break;
    result.push(q);
    chosen.add(q.id);
  }

  // Adım 3: Final soru dizisini karıştır
  const finalQuestions = result.sort(() => Math.random() - 0.5);

  // Adım 4: Her sorunun şıklarını da karıştır (label+score çifti birlikte kalır)
  return finalQuestions.map(q => ({
    ...q,
    options: [...q.options].sort(() => Math.random() - 0.5),
  }));
}

// =========================================================
//  Kategori hesaplama
// =========================================================
const CATEGORY_MAP: Record<string, {
  slug: string; name: string; color: string; desc: string; priceRange: string;
}> = {
  budget: {
    slug: 'budget',
    name: 'Normal (Ekonomik)',
    color: 'var(--budget-color)',
    desc: 'Bütçe dostu markalar senin için mükemmel! LC Waikiki, DeFacto, Uniqlo gibi markalarla şık ve kaliteli görünebilirsin.',
    priceRange: '₺0 – ₺2.000/ay',
  },
  'mid-range': {
    slug: 'mid-range',
    name: 'Orta Düzey',
    color: 'var(--mid-color)',
    desc: 'Fiyat-kalite dengesini mükemmel kuran orta segment markalar senin için ideal! Zara, Mango, Diesel gibi markalar tam sana göre.',
    priceRange: '₺2.000 – ₺6.000/ay',
  },
  premium: {
    slug: 'premium',
    name: 'Üst Düzey (Premium)',
    color: 'var(--premium-color)',
    desc: 'Lüks ve prestij senin için öncelik! Ralph Lauren, Burberry, Loro Piana gibi ikonik markalar seni bekliyor.',
    priceRange: '₺6.000+/ay',
  },
};

function getCategory(scores: number[]): string {
  const avg = scores.reduce((a, b) => a + b, 0) / scores.length;
  if (avg < 1.8) return 'budget';
  if (avg < 2.5) return 'mid-range';
  return 'premium';
}

// =========================================================
//  COMPONENT
// =========================================================
export default function QuizPage() {
  // Her sayfa yüklendiğinde rastgele 6 soru oluştur
  const questions = useMemo(() => pickRandomQuestions(QUESTION_POOL, 6), []);

  const [current, setCurrent] = useState(0);
  const [scores, setScores] = useState<number[]>([]);
  const [selected, setSelected] = useState<number | null>(null);
  const [result, setResult] = useState<string | null>(null);
  const [styleProfile, setStyleProfile] = useState<StyleProfile>('casual');
  const [selectedLabels, setSelectedLabels] = useState<string[]>([]);

  const question = questions[current];
  const progress = (current / questions.length) * 100;

  async function handleNext() {
    if (selected === null) return;
    const score = question.options[selected].score;
    const optionLabel = question.options[selected].label;
    const newScores = [...scores, score];
    const newLabels = [...selectedLabels, optionLabel];

    if (current + 1 >= questions.length) {
      const cat = getCategory(newScores);
      const style = detectStyleProfile(newLabels);
      setScores(newScores);
      setSelectedLabels(newLabels);
      setStyleProfile(style);
      setResult(cat);

      // Save to database (fail silently)
      const avgScore = newScores.reduce((a, b) => a + b, 0) / newScores.length;
      try {
        await supabase.from('quiz_results').insert({
          category: cat,
          score_avg: Math.round(avgScore * 100) / 100,
        });
      } catch (_) { /* ignore */ }
    } else {
      setScores(newScores);
      setSelectedLabels(newLabels);
      setCurrent(current + 1);
      setSelected(null);
    }
  }

  function handleRestart() {
    // Sayfayı yeniliyoruz ki yeni sorular gelsin
    window.location.reload();
  }

  // ---- RESULT SCREEN ----
  if (result) {
    const cat = CATEGORY_MAP[result];
    return (
      <div className="quiz-page quiz-page--result">
        <div className="container">
          <div className="quiz-result-layout">
            {/* Sol: Sonuç Kartı */}
            <div className="quiz-result">
              <div className="quiz-result__icon">
                {cat.slug === 'budget' && <Sparkles size={56} color={cat.color} />}
                {cat.slug === 'mid-range' && <Gem size={56} color={cat.color} />}
                {cat.slug === 'premium' && <Diamond size={56} color={cat.color} />}
              </div>
              <p className="quiz-result__label">Senin için önerilen kategori</p>
              <h2 className="quiz-result__category" style={{ color: cat.color }}>{cat.name}</h2>
              <span
                className="quiz-result__price-badge"
                style={{ background: `${cat.color}20`, color: cat.color }}
              >
                {cat.priceRange}
              </span>
              <p className="quiz-result__desc">{cat.desc}</p>
              <div className="quiz-result__actions">
                <Link to={`/brands/${cat.slug}`} className="btn btn--primary" style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                  <ShoppingBag size={18} /> Markaları Gör
                </Link>
                <button onClick={handleRestart} className="btn btn--secondary" style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                  <RefreshCcw size={18} /> Tekrar Dene
                </button>
                <Link to="/brands" className="btn btn--secondary">
                  Tüm Markalar
                </Link>
              </div>
            </div>

            {/* Sağ: Kombin Önerileri */}
            <OutfitSection
              category={cat.slug as 'budget' | 'mid-range' | 'premium'}
              styleProfile={styleProfile}
            />
          </div>
        </div>
      </div>
    );
  }

  // ---- QUESTION SCREEN ----
  return (
    <div className="quiz-page">
      <div className="container quiz-wrapper">
        {/* Progress */}
        <div className="quiz-progress">
          <div className="quiz-progress__bar">
            <div className="quiz-progress__fill" style={{ width: `${progress}%` }} />
          </div>
          <p className="quiz-progress__text">
            Soru {current + 1} / {questions.length}
          </p>
        </div>

        {/* Question */}
        <div className="quiz-question" key={current}>
          <p className="quiz-question__number">Soru {current + 1}</p>
          <h2 className="quiz-question__text">{question.text}</h2>
          <div className="quiz-options">
            {question.options.map((opt, idx) => (
              <button
                key={idx}
                className={`quiz-option ${selected === idx ? 'selected' : ''}`}
                onClick={() => setSelected(idx)}
              >
                <span className="quiz-option__letter">
                  {String.fromCharCode(65 + idx)}
                </span>
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Navigation */}
        <div className="quiz-nav">
          {current > 0 ? (
            <button
              className="btn btn--secondary"
              onClick={() => {
                setCurrent(current - 1);
                setScores(scores.slice(0, -1));
                setSelected(null);
              }}
            >
              ← Geri
            </button>
          ) : (
            <Link to="/" className="btn btn--secondary">← Ana Sayfa</Link>
          )}
          <button
            className="btn btn--primary"
            onClick={handleNext}
            disabled={selected === null}
            style={{
              opacity: selected === null ? 0.5 : 1,
              cursor: selected === null ? 'not-allowed' : 'pointer',
            }}
          >
            {current + 1 >= questions.length ? (
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                <CheckCircle size={16} /> Sonucu Gör
              </span>
            ) : 'Sonraki →'}
          </button>
        </div>
      </div>
    </div>
  );
}
