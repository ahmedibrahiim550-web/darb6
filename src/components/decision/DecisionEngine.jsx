import React, { useState, useEffect, useMemo } from 'react';
import styles from './DecisionEngine.module.css';
import { DEPARTURE_WINDOWS, ECO_ROUTES, DRIVING_ANALYTICS, MOCK_ROAD_CONGESTION, TRAFFIC_SIGNALS } from '../../data/mockData';

// ── مولّد تنبيهات بناءً على حالة الطريق والخوارزميات ──
function generateAlerts(algoResult, roadConditions, signals) {
  const alerts = [];
  const now = new Date();
  const hour = now.getHours();

  // تنبيهات الخوارزمية
  if (algoResult) {
    if (isFinite(algoResult.distance)) {
      const mins = Math.round(algoResult.distance * 2.4);
      alerts.push({
        type: 'algo',
        icon: '🤖',
        color: '#2563eb',
        title: 'مسار محسوب',
        text: `الخوارزمية وجدت مساراً بطول ${algoResult.distance.toFixed(2)} كم (${mins} دقيقة)`,
        time: 'الآن',
      });
    }
    if (algoResult.path?.length > 4) {
      alerts.push({
        type: 'warning',
        icon: '⚠️',
        color: '#c87f0a',
        title: 'مسار طويل',
        text: `المسار يمر بـ ${algoResult.path.length} عقدة — فكّر في مسار بديل أقصر`,
        time: 'الآن',
      });
    }
  }

  // تنبيهات الطريق
  if (roadConditions) {
    roadConditions.forEach(road => {
      if (road.pct >= 75) {
        alerts.push({
          type: 'congestion',
          icon: '🚨',
          color: '#c0392b',
          title: 'ازدحام شديد',
          text: `${road.name} — ${road.pct}% ازدحام! تجنّب هذا الطريق الآن`,
          time: `${Math.floor(Math.random() * 5) + 1} دق`,
        });
      } else if (road.pct <= 25) {
        alerts.push({
          type: 'clear',
          icon: '✅',
          color: '#059669',
          title: 'طريق سالك',
          text: `${road.name} — فقط ${road.pct}% ازدحام، وفّر ${Math.floor(Math.random() * 8 + 3)} دقائق`,
          time: `${Math.floor(Math.random() * 3) + 1} دق`,
        });
      }
    });
  }

  // تنبيهات الإشارات
  if (signals) {
    const redSignals = signals.filter(s => s.phase === 'red' && s.waitingCars > 10);
    if (redSignals.length > 0) {
      alerts.push({
        type: 'signal',
        icon: '🚦',
        color: '#7c3aed',
        title: 'إشارة حمراء مزدحمة',
        text: `${redSignals[0].label} — ${redSignals[0].waitingCars} سيارة تنتظر، تفادَ هذا التقاطع`,
        time: `${Math.floor(Math.random() * 2) + 1} دق`,
      });
    }
  }

  // تنبيه وقت الذروة
  if (hour >= 7 && hour <= 9) {
    alerts.push({
      type: 'rush',
      icon: '⏰',
      color: '#c87f0a',
      title: 'ذروة الصباح',
      text: 'أنت في أوج ذروة الصباح — تأخير متوقع 15-20 دقيقة في معظم الشوارع',
      time: 'ذروة',
    });
  } else if (hour >= 16 && hour <= 19) {
    alerts.push({
      type: 'rush',
      icon: '⏰',
      color: '#c0392b',
      title: 'ذروة المساء',
      text: 'ذروة المساء نشطة — يُنصح بالانتظار 30 دقيقة أو استخدام طريق السودان',
      time: 'ذروة',
    });
  }

  return alerts.slice(0, 5);
}

