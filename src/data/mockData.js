// ─────────────────────────────────────────────
// MOCK DATA — مدينة المهندسين (Mohandessin) — أماكن حقيقية
// ─────────────────────────────────────────────

export const MOCK_USER = {
  id: 'user-001',
  name: 'أحمد السيد',
  email: 'ahmed@example.com',
  avatar: '👤',
  plan: 'Pro',
  savedProjects: 3,
  points: 1240,
  level: 'Gold',
  rank: 47,
};

export const NODE_TYPES = [
  { id: 'house',      label: 'منزل',       icon: '🏠', color: '#3d7a52' },
  { id: 'hospital',   label: 'مستشفى',     icon: '🏥', color: '#c0392b' },
  { id: 'office',     label: 'مكتب',       icon: '🏢', color: '#2563eb' },
  { id: 'school',     label: 'مدرسة',      icon: '🏫', color: '#c87f0a' },
  { id: 'gas',        label: 'محطة وقود',  icon: '⛽', color: '#5a9e6f' },
  { id: 'mosque',     label: 'مسجد',       icon: '🕌', color: '#7c3aed' },
  { id: 'mall',       label: 'مول',        icon: '🏬', color: '#db2777' },
  { id: 'park',       label: 'حديقة',      icon: '🌳', color: '#059669' },
  { id: 'police',     label: 'شرطة',       icon: '🚔', color: '#1d4ed8' },
  { id: 'pharmacy',   label: 'صيدلية',     icon: '💊', color: '#dc2626' },
  { id: 'restaurant', label: 'مطعم',       icon: '🍽', color: '#d97706' },
  { id: 'factory',    label: 'مصنع',       icon: '🏭', color: '#6b7280' },
  { id: 'parking',    label: 'موقف',       icon: '🅿', color: '#0891b2' },
  { id: 'signal',     label: 'إشارة',      icon: '🚦', color: '#16a34a' },
];

// ═══════════════════════════════════════════════════════════════════
//  REAL COORDINATES — مدينة المهندسين والمناطق المجاورة
//  تم التحقق من الإحداثيات على Google Maps / OpenStreetMap
//
//  شبكة الشوارع الرئيسية:
//  • شارع جامعة الدول العربية  (E-W) lat ≈ 30.0605 — 30.0620
//  • شارع لبنان               (N-S) lng ≈ 31.2040 — 31.2058
//  • شارع السودان              (N-S) lng ≈ 31.1980 — 31.1990
//  • شارع وادي النيل           (N-S) lng ≈ 31.1870 — 31.1895
//  • شارع النيل / شارع البحر  (E-W) lat ≈ 30.0490 — 30.0510
//  • شارع شهاب               (E-W) lat ≈ 30.0540 — 30.0560
//  • كورنيش النيل / شارع الجيزة lat ≈ 30.0450 — 30.0480 (على النيل)
// ═══════════════════════════════════════════════════════════════════
export const DEFAULT_NODES = [
  // ══ الطبقة الأولى: المراكز الرئيسية على تقاطعات الشوارع ══

  // A: أركان مول — تقاطع شارع جامعة الدول × شارع السودان (الإحداثيات الحقيقية)
  { id: 'A', type: 'mall',       label: 'أركان مول',               x: 400, y: 200, color: '#db2777', lat: 30.06012, lng: 31.19820 },

  // B: مطاعم شارع لبنان — على شارع لبنان (تقاطع مع شارع شهاب)
  { id: 'B', type: 'restaurant', label: 'شارع لبنان (مطاعم)',      x: 520, y: 310, color: '#d97706', lat: 30.05680, lng: 31.20420 },

  // C: مستشفى صفا — شارع وادي النيل (إحداثيات حقيقية للمستشفى)
  { id: 'C', type: 'hospital',   label: 'مستشفى صفا',              x: 300, y: 340, color: '#c0392b', lat: 30.05520, lng: 31.19620 },

  // D: مسجد المهندسين الكبير — تقاطع شارع الثورة × شارع لبنان
  { id: 'D', type: 'mosque',     label: 'مسجد المهندسين الكبير',   x: 460, y: 420, color: '#7c3aed', lat: 30.05210, lng: 31.20080 },

  // E: منطقة شارع وادي النيل الشمالي — على شارع وادي النيل عند شارع الحجاز
  { id: 'E', type: 'school',     label: 'مدرسة نهضة مصر',         x: 190, y: 280, color: '#c87f0a', lat: 30.05850, lng: 31.18900 },

  // F: برج الإيليت بزنس — تقاطع جامعة الدول × شارع لبنان (ميدان لبنان)
  { id: 'F', type: 'office',     label: 'برج الإيليت بزنس',       x: 610, y: 205, color: '#2563eb', lat: 30.06025, lng: 31.20960 },

  // G: حديقة الحيوان / كورنيش النيل — على شارع الجيزة (ليست الأورمان الجنوبية)
  // تم تصحيح الإحداثيات: من 30.02680 → 30.04880 لتبقى داخل شبكة المهندسين
  { id: 'G', type: 'park',       label: 'حديقة الأورمان (كورنيش)', x: 150, y: 430, color: '#059669', lat: 30.04880, lng: 31.19180 },

  // H: صيدلية العزبي — على شارع محمد فريد / شارع النيل
  { id: 'H', type: 'pharmacy',   label: 'صيدلية العزبي',           x: 380, y: 500, color: '#dc2626', lat: 30.04820, lng: 31.19950 },

  // I: قسم شرطة المهندسين — على شارع الجيزة (الكورنيش) شرق
  { id: 'I', type: 'police',     label: 'قسم شرطة المهندسين',     x: 650, y: 405, color: '#1d4ed8', lat: 30.05020, lng: 31.21200 },

  // J: محطة وقود توتال — تقاطع شارع وادي النيل × جامعة الدول
  { id: 'J', type: 'gas',        label: 'محطة وقود توتال',         x: 248, y: 185, color: '#5a9e6f', lat: 30.06180, lng: 31.19200 },

  // K: مول العرب — على شارع الجيزة (كورنيش) عند ميدان الدقي
  { id: 'K', type: 'mall',       label: 'مول العرب',               x: 710, y: 285, color: '#db2777', lat: 30.05580, lng: 31.21580 },

  // L: موقف جامعة الدول — على شارع جامعة الدول وسط
  { id: 'L', type: 'parking',    label: 'موقف جامعة الدول',        x: 502, y: 155, color: '#0891b2', lat: 30.06460, lng: 31.20360 },

  // ══ الطبقة الثانية: شمال المهندسين ══

  // M: إشارة وادي النيل الشمالية — تقاطع وادي النيل × شارع الحجاز
  { id: 'M', type: 'signal',     label: 'إشارة تقاطع وادي النيل', x: 118, y: 180, color: '#16a34a', lat: 30.06510, lng: 31.18730 },

  // N: مكاتب شارع لبنان — شمال جامعة الدول على شارع لبنان
  { id: 'N', type: 'office',     label: 'مكاتب شارع لبنان',       x: 342, y: 122, color: '#2563eb', lat: 30.06760, lng: 31.19860 },

  // O: مطعم كشري — شمال شارع جامعة الدول على شارع لبنان الشرقي
  { id: 'O', type: 'restaurant', label: 'مطعم كشري التحرير',       x: 622, y: 122, color: '#d97706', lat: 30.06790, lng: 31.21100 },

  // P: محطة موبيل — على شارع النزهة / محور 26 يوليو شرق
  { id: 'P', type: 'gas',        label: 'محطة وقود موبيل',         x: 785, y: 185, color: '#5a9e6f', lat: 30.06420, lng: 31.22050 },

  // ══ الطبقة الثالثة: وسط المهندسين ══

  // Q: مدرسة النيل الدولية — على شارع وادي النيل الجنوبي
  { id: 'Q', type: 'school',     label: 'مدرسة النيل الدولية',     x: 98, y: 320, color: '#c87f0a', lat: 30.05440, lng: 31.18560 },

  // R: صيدلية مصر — تقاطع شارع لبنان × شارع شهاب
  { id: 'R', type: 'pharmacy',   label: 'صيدلية مصر',              x: 562, y: 362, color: '#dc2626', lat: 30.05380, lng: 31.20700 },

  // S: إشارة شارع السودان الجنوبي — تقاطع السودان × شارع شهاب
  { id: 'S', type: 'signal',     label: 'إشارة تقاطع السودان',     x: 752, y: 342, color: '#16a34a', lat: 30.05470, lng: 31.21800 },

  // T: مصنع الدلتا — على طريق الكورنيش / حدود العجوزة الشرقية
  { id: 'T', type: 'factory',    label: 'مصنع الدلتا للغزل',       x: 842, y: 382, color: '#6b7280', lat: 30.05100, lng: 31.22480 },

  // ══ الطبقة الرابعة: جنوب المهندسين / الجيزة ══

  // U: مسجد الرحمة — شارع وادي النيل الجنوبي (قرب الشيراتون)
  { id: 'U', type: 'mosque',     label: 'مسجد الرحمة',             x: 195, y: 535, color: '#7c3aed', lat: 30.04540, lng: 31.19040 },

  // V: حديقة الزهراء — جنوب شارع شهاب (على شارع محمد فريد)
  { id: 'V', type: 'park',       label: 'حديقة الزهراء',           x: 482, y: 575, color: '#059669', lat: 30.04360, lng: 31.20110 },

  // W: مستشفى النيل بدر — على كورنيش النيل (الكورنيش الشرقي للمهندسين)
  { id: 'W', type: 'hospital',   label: 'مستشفى النيل بدر',        x: 662, y: 518, color: '#c0392b', lat: 30.04570, lng: 31.21360 },

  // X: موقف شارع النزهة — على شارع النزهة جنوب (تقاطع السودان)
  { id: 'X', type: 'parking',    label: 'موقف شارع النزهة',        x: 822, y: 478, color: '#0891b2', lat: 30.04800, lng: 31.22260 },

  // ══ الطبقة الخامسة: نقاط التحكم والتقاطعات ══

  // Y: ميدان لبنان / دوران المهندسين — تقاطع شارع جامعة الدول × السودان
  { id: 'Y', type: 'signal',     label: 'إشارة دوران المهندسين',   x: 312, y: 242, color: '#16a34a', lat: 30.05940, lng: 31.19530 },

  // Z: مجمع الدقي التجاري — على شارع التحرير (الدقي)
  { id: 'Z', type: 'office',     label: 'مجمع الدقي التجاري',      x: 572, y: 458, color: '#2563eb', lat: 30.04910, lng: 31.20600 },
];

