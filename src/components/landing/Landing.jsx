import React, { useState, useEffect, useRef, useCallback } from 'react';
import styles from './Landing.module.css';
import { mockAuthService } from '../../data/mockData';
import { useGoogleAuth } from '../../hooks/useGoogleAuth';
// [API] import { authAPI } from '../../services/api';

// ════════════════════════════════════════════════════════════
//  AuthBox — نظام تسجيل الدخول الكامل
//  يحاكي: POST /auth/login | /auth/register | /auth/google | /auth/forgot-password
// ════════════════════════════════════════════════════════════
function AuthBox({ onLogin }) {
  const [mode, setMode]         = useState('login');
  const [name, setName]         = useState('');
  const [email, setEmail]       = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm]   = useState('');
  const [showPass, setShowPass] = useState(false);
  const [error, setError]       = useState('');
  const [success, setSuccess]   = useState('');
  const [loading, setLoading]   = useState(false);
  const [fieldErr, setFieldErr] = useState({});
  const [googleLoading, setGoogleLoading] = useState(false);
  const [pendingVerify, setPendingVerify] = useState(false); // Fix 4: email verify step
  const emailRef = useRef(null);

  // ── Google Identity Services ──────────────────────
  const { openGooglePopup } = useGoogleAuth({
    onCredential: useCallback(() => {}, []), // handled inside handleGoogle
  });

  useEffect(() => { setTimeout(() => emailRef.current?.focus(), 80); }, [mode]);

  const clearAll = () => { setError(''); setSuccess(''); setFieldErr({}); };

  const switchMode = (m) => {
    clearAll(); setMode(m); setPassword(''); setConfirm(''); setShowPass(false); setPendingVerify(false);
  };

  const validate = () => {
    const errs = {};
    if (!email.trim())                    errs.email    = 'البريد الإلكتروني مطلوب';
    else if (!/\S+@\S+\.\S+/.test(email)) errs.email    = 'بريد إلكتروني غير صحيح';
    if (mode !== 'forgot') {
      if (password.length < 6)            errs.password = 'كلمة المرور 6 أحرف على الأقل';
    }
    if (mode === 'register') {
      if (!name.trim())                   errs.name     = 'الاسم الكامل مطلوب';
      if (password !== confirm)           errs.confirm  = 'كلمتا المرور غير متطابقتين';
    }
    setFieldErr(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = useCallback(async () => {
    clearAll();
    if (!validate()) return;
    setLoading(true);
    try {
      if (mode === 'forgot') {
        // [API] await authAPI.forgotPassword(email)
        const res = await mockAuthService.forgotPassword(email);
        setSuccess('📬 ' + res.message + ' — تحقق من صندوق الوارد (وربما مجلد الـ Spam)');
        return; // finally still runs ✅
      }
      if (mode === 'login') {
        // [API] const { user, token } = await authAPI.login(email, password)
        const { user, token } = await mockAuthService.login(email, password);
        onLogin(user, token);
      } else {
        // [API] const { user, token } = await authAPI.register(name, email, password)
        await mockAuthService.register(name, email, password);
        // Fix 4: show email verification step instead of logging in directly
        setPendingVerify(true);
        return; // finally still runs ✅
      }
    } catch (e) {
      setError(e.message || 'حدث خطأ، حاول مرة أخرى');
    } finally {
      setLoading(false); // ✅ يتنفذ دايماً حتى مع return
    }
  }, [mode, name, email, password, confirm, onLogin]);

  const handleGoogle = useCallback(async () => {
    clearAll(); setGoogleLoading(true);
    try {
      let credential = null;

      // محاولة فتح Google popup حقيقي
      try {
        credential = await openGooglePopup();
      } catch (popupErr) {
        // Popup اتأغلق أو Client ID غير مضبوط → fallback للـ mock
        // في الإنتاج: ارمي الخطأ بدل الـ fallback
        console.warn('[Google Auth] popup failed, falling back to mock:', popupErr.message);
      }

      if (credential) {
        // ✅ Credential حقيقي من Google
        // [API] const { user, token } = await authAPI.googleAuth(credential)
        // دلوقتي: نرسله للـ mock كأنه جاي من الباك اند
        const { user, token } = await mockAuthService.googleAuthWithCredential(credential);
        onLogin(user, token);
      } else {
        // Fallback: mock بيانات (لو Google Client ID مش مضبوط بعد)
        const { user, token } = await mockAuthService.googleAuth();
        onLogin(user, token);
      }
    } catch (e) {
      setError(e.message || 'خطأ في تسجيل الدخول بـ Google');
    } finally {
      setGoogleLoading(false);
    }
  }, [onLogin, openGooglePopup]);

  const onKey = (e) => { if (e.key === 'Enter' && !loading) handleSubmit(); };

  if (mode === 'forgot') {
    return (
      <div className={styles.authBox}>
        <button className={styles.backBtn} onClick={() => switchMode('login')} disabled={loading}>← العودة</button>
        <div className={styles.authHeader}>
          <div className={styles.authIcon}>🔑</div>
          <h3 className={styles.authTitle}>استعادة كلمة المرور</h3>
          <p className={styles.authSub}>سنرسل رابط الاستعادة على بريدك الإلكتروني</p>
        </div>
        {success ? (
          <div className={styles.verifyScreen}>
            <div className={styles.verifyIcon}>📬</div>
            <h4 className={styles.verifyTitle}>تحقق من بريدك الإلكتروني</h4>
            <p className={styles.verifySub}>{success}</p>
            <p className={styles.verifyNote}>لم تستلم الرسالة؟ تحقق من مجلد الـ Spam أو</p>
            <button className={styles.linkBtn} onClick={() => { setSuccess(''); setEmail(''); }}>
              أعد الإرسال
            </button>
          </div>
        ) : (
          <>
            <div className={styles.fieldGroup}>
              <div className={styles.fieldWrap}>
                <span className={styles.fieldIcon}>📧</span>
                <input ref={emailRef} className={`${styles.inp} ${fieldErr.email ? styles.inpErr : ''}`}
                  placeholder="البريد الإلكتروني" value={email}
                  onChange={e => { setEmail(e.target.value); setFieldErr(p => ({...p, email: ''})); }}
                  onKeyDown={onKey} type="email" disabled={loading} autoComplete="email" />
              </div>
              {fieldErr.email && <span className={styles.fieldErrMsg}>{fieldErr.email}</span>}
            </div>
            {error && <div className={styles.err} role="alert"><span>⚠️</span>{error}</div>}
            <button className={styles.btnPrimary} onClick={handleSubmit} disabled={loading}>
              {loading ? <span className={styles.spinner} /> : '📧 إرسال رابط الاستعادة'}
            </button>
          </>
        )}
      </div>
    );
  }

  // Fix 4: Email verification pending screen after register
  if (pendingVerify) {
    return (
      <div className={styles.authBox}>
        <div className={styles.verifyScreen}>
          <div className={styles.verifyIcon}>✉️</div>
          <h4 className={styles.verifyTitle}>تحقق من بريدك الإلكتروني</h4>
          <p className={styles.verifySub}>أرسلنا رابط التفعيل إلى <strong>{email}</strong></p>
          <p className={styles.verifyNote}>انقر على الرابط في الرسالة لتفعيل حسابك والدخول.</p>
          <p className={styles.verifyNote}>لم تستلم الرسالة؟ تحقق من مجلد الـ Spam.</p>
          <button className={styles.linkBtn} onClick={() => { setPendingVerify(false); switchMode('login'); }}>
            العودة لتسجيل الدخول
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.authBox}>
      <div className={styles.tabs} role="tablist">
        <button role="tab" aria-selected={mode === 'login'}
          className={`${styles.tab} ${mode === 'login' ? styles.tabActive : ''}`}
          onClick={() => switchMode('login')} disabled={loading}>تسجيل الدخول</button>
        <button role="tab" aria-selected={mode === 'register'}
          className={`${styles.tab} ${mode === 'register' ? styles.tabActive : ''}`}
          onClick={() => switchMode('register')} disabled={loading}>حساب جديد</button>
      </div>

      {mode === 'register' && (
        <div className={styles.fieldGroup}>
          <div className={styles.fieldWrap}>
            <span className={styles.fieldIcon}>👤</span>
            <input className={`${styles.inp} ${fieldErr.name ? styles.inpErr : ''}`}
              placeholder="الاسم الكامل" value={name}
              onChange={e => { setName(e.target.value); setFieldErr(p => ({...p, name: ''})); }}
              onKeyDown={onKey} type="text" disabled={loading} autoComplete="name" />
          </div>
          {fieldErr.name && <span className={styles.fieldErrMsg}>{fieldErr.name}</span>}
        </div>
      )}

      <div className={styles.fieldGroup}>
        <div className={styles.fieldWrap}>
          <span className={styles.fieldIcon}>📧</span>
          <input ref={emailRef} className={`${styles.inp} ${fieldErr.email ? styles.inpErr : ''}`}
            placeholder="البريد الإلكتروني" value={email}
            onChange={e => { setEmail(e.target.value); setFieldErr(p => ({...p, email: ''})); }}
            onKeyDown={onKey} type="email" disabled={loading} autoComplete="email" />
        </div>
        {fieldErr.email && <span className={styles.fieldErrMsg}>{fieldErr.email}</span>}
      </div>

      <div className={styles.fieldGroup}>
        <div className={styles.fieldWrap}>
          <span className={styles.fieldIcon}>🔒</span>
          <input className={`${styles.inp} ${styles.inpPass} ${fieldErr.password ? styles.inpErr : ''}`}
            placeholder="كلمة المرور" value={password}
            onChange={e => { setPassword(e.target.value); setFieldErr(p => ({...p, password: ''})); }}
            onKeyDown={onKey} type={showPass ? 'text' : 'password'} disabled={loading}
            autoComplete={mode === 'login' ? 'current-password' : 'new-password'} />
          <button className={styles.eyeBtn} onClick={() => setShowPass(p => !p)} type="button" tabIndex={-1}>
            {showPass ? '🙈' : '👁'}
          </button>
        </div>
        {fieldErr.password && <span className={styles.fieldErrMsg}>{fieldErr.password}</span>}
      </div>

      {mode === 'register' && (
        <div className={styles.fieldGroup}>
          <div className={styles.fieldWrap}>
            <span className={styles.fieldIcon}>🔒</span>
            <input className={`${styles.inp} ${fieldErr.confirm ? styles.inpErr : ''}`}
              placeholder="تأكيد كلمة المرور" value={confirm}
              onChange={e => { setConfirm(e.target.value); setFieldErr(p => ({...p, confirm: ''})); }}
              onKeyDown={onKey} type="password" disabled={loading} autoComplete="new-password" />
          </div>
          {fieldErr.confirm && <span className={styles.fieldErrMsg}>{fieldErr.confirm}</span>}
        </div>
      )}

      {error && <div className={styles.err} role="alert"><span>⚠️</span>{error}</div>}

      <button className={styles.btnPrimary} onClick={handleSubmit} disabled={loading}>
        {loading ? <span className={styles.spinner} /> : mode === 'login' ? '🚀 دخول' : '✨ إنشاء حساب'}
      </button>

      <div className={styles.divider}><span>أو</span></div>

      <button className={styles.btnGoogle} onClick={handleGoogle} disabled={loading || googleLoading}>
        {googleLoading ? (
          <><span className={styles.spinner} /> جاري الاتصال بـ Google...</>
        ) : (
          <><svg width="18" height="18" viewBox="0 0 48 48" aria-hidden="true">
            <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/>
            <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/>
            <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/>
            <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.18 1.48-4.97 2.32-8.16 2.32-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/>
          </svg>متابعة بـ Google</>
        )}
      </button>

      {mode === 'login' && (
        <button className={styles.linkBtn} onClick={() => switchMode('forgot')} disabled={loading}>
          نسيت كلمة المرور؟
        </button>
      )}
    </div>
  );
}

const FEATURES = [
  { icon: '🧠', title: 'ذكاء اصطناعي حقيقي', desc: 'خوارزميات UCS (Dijkstra) وA* وBFS وMST وGenetic لحساب أمثل مسار بالوقت الفعلي' },
  { icon: '🚦', title: 'إشارات ذكية', desc: 'تتكيف الإشارات مع الكثافة المرورية لتقليل الانتظار 40%' },
  { icon: '🌿', title: 'توجيه بيئي', desc: 'اختر المسار الأخضر وقلّل انبعاثات CO₂ من رحلتك' },
  { icon: '🚛', title: 'إدارة الأسطول', desc: 'تتبع مركباتك لحظة بلحظة وأدر الطوارئ فوراً' },
  { icon: '🅿', title: 'مواقف ذكية', desc: 'احجز مكان الوقوف قبل وصولك وتجنب البحث' },
  { icon: '🏆', title: 'نظام المكافآت', desc: 'اكسب نقاط على كل رحلة ذكية وتنافس على المتصدرين' },
];
const STATS = [
  { val: '3.2M+', lbl: 'مسار محسوب' },
  { val: '18M+',  lbl: 'دقيقة موفّرة' },
  { val: '98%',   lbl: 'دقة التوجيه' },
  { val: '140+',  lbl: 'مدينة مدعومة' },
];
const PRICING = [
  { id:'free',icon:'🌱',name:'مجاني',price:'0',period:'دائماً',color:'#6b7280',features:['5 مشاريع','خوارزميات أساسية','خريطة OpenStreetMap','تصدير JSON'],cta:'ابدأ مجاناً',popular:false },
  { id:'pro',icon:'⚡',name:'Pro',price:'99',period:'شهرياً',color:'#2563eb',features:['مشاريع غير محدودة','جميع الخوارزميات','إدارة الأسطول','مواقف ذكية','تصدير PDF/PNG','API access'],cta:'ابدأ تجربة 14 يوم',popular:true },
  { id:'enterprise',icon:'🏢',name:'Enterprise',price:'مخصص',period:'حسب الاحتياج',color:'#7c3aed',features:['كل مميزات Pro','API مخصص','SLA مضمون 99.9%','دعم 24/7','تدريب الفريق','تكامل مع أنظمة المدينة'],cta:'تواصل معنا',popular:false },
];
const TESTIMONIALS = [
  { name:'م. خالد الرشيد',role:'مدير التخطيط العمراني — أمانة الرياض',text:'دَرْب AI غيّر طريقة تحليلنا للشبكة المرورية. وفّرنا 6 أشهر من العمل في 3 أسابيع.',stars:5 },
  { name:'د. منى العتيبي',role:'باحثة في هندسة المرور — جامعة الملك عبدالله',text:'أفضل أداة لتعليم خوارزميات التوجيه. الطلاب يفهمون UCS (Dijkstra) وA* وBFS بشكل بصري ممتاز.',stars:5 },
  { name:'أ. سعد المطيري',role:'مدير لوجستيات — شركة أرامكو',text:'وفّرنا 23% من تكلفة الوقود للأسطول منذ تطبيق توصيات دَرْب AI.',stars:5 },
];

export default function Landing({ onLogin, theme, onToggleTheme }) {
  const heroRef = useRef(null);
  const [bgY, setBgY] = useState(0);
  const handleScrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  useEffect(() => {
    const onScroll = () => setBgY(window.scrollY * 0.40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className={styles.page}>
      <nav className={styles.nav}>
        <div className={styles.logo}>
          <span className={styles.logoMark}>🛣</span>
          <div>
            <span className={styles.logoText}>دَرْب<em>AI</em></span>
            <div className={styles.logoSub}>ROAD INTELLIGENCE</div>
          </div>
        </div>
        <div className={styles.navLinks}>
          <button className={styles.navLink} onClick={() => handleScrollTo('features')}>المميزات</button>
          <button className={styles.navLink} onClick={() => handleScrollTo('pricing')}>الأسعار</button>
          <button className={styles.navLink} onClick={() => handleScrollTo('testimonials')}>آراء العملاء</button>
        </div>
        <div className={styles.navActions}>
          <button className={styles.themeToggle} onClick={onToggleTheme} aria-label="تبديل الوضع الليلي">{theme === 'dark' ? '☀️' : '🌙'}</button>
          <button className={styles.demoBtn} onClick={() => handleScrollTo('login')}>ابدأ الآن ←</button>
        </div>
      </nav>

      <section className={styles.hero} ref={heroRef}>
        <div className={styles.heroBg} style={{ transform: `translateY(${bgY}px)` }} aria-hidden="true" />
        <div className={styles.heroContent}>
          <div className={styles.heroBadge}>🏆 منصة ذكاء الطرق #1 في المنطقة</div>
          <h1 className={styles.heroTitle}>طرق أذكى،<br/><span className={styles.heroGreen}>مستقبل أسرع</span></h1>
          <p className={styles.heroSub}>دَرْب AI يحلل شبكة طرقك بالذكاء الاصطناعي، يحسب أمثل مسار، ويوفر لك الوقت والوقود في كل رحلة.</p>
          <div className={styles.heroCtas}>
            <button className={styles.btnHero} onClick={() => handleScrollTo('login')}>ابدأ مجاناً ←</button>
            <button className={styles.btnHeroDemo} onClick={() => handleScrollTo('features')}>اكتشف المميزات</button>
          </div>
          <div className={styles.heroTrust}><span>✓ بلا بطاقة ائتمانية</span><span>✓ واجهة عربية كاملة</span><span>✓ تشغيل فوري</span></div>
        </div>
        <div className={styles.heroVisual}>
          <div className={styles.mapPreview}>
            <svg viewBox="0 0 400 300" width="100%">
              <rect width="400" height="300" fill="#e8e2d6" rx="16"/>
              <line x1="80" y1="150" x2="320" y2="150" stroke="#d4cfc6" strokeWidth="12" strokeLinecap="round"/>
              <line x1="200" y1="60" x2="200" y2="240" stroke="#d4cfc6" strokeWidth="12" strokeLinecap="round"/>
              <line x1="80" y1="80" x2="320" y2="220" stroke="#d4cfc6" strokeWidth="8" strokeLinecap="round"/>
              <line x1="80" y1="150" x2="200" y2="150" stroke="#2d5a3d" strokeWidth="5" strokeDasharray="14 7" opacity="0.9"/>
              <line x1="200" y1="150" x2="200" y2="80" stroke="#2d5a3d" strokeWidth="5" strokeDasharray="14 7" opacity="0.9"/>
              <line x1="200" y1="150" x2="320" y2="150" stroke="#c0392b" strokeWidth="5" opacity="0.5"/>
              <circle cx="80" cy="150" r="18" fill="white" stroke="#2d5a3d" strokeWidth="2.5"/><text x="80" y="156" textAnchor="middle" fontSize="14">🏠</text>
              <circle cx="200" cy="80" r="18" fill="white" stroke="#c0392b" strokeWidth="2.5"/><text x="200" y="86" textAnchor="middle" fontSize="14">🏥</text>
              <circle cx="200" cy="150" r="18" fill="white" stroke="#2563eb" strokeWidth="2.5"/><text x="200" y="156" textAnchor="middle" fontSize="14">🏢</text>
              <circle cx="320" cy="150" r="18" fill="white" stroke="#c87f0a" strokeWidth="2.5"/><text x="320" y="156" textAnchor="middle" fontSize="14">🏫</text>
              <rect x="110" y="100" width="90" height="22" rx="6" fill="#2d5a3d"/>
              <text x="155" y="115" textAnchor="middle" fontSize="10" fill="white" fontWeight="700">✓ أمثل مسار</text>
            </svg>
            <div className={styles.mapBadge}>🤖 دَرْب AI يحلل الآن...</div>
          </div>
        </div>
      </section>

      <section className={styles.statsSection} id="stats">
        {STATS.map(s => (<div key={s.lbl} className={styles.statItem}><div className={styles.statVal}>{s.val}</div><div className={styles.statLbl}>{s.lbl}</div></div>))}
      </section>

      <section className={styles.featuresSection} id="features">
        <h2 className={styles.sectionTitle}>لماذا دَرْب AI؟</h2>
        <p className={styles.sectionSub}>أدوات احترافية لتحليل الشبكات المرورية وتحسين التنقل</p>
        <div className={styles.cardsGrid}>
          {FEATURES.map(f => (<div key={f.title} className={styles.card}><div className={styles.cardIcon}>{f.icon}</div><h3 className={styles.cardTitle}>{f.title}</h3><p className={styles.cardDesc}>{f.desc}</p></div>))}
        </div>
      </section>

      <section className={styles.pricingSection} id="pricing">
        <h2 className={styles.sectionTitle}>خطط الأسعار</h2>
        <p className={styles.sectionSub}>ابدأ مجاناً — ارقِّ عند الحاجة</p>
        <div className={styles.pricingGrid}>
          {PRICING.map(plan => (
            <div key={plan.id} className={`${styles.planCard} ${plan.popular ? styles.planPopular : ''}`}>
              {plan.popular && <div className={styles.popularBadge}>⭐ الأكثر شيوعاً</div>}
              <div className={styles.planIcon}>{plan.icon}</div>
              <div className={styles.planName} style={{ color: plan.color }}>{plan.name}</div>
              <div className={styles.planPrice}>
                {plan.price === 'مخصص' ? <span className={styles.planCustom}>مخصص</span>
                  : <><span className={styles.planAmount}>{plan.price}</span><span className={styles.planCurrency}>ر.س</span></>}
              </div>
              <div className={styles.planPeriod}>{plan.period}</div>
              <ul className={styles.planFeatures}>
                {plan.features.map(f => (<li key={f} className={styles.planFeature}><span className={styles.planCheck} style={{ color: plan.color }}>✓</span>{f}</li>))}
              </ul>
              <button className={`${styles.planCta} ${plan.popular ? styles.planCtaActive : ''}`}
                style={plan.popular ? { background: plan.color } : { borderColor: plan.color, color: plan.color }}
                onClick={plan.id === 'enterprise' ? () => window.location.href='mailto:hello@darb-ai.com' : () => handleScrollTo('login')}>
                {plan.cta}
              </button>
            </div>
          ))}
        </div>
      </section>

      <section className={styles.testimonialsSection} id="testimonials">
        <h2 className={styles.sectionTitle}>ماذا يقول عملاؤنا</h2>
        <div className={styles.testimonialsGrid}>
          {TESTIMONIALS.map(t => (
            <div key={t.name} className={styles.testimonial}>
              <div className={styles.stars}>{'⭐'.repeat(t.stars)}</div>
              <p className={styles.testimonialText}>"{t.text}"</p>
              <div className={styles.testimonialAuthor}><div className={styles.authorName}>{t.name}</div><div className={styles.authorRole}>{t.role}</div></div>
            </div>
          ))}
        </div>
      </section>

      <section className={styles.loginSection} id="login">
        <div className={styles.loginWrap}>
          <div className={styles.loginLeft}>
            <h2 className={styles.loginTitle}>ابدأ رحلتك مع دَرْب</h2>
            <p className={styles.loginSub}>انضم إلى آلاف المهندسين والمخططين العمرانيين الذين يثقون بدَرْب AI</p>
            <div className={styles.loginBullets}>
              <div className={styles.bullet}>✓ مجاني للأفراد والباحثين</div>
              <div className={styles.bullet}>✓ بلا بطاقة ائتمانية</div>
              <div className={styles.bullet}>✓ واجهة عربية كاملة</div>
              <div className={styles.bullet}>✓ دعم فني على مدار الساعة</div>
            </div>
          </div>
          <AuthBox onLogin={onLogin} />
        </div>
      </section>

      <footer className={styles.footer}>
        <div className={styles.footerTop}>
          <div className={styles.footerBrand}>
            <div className={styles.footerLogo}>🛣 دَرْب AI</div>
            <div className={styles.footerTagline}>منصة ذكاء الطرق الأولى عربياً</div>
          </div>
          <div className={styles.footerLinks}>
            <div className={styles.footerCol}>
              <div className={styles.footerColTitle}>المنتج</div>
              <a href="#features">المميزات</a><a href="#pricing">الأسعار</a><a href="#testimonials">آراء العملاء</a>
            </div>
            <div className={styles.footerCol}>
              <div className={styles.footerColTitle}>التواصل</div>
              <a href="mailto:hello@darb-ai.com">hello@darb-ai.com</a><a href="#login">تسجيل الدخول</a>
            </div>
          </div>
        </div>
        <div className={styles.footerBottom}>
          <div className={styles.footerCopy}>© 2025 دَرْب AI — جميع الحقوق محفوظة</div>
          <button className={styles.footerTheme} onClick={onToggleTheme} aria-label="تبديل الوضع الليلي">
            {theme === 'dark' ? '☀️ وضع نهاري' : '🌙 وضع ليلي'}
          </button>
        </div>
      </footer>
    </div>
  );
}