function AlertsPanel({ algoResult, roadConditions, signalPhases, signals }) {
  const currentSignals = useMemo(() => 
    signals.map(s => ({ ...s, phase: signalPhases[s.id] || s.phase })),
    [signals, signalPhases]
  );

  const alerts = useMemo(() => 
    generateAlerts(algoResult, roadConditions, currentSignals),
    [algoResult, roadConditions, currentSignals]
  );

  if (alerts.length === 0) {
    return (
      <div className={styles.section}>
        <div className={styles.decisionBanner} style={{ background: '#eaf3ec', border: '1.5px solid #a8c9b0' }}>
          <span className={styles.decisionIcon}>✅</span>
          <div>
            <div className={styles.decisionMain}>لا توجد تنبيهات حالية</div>
            <div className={styles.decisionSub}>الشبكة تعمل بشكل طبيعي — شغّل خوارزمية لتحليل مسارك</div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.section}>
      <div className={styles.sectionHeader}>
        <span className={styles.sectionIcon}>🔔</span>
        <span className={styles.sectionTitle}>تنبيهات ذكية ({alerts.length})</span>
        <span style={{ fontSize: '10px', background: '#c0392b', color: 'white', borderRadius: '8px', padding: '2px 7px', marginRight: 'auto' }}>
          مباشر
        </span>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        {alerts.map((alert, i) => (
          <div key={i} className={styles.alertCard} style={{ borderLeft: `3px solid ${alert.color}`, background: `${alert.color}11`, borderRadius: '10px', padding: '12px', display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
            <span style={{ fontSize: '18px', flexShrink: 0 }}>{alert.icon}</span>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontWeight: '700', fontSize: '12px', color: alert.color, marginBottom: '3px' }}>{alert.title}</div>
              <div style={{ fontSize: '11px', color: 'var(--text2)', lineHeight: '1.5' }}>{alert.text}</div>
            </div>
            <span style={{ fontSize: '10px', color: 'var(--muted)', flexShrink: 0 }}>{alert.time}</span>
          </div>
        ))}
      </div>
      {algoResult && (
        <div style={{ marginTop: '12px', padding: '10px 12px', background: 'var(--green-bg)', border: '1px solid var(--green-xl)', borderRadius: '10px', fontSize: '12px', color: 'var(--green-d)' }}>
          <strong>📊 ملخص الخوارزمية:</strong> {algoResult.path?.join(' → ')} — {isFinite(algoResult.distance) ? `${algoResult.distance.toFixed(2)} كم` : 'لا مسار'}
        </div>
      )}
    </div>
  );
}