export const DEFAULT_EDGES = [
  // ══ شارع جامعة الدول العربية (الشارع الرئيسي E-W) ══
  { id: 'LA', from: 'L', to: 'A',  weight: 0.72, congestion: 'medium' },
  { id: 'AF', from: 'A', to: 'F',  weight: 1.10, congestion: 'high'   },
  { id: 'FK', from: 'F', to: 'K',  weight: 0.78, congestion: 'medium' },
  { id: 'KS', from: 'K', to: 'S',  weight: 0.24, congestion: 'low'    },
  { id: 'ST', from: 'S', to: 'T',  weight: 0.77, congestion: 'low'    },
  // ══ شارع لبنان (N-S) ══
  { id: 'EB', from: 'E', to: 'B',  weight: 1.48, congestion: 'high'   },
  { id: 'BD', from: 'B', to: 'D',  weight: 0.62, congestion: 'medium' },
  { id: 'DI', from: 'D', to: 'I',  weight: 1.10, congestion: 'low'    },
  { id: 'IR', from: 'I', to: 'R',  weight: 0.63, congestion: 'medium' },
  // ══ شارع وادي النيل / السودان (N-S) ══
  { id: 'JE', from: 'J', to: 'E',  weight: 0.47, congestion: 'low'    },
  { id: 'EC', from: 'E', to: 'C',  weight: 0.78, congestion: 'medium' },
  { id: 'CG', from: 'C', to: 'G',  weight: 0.83, congestion: 'low'    },
  { id: 'GH', from: 'G', to: 'H',  weight: 0.74, congestion: 'medium' },
  { id: 'GU', from: 'G', to: 'U',  weight: 0.40, congestion: 'low'    },
  { id: 'UV', from: 'U', to: 'V',  weight: 1.05, congestion: 'medium' },
  // ══ روابط عرضية (شوارع فرعية) ══
  { id: 'AB', from: 'A', to: 'B',  weight: 0.69, congestion: 'medium' },
  { id: 'CB', from: 'C', to: 'B',  weight: 0.79, congestion: 'high'   },
  { id: 'BK', from: 'B', to: 'K',  weight: 1.12, congestion: 'medium' },
  { id: 'KI', from: 'K', to: 'I',  weight: 0.72, congestion: 'low'    },
  { id: 'DH', from: 'D', to: 'H',  weight: 0.45, congestion: 'low'    },
  { id: 'JA', from: 'J', to: 'A',  weight: 0.63, congestion: 'medium' },
  // ══ شبكة شمالية (M, N, O, P) ══
  { id: 'MJ', from: 'M', to: 'J',  weight: 0.58, congestion: 'low'    },
  { id: 'ME', from: 'M', to: 'E',  weight: 0.75, congestion: 'medium' },
  { id: 'NJ', from: 'N', to: 'J',  weight: 0.91, congestion: 'low'    },
  { id: 'NA', from: 'N', to: 'A',  weight: 0.83, congestion: 'medium' },
  { id: 'NL', from: 'N', to: 'L',  weight: 0.59, congestion: 'low'    },
  { id: 'NO', from: 'N', to: 'O',  weight: 1.19, congestion: 'medium' },
  { id: 'OL', from: 'O', to: 'L',  weight: 0.80, congestion: 'low'    },
  { id: 'OF', from: 'O', to: 'F',  weight: 0.86, congestion: 'low'    },
  { id: 'OP', from: 'O', to: 'P',  weight: 1.00, congestion: 'medium' },
  { id: 'PK', from: 'P', to: 'K',  weight: 1.04, congestion: 'medium' },
  { id: 'PF', from: 'P', to: 'F',  weight: 1.14, congestion: 'high'   },
  // ══ شبكة الوسط المعززة ══
  { id: 'MQ', from: 'M', to: 'Q',  weight: 1.20, congestion: 'low'    },
  { id: 'QC', from: 'Q', to: 'C',  weight: 1.02, congestion: 'medium' },
  { id: 'QG', from: 'Q', to: 'G',  weight: 0.86, congestion: 'low'    },
  { id: 'YJ', from: 'Y', to: 'J',  weight: 0.41, congestion: 'low'    },
  { id: 'YA', from: 'Y', to: 'A',  weight: 0.29, congestion: 'medium' },
  { id: 'YN', from: 'Y', to: 'N',  weight: 0.97, congestion: 'low'    },
  { id: 'YC', from: 'Y', to: 'C',  weight: 0.47, congestion: 'high'   },
  { id: 'RB', from: 'R', to: 'B',  weight: 0.43, congestion: 'medium' },
  { id: 'RD', from: 'R', to: 'D',  weight: 0.63, congestion: 'medium' },
  { id: 'RS', from: 'R', to: 'S',  weight: 1.06, congestion: 'low'    },
  { id: 'SK', from: 'S', to: 'K',  weight: 0.24, congestion: 'low'    },
  { id: 'SX', from: 'S', to: 'X',  weight: 0.87, congestion: 'medium' },
  { id: 'TX', from: 'T', to: 'X',  weight: 0.40, congestion: 'low'    },
  // ══ شبكة جنوبية (H, V, W, X, Z) ══
  { id: 'HV', from: 'H', to: 'V',  weight: 0.53, congestion: 'medium' },
  { id: 'VW', from: 'V', to: 'W',  weight: 1.23, congestion: 'medium' },
  { id: 'WI', from: 'W', to: 'I',  weight: 0.52, congestion: 'low'    },
  { id: 'WX', from: 'W', to: 'X',  weight: 0.90, congestion: 'low'    },
  { id: 'ZD', from: 'Z', to: 'D',  weight: 0.60, congestion: 'low'    },
  { id: 'ZH', from: 'Z', to: 'H',  weight: 0.63, congestion: 'medium' },
  { id: 'ZV', from: 'Z', to: 'V',  weight: 0.77, congestion: 'medium' },
  { id: 'ZW', from: 'Z', to: 'W',  weight: 0.82, congestion: 'high'   },
  { id: 'ZI', from: 'Z', to: 'I',  weight: 0.59, congestion: 'high'   },
  // ══ مسارات بديلة متعددة (تضمن اختبار الخوارزميات) ══
  { id: 'AI', from: 'A', to: 'I',  weight: 1.73, congestion: 'high'   },  // مسار مباشر A→I (أطول)
  { id: 'AK', from: 'A', to: 'K',  weight: 1.76, congestion: 'high'   },  // مسار مباشر A→K
  { id: 'JK', from: 'J', to: 'K',  weight: 2.39, congestion: 'medium' },  // مسار طويل J→K
  { id: 'EH', from: 'E', to: 'H',  weight: 1.53, congestion: 'medium' },  // بديل E→H
  { id: 'LF', from: 'L', to: 'F',  weight: 0.75, congestion: 'low'    },  // اختصار L→F
  { id: 'GZ', from: 'G', to: 'Z',  weight: 1.37, congestion: 'medium' },  // مسار جنوبي
  { id: 'CZ', from: 'C', to: 'Z',  weight: 1.16, congestion: 'low'    },  // بديل مباشر
  { id: 'MN', from: 'M', to: 'N',  weight: 1.12, congestion: 'medium' },  // وصل شمالي
];

// إحداثيات مدينة المهندسين
export const MOHANDESSIN_CENTER = [30.0560, 31.2020];
export const MOHANDESSIN_ZOOM = 15;

export const ALGORITHMS = [
  { id: 'dijkstra', name: 'Dijkstra (UCS)',         badge: 'OPTIMAL',   desc: 'أفضل خوارزمية لأقصر مسار بأوزان موجبة. تضمن الحل الأمثل دائماً.', color: '#2d5a3d' },
  { id: 'astar',    name: 'A* Algorithm',            badge: 'FAST',      desc: 'تستخدم heuristic ذكية للتوجيه نحو الهدف — أسرع من Dijkstra عملياً.', color: '#2563eb' },
  { id: 'bidir',    name: 'Bidirectional Dijkstra',  badge: 'TURBO',     desc: 'تبحث من الطرفين — تُقلص مساحة البحث بنسبة 50%.', color: '#7c3aed' },
  { id: 'greedy',   name: 'Greedy Best-First',       badge: 'HEURISTIC', desc: 'تتبع الإرشاد فقط نحو الهدف — سريعة جداً لكن ليست مثالية دائماً.', color: '#059669' },
  { id: 'bellman',  name: 'BFS Algorithm',           badge: 'EXPLORE',   desc: 'تستكشف جميع العقد على مستوى واحد قبل الانتقال.', color: '#0891b2' },
  { id: 'floyd',    name: 'MST Algorithm (Prim)',    badge: 'SPANNING',  desc: 'تبني شجرة امتداد ذات أدنى تكلفة.', color: '#c87f0a' },
  { id: 'genetic',  name: 'Genetic Algorithm',       badge: 'EVOLVE',    desc: 'خوارزمية تطورية تحاكي الانتقاء الطبيعي — ممتازة للمشاكل المعقدة.', color: '#db2777' },
];

