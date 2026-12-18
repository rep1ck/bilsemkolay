// BilsemKolay Soru Bankası
// Her soru: text, visual (SVG string veya null), options (text veya SVG), correctIndex, explanation, tip

const CATEGORIES = {
  oruntu: { name: "Örüntü", icon: "🔄", desc: "Sıradaki şekli veya sayıyı bul" },
  matris: { name: "Matris", icon: "🧩", desc: "Kuralı bul, boşluğu doldur" },
  benzesim: { name: "Benzeşim", icon: "🔗", desc: "İlişkiyi bul ve uygula" },
  golge: { name: "Gölge", icon: "🌑", desc: "Doğru silueti seç" },
  difolan: { name: "Farklı Olan", icon: "🔍", desc: "Hangisi diğerlerinden farklı?" },
  sifre: { name: "Şifreleme", icon: "🔐", desc: "Kodları çöz" },
  kup: { name: "Küp & Uzamsal", icon: "🧊", desc: "3 boyutlu düşünme" },
  bellek: { name: "Görsel Bellek", icon: "👁️", desc: "Dikkat ve hafıza" }
};

const QUESTIONS = {
  // ==================== 1. SINIF ====================
  1: {
    oruntu: [
      {
        id: "1-oruntu-1",
        text: "Sıradaki şekil hangisi olmalı?",
        visual: `<svg width="320" height="80" viewBox="0 0 320 80">
          <circle cx="40" cy="40" r="22" fill="#6366f1"/>
          <rect x="90" y="18" width="44" height="44" rx="6" fill="#22c55e"/>
          <circle cx="180" cy="40" r="22" fill="#6366f1"/>
          <rect x="230" y="18" width="44" height="44" rx="6" fill="#22c55e"/>
          <text x="300" y="48" font-size="28" fill="#64748b">?</text>
        </svg>`,
        options: [
          `<svg width="60" height="60"><circle cx="30" cy="30" r="22" fill="#6366f1"/></svg>`,
          `<svg width="60" height="60"><rect x="8" y="8" width="44" height="44" rx="6" fill="#22c55e"/></svg>`,
          `<svg width="60" height="60"><polygon points="30,8 52,52 8,52" fill="#f59e0b"/></svg>`,
          `<svg width="60" height="60"><circle cx="30" cy="30" r="22" fill="#ef4444"/></svg>`
        ],
        correct: 0,
        explanation: "Sıra şöyle: Mavi daire → Yeşil kare → Mavi daire → Yeşil kare → ... Yani sıradaki mavi daire olmalı.",
        tip: "Çocuğa 'hangi şekil tekrar ediyor?' diye sorun. Renk ve şekil değişimine dikkat etmesini sağlayın."
      },
      {
        id: "1-oruntu-2",
        text: "Sıradaki sayı hangisi?",
        visual: `<div style="font-size:2rem;font-weight:800;letter-spacing:8px;color:#1e293b">2  4  6  8  ?</div>`,
        options: ["9", "10", "12", "7"],
        correct: 1,
        explanation: "Her seferinde 2 artıyor: 2+2=4, 4+2=6, 6+2=8, 8+2=10.",
        tip: "Parmakla sayarak veya 2’şer 2’şer sayma pratiği yaptırın."
      },
      {
        id: "1-oruntu-3",
        text: "Sıradaki şekil hangisi?",
        visual: `<svg width="340" height="70" viewBox="0 0 340 70">
          <circle cx="30" cy="35" r="18" fill="#f59e0b"/>
          <circle cx="80" cy="35" r="18" fill="#f59e0b"/>
          <rect x="120" y="17" width="36" height="36" rx="4" fill="#6366f1"/>
          <circle cx="190" cy="35" r="18" fill="#f59e0b"/>
          <circle cx="240" cy="35" r="18" fill="#f59e0b"/>
          <text x="300" y="42" font-size="26" fill="#64748b">?</text>
        </svg>`,
        options: [
          `<svg width="50" height="50"><circle cx="25" cy="25" r="18" fill="#f59e0b"/></svg>`,
          `<svg width="50" height="50"><rect x="7" y="7" width="36" height="36" rx="4" fill="#6366f1"/></svg>`,
          `<svg width="50" height="50"><circle cx="25" cy="25" r="18" fill="#22c55e"/></svg>`,
          `<svg width="50" height="50"><rect x="7" y="7" width="36" height="36" rx="4" fill="#ef4444"/></svg>`
        ],
        correct: 1,
        explanation: "İki sarı daire, bir mavi kare tekrar ediyor. Sıradaki mavi kare.",
        tip: "Grupları eliyle ayırarak göstermesini isteyin (2 daire + 1 kare)."
      },
      {
        id: "1-oruntu-4",
        text: "Boşluğa hangi şekil gelmeli?",
        visual: `<svg width="280" height="80" viewBox="0 0 280 80">
          <polygon points="40,15 65,55 15,55" fill="#ef4444"/>
          <polygon points="110,15 135,55 85,55" fill="#22c55e"/>
          <polygon points="180,15 205,55 155,55" fill="#ef4444"/>
          <text x="240" y="48" font-size="28" fill="#64748b">?</text>
        </svg>`,
        options: [
          `<svg width="50" height="50"><polygon points="25,8 42,42 8,42" fill="#22c55e"/></svg>`,
          `<svg width="50" height="50"><polygon points="25,8 42,42 8,42" fill="#ef4444"/></svg>`,
          `<svg width="50" height="50"><circle cx="25" cy="25" r="18" fill="#6366f1"/></svg>`,
          `<svg width="50" height="50"><rect x="8" y="8" width="34" height="34" fill="#f59e0b"/></svg>`
        ],
        correct: 0,
        explanation: "Kırmızı üçgen → Yeşil üçgen → Kırmızı üçgen → Yeşil üçgen. Sıradaki yeşil üçgen.",
        tip: "Renk sırasına odaklanın. Şekil aynı, sadece renk değişiyor."
      },
      {
        id: "1-oruntu-5",
        text: "Sıradaki sayı kaçtır?",
        visual: `<div style="font-size:2rem;font-weight:800;letter-spacing:10px">5  10  15  20  ?</div>`,
        options: ["25", "30", "22", "15"],
        correct: 0,
        explanation: "Her seferinde 5 artıyor. 20 + 5 = 25.",
        tip: "5’er 5’er sayma alıştırması yaptırın."
      }
    ],

    matris: [
      {
        id: "1-matris-1",
        text: "Boş kutuya hangi şekil gelmeli?",
        visual: `<svg width="220" height="220" viewBox="0 0 220 220">
          <!-- Grid -->
          <rect x="10" y="10" width="60" height="60" fill="#f1f5f9" stroke="#94a3b8" stroke-width="2"/>
          <rect x="80" y="10" width="60" height="60" fill="#f1f5f9" stroke="#94a3b8" stroke-width="2"/>
          <rect x="150" y="10" width="60" height="60" fill="#f1f5f9" stroke="#94a3b8" stroke-width="2"/>
          <rect x="10" y="80" width="60" height="60" fill="#f1f5f9" stroke="#94a3b8" stroke-width="2"/>
          <rect x="80" y="80" width="60" height="60" fill="#f1f5f9" stroke="#94a3b8" stroke-width="2"/>
          <rect x="150" y="80" width="60" height="60" fill="#f1f5f9" stroke="#94a3b8" stroke-width="2"/>
          <rect x="10" y="150" width="60" height="60" fill="#f1f5f9" stroke="#94a3b8" stroke-width="2"/>
          <rect x="80" y="150" width="60" height="60" fill="#f1f5f9" stroke="#94a3b8" stroke-width="2"/>
          <rect x="150" y="150" width="60" height="60" fill="#e0e7ff" stroke="#6366f1" stroke-width="3"/>
          <!-- Shapes -->
          <circle cx="40" cy="40" r="18" fill="#6366f1"/>
          <circle cx="110" cy="40" r="18" fill="#6366f1"/>
          <circle cx="180" cy="40" r="18" fill="#6366f1"/>
          <rect x="22" y="92" width="36" height="36" rx="4" fill="#22c55e"/>
          <rect x="92" y="92" width="36" height="36" rx="4" fill="#22c55e"/>
          <rect x="162" y="92" width="36" height="36" rx="4" fill="#22c55e"/>
          <polygon points="40,162 58,198 22,198" fill="#f59e0b"/>
          <polygon points="110,162 128,198 92,198" fill="#f59e0b"/>
          <text x="170" y="190" font-size="28" fill="#6366f1" font-weight="bold">?</text>
        </svg>`,
        options: [
          `<svg width="50" height="50"><circle cx="25" cy="25" r="18" fill="#6366f1"/></svg>`,
          `<svg width="50" height="50"><rect x="7" y="7" width="36" height="36" rx="4" fill="#22c55e"/></svg>`,
          `<svg width="50" height="50"><polygon points="25,8 42,42 8,42" fill="#f59e0b"/></svg>`,
          `<svg width="50" height="50"><rect x="7" y="7" width="36" height="36" rx="4" fill="#ef4444"/></svg>`
        ],
        correct: 2,
        explanation: "Her satırda aynı şekil var: 1. satır daireler, 2. satır kareler, 3. satır üçgenler. Boş yer sarı üçgen olmalı.",
        tip: "Satırlara bakmasını söyleyin. Her satırda şekiller aynı mı?"
      },
      {
        id: "1-matris-2",
        text: "Eksik parçayı bul",
        visual: `<svg width="200" height="140" viewBox="0 0 200 140">
          <rect x="20" y="20" width="50" height="50" fill="#6366f1"/>
          <rect x="80" y="20" width="50" height="50" fill="#22c55e"/>
          <rect x="140" y="20" width="50" height="50" fill="#f59e0b"/>
          <rect x="20" y="80" width="50" height="50" fill="#22c55e"/>
          <rect x="80" y="80" width="50" height="50" fill="#f59e0b"/>
          <rect x="140" y="80" width="50" height="50" fill="#e0e7ff" stroke="#6366f1" stroke-width="3" stroke-dasharray="6"/>
          <text x="155" y="112" font-size="24" fill="#6366f1">?</text>
        </svg>`,
        options: [
          `<svg width="50" height="50"><rect width="50" height="50" fill="#6366f1"/></svg>`,
          `<svg width="50" height="50"><rect width="50" height="50" fill="#22c55e"/></svg>`,
          `<svg width="50" height="50"><rect width="50" height="50" fill="#f59e0b"/></svg>`,
          `<svg width="50" height="50"><rect width="50" height="50" fill="#ef4444"/></svg>`
        ],
        correct: 0,
        explanation: "Renkler çapraz ilerliyor gibi düşünülebilir ama daha basit: üst sırada mavi-yeşil-turuncu, altta yeşil-turuncu-mavi olmalı (kayma).",
        tip: "Üst sıradaki renk sırasına bakıp alt sırayı tahmin etmesini isteyin."
      }
    ],

    benzesim: [
      {
        id: "1-benzesim-1",
        text: "İlişkiyi bul: Büyük daire → Küçük daire ise Büyük kare → ?",
        visual: `<svg width="300" height="80" viewBox="0 0 300 80">
          <circle cx="40" cy="40" r="28" fill="#6366f1"/>
          <text x="80" y="48" font-size="24">→</text>
          <circle cx="130" cy="40" r="14" fill="#6366f1"/>
          <text x="170" y="48" font-size="24">ise</text>
          <rect x="210" y="12" width="50" height="50" rx="4" fill="#22c55e"/>
          <text x="270" y="48" font-size="24">→ ?</text>
        </svg>`,
        options: [
          `<svg width="50" height="50"><rect x="12" y="12" width="26" height="26" rx="3" fill="#22c55e"/></svg>`,
          `<svg width="50" height="50"><rect x="5" y="5" width="40" height="40" rx="4" fill="#22c55e"/></svg>`,
          `<svg width="50" height="50"><circle cx="25" cy="25" r="20" fill="#6366f1"/></svg>`,
          `<svg width="50" height="50"><polygon points="25,5 45,45 5,45" fill="#f59e0b"/></svg>`
        ],
        correct: 0,
        explanation: "Büyük → Küçük ilişkisi var. Büyük yeşil kare olunca küçük yeşil kare gelmeli.",
        tip: "'Büyüğü küçültüyoruz' diye açıklayın. Aynı şekil, sadece boyutu değişiyor."
      },
      {
        id: "1-benzesim-2",
        text: "Elma → Meyve ise Havuç → ?",
        visual: `<div style="font-size:1.5rem;font-weight:700;text-align:center">🍎 → Meyve &nbsp;&nbsp;|&nbsp;&nbsp; 🥕 → ?</div>`,
        options: ["Sebze", "Meyve", "Hayvan", "Renk"],
        correct: 0,
        explanation: "Elma bir meyvedir. Havuç ise bir sebzedir.",
        tip: "Gerçek hayattan örneklerle ilişki kurmasını sağlayın."
      }
    ],

    difolan: [
      {
        id: "1-difolan-1",
        text: "Hangisi diğerlerinden farklı?",
        visual: ``,
        options: [
          `<svg width="60" height="60"><circle cx="30" cy="30" r="22" fill="#6366f1"/></svg>`,
          `<svg width="60" height="60"><circle cx="30" cy="30" r="22" fill="#6366f1"/></svg>`,
          `<svg width="60" height="60"><rect x="10" y="10" width="40" height="40" rx="4" fill="#6366f1"/></svg>`,
          `<svg width="60" height="60"><circle cx="30" cy="30" r="22" fill="#6366f1"/></svg>`
        ],
        correct: 2,
        explanation: "Üç tane daire var, bir tane kare var. Farklı olan kare.",
        tip: "Şekillere tek tek baktırın. 'Hepsi aynı mı?' diye sorun."
      },
      {
        id: "1-difolan-2",
        text: "Hangisi diğerlerinden farklı?",
        visual: ``,
        options: [
          `<svg width="60" height="60"><circle cx="30" cy="30" r="22" fill="#22c55e"/></svg>`,
          `<svg width="60" height="60"><circle cx="30" cy="30" r="22" fill="#22c55e"/></svg>`,
          `<svg width="60" height="60"><circle cx="30" cy="30" r="22" fill="#22c55e"/></svg>`,
          `<svg width="60" height="60"><circle cx="30" cy="30" r="22" fill="#ef4444"/></svg>`
        ],
        correct: 3,
        explanation: "Üç yeşil daire, bir kırmızı daire. Farklı olan kırmızı olan.",
        tip: "Renk farkına dikkat çekin."
      }
    ],

    golge: [
      {
        id: "1-golge-1",
        text: "Bu şeklin gölgesi hangisi?",
        visual: `<svg width="100" height="100" viewBox="0 0 100 100">
          <circle cx="50" cy="50" r="35" fill="#6366f1"/>
        </svg>`,
        options: [
          `<svg width="70" height="70"><circle cx="35" cy="35" r="30" fill="#1e293b"/></svg>`,
          `<svg width="70" height="70"><rect x="10" y="10" width="50" height="50" fill="#1e293b"/></svg>`,
          `<svg width="70" height="70"><polygon points="35,5 65,65 5,65" fill="#1e293b"/></svg>`,
          `<svg width="70" height="70"><circle cx="35" cy="35" r="20" fill="#1e293b"/></svg>`
        ],
        correct: 0,
        explanation: "Dairenin gölgesi de daire şeklinde olur. Büyük siyah daire doğru olan.",
        tip: "Gerçek bir nesnenin gölgesine bakarak örnek gösterin."
      }
    ],

    sifre: [
      {
        id: "1-sifre-1",
        text: "△ = 1, □ = 2 ise △□△ = ?",
        visual: `<div style="font-size:1.6rem;font-weight:700;text-align:center">△ = 1 &nbsp;&nbsp; □ = 2<br><br>△ □ △ = ?</div>`,
        options: ["121", "212", "112", "221"],
        correct: 0,
        explanation: "△=1, □=2 → 1 2 1 yani 121.",
        tip: "Her şeklin yerine sayıyı yazmasını isteyin."
      },
      {
        id: "1-sifre-2",
        text: "⭐ = 3, ● = 1 ise ⭐●⭐ = ?",
        visual: `<div style="font-size:1.6rem;font-weight:700;text-align:center">⭐ = 3 &nbsp;&nbsp; ● = 1<br><br>⭐ ● ⭐ = ?</div>`,
        options: ["313", "131", "331", "113"],
        correct: 0,
        explanation: "3 1 3 → 313.",
        tip: "Soldan sağa sırayla sayıları yazın."
      }
    ],

    bellek: [
      {
        id: "1-bellek-1",
        text: "Bu resme 5 saniye bak, sonra aynı olanı bul! (Şimdilik direkt seçenekler var)",
        visual: `<svg width="120" height="80" viewBox="0 0 120 80">
          <circle cx="30" cy="40" r="20" fill="#6366f1"/>
          <rect x="60" y="20" width="40" height="40" rx="4" fill="#22c55e"/>
        </svg>`,
        options: [
          `<svg width="80" height="50"><circle cx="20" cy="25" r="15" fill="#6366f1"/><rect x="45" y="10" width="30" height="30" rx="3" fill="#22c55e"/></svg>`,
          `<svg width="80" height="50"><rect x="5" y="10" width="30" height="30" rx="3" fill="#6366f1"/><circle cx="60" cy="25" r="15" fill="#22c55e"/></svg>`,
          `<svg width="80" height="50"><circle cx="20" cy="25" r="15" fill="#f59e0b"/><rect x="45" y="10" width="30" height="30" rx="3" fill="#22c55e"/></svg>`,
          `<svg width="80" height="50"><circle cx="20" cy="25" r="15" fill="#6366f1"/><circle cx="60" cy="25" r="15" fill="#22c55e"/></svg>`
        ],
        correct: 0,
        explanation: "Solda mavi daire, sağda yeşil kare olan resim orijinalle aynı.",
        tip: "Gerçek uygulamada önce resmi gösterip kapatırsınız. Burada pratik için açık bırakıldı."
      }
    ],

    kup: [
      {
        id: "1-kup-1",
        text: "Kaç tane küp var?",
        visual: `<svg width="140" height="120" viewBox="0 0 140 120">
          <!-- Simple 2-cube stack -->
          <rect x="40" y="50" width="50" height="50" fill="#818cf8" stroke="#4f46e5" stroke-width="2"/>
          <rect x="40" y="20" width="50" height="50" fill="#a5b4fc" stroke="#4f46e5" stroke-width="2"/>
          <polygon points="90,20 110,35 110,85 90,70" fill="#6366f1" stroke="#4f46e5" stroke-width="2"/>
          <polygon points="40,20 90,20 110,35 60,35" fill="#c7d2fe" stroke="#4f46e5" stroke-width="2"/>
        </svg>`,
        options: ["1", "2", "3", "4"],
        correct: 1,
        explanation: "Üst üste 2 küp var.",
        tip: "Küpleri parmakla saymasını isteyin. Arkada gizli küp var mı diye sorun."
      }
    ]
  },

  // ==================== 2. SINIF ====================
  2: {
    oruntu: [
      {
        id: "2-oruntu-1",
        text: "Sıradaki şekil hangisi?",
        visual: `<svg width="360" height="70" viewBox="0 0 360 70">
          <circle cx="30" cy="35" r="16" fill="#ef4444"/>
          <circle cx="70" cy="35" r="16" fill="#22c55e"/>
          <circle cx="110" cy="35" r="16" fill="#6366f1"/>
          <circle cx="150" cy="35" r="16" fill="#ef4444"/>
          <circle cx="190" cy="35" r="16" fill="#22c55e"/>
          <circle cx="230" cy="35" r="16" fill="#6366f1"/>
          <circle cx="270" cy="35" r="16" fill="#ef4444"/>
          <text x="320" y="42" font-size="24" fill="#64748b">?</text>
        </svg>`,
        options: [
          `<svg width="40" height="40"><circle cx="20" cy="20" r="16" fill="#22c55e"/></svg>`,
          `<svg width="40" height="40"><circle cx="20" cy="20" r="16" fill="#6366f1"/></svg>`,
          `<svg width="40" height="40"><circle cx="20" cy="20" r="16" fill="#ef4444"/></svg>`,
          `<svg width="40" height="40"><circle cx="20" cy="20" r="16" fill="#f59e0b"/></svg>`
        ],
        correct: 0,
        explanation: "Kırmızı-Yeşil-Mavi sırası tekrar ediyor. Son kırmızıdan sonra yeşil gelir.",
        tip: "3’lü gruplar halinde bakmasını söyleyin."
      },
      {
        id: "2-oruntu-2",
        text: "Sıradaki sayı?",
        visual: `<div style="font-size:1.8rem;font-weight:800;letter-spacing:8px">3  6  12  24  ?</div>`,
        options: ["36", "48", "30", "42"],
        correct: 1,
        explanation: "Her seferinde 2 ile çarpılıyor: 3×2=6, 6×2=12, 12×2=24, 24×2=48.",
        tip: "Çarpma ilişkisini fark etmesini sağlayın."
      },
      {
        id: "2-oruntu-3",
        text: "Sıradaki şekil?",
        visual: `<svg width="320" height="80" viewBox="0 0 320 80">
          <rect x="20" y="25" width="30" height="30" fill="#6366f1"/>
          <rect x="70" y="15" width="40" height="40" fill="#6366f1"/>
          <rect x="130" y="25" width="30" height="30" fill="#6366f1"/>
          <rect x="180" y="15" width="40" height="40" fill="#6366f1"/>
          <rect x="240" y="25" width="30" height="30" fill="#6366f1"/>
          <text x="290" y="48" font-size="24">?</text>
        </svg>`,
        options: [
          `<svg width="50" height="50"><rect x="5" y="5" width="40" height="40" fill="#6366f1"/></svg>`,
          `<svg width="50" height="50"><rect x="10" y="10" width="30" height="30" fill="#6366f1"/></svg>`,
          `<svg width="50" height="50"><circle cx="25" cy="25" r="18" fill="#6366f1"/></svg>`,
          `<svg width="50" height="50"><rect x="5" y="5" width="40" height="40" fill="#22c55e"/></svg>`
        ],
        correct: 0,
        explanation: "Küçük-büyük-küçük-büyük sırası var. Sıradaki büyük kare.",
        tip: "Boyut değişimine odaklanın."
      }
    ],

    matris: [
      {
        id: "2-matris-1",
        text: "Boş kutuya ne gelmeli?",
        visual: `<svg width="200" height="200" viewBox="0 0 200 200">
          <rect x="10" y="10" width="55" height="55" fill="#f1f5f9" stroke="#94a3b8"/>
          <rect x="75" y="10" width="55" height="55" fill="#f1f5f9" stroke="#94a3b8"/>
          <rect x="140" y="10" width="55" height="55" fill="#f1f5f9" stroke="#94a3b8"/>
          <rect x="10" y="75" width="55" height="55" fill="#f1f5f9" stroke="#94a3b8"/>
          <rect x="75" y="75" width="55" height="55" fill="#f1f5f9" stroke="#94a3b8"/>
          <rect x="140" y="75" width="55" height="55" fill="#f1f5f9" stroke="#94a3b8"/>
          <rect x="10" y="140" width="55" height="55" fill="#f1f5f9" stroke="#94a3b8"/>
          <rect x="75" y="140" width="55" height="55" fill="#f1f5f9" stroke="#94a3b8"/>
          <rect x="140" y="140" width="55" height="55" fill="#e0e7ff" stroke="#6366f1" stroke-width="3"/>
          <circle cx="37" cy="37" r="15" fill="#ef4444"/>
          <circle cx="102" cy="37" r="15" fill="#22c55e"/>
          <circle cx="167" cy="37" r="15" fill="#6366f1"/>
          <circle cx="37" cy="102" r="15" fill="#22c55e"/>
          <circle cx="102" cy="102" r="15" fill="#6366f1"/>
          <circle cx="167" cy="102" r="15" fill="#ef4444"/>
          <circle cx="37" cy="167" r="15" fill="#6366f1"/>
          <circle cx="102" cy="167" r="15" fill="#ef4444"/>
          <text x="157" y="175" font-size="22" fill="#6366f1">?</text>
        </svg>`,
        options: [
          `<svg width="40" height="40"><circle cx="20" cy="20" r="15" fill="#22c55e"/></svg>`,
          `<svg width="40" height="40"><circle cx="20" cy="20" r="15" fill="#ef4444"/></svg>`,
          `<svg width="40" height="40"><circle cx="20" cy="20" r="15" fill="#6366f1"/></svg>`,
          `<svg width="40" height="40"><circle cx="20" cy="20" r="15" fill="#f59e0b"/></svg>`
        ],
        correct: 0,
        explanation: "Her satırda kırmızı, yeşil, mavi renkleri bir kez var (farklı sırayla). Son satırda kırmızı ve mavi kullanılmış, eksik yeşil.",
        tip: "Her satırdaki renkleri saydırın."
      }
    ],

    benzesim: [
      {
        id: "2-benzesim-1",
        text: "Kuş → Uçmak ise Balık → ?",
        visual: `<div style="font-size:1.4rem;font-weight:700;text-align:center">🐦 → Uçmak &nbsp;|&nbsp; 🐟 → ?</div>`,
        options: ["Yüzmek", "Koşmak", "Uçmak", "Zıplamak"],
        correct: 0,
        explanation: "Kuşun hareketi uçmaktır. Balığın hareketi yüzmektir.",
        tip: "Hayvanların temel hareketlerini sorun."
      },
      {
        id: "2-benzesim-2",
        text: "Kalem → Yazmak ise Makas → ?",
        visual: `<div style="font-size:1.4rem;font-weight:700;text-align:center">✏️ → Yazmak &nbsp;|&nbsp; ✂️ → ?</div>`,
        options: ["Kesmek", "Yapıştırmak", "Boyamak", "Silmek"],
        correct: 0,
        explanation: "Kalem yazmak için, makas kesmek için kullanılır.",
        tip: "Eşyaların ne işe yaradığını düşünmesini sağlayın."
      }
    ],

    sifre: [
      {
        id: "2-sifre-1",
        text: "A=1, B=2, C=3 ise CAB = ?",
        visual: `<div style="font-size:1.5rem;font-weight:700;text-align:center">A=1 &nbsp; B=2 &nbsp; C=3<br><br>C A B = ?</div>`,
        options: ["312", "123", "321", "213"],
        correct: 0,
        explanation: "C=3, A=1, B=2 → 312",
        tip: "Harflerin sırasını sayılara çevirin."
      }
    ],

    difolan: [
      {
        id: "2-difolan-1",
        text: "Hangisi diğerlerinden farklı?",
        visual: ``,
        options: [
          `<svg width="60" height="60"><rect x="10" y="10" width="40" height="40" fill="#6366f1"/><circle cx="30" cy="30" r="10" fill="white"/></svg>`,
          `<svg width="60" height="60"><rect x="10" y="10" width="40" height="40" fill="#6366f1"/><circle cx="30" cy="30" r="10" fill="white"/></svg>`,
          `<svg width="60" height="60"><rect x="10" y="10" width="40" height="40" fill="#6366f1"/><rect x="20" y="20" width="20" height="20" fill="white"/></svg>`,
          `<svg width="60" height="60"><rect x="10" y="10" width="40" height="40" fill="#6366f1"/><circle cx="30" cy="30" r="10" fill="white"/></svg>`
        ],
        correct: 2,
        explanation: "Üçünde içte daire var, birinde içte kare var. Farklı olan içi kare olan.",
        tip: "İç kısımlara dikkat etmesini söyleyin."
      }
    ],

    golge: [
      {
        id: "2-golge-1",
        text: "Bu üçgenin gölgesi hangisi?",
        visual: `<svg width="90" height="90"><polygon points="45,10 80,75 10,75" fill="#f59e0b"/></svg>`,
        options: [
          `<svg width="70" height="70"><polygon points="35,5 65,60 5,60" fill="#1e293b"/></svg>`,
          `<svg width="70" height="70"><circle cx="35" cy="35" r="28" fill="#1e293b"/></svg>`,
          `<svg width="70" height="70"><rect x="10" y="10" width="50" height="50" fill="#1e293b"/></svg>`,
          `<svg width="70" height="70"><polygon points="35,60 65,5 5,5" fill="#1e293b"/></svg>`
        ],
        correct: 0,
        explanation: "Üçgenin gölgesi de üçgen şeklindedir (aynı yönelimde).",
        tip: "Gölge, şeklin karanlık siluetidir."
      }
    ],

    kup: [
      {
        id: "2-kup-1",
        text: "Şekilde kaç küp kullanılmış?",
        visual: `<svg width="160" height="130" viewBox="0 0 160 130">
          <rect x="30" y="60" width="45" height="45" fill="#818cf8" stroke="#4f46e5" stroke-width="2"/>
          <rect x="75" y="60" width="45" height="45" fill="#818cf8" stroke="#4f46e5" stroke-width="2"/>
          <rect x="52" y="30" width="45" height="45" fill="#a5b4fc" stroke="#4f46e5" stroke-width="2"/>
        </svg>`,
        options: ["2", "3", "4", "5"],
        correct: 1,
        explanation: "Altta 2 küp, üstte 1 küp olmak üzere toplam 3 küp var.",
        tip: "Katman katman saymasını isteyin."
      }
    ],

    bellek: [
      {
        id: "2-bellek-1",
        text: "Bu üç şekli aklında tut, aynı olanı bul",
        visual: `<svg width="180" height="60" viewBox="0 0 180 60">
          <circle cx="30" cy="30" r="18" fill="#ef4444"/>
          <rect x="70" y="12" width="36" height="36" fill="#22c55e"/>
          <polygon points="150,10 170,50 130,50" fill="#6366f1"/>
        </svg>`,
        options: [
          `<svg width="100" height="40"><circle cx="15" cy="20" r="12" fill="#ef4444"/><rect x="40" y="8" width="24" height="24" fill="#22c55e"/><polygon points="85,6 98,34 72,34" fill="#6366f1"/></svg>`,
          `<svg width="100" height="40"><rect x="5" y="8" width="24" height="24" fill="#ef4444"/><circle cx="55" cy="20" r="12" fill="#22c55e"/><polygon points="85,6 98,34 72,34" fill="#6366f1"/></svg>`,
          `<svg width="100" height="40"><circle cx="15" cy="20" r="12" fill="#22c55e"/><rect x="40" y="8" width="24" height="24" fill="#ef4444"/><polygon points="85,6 98,34 72,34" fill="#6366f1"/></svg>`,
          `<svg width="100" height="40"><circle cx="15" cy="20" r="12" fill="#ef4444"/><rect x="40" y="8" width="24" height="24" fill="#6366f1"/><polygon points="85,6 98,34 72,34" fill="#22c55e"/></svg>`
        ],
        correct: 0,
        explanation: "Sıra: kırmızı daire, yeşil kare, mavi üçgen. İlk seçenek birebir aynı.",
        tip: "Soldan sağa ezberlemesini söyleyin."
      }
    ]
  },

  // ==================== 3. SINIF ====================
  3: {
    oruntu: [
      {
        id: "3-oruntu-1",
        text: "Sıradaki sayı hangisi?",
        visual: `<div style="font-size:1.7rem;font-weight:800;letter-spacing:6px">2  3  5  8  12  ?</div>`,
        options: ["15", "17", "18", "16"],
        correct: 1,
        explanation: "Farklar artıyor: +1, +2, +3, +4, +5. 12+5=17.",
        tip: "Aradaki farklara bakmasını söyleyin."
      },
      {
        id: "3-oruntu-2",
        text: "Sıradaki şekil?",
        visual: `<svg width="340" height="70" viewBox="0 0 340 70">
          <circle cx="25" cy="35" r="12" fill="#6366f1"/>
          <circle cx="55" cy="35" r="12" fill="#6366f1"/>
          <rect x="85" y="20" width="30" height="30" fill="#22c55e"/>
          <circle cx="140" cy="35" r="12" fill="#6366f1"/>
          <circle cx="170" cy="35" r="12" fill="#6366f1"/>
          <circle cx="200" cy="35" r="12" fill="#6366f1"/>
          <rect x="230" y="20" width="30" height="30" fill="#22c55e"/>
          <text x="290" y="42" font-size="22">?</text>
        </svg>`,
        options: [
          `<svg width="40" height="40"><circle cx="20" cy="20" r="12" fill="#6366f1"/></svg>`,
          `<svg width="40" height="40"><rect x="5" y="5" width="30" height="30" fill="#22c55e"/></svg>`,
          `<svg width="40" height="40"><circle cx="20" cy="20" r="12" fill="#ef4444"/></svg>`,
          `<svg width="90" height="40"><circle cx="12" cy="20" r="10" fill="#6366f1"/><circle cx="36" cy="20" r="10" fill="#6366f1"/><circle cx="60" cy="20" r="10" fill="#6366f1"/><circle cx="84" cy="20" r="10" fill="#6366f1"/></svg>`
        ],
        correct: 0,
        explanation: "2 daire + kare, sonra 3 daire + kare, sonra 4 daire gelmeli. Sıradaki ilk daire.",
        tip: "Daire sayısının arttığına dikkat edin."
      },
      {
        id: "3-oruntu-3",
        text: "Sıradaki sayı?",
        visual: `<div style="font-size:1.7rem;font-weight:800;letter-spacing:6px">1  4  9  16  25  ?</div>`,
        options: ["30", "36", "49", "32"],
        correct: 1,
        explanation: "Kare sayılar: 1²=1, 2²=4, 3²=9, 4²=16, 5²=25, 6²=36.",
        tip: "1×1, 2×2, 3×3... diye düşünmesini sağlayın."
      }
    ],

    matris: [
      {
        id: "3-matris-1",
        text: "Boşluğa hangi şekil gelmeli?",
        visual: `<svg width="210" height="210" viewBox="0 0 210 210">
          <rect x="10" y="10" width="60" height="60" fill="#f8fafc" stroke="#94a3b8"/>
          <rect x="80" y="10" width="60" height="60" fill="#f8fafc" stroke="#94a3b8"/>
          <rect x="150" y="10" width="60" height="60" fill="#f8fafc" stroke="#94a3b8"/>
          <rect x="10" y="80" width="60" height="60" fill="#f8fafc" stroke="#94a3b8"/>
          <rect x="80" y="80" width="60" height="60" fill="#f8fafc" stroke="#94a3b8"/>
          <rect x="150" y="80" width="60" height="60" fill="#f8fafc" stroke="#94a3b8"/>
          <rect x="10" y="150" width="60" height="60" fill="#f8fafc" stroke="#94a3b8"/>
          <rect x="80" y="150" width="60" height="60" fill="#f8fafc" stroke="#94a3b8"/>
          <rect x="150" y="150" width="60" height="60" fill="#e0e7ff" stroke="#6366f1" stroke-width="3"/>
          <!-- Row1: 1,2,3 dots -->
          <circle cx="40" cy="40" r="8" fill="#6366f1"/>
          <circle cx="100" cy="30" r="8" fill="#6366f1"/><circle cx="120" cy="50" r="8" fill="#6366f1"/>
          <circle cx="160" cy="25" r="7" fill="#6366f1"/><circle cx="180" cy="40" r="7" fill="#6366f1"/><circle cx="170" cy="55" r="7" fill="#6366f1"/>
          <!-- Row2 -->
          <circle cx="30" cy="100" r="8" fill="#22c55e"/><circle cx="50" cy="120" r="8" fill="#22c55e"/>
          <circle cx="95" cy="90" r="7" fill="#22c55e"/><circle cx="115" cy="105" r="7" fill="#22c55e"/><circle cx="105" cy="120" r="7" fill="#22c55e"/>
          <circle cx="155" cy="85" r="6" fill="#22c55e"/><circle cx="175" cy="95" r="6" fill="#22c55e"/><circle cx="165" cy="110" r="6" fill="#22c55e"/><circle cx="180" cy="120" r="6" fill="#22c55e"/>
          <!-- Row3 -->
          <circle cx="25" cy="160" r="7" fill="#f59e0b"/><circle cx="40" cy="175" r="7" fill="#f59e0b"/><circle cx="55" cy="160" r="7" fill="#f59e0b"/>
          <circle cx="90" cy="155" r="6" fill="#f59e0b"/><circle cx="105" cy="170" r="6" fill="#f59e0b"/><circle cx="120" cy="155" r="6" fill="#f59e0b"/><circle cx="110" cy="185" r="6" fill="#f59e0b"/>
          <text x="170" y="185" font-size="22" fill="#6366f1">?</text>
        </svg>`,
        options: [
          `<svg width="50" height="50"><circle cx="12" cy="15" r="5" fill="#f59e0b"/><circle cx="28" cy="12" r="5" fill="#f59e0b"/><circle cx="40" cy="20" r="5" fill="#f59e0b"/><circle cx="18" cy="30" r="5" fill="#f59e0b"/><circle cx="35" cy="35" r="5" fill="#f59e0b"/></svg>`,
          `<svg width="50" height="50"><circle cx="25" cy="25" r="8" fill="#f59e0b"/></svg>`,
          `<svg width="50" height="50"><circle cx="15" cy="20" r="6" fill="#f59e0b"/><circle cx="35" cy="20" r="6" fill="#f59e0b"/><circle cx="25" cy="35" r="6" fill="#f59e0b"/></svg>`,
          `<svg width="50" height="50"><rect x="10" y="10" width="30" height="30" fill="#f59e0b"/></svg>`
        ],
        correct: 0,
        explanation: "Her satırda nokta sayısı 1-2-3, 2-3-4, 3-4-5 şeklinde artıyor. Son kutu 5 nokta olmalı.",
        tip: "Satır ve sütunlardaki sayı artışını saydırın."
      }
    ],

    benzesim: [
      {
        id: "3-benzesim-1",
        text: "Kitap → Okumak ise Bisiklet → ?",
        visual: `<div style="font-size:1.3rem;font-weight:700;text-align:center">📚 → Okumak &nbsp;|&nbsp; 🚲 → ?</div>`,
        options: ["Sürmek", "Yüzmek", "Yazmak", "Çizmek"],
        correct: 0,
        explanation: "Kitap okunur, bisiklet sürülür. Kullanım amacı ilişkisi.",
        tip: "'Ne için kullanılır?' sorusunu sorun."
      },
      {
        id: "3-benzesim-2",
        text: "Sıcak → Soğuk ise Büyük → ?",
        visual: `<div style="font-size:1.3rem;font-weight:700;text-align:center">Sıcak → Soğuk &nbsp;|&nbsp; Büyük → ?</div>`,
        options: ["Küçük", "Uzun", "Ağır", "Yeni"],
        correct: 0,
        explanation: "Zıt anlam ilişkisi var. Sıcakın zıttı soğuk, büyüğün zıttı küçük.",
        tip: "Zıt kelimeler üzerine konuşun."
      }
    ],

    sifre: [
      {
        id: "3-sifre-1",
        text: "★=5, ●=2, ▲=3 ise ★●▲● = ?",
        visual: `<div style="font-size:1.4rem;font-weight:700;text-align:center">★=5 &nbsp; ●=2 &nbsp; ▲=3<br><br>★ ● ▲ ● = ?</div>`,
        options: ["5232", "5322", "2532", "5235"],
        correct: 0,
        explanation: "5 2 3 2 → 5232",
        tip: "Sırayla her sembolü sayıya çevirin."
      },
      {
        id: "3-sifre-2",
        text: "Eğer 2→5, 3→7, 4→9 ise 5→?",
        visual: `<div style="font-size:1.4rem;font-weight:700;text-align:center">2 → 5<br>3 → 7<br>4 → 9<br>5 → ?</div>`,
        options: ["10", "11", "12", "9"],
        correct: 1,
        explanation: "Kural: sayı × 2 + 1. 2×2+1=5, 3×2+1=7, 4×2+1=9, 5×2+1=11.",
        tip: "İşlem kuralını bulmaya çalışın (çarpma + toplama)."
      }
    ],

    difolan: [
      {
        id: "3-difolan-1",
        text: "Hangisi diğerlerinden farklı?",
        visual: ``,
        options: [
          `<svg width="70" height="70"><circle cx="35" cy="35" r="25" fill="none" stroke="#6366f1" stroke-width="6"/><circle cx="35" cy="35" r="10" fill="#6366f1"/></svg>`,
          `<svg width="70" height="70"><circle cx="35" cy="35" r="25" fill="none" stroke="#6366f1" stroke-width="6"/><circle cx="35" cy="35" r="10" fill="#6366f1"/></svg>`,
          `<svg width="70" height="70"><circle cx="35" cy="35" r="25" fill="none" stroke="#6366f1" stroke-width="6"/><rect x="25" y="25" width="20" height="20" fill="#6366f1"/></svg>`,
          `<svg width="70" height="70"><circle cx="35" cy="35" r="25" fill="none" stroke="#6366f1" stroke-width="6"/><circle cx="35" cy="35" r="10" fill="#6366f1"/></svg>`
        ],
        correct: 2,
        explanation: "Üçünde ortada daire, birinde ortada kare var.",
        tip: "İç kısımdaki şekle odaklanın."
      }
    ],

    golge: [
      {
        id: "3-golge-1",
        text: "Bu şeklin gölgesi hangisidir?",
        visual: `<svg width="100" height="80" viewBox="0 0 100 80">
          <rect x="20" y="20" width="40" height="40" fill="#6366f1"/>
          <circle cx="70" cy="40" r="20" fill="#22c55e"/>
        </svg>`,
        options: [
          `<svg width="80" height="60"><rect x="10" y="10" width="30" height="30" fill="#1e293b"/><circle cx="55" cy="25" r="15" fill="#1e293b"/></svg>`,
          `<svg width="80" height="60"><circle cx="25" cy="25" r="15" fill="#1e293b"/><rect x="45" y="10" width="30" height="30" fill="#1e293b"/></svg>`,
          `<svg width="80" height="60"><rect x="15" y="10" width="50" height="30" fill="#1e293b"/></svg>`,
          `<svg width="80" height="60"><polygon points="40,5 70,50 10,50" fill="#1e293b"/></svg>`
        ],
        correct: 0,
        explanation: "Sol kare + sağ daire silueti ilk seçenekte doğru yansıtılmış.",
        tip: "Şekil sırasını ve formunu koruyarak bakın."
      }
    ],

    kup: [
      {
        id: "3-kup-1",
        text: "Bu yapıda toplam kaç küp vardır?",
        visual: `<svg width="180" height="150" viewBox="0 0 180 150">
          <!-- Bottom layer 3 -->
          <rect x="20" y="90" width="40" height="40" fill="#818cf8" stroke="#4f46e5" stroke-width="2"/>
          <rect x="60" y="90" width="40" height="40" fill="#818cf8" stroke="#4f46e5" stroke-width="2"/>
          <rect x="100" y="90" width="40" height="40" fill="#818cf8" stroke="#4f46e5" stroke-width="2"/>
          <!-- Middle 2 -->
          <rect x="40" y="55" width="40" height="40" fill="#a5b4fc" stroke="#4f46e5" stroke-width="2"/>
          <rect x="80" y="55" width="40" height="40" fill="#a5b4fc" stroke="#4f46e5" stroke-width="2"/>
          <!-- Top 1 -->
          <rect x="60" y="20" width="40" height="40" fill="#c7d2fe" stroke="#4f46e5" stroke-width="2"/>
        </svg>`,
        options: ["5", "6", "7", "8"],
        correct: 1,
        explanation: "Alt kat 3 + orta kat 2 + üst kat 1 = 6 küp.",
        tip: "Her katmanı ayrı ayrı sayın ve toplayın."
      }
    ],

    bellek: [
      {
        id: "3-bellek-1",
        text: "Bu dört şekli hatırla ve aynı olanı seç",
        visual: `<svg width="240" height="60" viewBox="0 0 240 60">
          <rect x="10" y="15" width="30" height="30" fill="#ef4444"/>
          <circle cx="70" cy="30" r="15" fill="#22c55e"/>
          <polygon points="120,10 140,50 100,50" fill="#6366f1"/>
          <rect x="160" y="15" width="30" height="30" rx="8" fill="#f59e0b"/>
        </svg>`,
        options: [
          `<svg width="140" height="40"><rect x="5" y="5" width="22" height="22" fill="#ef4444"/><circle cx="45" cy="16" r="11" fill="#22c55e"/><polygon points="75,3 90,30 60,30" fill="#6366f1"/><rect x="105" y="5" width="22" height="22" rx="6" fill="#f59e0b"/></svg>`,
          `<svg width="140" height="40"><circle cx="16" cy="16" r="11" fill="#ef4444"/><rect x="35" y="5" width="22" height="22" fill="#22c55e"/><polygon points="75,3 90,30 60,30" fill="#6366f1"/><rect x="105" y="5" width="22" height="22" rx="6" fill="#f59e0b"/></svg>`,
          `<svg width="140" height="40"><rect x="5" y="5" width="22" height="22" fill="#ef4444"/><circle cx="45" cy="16" r="11" fill="#22c55e"/><rect x="65" y="5" width="22" height="22" fill="#6366f1"/><rect x="105" y="5" width="22" height="22" rx="6" fill="#f59e0b"/></svg>`,
          `<svg width="140" height="40"><rect x="5" y="5" width="22" height="22" fill="#22c55e"/><circle cx="45" cy="16" r="11" fill="#ef4444"/><polygon points="75,3 90,30 60,30" fill="#6366f1"/><rect x="105" y="5" width="22" height="22" rx="6" fill="#f59e0b"/></svg>`
        ],
        correct: 0,
        explanation: "Sıra: kırmızı kare, yeşil daire, mavi üçgen, turuncu yuvarlatılmış kare. İlk seçenek doğru.",
        tip: "Renk + şekil kombinasyonunu ezberleyin."
      }
    ]
  }
};

// Yardımcı: Bir sınıftaki tüm kategorileri döndür
function getCategoriesForClass(classNum) {
  return Object.keys(QUESTIONS[classNum] || {});
}