function DepartureTimer({ algoResult }) {
  const [selected, setSelected] = useState(2);
  const windows = useMemo(() => {
    const base = [...DEPARTURE_WINDOWS];
    if (algoResult && isFinite(algoResult.distance)) {
      const baseMins = Math.round(algoResult.distance * 2.4);
      return base.map((w, i) => ({
        ...w,
        saving: i === 0 ? 0 : Math.round((w.trafficPct / 100) * baseMins * 0.3),
      }));
    }
    return base;
  }, [algoResult]);

  return (
    <div className={styles.section}>
      <div className={styles.sectionHeader}>
        <span className={styles.sectionIcon}>🕐</span>
        <span className={styles.sectionTitle}>أفضل وقت للانطلاق</span>
      </div>
      <div className={styles.decisionBanner} style={{ background: '#eaf3ec', border: '1.5px solid #a8c9b0' }}>
        <span className={styles.decisionIcon}>🤖</span>
        <div>
          <div className={styles.decisionMain}>
            {algoResult && isFinite(algoResult.distance)
              ? `مسارك ${algoResult.distance.toFixed(1)} كم — انتظر 45 دقيقة للتوفير`
              : 'انتظر 45 دقيقة'}
          </div>
          <div className={styles.decisionSub}>ستوفر 12 دقيقة في رحلتك وتقلل استهلاك الوقود 23%</div>
        </div>
      </div>
      <div className={styles.windowList}>
        {windows.map((w, i) => (
          <div key={i}
            className={`${styles.windowCard} ${selected === i ? styles.windowSelected : ''} ${w.recommended ? styles.windowRec : ''}`}
            onClick={() => setSelected(i)}
          >
            <div className={styles.windowLeft}>
              {w.recommended && <span className={styles.recBadge}>⭐ مُوصى</span>}
              <div className={styles.windowTime}>{w.time}</div>
              <div className={styles.windowLabel} style={{ color: w.color }}>{w.label}</div>
            </div>
            <div className={styles.windowRight}>
              <div className={styles.windowTraffic} style={{ color: w.color }}>{w.trafficPct}%</div>
              {w.saving > 0 && <div className={styles.windowSaving}>وفر {w.saving} دق</div>}
            </div>
            <div className={styles.windowBar}>
              <div className={styles.windowFill} style={{ width: `${w.trafficPct}%`, background: w.color }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function EcoRouting({ algoResult }) {
  const [selected, setSelected] = useState('eco');
  const routes = useMemo(() => {
    if (!algoResult || !isFinite(algoResult.distance)) return ECO_ROUTES;
    const base = algoResult.distance;
    return ECO_ROUTES.map(r => ({
      ...r,
      dist: (base * (r.id === 'eco' ? 1.05 : r.id === 'fast' ? 0.95 : 1.15)).toFixed(1),
      time: Math.round(base * (r.id === 'eco' ? 2.2 : r.id === 'fast' ? 2.0 : 2.5)),
      fuel: (base * (r.id === 'eco' ? 0.07 : r.id === 'fast' ? 0.09 : 0.08)).toFixed(2),
      co2: (base * (r.id === 'eco' ? 0.16 : r.id === 'fast' ? 0.21 : 0.19)).toFixed(2),
    }));
  }, [algoResult]);

  return (
    <div className={styles.section}>
      <div className={styles.sectionHeader}>
        <span className={styles.sectionIcon}>🌿</span>
        <span className={styles.sectionTitle}>مقارنة المسارات البيئية {algoResult ? '(محسوب)' : ''}</span>
      </div>
      <div className={styles.ecoGrid}>
        {routes.map(r => (
          <div key={r.id}
            className={`${styles.ecoCard} ${selected === r.id ? styles.ecoSelected : ''} ${r.recommended ? styles.ecoRec : ''}`}
            onClick={() => setSelected(r.id)}
          >
            {r.recommended && <div className={styles.ecoRecBadge}>🌿 أفضل</div>}
            <div className={styles.ecoIcon}>{r.icon}</div>
            <div className={styles.ecoLabel}>{r.label}</div>
            <div className={styles.ecoStats}>
              <div className={styles.ecoStat}><span className={styles.ecoVal}>{r.time}</span><span className={styles.ecoUnit}>دق</span></div>
              <div className={styles.ecoStat}><span className={styles.ecoVal}>{r.dist}</span><span className={styles.ecoUnit}>كم</span></div>
              <div className={styles.ecoStat}><span className={styles.ecoVal}>{r.fuel}</span><span className={styles.ecoUnit}>لتر</span></div>
            </div>
            <div className={styles.ecoCo2}>CO₂: {r.co2} كغ</div>
            {r.toll > 0 && <div className={styles.ecoToll}>رسوم: {r.toll} ج</div>}
          </div>
        ))}
      </div>
    </div>
  );
}

function DrivingScore() {
  const d = DRIVING_ANALYTICS;
  const days = ['أح', 'إث', 'ثل', 'أر', 'خم', 'جم', 'سب'];
  const maxTrend = Math.max(...d.weeklyTrend);
  return (
    <div className={styles.section}>
      <div className={styles.sectionHeader}>
        <span className={styles.sectionIcon}>📊</span>
        <span className={styles.sectionTitle}>تحليل سلوك القيادة</span>
      </div>
      <div className={styles.scoreRow}>
        <div className={styles.scoreCircle}>
          <svg viewBox="0 0 80 80" width="80" height="80">
            <circle cx="40" cy="40" r="34" fill="none" stroke="var(--border2)" strokeWidth="7"/>
            <circle cx="40" cy="40" r="34" fill="none" stroke="var(--green-d)" strokeWidth="7"
              strokeDasharray={`${(d.score/100)*213.6} 213.6`}
              strokeLinecap="round" transform="rotate(-90 40 40)"/>
          </svg>
          <div className={styles.scoreNum}>{d.score}</div>
          <div className={styles.scoreGrade}>{d.grade}</div>
        </div>
        <div className={styles.scoreStats}>
          <div className={styles.scoreStat}><span>🚗 الرحلات</span><span>{d.trips}</span></div>
          <div className={styles.scoreStat}><span>📍 إجمالي كم</span><span>{d.totalKm}</span></div>
          <div className={styles.scoreStat}><span>⚡ متوسط السرعة</span><span>{d.avgSpeed} كم/س</span></div>
          <div className={styles.scoreStat}><span>⛽ كفاءة الوقود</span><span>{d.fuelEfficiency} كم/ل</span></div>
          <div className={styles.scoreStat}><span>🛑 كبح مفاجئ</span><span style={{color:'var(--red)'}}>{d.hardBrakes} مرة</span></div>
          <div className={styles.scoreStat}><span>🔒 درجة الأمان</span><span style={{color:'var(--green-d)'}}>{d.safetyScore}%</span></div>
        </div>
      </div>
      <div className={styles.trendChart}>
        <div className={styles.trendTitle}>أداء الأسبوع</div>
        <div className={styles.trendBars}>
          {d.weeklyTrend.map((v, i) => (
            <div key={i} className={styles.trendBarWrap}>
              <div className={styles.trendBar} style={{ height: `${(v/maxTrend)*44}px`, background: v >= 80 ? 'var(--green-d)' : v >= 70 ? 'var(--amber)' : 'var(--red)' }} />
              <div className={styles.trendLabel}>{days[i]}</div>
            </div>
          ))}
        </div>
      </div>
      <div className={styles.tips}>
        {d.tips.map((t, i) => (
          <div key={i} className={styles.tip}><span>{t.icon}</span><span>{t.text}</span></div>
        ))}
      </div>
    </div>
  );
}

export default function DecisionEngine({ onClose, algoResult, roadConditions, signalPhases }) {
  const [tab, setTab] = useState('alerts');

  // عرض تلقائي لتبويب التنبيهات عند وجود نتيجة خوارزمية جديدة
  useEffect(() => {
    if (algoResult) setTab('alerts');
  }, [algoResult]);

  return (
    <div className={styles.overlay}>
      <div className={styles.panel}>
        <div className={styles.header}>
          <div className={styles.title}>🧠 محرك القرار الذكي</div>
          {algoResult && (
            <div style={{ fontSize: '10px', background: '#2563eb22', color: '#2563eb', borderRadius: '8px', padding: '3px 8px', border: '1px solid #2563eb44' }}>
              ⚡ مرتبط بالخوارزمية
            </div>
          )}
          <button className={styles.closeBtn} onClick={onClose}>✕</button>
        </div>
        <div className={styles.tabs}>
          {[
            { id: 'alerts',    label: '🔔 تنبيهات ذكية' },
            { id: 'departure', label: '🕐 وقت الانطلاق' },
            { id: 'eco',       label: '🌿 المسار البيئي' },
            { id: 'driving',   label: '📊 سلوك القيادة' },
          ].map(t => (
            <button key={t.id} className={`${styles.tab} ${tab === t.id ? styles.tabActive : ''}`} onClick={() => setTab(t.id)}>
              {t.label}
              {t.id === 'alerts' && algoResult && (
                <span style={{ marginRight: '4px', width: '6px', height: '6px', borderRadius: '50%', background: '#c0392b', display: 'inline-block' }}/>
              )}
            </button>
          ))}
        </div>
        <div className={styles.body}>
          {tab === 'alerts'    && <AlertsPanel algoResult={algoResult} roadConditions={roadConditions} signalPhases={signalPhases} signals={TRAFFIC_SIGNALS} />}
          {tab === 'departure' && <DepartureTimer algoResult={algoResult} />}
          {tab === 'eco'       && <EcoRouting algoResult={algoResult} />}
          {tab === 'driving'   && <DrivingScore />}
        </div>
      </div>
    </div>
  );
}