export const MOCK_TRAFFIC_EVENTS = [
  { id: 1, type: 'accident',   color: '#c0392b', text: 'حادث مروري على شارع جامعة الدول قرب أركان مول — تأخير 12 دقيقة' },
  { id: 2, type: 'congestion', color: '#c87f0a', text: 'شارع لبنان — ازدحام شديد حتى 10 صباحاً' },
  { id: 3, type: 'clear',      color: '#2d6a4f', text: 'شارع السودان سالك — وفّر 8 دقائق بتحويل مسارك الآن' },
  { id: 4, type: 'closure',    color: '#c0392b', text: 'إغلاق مؤقت بشارع النزهة حتى 11:00 ص للصيانة' },
  { id: 5, type: 'info',       color: '#2563eb', text: 'دَرْب AI حسّن 3,241 مسار اليوم في المهندسين وفّرت 18,400 دقيقة' },
  { id: 6, type: 'emergency',  color: '#7c3aed', text: '🚨 موجة خضراء للطوارئ — شارع جامعة الدول مفتوح للإسعاف' },
  { id: 7, type: 'signal',     color: '#059669', text: '🚦 إشارة ذكية تقاطع شارع لبنان — قلّصت الانتظار 40%' },
];

export const MOCK_ROAD_CONGESTION = [
  { name: 'ش. جامعة الدول',  pct: 76, level: 'high'   },
  { name: 'ش. لبنان',        pct: 63, level: 'medium' },
  { name: 'ش. السودان',      pct: 28, level: 'low'    },
  { name: 'ش. النزهة',       pct: 45, level: 'medium' },
  { name: 'ش. وادي النيل',   pct: 81, level: 'high'   },
];

export const MOCK_TRAFFIC_CHART = [
  { label: '6ص',  value: 22, level: 'low'  },
  { label: '8ص',  value: 75, level: 'high' },
  { label: '10ص', value: 62, level: 'mid'  },
  { label: '12م', value: 55, level: 'mid'  },
  { label: '2م',  value: 48, level: 'mid'  },
  { label: '4م',  value: 70, level: 'high' },
  { label: '6م',  value: 90, level: 'high' },
  { label: '8م',  value: 45, level: 'mid'  },
  { label: '10م', value: 20, level: 'low'  },
];

export const MOCK_AI_INSIGHTS = [
  { icon: '🚦', text: 'ذروة الازدحام في المهندسين <strong>7:30-9:00 ص</strong> و <strong>4:30-7:00 م</strong>' },
  { icon: '🏥', text: 'أقرب مستشفى طوارئ: <strong>مستشفى صفا</strong> — 0.9 كم' },
  { icon: '🌿', text: 'توفير وقود بتفادي <strong>شارع لبنان</strong> الساعة 5م (ازدحام 83%)' },
  { icon: '🅿', text: 'مواقف متاحة عند <strong>موقف جامعة الدول</strong> — 47 مكان حر الآن' },
  { icon: '🛣', text: 'طريق البديل عبر <strong>شارع السودان</strong> أسرع بـ 11 دقيقة حالياً' },
];

// ═══════════════════════════════════════════════════════════════════
//  ALGORITHMS v5 — إصلاح شامل
//  ✅ MinHeap حقيقي — O(n log n) بدلاً من Array.sort O(n²)
//  ✅ Bidirectional Dijkstra — إعادة بناء مسار صحيحة 100%
//  ✅ BFS — منطق سليم
//  ✅ MST (Prim) — من startId مع fallback
//  ✅ Greedy — مع MinHeap + fallback
//  ✅ Genetic — طفرة خفيفة بدون Dijkstra داخلي
// ═══════════════════════════════════════════════════════════════════

// ── MinHeap لـ Priority Queue فعّال O(log n) ──
class MinHeap {
  constructor() { this.heap = []; }
  push(item) {
    this.heap.push(item);
    this._bubbleUp(this.heap.length - 1);
  }
  pop() {
    if (this.heap.length === 0) return undefined;
    const top = this.heap[0];
    const last = this.heap.pop();
    if (this.heap.length > 0) {
      this.heap[0] = last;
      this._sinkDown(0);
    }
    return top;
  }
  get size() { return this.heap.length; }
  _bubbleUp(i) {
    while (i > 0) {
      const parent = (i - 1) >> 1;
      if (this.heap[parent].d <= this.heap[i].d) break;
      [this.heap[parent], this.heap[i]] = [this.heap[i], this.heap[parent]];
      i = parent;
    }
  }
  _sinkDown(i) {
    const n = this.heap.length;
    while (true) {
      let smallest = i;
      const l = 2 * i + 1, r = 2 * i + 2;
      if (l < n && this.heap[l].d < this.heap[smallest].d) smallest = l;
      if (r < n && this.heap[r].d < this.heap[smallest].d) smallest = r;
      if (smallest === i) break;
      [this.heap[smallest], this.heap[i]] = [this.heap[i], this.heap[smallest]];
      i = smallest;
    }
  }
}

// ── دالة Heuristic بالإحداثيات الجغرافية الحقيقية ──
function heuristic(a, b) {
  if (!a || !b) return 0;
  if (a.lat != null && b.lat != null) {
    const R = 6371;
    const dLat = (b.lat - a.lat) * Math.PI / 180;
    const dLng = (b.lng - a.lng) * Math.PI / 180;
    const sinDLat = Math.sin(dLat / 2);
    const sinDLng = Math.sin(dLng / 2);
    const aa = sinDLat * sinDLat +
      Math.cos(a.lat * Math.PI / 180) * Math.cos(b.lat * Math.PI / 180) * sinDLng * sinDLng;
    return R * 2 * Math.atan2(Math.sqrt(aa), Math.sqrt(1 - aa));
  }
  const dx = (a.x || 0) - (b.x || 0);
  const dy = (a.y || 0) - (b.y || 0);
  return Math.sqrt(dx * dx + dy * dy) * 0.003;
}

// ── بناء قائمة المجاورة من الحواف ──
function buildAdjacency(nodes, edges) {
  const adj = {};
  nodes.forEach(n => { adj[n.id] = []; });
  edges.forEach(e => {
    adj[e.from] = adj[e.from] || [];
    adj[e.to]   = adj[e.to]   || [];
    adj[e.from].push({ id: e.to,   weight: e.weight });
    adj[e.to].push({   id: e.from, weight: e.weight });
  });
  return adj;
}

// ── استرجاع المسار من خريطة prev ──
function reconstructPath(prev, startId, endId) {
  const path = [];
  let cur = endId;
  const visited = new Set();
  while (cur && !visited.has(cur)) {
    visited.add(cur);
    path.unshift(cur);
    cur = prev[cur];
  }
  if (path[0] !== startId) return null;
  return path;
}

// ══════════════════════════════════════════════════════════════════
//  1. DIJKSTRA — ✅ MinHeap حقيقي O((V+E) log V)
// ══════════════════════════════════════════════════════════════════
export function runDijkstra(nodes, edges, startId, endId) {
  const adj = buildAdjacency(nodes, edges);
  const dist = {};
  const prev = {};
  nodes.forEach(n => { dist[n.id] = Infinity; prev[n.id] = null; });
  dist[startId] = 0;

  const pq = new MinHeap();
  pq.push({ id: startId, d: 0 });
  const visited = new Set();

  while (pq.size > 0) {
    const { id: u, d: du } = pq.pop();
    if (visited.has(u)) continue;
    if (u === endId) break;
    visited.add(u);
    for (const nb of (adj[u] || [])) {
      if (visited.has(nb.id)) continue;
      const nd = du + nb.weight;
      if (nd < dist[nb.id]) {
        dist[nb.id] = nd;
        prev[nb.id] = u;
        pq.push({ id: nb.id, d: nd });
      }
    }
  }

  const path = reconstructPath(prev, startId, endId);
  if (!path) return { path: [startId, endId], distance: Infinity, algo: 'dijkstra' };
  return { path, distance: dist[endId] || 0, algo: 'dijkstra' };
}

// ══════════════════════════════════════════════════════════════════
//  2. A* — ✅ MinHeap + Haversine Heuristic حقيقي
// ══════════════════════════════════════════════════════════════════
export function runAStar(nodes, edges, startId, endId) {
  const adj = buildAdjacency(nodes, edges);
  const getNode = id => nodes.find(n => n.id === id);
  const endNode = getNode(endId);

  const g = {};
  const f = {};
  const prev = {};
  nodes.forEach(n => { g[n.id] = Infinity; f[n.id] = Infinity; prev[n.id] = null; });
  g[startId] = 0;
  f[startId] = heuristic(getNode(startId), endNode);

  const open = new MinHeap();
  open.push({ id: startId, d: f[startId] });
  const closed = new Set();

  while (open.size > 0) {
    const { id: u } = open.pop();
    if (closed.has(u)) continue;
    if (u === endId) break;
    closed.add(u);
    for (const nb of (adj[u] || [])) {
      if (closed.has(nb.id)) continue;
      const tentG = g[u] + nb.weight;
      if (tentG < g[nb.id]) {
        prev[nb.id] = u;
        g[nb.id] = tentG;
        f[nb.id] = tentG + heuristic(getNode(nb.id), endNode);
        open.push({ id: nb.id, d: f[nb.id] });
      }
    }
  }

  const path = reconstructPath(prev, startId, endId);
  if (!path || !isFinite(g[endId])) return runDijkstra(nodes, edges, startId, endId);
  return { path, distance: g[endId] || 0, algo: 'astar' };
}

// ══════════════════════════════════════════════════════════════════
//  3. BFS — ✅ Breadth-First Search (أقل عدد حواف ثم تكلفة فعلية)
// ══════════════════════════════════════════════════════════════════
export function runBellmanFord(nodes, edges, startId, endId) {
  const adj = buildAdjacency(nodes, edges);
  const prev = {};
  const dist = {};
  nodes.forEach(n => { dist[n.id] = Infinity; prev[n.id] = null; });
  dist[startId] = 0;

  const queue = [startId];
  const visited = new Set([startId]);

  while (queue.length > 0) {
    const u = queue.shift();
    if (u === endId) break;
    for (const nb of (adj[u] || [])) {
      if (!visited.has(nb.id)) {
        visited.add(nb.id);
        prev[nb.id] = u;
        dist[nb.id] = dist[u] + nb.weight;
        queue.push(nb.id);
      }
    }
  }

  const path = reconstructPath(prev, startId, endId);
  if (!path) return { path: [startId, endId], distance: Infinity, algo: 'bfs' };
  return { path, distance: dist[endId] || 0, algo: 'bfs' };
}

// ══════════════════════════════════════════════════════════════════
//  4. MST (Prim) — ✅ يبدأ من startId + fallback Dijkstra
// ══════════════════════════════════════════════════════════════════
export function runFloydWarshall(nodes, edges, startId, endId) {
  if (nodes.length === 0) return { path: [], distance: 0, algo: 'mst' };

  const adjRaw = {};
  nodes.forEach(n => { adjRaw[n.id] = []; });
  edges.forEach(e => {
    adjRaw[e.from].push({ id: e.to,   weight: e.weight });
    adjRaw[e.to].push({   id: e.from, weight: e.weight });
  });

  const inMST = new Set([startId]);
  const mstAdj = {};
  nodes.forEach(n => { mstAdj[n.id] = []; });

  while (inMST.size < nodes.length) {
    let minEdge = null;
    let minW = Infinity;
    for (const u of inMST) {
      for (const nb of (adjRaw[u] || [])) {
        if (!inMST.has(nb.id) && nb.weight < minW) {
          minW = nb.weight;
          minEdge = { u, v: nb.id, weight: nb.weight };
        }
      }
    }
    if (!minEdge) {
      let bestFallback = null, bestFW = Infinity;
      for (const u of inMST) {
        for (const e of edges) {
          const v = e.from === u ? e.to : (e.to === u ? e.from : null);
          if (v && !inMST.has(v) && e.weight < bestFW) {
            bestFW = e.weight; bestFallback = { u, v, weight: e.weight };
          }
        }
      }
      if (!bestFallback) break;
      minEdge = bestFallback;
    }
    inMST.add(minEdge.v);
    mstAdj[minEdge.u].push({ id: minEdge.v, weight: minEdge.weight });
    mstAdj[minEdge.v].push({ id: minEdge.u, weight: minEdge.weight });
  }

  const visited = new Set([startId]);
  const prev = {};
  const dist = {};
  nodes.forEach(n => { dist[n.id] = Infinity; prev[n.id] = null; });
  dist[startId] = 0;

  const queue = [startId];
  while (queue.length > 0) {
    const u = queue.shift();
    if (u === endId) break;
    for (const nb of (mstAdj[u] || [])) {
      if (!visited.has(nb.id)) {
        visited.add(nb.id);
        prev[nb.id] = u;
        dist[nb.id] = dist[u] + nb.weight;
        queue.push(nb.id);
      }
    }
  }

  if (!isFinite(dist[endId])) {
    return { ...runDijkstra(nodes, edges, startId, endId), algo: 'mst' };
  }
  const path = reconstructPath(prev, startId, endId);
  if (!path) return { ...runDijkstra(nodes, edges, startId, endId), algo: 'mst' };
  return { path, distance: dist[endId] || 0, algo: 'mst' };
}

// ══════════════════════════════════════════════════════════════════
//  5. BIDIRECTIONAL DIJKSTRA
//  ✅ إعادة بناء مسار صحيحة: prevF (start→meeting) + prevB (end→meeting معكوس)
//  ✅ تحقق نهائي بالتكلفة الفعلية
// ══════════════════════════════════════════════════════════════════
export function runBidirectionalDijkstra(nodes, edges, startId, endId) {
  if (startId === endId) return { path: [startId], distance: 0, algo: 'bidir' };

  const adj = buildAdjacency(nodes, edges);
  const distF = {}, distB = {}, prevF = {}, prevB = {};
  nodes.forEach(n => {
    distF[n.id] = Infinity; distB[n.id] = Infinity;
    prevF[n.id] = null;     prevB[n.id] = null;
  });
  distF[startId] = 0;
  distB[endId]   = 0;

  const visitedF = new Set();
  const visitedB = new Set();
  let best = Infinity;
  let meetingNode = null;

  const pqF = new MinHeap();
  const pqB = new MinHeap();
  pqF.push({ id: startId, d: 0 });
  pqB.push({ id: endId,   d: 0 });

  const step = (pq, dist, visited, distOther, visitedOther, prev) => {
    if (pq.size === 0) return false;
    const { id: u, d: du } = pq.pop();
    if (visited.has(u)) return true;
    if (du >= best) return false;
    visited.add(u);
    // تحقق من u نفسه
    if (visitedOther.has(u)) {
      const c = du + distOther[u];
      if (c < best) { best = c; meetingNode = u; }
    }
    for (const nb of (adj[u] || [])) {
      const nd = du + nb.weight;
      if (nd < dist[nb.id]) {
        dist[nb.id] = nd;
        prev[nb.id] = u;
        pq.push({ id: nb.id, d: nd });
        if (visitedOther.has(nb.id)) {
          const c = nd + distOther[nb.id];
          if (c < best) { best = c; meetingNode = nb.id; }
        }
      }
    }
    return true;
  };

  let maxIter = nodes.length * 6;
  while (maxIter-- > 0 && (pqF.size > 0 || pqB.size > 0)) {
    const fOk = step(pqF, distF, visitedF, distB, visitedB, prevF);
    const bOk = step(pqB, distB, visitedB, distF, visitedF, prevB);
    if (!fOk && !bOk) break;
  }

  if (!meetingNode || !isFinite(best)) {
    return runDijkstra(nodes, edges, startId, endId);
  }

  // ✅ بناء الجزء الأمامي: startId → meetingNode عبر prevF
  const pathFwd = [];
  {
    let cur = meetingNode;
    const seen = new Set();
    while (cur && !seen.has(cur)) {
      seen.add(cur);
      pathFwd.unshift(cur);
      cur = prevF[cur];
    }
    if (pathFwd[0] !== startId) return runDijkstra(nodes, edges, startId, endId);
  }

  // ✅ بناء الجزء الخلفي: meetingNode → endId عبر prevB (ابدأ بعد meetingNode)
  const pathBwd = [];
  {
    let cur = prevB[meetingNode];
    const seen = new Set([meetingNode]);
    while (cur && !seen.has(cur)) {
      seen.add(cur);
      pathBwd.push(cur);
      cur = prevB[cur];
    }
    // يجب أن ينتهي عند endId
    if (pathBwd.length === 0 || pathBwd[pathBwd.length - 1] !== endId) {
      return runDijkstra(nodes, edges, startId, endId);
    }
  }

  const fullPath = [...pathFwd, ...pathBwd];

  // ✅ تحقق نهائي: احسب التكلفة الفعلية
  let realCost = 0;
  for (let i = 0; i < fullPath.length - 1; i++) {
    const nb = (adj[fullPath[i]] || []).find(n => n.id === fullPath[i + 1]);
    if (!nb) return runDijkstra(nodes, edges, startId, endId);
    realCost += nb.weight;
  }

  return { path: fullPath, distance: realCost, algo: 'bidir' };
}

// ══════════════════════════════════════════════════════════════════
//  6. GREEDY BEST-FIRST — ✅ MinHeap + Fallback A*
// ══════════════════════════════════════════════════════════════════
export function runGreedy(nodes, edges, startId, endId) {
  const adj = buildAdjacency(nodes, edges);
  const getNode = id => nodes.find(n => n.id === id);
  const endNode = getNode(endId);

  const prev = {};
  const visited = new Set([startId]);
  const open = new MinHeap();
  open.push({ id: startId, d: heuristic(getNode(startId), endNode) });

  while (open.size > 0) {
    const { id: u } = open.pop();
    if (u === endId) break;
    if (visited.has(u) && u !== startId) continue;
    for (const nb of (adj[u] || [])) {
      if (!visited.has(nb.id)) {
        visited.add(nb.id);
        prev[nb.id] = u;
        open.push({ id: nb.id, d: heuristic(getNode(nb.id), endNode) });
      }
    }
  }

  const path = reconstructPath(prev, startId, endId);
  if (!path) return runAStar(nodes, edges, startId, endId);

  let dist = 0;
  for (let i = 0; i < path.length - 1; i++) {
    const nb = (adj[path[i]] || []).find(n => n.id === path[i + 1]);
    if (nb) dist += nb.weight;
    else { dist = Infinity; break; }
  }

  if (!isFinite(dist)) return runAStar(nodes, edges, startId, endId);
  return { path, distance: dist, algo: 'greedy' };
}

// ══════════════════════════════════════════════════════════════════
//  7. GENETIC ALGORITHM
//  ✅ طفرة خفيفة: neighbor-swap بدون Dijkstra داخلي
//  ✅ بذرة Dijkstra + A* + عشوائيات
// ══════════════════════════════════════════════════════════════════
export function runGeneticAlgorithm(nodes, edges, startId, endId) {
  const POPULATION    = 40;
  const GENERATIONS   = 80;
  const MUTATION_RATE = 0.20;
  const ELITE_RATIO   = 0.3;

  const adj = buildAdjacency(nodes, edges);

  const pathCost = (path) => {
    if (!path || path.length < 2) return Infinity;
    if (path[0] !== startId || path[path.length - 1] !== endId) return Infinity;
    let cost = 0;
    for (let i = 0; i < path.length - 1; i++) {
      const nb = (adj[path[i]] || []).find(n => n.id === path[i + 1]);
      if (!nb) return Infinity;
      cost += nb.weight;
    }
    return cost;
  };

  const randomPath = () => {
    const visited = new Set([startId]);
    const path = [startId];
    let cur = startId;
    const endNode = nodes.find(n => n.id === endId);
    for (let step = 0; step < nodes.length * 2; step++) {
      if (cur === endId) break;
      const neighbors = (adj[cur] || []).filter(n => !visited.has(n.id));
      if (neighbors.length === 0) break;
      const weighted = neighbors.map(n => ({
        ...n,
        score: 1 / (heuristic(nodes.find(x => x.id === n.id), endNode) + 0.001),
      }));
      const totalScore = weighted.reduce((s, n) => s + n.score, 0);
      let rand = Math.random() * totalScore;
      let next = weighted[0];
      for (const w of weighted) { rand -= w.score; if (rand <= 0) { next = w; break; } }
      path.push(next.id);
      visited.add(next.id);
      cur = next.id;
    }
    if (path[path.length - 1] !== endId) path.push(endId);
    return path;
  };

  const crossover = (p1, p2) => {
    const common = p1.filter((n, i) => i > 0 && i < p1.length - 1 && p2.includes(n));
    if (common.length === 0) return Math.random() < 0.5 ? p1 : p2;
    const pivot = common[Math.floor(Math.random() * common.length)];
    const i1 = p1.indexOf(pivot);
    const i2 = p2.indexOf(pivot);
    const child = [...p1.slice(0, i1 + 1), ...p2.slice(i2 + 1)];
    const seen = new Set();
    const clean = [];
    for (const n of child) {
      if (seen.has(n) && n !== endId) continue;
      seen.add(n);
      clean.push(n);
    }
    return clean;
  };

  // ✅ طفرة خفيفة: استبدل عقدة وسيطة بجار بديل (بدون Dijkstra)
  const mutate = (path) => {
    if (path.length <= 3 || Math.random() > MUTATION_RATE) return path;
    const idx = Math.floor(Math.random() * (path.length - 2)) + 1;
    const prevNode = path[idx - 1];
    const nextNode = path[idx + 1];
    if (!nextNode) return path;
    const prevNeighborIds = new Set((adj[prevNode] || []).map(n => n.id));
    const nextNeighborIds = new Set((adj[nextNode] || []).map(n => n.id));
    const bridges = [...prevNeighborIds].filter(id =>
      nextNeighborIds.has(id) && id !== path[idx] && !path.includes(id)
    );
    if (bridges.length > 0) {
      const alt = bridges[Math.floor(Math.random() * bridges.length)];
      const newPath = [...path];
      newPath[idx] = alt;
      return newPath;
    }
    return path;
  };

  const dijkstraSeed = runDijkstra(nodes, edges, startId, endId);
  const astarSeed    = runAStar(nodes, edges, startId, endId);
  let population = [dijkstraSeed.path, astarSeed.path];
  for (let i = 2; i < POPULATION; i++) population.push(randomPath());

  for (let gen = 0; gen < GENERATIONS; gen++) {
    population.sort((a, b) => pathCost(a) - pathCost(b));
    const eliteCount = Math.max(2, Math.floor(POPULATION * ELITE_RATIO));
    const elite = population.slice(0, eliteCount);
    const children = [];
    while (children.length < POPULATION - eliteCount) {
      const p1 = elite[Math.floor(Math.random() * elite.length)];
      const p2 = elite[Math.floor(Math.random() * elite.length)];
      children.push(mutate(crossover(p1, p2)));
    }
    population = [...elite, ...children];
  }

  population.sort((a, b) => pathCost(a) - pathCost(b));
  const bestPath = population[0];
  const cost = pathCost(bestPath);

  if (!isFinite(cost)) return runDijkstra(nodes, edges, startId, endId);
  return { path: bestPath, distance: cost, algo: 'genetic' };
}

export function analyzeCity(nodes, edges) {
  const congested = edges.filter(e => e.congestion === 'high').length;
  const degrees = {};
  nodes.forEach(n => { degrees[n.id] = 0; });
  edges.forEach(e => { degrees[e.from] = (degrees[e.from] || 0) + 1; degrees[e.to] = (degrees[e.to] || 0) + 1; });
  const avgDeg = nodes.length ? (Object.values(degrees).reduce((a, b) => a + b, 0) / nodes.length).toFixed(1) : 0;
  const isolated = Object.values(degrees).filter(d => d === 0).length;
  const avgDist = edges.length ? (edges.reduce((s, e) => s + e.weight, 0) / edges.length).toFixed(1) : 0;
  const nodeTypes = {};
  nodes.forEach(n => { nodeTypes[n.type] = (nodeTypes[n.type] || 0) + 1; });
  const suggestions = [
    congested > 2 ? `يوجد ${congested} طرق مزدحمة — يُنصح بإضافة طرق بديلة` : 'الشبكة في حالة جيدة',
    isolated > 0 ? `${isolated} عقدة معزولة — يجب ربطها بالشبكة` : 'جميع العقد متصلة',
    nodes.length < 5 ? 'أضف المزيد من العقد لتحليل أفضل' : `شبكة جيدة بـ ${nodes.length} عقدة و ${edges.length} طريق`,
  ];
  return { totalNodes: nodes.length, totalEdges: edges.length, avgDegree: avgDeg, congested, avgDist, isolated, nodeTypes, suggestions };
}

// ── بيانات الأسطول ──
export const MOCK_FLEET = [
  {
    id: 'V-001', type: 'truck', driver: 'محمد علي', status: 'moving',
    route: 'المهندسين → مدينة نصر', speed: 52, fuel: 74, eta: '18 دقيقة',
    alerts: [],
  },
  {
    id: 'V-002', type: 'van', driver: 'أحمد حسن', status: 'idle',
    route: 'شارع لبنان — في الانتظار', speed: 0, fuel: 43, eta: '—',
    alerts: ['وقود منخفض'],
  },
  {
    id: 'V-003', type: 'car', driver: 'سارة محمود', status: 'moving',
    route: 'الدقي → الزمالك', speed: 38, fuel: 89, eta: '9 دقائق',
    alerts: [],
  },
  {
    id: 'V-004', type: 'truck', driver: 'عمر إبراهيم', status: 'stopped',
    route: 'موقف جامعة الدول', speed: 0, fuel: 20, eta: '—',
    alerts: ['وقود منخفض جداً', 'تأخر عن الجدول'],
  },
  {
    id: 'V-005', type: 'van', driver: 'ليلى عبد الله', status: 'moving',
    route: 'المهندسين → العجوزة', speed: 61, fuel: 66, eta: '14 دقيقة',
    alerts: [],
  },
];

export const FLEET_STATS = {
  totalVehicles: 5,
  activeNow: 3,
  totalKmToday: 287,
  deliveries: 12,
};

// ── بيانات المواقف ──
export const MOCK_PARKING = [
  { id: 'P1', name: 'موقف جامعة الدول',    type: 'covered', available: 47, total: 120, distance: 0.3, price: 10 },
  { id: 'P2', name: 'موقف أركان مول',       type: 'covered', available: 12, total: 300, distance: 0.8, price: 15 },
  { id: 'P3', name: 'موقف شارع لبنان',      type: 'open',    available: 8,  total: 60,  distance: 0.5, price: 5  },
  { id: 'P4', name: 'موقف مول العرب',        type: 'covered', available: 95, total: 500, distance: 1.2, price: 20 },
  { id: 'P5', name: 'موقف فندق هيلتون',     type: 'valet',   available: 30, total: 80,  distance: 1.5, price: 30 },
  { id: 'P6', name: 'موقف حديقة الأورمان',  type: 'open',    available: 22, total: 45,  distance: 0.9, price: 5  },
];

// ── بيانات محرك القرار ──
export const DEPARTURE_WINDOWS = [
  { time: 'الآن — 8:00 ص',      label: 'ازدحام شديد',   trafficPct: 88, color: '#c0392b', saving: 0,  recommended: false },
  { time: '8:30 — 9:00 ص',      label: 'ازدحام متوسط',  trafficPct: 64, color: '#c87f0a', saving: 4,  recommended: false },
  { time: '9:15 — 9:45 ص',      label: 'هادئ نسبياً',   trafficPct: 38, color: '#2d6a4f', saving: 12, recommended: true  },
  { time: '10:00 ص — 12:00 م',  label: 'حركة خفيفة',   trafficPct: 25, color: '#2d5a3d', saving: 18, recommended: false },
];

export const ECO_ROUTES = [
  {
    id: 'eco', label: 'المسار البيئي', icon: '🌿',
    time: '22', dist: '4.1', fuel: '0.8',
    co2: '1.9', toll: 0, recommended: true,
    desc: 'يتجنب الشوارع المزدحمة ويمر بشوارع هادئة',
    color: '#2d5a3d',
  },
  {
    id: 'fast', label: 'الأسرع', icon: '⚡',
    time: '15', dist: '3.6', fuel: '1.2',
    co2: '2.8', toll: 0, recommended: false,
    desc: 'أسرع مسار حالياً عبر جامعة الدول',
    color: '#2563eb',
  },
  {
    id: 'short', label: 'الأقصر مسافة', icon: '📏',
    time: '25', dist: '3.2', fuel: '1.1',
    co2: '2.5', toll: 0, recommended: false,
    desc: 'أقصر طريق بالكيلومترات عبر الشوارع الفرعية',
    color: '#7c3aed',
  },
];

export const DRIVING_ANALYTICS = {
  score: 83,
  grade: 'ممتاز',
  weeklyScore: 83,
  weeklyTrend: [70, 75, 68, 82, 79, 85, 83],
  trips: 24,
  totalKm: 192,
  avgSpeed: 41,
  hardBrakes: 3,
  fuelSaved: 4.2,
  fuelEfficiency: 14.2,
  co2Saved: 9.8,
  safetyScore: 91,
  rank: 47,
  tips: [
    { icon: '🛑', text: 'قلل الكبح المفاجئ — اضغط الفرامل تدريجياً لتوفير الوقود' },
    { icon: '🚦', text: 'توقع الإشارات مسبقاً وقلل التسارع الزائد' },
    { icon: '🌿', text: 'أنت أفضل 34% من سائقي المنطقة في كفاءة الوقود' },
  ],
};

// ── إشارات المرور ──
export const TRAFFIC_SIGNALS = [
  { id: 'S1',  x: 400, y: 200, lat: 30.0595, lng: 31.1985, phase: 'green',  status: 'adaptive', label: 'تقاطع جامعة الدول × لبنان',     greenTime: 45, redTime: 30, waitingCars: 8  },
  { id: 'S2',  x: 520, y: 300, lat: 30.0568, lng: 31.2062, phase: 'red',    status: 'fixed',    label: 'تقاطع شارع لبنان',               greenTime: 30, redTime: 40, waitingCars: 15 },
  { id: 'S3',  x: 300, y: 350, lat: 30.0545, lng: 31.1948, phase: 'yellow', status: 'adaptive', label: 'تقاطع السودان × صفا',            greenTime: 40, redTime: 25, waitingCars: 5  },
  { id: 'S4',  x: 450, y: 420, lat: 30.0515, lng: 31.2025, phase: 'green',  status: 'fixed',    label: 'تقاطع مسجد المهندسين',           greenTime: 35, redTime: 35, waitingCars: 10 },
  { id: 'S5',  x: 600, y: 200, lat: 30.0608, lng: 31.2098, phase: 'red',    status: 'adaptive', label: 'تقاطع برج الإيليت',              greenTime: 50, redTime: 20, waitingCars: 3  },
  { id: 'S6',  x: 650, y: 400, lat: 30.0498, lng: 31.2128, phase: 'green',  status: 'fixed',    label: 'تقاطع قسم الشرطة',              greenTime: 30, redTime: 30, waitingCars: 7  },
  { id: 'S7',  x: 120, y: 180, lat: 30.0640, lng: 31.1870, phase: 'red',    status: 'adaptive', label: 'تقاطع وادي النيل الشمالي',       greenTime: 60, redTime: 20, waitingCars: 2  },
  { id: 'S8',  x: 250, y: 180, lat: 30.0625, lng: 31.1918, phase: 'green',  status: 'fixed',    label: 'تقاطع توتال × السودان',          greenTime: 30, redTime: 40, waitingCars: 12 },
  { id: 'S9',  x: 700, y: 280, lat: 30.0558, lng: 31.2168, phase: 'yellow', status: 'adaptive', label: 'تقاطع مول العرب',                greenTime: 45, redTime: 25, waitingCars: 6  },
  { id: 'S10', x: 750, y: 340, lat: 30.0538, lng: 31.2190, phase: 'green',  status: 'adaptive', label: 'تقاطع السودان الجنوبي',          greenTime: 55, redTime: 15, waitingCars: 1  },
  { id: 'S11', x: 380, y: 500, lat: 30.0472, lng: 31.2002, phase: 'red',    status: 'fixed',    label: 'تقاطع العزبي × النزهة',          greenTime: 25, redTime: 45, waitingCars: 18 },
  { id: 'S12', x: 310, y: 240, lat: 30.0578, lng: 31.1930, phase: 'green',  status: 'adaptive', label: 'دوران المهندسين الرئيسي',         greenTime: 40, redTime: 30, waitingCars: 9  },
];

// ── الشارات والمتصدرون ──
export const GAMIFICATION_BADGES = [
  { id: 'b1', icon: '🚀', label: 'مسافر سريع',     desc: 'أكمل 10 رحلات في أسبوع',          points: 100, earned: true  },
  { id: 'b2', icon: '🌿', label: 'صديق البيئة',    desc: 'وفّر 10 لترات وقود',               points: 200, earned: true  },
  { id: 'b3', icon: '🧠', label: 'خبير الخوارزميات',desc: 'استخدم 5 خوارزميات مختلفة',       points: 150, earned: true  },
  { id: 'b4', icon: '🏙', label: 'مخطط المدينة',    desc: 'أضف 20 عقدة للخريطة',             points: 300, earned: false },
  { id: 'b5', icon: '⚡', label: 'المسار الأمثل',   desc: 'شغّل Dijkstra 50 مرة',             points: 250, earned: false },
  { id: 'b6', icon: '🏆', label: 'متصدر الأسبوع',  desc: 'احتل المركز الأول في المتصدرين',   points: 500, earned: false },
  { id: 'b7', icon: '🔗', label: 'رابط الشبكة',    desc: 'أضف 30 طريقاً بين العقد',          points: 200, earned: false },
  { id: 'b8', icon: '📊', label: 'محلل البيانات',   desc: 'شغّل تحليل المدينة 10 مرات',       points: 150, earned: false },
];

export const LEADERBOARD = [
  { rank: 1,  badge: '🥇', name: 'كريم منصور',    level: 'Platinum', points: 4820, isMe: false },
  { rank: 2,  badge: '🥈', name: 'نور الدين',      level: 'Platinum', points: 4210, isMe: false },
  { rank: 3,  badge: '🥉', name: 'ياسمين فاروق',  level: 'Gold',     points: 3870, isMe: false },
  { rank: 4,  badge: '4',  name: 'تامر حسين',      level: 'Gold',     points: 3540, isMe: false },
  { rank: 5,  badge: '5',  name: 'منى السيد',       level: 'Gold',     points: 3200, isMe: false },
  { rank: 47, badge: '47', name: 'أحمد السيد',      level: 'Gold',     points: 1240, isMe: true  },
];

// ══════════════════════════════════════════════════════════
//  EXTENDED FLEET DATA — 10 مركبات بإحداثيات حقيقية
// ══════════════════════════════════════════════════════════
export const MOCK_FLEET_EXTENDED = [
  {
    id: 'V-001', type: 'truck',
    driver: 'محمد علي حسن إبراهيم',
    nationalId: '28901152301456',
    licenseNo: 'TRK-2024-0011',
    phone: '010-2345-6789',
    email: 'mohamed.ali@darb.io',
    joinDate: '2021-03-15',
    rating: 4.8,
    totalTrips: 1247,
    status: 'moving',
    route: 'المهندسين → مدينة نصر عبر شارع جامعة الدول',
    speed: 52, fuel: 74, eta: '18 دقيقة', distanceKm: '15.4',
    lat: 30.0595, lng: 31.1985,
    startNodeId: 'A', endNodeId: 'K',
    vehiclePlate: 'أ ب ج 1234', vehicleModel: 'مرسيدس أكتروس 2022',
    nextMaintenance: '2026-06-01', odometer: 87430,
    alerts: [],
  },
  {
    id: 'V-002', type: 'van',
    driver: 'أحمد حسن عبد الله الشافعي',
    nationalId: '29204083402217',
    licenseNo: 'VAN-2023-0088',
    phone: '011-3456-7890',
    email: 'ahmed.hassan@darb.io',
    joinDate: '2022-07-01',
    rating: 4.3,
    totalTrips: 634,
    status: 'idle',
    route: 'شارع لبنان — في الانتظار أمام مطعم',
    speed: 0, fuel: 43, eta: '—', distanceKm: '—',
    lat: 30.0568, lng: 31.2062,
    startNodeId: 'B', endNodeId: 'D',
    vehiclePlate: 'د هـ و 5678', vehicleModel: 'فورد ترانزيت 2021',
    nextMaintenance: '2026-05-20', odometer: 54210,
    alerts: ['وقود منخفض'],
  },
  {
    id: 'V-003', type: 'car',
    driver: 'سارة محمود إبراهيم عبد العزيز',
    nationalId: '29512094501889',
    licenseNo: 'CAR-2024-0047',
    phone: '012-4567-8901',
    email: 'sara.mahmoud@darb.io',
    joinDate: '2023-01-20',
    rating: 4.9,
    totalTrips: 412,
    status: 'moving',
    route: 'الدقي → الزمالك عبر شارع السودان',
    speed: 38, fuel: 89, eta: '9 دقائق', distanceKm: '5.2',
    lat: 30.0545, lng: 31.1948,
    startNodeId: 'C', endNodeId: 'I',
    vehiclePlate: 'ز ح ط 9012', vehicleModel: 'تويوتا كامري 2023',
    nextMaintenance: '2026-08-10', odometer: 23100,
    alerts: [],
  },
  {
    id: 'V-004', type: 'truck',
    driver: 'عمر إبراهيم خليل عثمان',
    nationalId: '27808174603124',
    licenseNo: 'TRK-2022-0033',
    phone: '010-5678-9012',
    email: 'omar.ibrahim@darb.io',
    joinDate: '2020-11-05',
    rating: 3.7,
    totalTrips: 1891,
    status: 'stopped',
    route: 'موقف جامعة الدول — متوقف',
    speed: 0, fuel: 20, eta: '—', distanceKm: '—',
    lat: 30.0648, lng: 31.2042,
    startNodeId: 'L', endNodeId: 'H',
    vehiclePlate: 'ي ك ل 3456', vehicleModel: 'مان TGX 2020',
    nextMaintenance: '2026-05-05', odometer: 142780,
    alerts: ['وقود منخفض جداً', 'تأخر عن الجدول ساعتين'],
  },
  {
    id: 'V-005', type: 'van',
    driver: 'ليلى عبد الله نور الدين',
    nationalId: '29703065104563',
    licenseNo: 'VAN-2024-0019',
    phone: '011-6789-0123',
    email: 'layla.nour@darb.io',
    joinDate: '2022-09-12',
    rating: 4.6,
    totalTrips: 758,
    status: 'moving',
    route: 'المهندسين → العجوزة عبر شارع النزهة',
    speed: 61, fuel: 66, eta: '14 دقيقة', distanceKm: '8.7',
    lat: 30.0515, lng: 31.2025,
    startNodeId: 'D', endNodeId: 'G',
    vehiclePlate: 'م ن س 7890', vehicleModel: 'بيجو بوكسر 2022',
    nextMaintenance: '2026-07-18', odometer: 61450,
    alerts: [],
  },
  {
    id: 'V-006', type: 'bus',
    driver: 'كريم منصور فوزي السيد',
    nationalId: '28206225803741',
    licenseNo: 'BUS-2021-0004',
    phone: '012-7890-1234',
    email: 'karim.mansour@darb.io',
    joinDate: '2019-06-28',
    rating: 4.1,
    totalTrips: 3204,
    status: 'moving',
    route: 'المهندسين → وسط البلد عبر محور المشير',
    speed: 44, fuel: 55, eta: '22 دقيقة', distanceKm: '12.1',
    lat: 30.0608, lng: 31.2098,
    startNodeId: 'F', endNodeId: 'C',
    vehiclePlate: 'ع غ ف 1122', vehicleModel: 'إيسوزو NQR 2021',
    nextMaintenance: '2026-05-30', odometer: 198560,
    alerts: ['حمولة زائدة'],
  },
  {
    id: 'V-007', type: 'motorcycle',
    driver: 'ياسر عبد الرحمن محمود علي',
    nationalId: '30001017206892',
    licenseNo: 'MCY-2025-0102',
    phone: '010-8901-2345',
    email: 'yasser.abdo@darb.io',
    joinDate: '2024-02-14',
    rating: 4.7,
    totalTrips: 218,
    status: 'moving',
    route: 'حديقة الأورمان → صيدلية العزبي',
    speed: 72, fuel: 91, eta: '6 دقائق', distanceKm: '3.3',
    lat: 30.04880, lng: 31.19180,
    startNodeId: 'G', endNodeId: 'H',
    vehiclePlate: 'ق ر ش 4433', vehicleModel: 'هوندا CBF 2024',
    nextMaintenance: '2026-09-01', odometer: 8920,
    alerts: [],
  },
  {
    id: 'V-008', type: 'car',
    driver: 'نور الدين رمضان حسين خليفة',
    nationalId: '29110028907654',
    licenseNo: 'CAR-2023-0091',
    phone: '011-9012-3456',
    email: 'nour.ramadan@darb.io',
    joinDate: '2021-08-03',
    rating: 3.9,
    totalTrips: 945,
    status: 'idle',
    route: 'قسم شرطة المهندسين — في الانتظار',
    speed: 0, fuel: 38, eta: '—', distanceKm: '—',
    lat: 30.0498, lng: 31.2128,
    startNodeId: 'I', endNodeId: 'B',
    vehiclePlate: 'ص ض ط 6677', vehicleModel: 'هيونداي إيلنترا 2022',
    nextMaintenance: '2026-05-15', odometer: 72340,
    alerts: ['وقود منخفض', 'تحتاج صيانة'],
  },
  {
    id: 'V-009', type: 'van',
    driver: 'هدى السيد محمد عبد الحميد',
    nationalId: '29807169805231',
    licenseNo: 'VAN-2023-0055',
    phone: '012-0123-4567',
    email: 'hoda.elsayed@darb.io',
    joinDate: '2022-04-19',
    rating: 4.5,
    totalTrips: 527,
    status: 'stopped',
    route: 'محطة وقود توتال — تزود وقود',
    speed: 0, fuel: 12, eta: '—', distanceKm: '—',
    lat: 30.0625, lng: 31.1918,
    startNodeId: 'J', endNodeId: 'A',
    vehiclePlate: 'ظ ع غ 8899', vehicleModel: 'رينو ماستر 2023',
    nextMaintenance: '2026-06-25', odometer: 48760,
    alerts: ['وقود حرج — يتزود الآن'],
  },
  {
    id: 'V-010', type: 'truck',
    driver: 'تامر حسين الشافعي عبد القادر',
    nationalId: '28605134102098',
    licenseNo: 'TRK-2022-0067',
    phone: '010-1234-5678',
    email: 'tamer.hussein@darb.io',
    joinDate: '2020-12-10',
    rating: 4.4,
    totalTrips: 1563,
    status: 'moving',
    route: 'مول العرب → أركان مول عبر شارع وادي النيل',
    speed: 33, fuel: 82, eta: '11 دقيقة', distanceKm: '6.8',
    lat: 30.0558, lng: 31.2168,
    startNodeId: 'K', endNodeId: 'A',
    vehiclePlate: 'ف ق ك 2200', vehicleModel: 'فولفو FH16 2021',
    nextMaintenance: '2026-07-07', odometer: 119870,
    alerts: [],
  },
];

export const FLEET_STATS_EXT = {
  totalVehicles: 10,
  activeNow: 6,      // moving
  idleNow: 2,        // idle
  stoppedNow: 2,     // stopped
  totalKmToday: 487,
  deliveries: 24,
};

// ══════════════════════════════════════════════════════════
//  EXTENDED PARKING DATA — مواقف بإحداثيات + ميزات
// ══════════════════════════════════════════════════════════
export const MOCK_PARKING_EXTENDED = [
  {
    id: 'P1', name: 'موقف جامعة الدول',
    type: 'covered', available: 47, total: 120,
    distance: 0.3, price: 10,
    address: 'شارع جامعة الدول العربية، المهندسين',
    lat: 30.0648, lng: 31.2042,
    nearestNodeId: 'L',
    features: ['🔒 مؤمّن', '📷 كاميرات', '💡 مضاء', '♿ ذوي احتياجات'],
  },
  {
    id: 'P2', name: 'موقف أركان مول',
    type: 'covered', available: 12, total: 300,
    distance: 0.8, price: 15,
    address: 'أركان مول، شارع جامعة الدول، المهندسين',
    lat: 30.0595, lng: 31.1985,
    nearestNodeId: 'A',
    features: ['🏢 متعدد الطوابق', '🔒 مؤمّن', '📷 كاميرات', '⚡ شحن كهربي'],
  },
  {
    id: 'P3', name: 'موقف شارع لبنان',
    type: 'open', available: 8, total: 60,
    distance: 0.5, price: 5,
    address: 'شارع لبنان، بجوار المطاعم',
    lat: 30.0568, lng: 31.2062,
    nearestNodeId: 'B',
    features: ['🌤 مفتوح', '💰 اقتصادي'],
  },
  {
    id: 'P4', name: 'موقف مول العرب',
    type: 'covered', available: 95, total: 500,
    distance: 1.2, price: 20,
    address: 'مول العرب، طريق وادي النيل',
    lat: 30.0558, lng: 31.2168,
    nearestNodeId: 'K',
    features: ['🏢 ضخم', '🔒 مؤمّن', '📷 كاميرات', '♿ ذوي احتياجات', '⚡ شحن كهربي', '🚗 غسيل سيارات'],
  },
  {
    id: 'P5', name: 'موقف فندق هيلتون',
    type: 'valet', available: 30, total: 80,
    distance: 1.5, price: 30,
    address: 'فندق هيلتون، جسر السويس، المهندسين',
    lat: 30.0498, lng: 31.2128,
    nearestNodeId: 'I',
    features: ['🎩 فاليه', '🔒 مؤمّن', '✨ خدمة ممتازة', '🧴 تنظيف'],
  },
  {
    id: 'P6', name: 'موقف حديقة الأورمان',
    type: 'open', available: 22, total: 45,
    distance: 0.9, price: 5,
    address: 'بجوار حديقة الأورمان، الدقي',
    lat: 30.04880, lng: 31.19180,
    nearestNodeId: 'G',
    features: ['🌳 هادئ', '💰 اقتصادي', '🌤 مفتوح'],
  },
  {
    id: 'P7', name: 'موقف برج الإيليت',
    type: 'covered', available: 18, total: 90,
    distance: 1.1, price: 25,
    address: 'برج الإيليت بزنس، شارع النيل',
    lat: 30.0608, lng: 31.2098,
    nearestNodeId: 'F',
    features: ['🏢 مغطى', '🔒 مؤمّن', '📷 كاميرات', '👔 للأعمال'],
  },
];

// ══════════════════════════════════════════════════════════
//  ENHANCED ALGORITHMS v2
// ══════════════════════════════════════════════════════════

// Extended algorithm list
export const ALGORITHMS_EXTENDED = [
  { id: 'dijkstra', name: 'Dijkstra (UCS)',           badge: 'OPTIMAL',   desc: 'أفضل خوارزمية لأقصر مسار بأوزان موجبة. تضمن الحل الأمثل دائماً.', color: '#2d5a3d', complexity: 'O((V+E) log V)' },
  { id: 'astar',    name: 'A* Algorithm',              badge: 'FAST',      desc: 'تستخدم heuristic ذكية للتوجيه نحو الهدف. أسرع من Dijkstra عملياً.', color: '#2563eb', complexity: 'O(E log V)' },
  { id: 'bidir',    name: 'Bidirectional Dijkstra',    badge: 'TURBO',     desc: 'تبحث من الطرفين معاً — أسرع بـ 50% من Dijkstra العادية.', color: '#7c3aed', complexity: 'O(b^(d/2))' },
  { id: 'greedy',   name: 'Greedy Best-First',         badge: 'HEURISTIC', desc: 'تتبع الإرشاد فقط — سريعة جداً لكن لا تضمن المثالية.', color: '#059669', complexity: 'O(E log V)' },
  { id: 'bellman',  name: 'BFS Algorithm',             badge: 'EXPLORE',   desc: 'تستكشف جميع العقد على مستوى واحد — جيد للمسافات المتساوية.', color: '#0891b2', complexity: 'O(V+E)' },
  { id: 'floyd',    name: 'MST (Prim)',                 badge: 'SPANNING',  desc: 'تبني شجرة امتداد ذات أدنى تكلفة — مثال لفهم البنية.', color: '#c87f0a', complexity: 'O(E log V)' },
  { id: 'genetic',  name: 'Genetic Algorithm',         badge: 'EVOLVE',    desc: 'خوارزمية تطورية — تجد حلاً جيداً في المشاكل المعقدة.', color: '#db2777', complexity: 'O(G×P×E)' },
];

// ═══════════════════════════════════════════════════
//  Mock Auth Database — يحاكي قاعدة بيانات الباك اند
//  عند ربط الـ API الحقيقي: احذف هذا الملف واستخدم authAPI
// ═══════════════════════════════════════════════════

export const MOCK_USERS_DB = [
  {
    id: 'user-001',
    name: 'أحمد السيد',
    email: 'ahmed@example.com',
    password: 'darb123',
    avatar: '👤',
    plan: 'Pro',
    savedProjects: 3,
    points: 1240,
    level: 'Gold',
    rank: 47,
  },
  {
    id: 'user-002',
    name: 'د. منى العتيبي',
    email: 'mona@example.com',
    password: 'darb123',
    avatar: '👩‍🔬',
    plan: 'Enterprise',
    savedProjects: 11,
    points: 3780,
    level: 'Platinum',
    rank: 12,
  },
  {
    id: 'user-003',
    name: 'م. خالد الرشيد',
    email: 'khaled@example.com',
    password: 'darb123',
    avatar: '👨‍💼',
    plan: 'Pro',
    savedProjects: 6,
    points: 920,
    level: 'Silver',
    rank: 94,
  },
];

// ── Mock JWT generator — يحاكي توليد token من الباك اند ──
export function mockGenerateToken(userId, email) {
  const header  = btoa(JSON.stringify({ alg: 'HS256', typ: 'JWT' })).replace(/=/g, '');
  const payload = btoa(JSON.stringify({
    sub: userId, email,
    iat: Math.floor(Date.now() / 1000),
    exp: Math.floor(Date.now() / 1000) + 86400,
    iss: 'darb-ai.com',
  })).replace(/=/g, '');
  const sig = btoa(userId + email + 'darb_secret').replace(/=/g, '').substring(0, 32);
  return `${header}.${payload}.${sig}`;
}

// ── Mock Auth Service — يحاكي استدعاءات الباك اند ──
export const mockAuthService = {
  // يحاكي: POST /auth/login → { user, token }
  login: async (email, password) => {
    await new Promise(r => setTimeout(r, 700)); // محاكاة تأخير الشبكة
    const found = MOCK_USERS_DB.find(u => u.email.toLowerCase() === email.toLowerCase() && u.password === password);
    if (!found) throw new Error('البريد الإلكتروني أو كلمة المرور غير صحيحة');
    const { password: _, ...user } = found;
    const token = mockGenerateToken(user.id, user.email);
    return { user, token };
  },

  // يحاكي: POST /auth/register → { user, token }
  register: async (name, email, password) => {
    await new Promise(r => setTimeout(r, 800));
    if (MOCK_USERS_DB.find(u => u.email.toLowerCase() === email.toLowerCase())) {
      throw new Error('هذا البريد الإلكتروني مسجّل مسبقاً');
    }
    const newUser = {
      id: 'user-' + Date.now().toString(36),
      name, email,
      avatar: '🆕',
      plan: 'مجاني',
      savedProjects: 0,
      points: 0,
      level: 'Bronze',
      rank: 9999,
    };
    MOCK_USERS_DB.push({ ...newUser, password });
    const token = mockGenerateToken(newUser.id, newUser.email);
    return { user: newUser, token };
  },

  // يحاكي: POST /auth/google → { user, token }
  googleAuth: async () => {
    await new Promise(r => setTimeout(r, 900));
    const user = {
      id: 'user-google-' + Date.now().toString(36),
      name: 'مستخدم Google',
      email: 'user@gmail.com',
      avatar: 'G',
      plan: 'مجاني',
      savedProjects: 0,
      points: 50,
      level: 'Bronze',
      rank: 8500,
    };
    const token = mockGenerateToken(user.id, user.email);
    return { user, token };
  },

  // يحاكي: POST /auth/forgot-password
  forgotPassword: async (email) => {
    await new Promise(r => setTimeout(r, 600));
    const exists = MOCK_USERS_DB.find(u => u.email.toLowerCase() === email.toLowerCase());
    if (!exists) throw new Error('لا يوجد حساب بهذا البريد الإلكتروني');
    return { message: 'تم إرسال رابط الاستعادة على ' + email };
  },

  // يحاكي: POST /auth/google مع credential حقيقي من Google GSI
  // بيفك تشفير الـ JWT من Google ويستخرج اسم المستخدم وإيميله الحقيقيين
  googleAuthWithCredential: async (credential) => {
    await new Promise(r => setTimeout(r, 500));
    let googleName  = 'مستخدم Google';
    let googleEmail = 'user@gmail.com';
    let googlePic   = 'G';

    try {
      // Google credential هو JWT — نفك الـ payload (الجزء الثاني)
      const pad     = (s) => s + '='.repeat((4 - s.length % 4) % 4);
      const payload = JSON.parse(atob(pad(credential.split('.')[1])));
      if (payload.name)  googleName  = payload.name;
      if (payload.email) googleEmail = payload.email;
      // أول حرف من الاسم كـ avatar لو مفيش صورة
      if (payload.given_name) googlePic = payload.given_name[0].toUpperCase();
    } catch (_) {
      // لو فشل الـ decode نستخدم القيم الافتراضية
    }

    // هل المستخدم موجود في DB؟ لو أيه ادخله، لو لأ اعمله حساب جديد
    const existing = MOCK_USERS_DB.find(u => u.email.toLowerCase() === googleEmail.toLowerCase());
    if (existing) {
      const { password: _, ...user } = existing;
      const token = mockGenerateToken(user.id, user.email);
      return { user, token };
    }

    const newUser = {
      id: 'user-google-' + Date.now().toString(36),
      name: googleName,
      email: googleEmail,
      avatar: googlePic,
      plan: 'مجاني',
      savedProjects: 0,
      points: 50,
      level: 'Bronze',
      rank: 8500,
    };
    MOCK_USERS_DB.push({ ...newUser, password: null });
    const token = mockGenerateToken(newUser.id, newUser.email);
    return { user: newUser, token };
  },
};
