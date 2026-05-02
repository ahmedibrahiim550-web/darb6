// ══════════════════════════════════════════════════════════
//  UnifiedSidebar — دمج اللوحة اليسرى واليمنى في لوحة واحدة
//  📍 عناصر الخريطة + خوارزميات + تحليل + ذكاء اصطناعي
// ══════════════════════════════════════════════════════════
import React, { useState } from 'react';
import styles from './UnifiedSidebar.module.css';
import { NODE_TYPES, MOCK_ROAD_CONGESTION, ALGORITHMS, MOCK_TRAFFIC_CHART, MOCK_AI_INSIGHTS, TRAFFIC_SIGNALS } from '../../data/mockData';

// ── توليد بيانات ازدحام عشوائية جديدة ──
function randomizeCongestion() {
  return MOCK_ROAD_CONGESTION.map(r => {
    const pct = Math.floor(Math.random() * 85) + 10;
    const level = pct >= 65 ? 'high' : pct >= 40 ? 'medium' : 'low';
    return { ...r, pct, level };
  });
}

function randomizeTrafficChart() {
  return MOCK_TRAFFIC_CHART.map(d => {
    const value = Math.floor(Math.random() * 80) + 15;
    const level = value >= 65 ? 'high' : value >= 40 ? 'mid' : 'low';
    return { ...d, value, level };
  });
}

function randomizeAIInsights() {
  const allInsights = [
    { icon: '🚦', text: `ذروة الازدحام في المهندسين <strong>${Math.floor(Math.random()*2+7)}:${Math.random()>0.5?'30':'00'}-${Math.floor(Math.random()*2+8)}:00 ص</strong>` },
    { icon: '🏥', text: `أقرب مستشفى طوارئ: <strong>مستشفى صفا</strong> — ${(Math.random()*1.5+0.5).toFixed(1)} كم` },
    { icon: '🌿', text: `توفير وقود بتفادي <strong>شارع ${['لبنان','جامعة الدول','السودان'][Math.floor(Math.random()*3)]}</strong> الساعة ${Math.floor(Math.random()*3+4)}م` },
    { icon: '🅿', text: `مواقف متاحة عند <strong>موقف جامعة الدول</strong> — ${Math.floor(Math.random()*60+10)} مكان حر الآن` },
    { icon: '🛣', text: `طريق البديل عبر <strong>شارع السودان</strong> أسرع بـ ${Math.floor(Math.random()*15+5)} دقيقة` },
    { icon: '⛽', text: `أسعار الوقود ثابتة — محطة توتال <strong>أقرب بـ ${(Math.random()*0.5+0.2).toFixed(1)} كم</strong>` },
    { icon: '🚌', text: `خط المترو قرب <strong>شارع جامعة الدول</strong> — ${Math.floor(Math.random()*8+2)} دقيقة مشياً` },
  ];
  // اختر 5 عشوائية
  const shuffled = [...allInsights].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, 5);
}

// ── مكوّن شريط الازدحام ──────────────────────────
function CongestionBar({ name, pct, level }) {
  const colors = { high: 'var(--red)', medium: 'var(--amber)', low: 'var(--clear)' };
  return (
    <div className={styles.roadRow}>
      <div className={styles.roadHead}>
        <span className={styles.roadName}>{name}</span>
        <span className={styles.roadPct} style={{ color: colors[level] }}>{pct}%</span>
      </div>
      <div className={styles.cbar}>
        <div className={styles.cbarFill} style={{ width: `${pct}%`, background: colors[level] }}/>
      </div>
    </div>
  );
}

// ── مخطط حركة المرور ──────────────────────────────
function TrafficChart({ data }) {
  const maxVal = Math.max(...data.map(d => d.value));
  const colors = { high: 'var(--red)', mid: 'var(--amber)', low: 'var(--green-l)' };
  return (
    <div className={styles.chart}>
      <div className={styles.chartBars}>
        {data.map((d, i) => (
          <div key={i} className={styles.barWrap}>
            <div className={styles.bar} style={{ height: `${(d.value / maxVal) * 48}px`, background: colors[d.level] }} title={`${d.label}: ${d.value}%`}/>
            <div className={styles.barLbl}>{d.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ── بطاقة خوارزمية ───────────────────────────────
function AlgoCard({ algo, selected, onSelect }) {
  return (
    <div
      className={`${styles.algoCard} ${selected ? styles.algoSelected : ''}`}
      onClick={() => onSelect(algo.id)}
      role="button" tabIndex={0}
      onKeyDown={e => e.key === 'Enter' && onSelect(algo.id)}
    >
      <div className={styles.algoHead}>
        <span className={styles.algoName}>{algo.name}</span>
        <span className={styles.algoBadge}>{algo.badge}</span>
      </div>
      <div className={styles.algoDesc}>{algo.desc}</div>
    </div>
  );
}

// ── نتيجة المسار ──────────────────────────────────
function RouteResult({ result, nodes }) {
  if (!result) return null;
  const getNode = id => nodes.find(n => n.id === id);
  const steps = result.path.slice(0, -1).map((id, i) => {
    const n = getNode(id), next = getNode(result.path[i + 1]);
    return { from: n?.label || id, to: next?.label || result.path[i + 1], dist: (result.distance / (result.path.length - 1)).toFixed(1) };
  });
  const algoLabels = {
    dijkstra: { name: 'Dijkstra (UCS)', color: '#2d5a3d', icon: '🟢' },
    astar:    { name: 'A* Algorithm',   color: '#2563eb', icon: '⭐' },
    bellman:  { name: 'BFS Algorithm',  color: '#7c3aed', icon: '🔍' },
    floyd:    { name: 'MST (Prim)',      color: '#c87f0a', icon: '🌳' },
    genetic:  { name: 'Genetic Algo',   color: '#db2777', icon: '🧬' },
    bidir:    { name: 'Bidirectional',  color: '#7c3aed', icon: '↔️' },
    greedy:   { name: 'Greedy B-F',     color: '#059669', icon: '🎯' },
  };
  const algoInfo = algoLabels[result.algo] || algoLabels.dijkstra;
  return (
    <div className={styles.routeResult}>
      <div className={styles.rrHeader} style={{ color: algoInfo.color }}>
        {algoInfo.icon} {algoInfo.name} — أفضل مسار في المهندسين
      </div>
      {steps.map((s, i) => (
        <div key={i} className={styles.rrStep}>
          <div className={styles.stepN}>{i + 1}</div>
          {s.from} → {s.to}
          <span className={styles.stepD}>{s.dist} كم</span>
        </div>
      ))}
      <div className={styles.rrTotals}>
        <div className={styles.rrTotalBox}><span className={styles.rrTotalVal}>{result.distance.toFixed(1)}</span><span className={styles.rrTotalLbl}>كيلومتر</span></div>
        <div className={styles.rrTotalBox}><span className={styles.rrTotalVal}>{Math.round(result.distance * 2.4)}</span><span className={styles.rrTotalLbl}>دقيقة</span></div>
        <div className={styles.rrTotalBox}><span className={styles.rrTotalVal}>{(result.distance * 0.08).toFixed(2)}</span><span className={styles.rrTotalLbl}>لتر</span></div>
        <div className={styles.rrTotalBox}><span className={styles.rrTotalVal} style={{ color: 'var(--green-d)' }}>{Math.round(result.distance * 0.18)} كغ</span><span className={styles.rrTotalLbl}>CO₂</span></div>
      </div>
    </div>
  );
}

// ── اللوحة الرئيسية الموحّدة ───────────────────────
export default function UnifiedSidebar({
  // props الخريطة (يسار سابقاً)
  nodes, edges, onAddNode, activeTool, showToast, onOpenParking, onOpenDecision, collapsed, getMapCenter,
  // props الخوارزميات (يمين سابقاً)
  selectedAlgo, setSelectedAlgo, algoResult, isRunning, onRunModal,
  rightPanel, setRightPanel, getCityAnalysis, onOpenGamification,
  onOpenComparison,
  onSignalChange, onRoadConditionChange,
}) {
  const [activeTab, setActiveTab] = useState('elements'); // elements | algo | analysis | insights | signals
  const [analysis, setAnalysis] = useState(null);
  const [startNode, setStartNode] = useState(nodes[0]?.id || '');
  const [endNode, setEndNode] = useState(nodes[1]?.id || '');
  const [priority, setPriority] = useState('time');
  const [congestionData, setCongestionData] = useState(MOCK_ROAD_CONGESTION);
  const [trafficData, setTrafficData]       = useState(MOCK_TRAFFIC_CHART);
  const [aiInsights, setAiInsights]         = useState(MOCK_AI_INSIGHTS);
  // ── حالة الإشارات الفعلية ──
  const [signalStates, setSignalStates] = React.useState(
    Object.fromEntries(TRAFFIC_SIGNALS.map(s => [s.id, { phase: s.phase, status: s.status, greenTime: s.greenTime, redTime: s.redTime }]))
  );

  const tabs = [
    { id: 'elements',  icon: '🗺', label: 'العناصر' },
    { id: 'algo',      icon: '🧠', label: 'خوارزمية' },
    { id: 'analysis',  icon: '📊', label: 'تحليل' },
    { id: 'insights',  icon: '🤖', label: 'ذكاء' },
    { id: 'signals',   icon: '🚦', label: 'إشارات' },
  ];

  // تحديث بيانات التحليل بشكل عشوائي
  const refreshAnalysis = React.useCallback(() => {
    const newCongestion = randomizeCongestion();
    setCongestionData(newCongestion);
    setTrafficData(randomizeTrafficChart());
    setAiInsights(randomizeAIInsights());
    setAnalysis(getCityAnalysis?.());
    onRoadConditionChange?.(newCongestion);
    showToast?.('🔄 تم تحديث بيانات التحليل بنجاح');
  }, [getCityAnalysis, showToast, onRoadConditionChange]);

  // تغيير حالة إشارة
  const handleSignalPhaseChange = React.useCallback((sigId, newPhase) => {
    setSignalStates(prev => {
      const next = { ...prev, [sigId]: { ...prev[sigId], phase: newPhase } };
      onSignalChange?.(next);
      return next;
    });
    showToast?.(`🚦 تم تغيير إشارة ${sigId} إلى ${newPhase === 'green' ? 'خضراء' : newPhase === 'red' ? 'حمراء' : 'صفراء'}`);
  }, [onSignalChange, showToast]);

  const handleSignalStatusToggle = React.useCallback((sigId) => {
    setSignalStates(prev => {
      const cur = prev[sigId];
      const newStatus = cur.status === 'adaptive' ? 'fixed' : 'adaptive';
      const next = { ...prev, [sigId]: { ...cur, status: newStatus } };
      onSignalChange?.(next);
      return next;
    });
    showToast?.(`🔧 تم تغيير وضع الإشارة ${sigId}`);
  }, [onSignalChange, showToast]);

  const handleDragStart = (e, nodeType) => {
    e.dataTransfer.setData('nodeType', JSON.stringify(nodeType));
  };

  const handleNodeTileClick = (nodeType) => {
    const center = getMapCenter?.();
    if (center) {
      const latOff = (Math.random() - 0.5) * 0.002;
      const lngOff = (Math.random() - 0.5) * 0.002;
      onAddNode(nodeType, 300 + Math.random() * 200, 200 + Math.random() * 200, center.lat + latOff, center.lng + lngOff);
    } else {
      onAddNode(nodeType, 300 + Math.random() * 200, 200 + Math.random() * 200);
    }
    showToast(`📍 تم إضافة ${nodeType.label} على خريطة المهندسين`);
  };

  React.useEffect(() => {
    if (activeTab === 'analysis') setAnalysis(getCityAnalysis?.());
  }, [activeTab, nodes, edges]);

  if (collapsed) return null;

  return (
    <aside className={styles.sidebar} aria-label="اللوحة الموحّدة">

      {/* ── تبويبات ── */}
      <div className={styles.tabs}>
        {tabs.map(t => (
          <button
            key={t.id}
            className={`${styles.tab} ${activeTab === t.id ? styles.tabActive : ''}`}
            onClick={() => setActiveTab(t.id)}
          >
            <span className={styles.tabIcon}>{t.icon}</span>
            <span className={styles.tabLabel}>{t.label}</span>
          </button>
        ))}
      </div>

      {/* ══════════════ تبويب العناصر ══════════════ */}
      {activeTab === 'elements' && (
        <div className={styles.tabContent}>

          {/* إجراءات سريعة */}
          <div className={styles.section}>
            <div className={styles.sectionTitle}>إجراءات سريعة</div>
            <div className={styles.quickBtns}>
              <button className={styles.quickBtn} onClick={onOpenDecision}>
                <span>🧠</span><span>أفضل وقت؟</span>
              </button>
              <button className={styles.quickBtn} onClick={onOpenParking}>
                <span>🅿</span><span>مواقف قريبة</span>
              </button>
            </div>
          </div>

          {/* عناصر الخريطة */}
          <div className={styles.section}>
            <div className={styles.sectionTitle}>
              <span>عناصر مدينة المهندسين</span>
              <span className={styles.badge}>{NODE_TYPES.length}</span>
            </div>
            <div className={styles.palette}>
              {NODE_TYPES.map(nt => (
                <div
                  key={nt.id}
                  className={styles.tile}
                  draggable
                  onDragStart={e => handleDragStart(e, nt)}
                  onClick={() => handleNodeTileClick(nt)}
                  title={`اسحب أو انقر لإضافة ${nt.label}`}
                  role="button" tabIndex={0}
                  onKeyDown={e => e.key === 'Enter' && handleNodeTileClick(nt)}
                >
                  <span className={styles.tileIcon}>{nt.icon}</span>
                  <span className={styles.tileLabel}>{nt.label}</span>
                </div>
              ))}
            </div>
            <div className={styles.hint}>💡 اسحب أو انقر لإضافة مكان على الخريطة</div>
          </div>

          {/* إحصائيات الشبكة */}
          <div className={styles.section}>
            <div className={styles.sectionTitle}>إحصائيات الشبكة</div>
            <div className={styles.statsGrid}>
              <div className={styles.statBox}>
                <span className={styles.statVal} style={{ color: '#2563eb' }}>{nodes.length}</span>
                <span className={styles.statLbl}>عقدة</span>
              </div>
              <div className={styles.statBox}>
                <span className={styles.statVal} style={{ color: 'var(--green-d)' }}>{edges.length}</span>
                <span className={styles.statLbl}>طريق</span>
              </div>
              <div className={styles.statBox}>
                <span className={styles.statVal} style={{ color: 'var(--amber)' }}>
                  {edges.filter(e => e.congestion === 'high').length}
                </span>
                <span className={styles.statLbl}>مزدحم</span>
              </div>
              <div className={styles.statBox}>
                <span className={styles.statVal} style={{ color: 'var(--red)' }}>1</span>
                <span className={styles.statLbl}>مغلق</span>
              </div>
            </div>
          </div>

          {/* كثافة المرور */}
          <div className={styles.section}>
            <div className={styles.sectionTitle}>
              <span>كثافة المرور</span>
              <span className={styles.badgeLive}>مباشر</span>
            </div>
            <div className={styles.roads}>
              {congestionData.map(r => <CongestionBar key={r.name} {...r}/>)}
            </div>
          </div>

          {/* الطقس */}
          <div className={styles.section}>
            <div className={styles.weatherRow}>
              <span className={styles.weatherIcon}>☀️</span>
              <div>
                <div className={styles.temp}>32°C</div>
                <div className={styles.cond}>صافٍ — رياح خفيفة</div>
              </div>
              <span className={styles.weatherImpact}>تأثير معتدل</span>
            </div>
          </div>

          {/* تلميحات */}
          <div className={styles.section}>
            <div className={styles.sectionTitle}>تلميحات</div>
            <div className={styles.tips}>
              <div className={styles.tip}>🖱 اسحب عنصراً للخريطة لإضافته</div>
              <div className={styles.tip}>🔗 اختر "رسم طريق" لربط الأماكن</div>
              <div className={styles.tip}>🗺 المسارات تسير على شوارع المهندسين الحقيقية</div>
              <div className={styles.tip}>⌘K لفتح لوحة الأوامر</div>
            </div>
          </div>
        </div>
      )}

      {/* ══════════════ تبويب الخوارزمية ══════════════ */}
      {activeTab === 'algo' && (
        <div className={styles.tabContent}>
          <div className={styles.section}>
            <div className={styles.sectionTitle}>اختر الخوارزمية</div>
            {ALGORITHMS.map(a => (
              <AlgoCard key={a.id} algo={a} selected={selectedAlgo === a.id} onSelect={setSelectedAlgo}/>
            ))}
          </div>

          <div className={styles.section}>
            <div className={styles.sectionTitle}>إعداد المسار</div>
            <label className={styles.lbl} htmlFor="start-node-u">نقطة البداية</label>
            <select id="start-node-u" className={styles.sel} value={startNode} onChange={e => setStartNode(e.target.value)}>
              {nodes.map(n => <option key={n.id} value={n.id}>{n.label}</option>)}
            </select>
            <label className={styles.lbl} htmlFor="end-node-u">نقطة النهاية</label>
            <select id="end-node-u" className={styles.sel} value={endNode} onChange={e => setEndNode(e.target.value)}>
              {nodes.map(n => <option key={n.id} value={n.id}>{n.label}</option>)}
            </select>
            <label className={styles.lbl} htmlFor="priority-u">أولوية المسار</label>
            <select id="priority-u" className={styles.sel} value={priority} onChange={e => setPriority(e.target.value)}>
              <option value="time">⚡ أسرع وقتاً</option>
              <option value="dist">📏 أقصر مسافة</option>
              <option value="traffic">🌿 أخف ازدحاماً</option>
              <option value="fuel">⛽ أوفر وقوداً</option>
            </select>
            <button
              className={styles.btnRun}
              onClick={() => {
                const phases = {};
                Object.entries(signalStates).forEach(([id, s]) => { phases[id] = s.phase; });
                onRunModal(startNode, endNode, priority, phases);
              }}
              disabled={isRunning}
            >
              {isRunning ? '⏳ جارٍ الحساب...' : '▶ تشغيل الخوارزمية'}
            </button>
            <RouteResult result={algoResult} nodes={nodes}/>
          </div>

          <div className={styles.section}>
            <div className={styles.sectionTitle}>توقع الازدحام — اليوم</div>
            <TrafficChart data={trafficData}/>
          </div>

          <div className={styles.section}>
            <button className={styles.btnAnalyze} onClick={onOpenDecision}>
              🕐 متى أسافر؟ — محرك القرار
            </button>
            <button
              className={styles.btnCompare}
              onClick={onOpenComparison}
              style={{ marginTop: 8 }}
            >
              ⚡ مقارنة الخوارزميات
            </button>
          </div>
        </div>
      )}

      {/* ══════════════ تبويب التحليل ══════════════ */}
      {activeTab === 'analysis' && (
        <div className={styles.tabContent}>
          <div className={styles.section}>
            <div className={styles.sectionTitle}>تحليل حي لشبكة المهندسين</div>
            <button className={styles.btnAnalyze} onClick={refreshAnalysis}>
              🔄 تحديث التحليل
            </button>
            {analysis ? (
              <>
                <div className={styles.analysisGrid}>
                  <div className={styles.analysisBox}><span className={styles.aVal}>{analysis.totalNodes}</span><span className={styles.aLbl}>عقدة</span></div>
                  <div className={styles.analysisBox}><span className={styles.aVal}>{analysis.totalEdges}</span><span className={styles.aLbl}>طريق</span></div>
                  <div className={styles.analysisBox}><span className={styles.aVal}>{analysis.avgDegree}</span><span className={styles.aLbl}>متوسط الدرجة</span></div>
                  <div className={styles.analysisBox}><span className={styles.aVal} style={{color:'var(--red)'}}>{analysis.congested}</span><span className={styles.aLbl}>مزدحم</span></div>
                  <div className={styles.analysisBox}><span className={styles.aVal}>{analysis.avgDist}</span><span className={styles.aLbl}>متوسط كم</span></div>
                  <div className={styles.analysisBox}><span className={styles.aVal} style={{color: analysis.isolated > 0 ? 'var(--amber)' : 'var(--green-d)'}}>{analysis.isolated}</span><span className={styles.aLbl}>معزولة</span></div>
                </div>
                <div className={styles.suggestions}>
                  <div className={styles.sugTitle}>💡 توصيات ذكية</div>
                  {analysis.suggestions.map((s, i) => (
                    <div key={i} className={styles.suggestion}>
                      <span className={styles.sugNum}>{i + 1}</span>{s}
                    </div>
                  ))}
                </div>
              </>
            ) : (
              <div className={styles.empty}>اضغط "تحديث التحليل" لعرض النتائج</div>
            )}
          </div>

          <div className={styles.section}>
            <div className={styles.sectionTitle}>توزيع الخدمات</div>
            <div className={styles.distCard}>
              <div className={styles.distRow}><span>تغطية الخدمات</span><span className={styles.distVal}>87%</span></div>
              <div className={styles.distRow}><span>تمركز الخدمات</span><span className={styles.distValWarn}>عالٍ</span></div>
              <div className={styles.distRow}><span>أقصى مسافة لمستشفى</span><span className={styles.distVal}>2.1 كم</span></div>
              <div className={styles.distRow}><span>مناطق غير مخدومة</span><span className={styles.distValWarn}>1</span></div>
            </div>
          </div>
        </div>
      )}

      {/* ══════════════ تبويب الذكاء ══════════════ */}
      {activeTab === 'insights' && (
        <div className={styles.tabContent}>
          <div className={styles.section}>
            <div className={styles.sectionTitle}>تحليل AI — المهندسين</div>
            {aiInsights.map((ins, i) => (
              <div key={i} className={styles.insight}>
                <span className={styles.insIcon}>{ins.icon}</span>
                <span dangerouslySetInnerHTML={{ __html: ins.text }}/>
              </div>
            ))}
          </div>

          <div className={styles.section}>
            <div className={styles.sectionTitle}>أفضل مسارات المهندسين</div>
            <div className={styles.bestRouteCard}>
              <div className={styles.brRoute}>🏠 المنزل → 🏥 مستشفى صفا</div>
              <div className={styles.brResult}><span>⭐ المسار الأمثل</span><span>1.8 كم · 7 دقيقة</span></div>
              <div className={styles.brAlt}><span>🔄 مسار بديل (أقل ازدحاماً)</span><span>2.3 كم · 6 دقائق</span></div>
              <div className={styles.brAlt}><span>🌿 المسار الأخضر</span><span>2.1 كم · 0.28 لتر</span></div>
            </div>
          </div>

          <div className={styles.section}>
            <div className={styles.sectionTitle}>نقاط المكافآت</div>
            <div className={styles.gamifyCard}>
              <div className={styles.gamifyRow}><span>⭐ نقاطك اليوم</span><span className={styles.gamifyVal}>+45</span></div>
              <div className={styles.gamifyRow}><span>🌿 وقود موفّر</span><span className={styles.gamifyVal}>1.2 لتر</span></div>
              <div className={styles.gamifyRow}><span>⏱ وقت موفّر</span><span className={styles.gamifyVal}>18 دقيقة</span></div>
              <button className={styles.btnGamify} onClick={onOpenGamification}>
                🏆 عرض المتصدرين والشارات
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── لوحة الإشارات الذكية ── */}
      {activeTab === 'signals' && (
        <div className={styles.tabContent}>
          <div className={styles.section}>
            <div className={styles.sectionTitle} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span>🚦 لوحة التحكم بالإشارات</span>
              <span style={{ fontSize: '10px', background: '#05966922', color: '#059669', padding: '2px 7px', borderRadius: '8px', border: '1px solid #05966944', marginRight: 'auto' }}>
                {Object.values(signalStates).filter(s => s.status === 'adaptive').length} ذكية
              </span>
            </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', padding: '0 12px' }}>
            {TRAFFIC_SIGNALS.map(sig => {
              const state = signalStates[sig.id] || { phase: sig.phase, status: sig.status };
              const phaseColor = state.phase === 'green' ? '#059669' : state.phase === 'red' ? '#c0392b' : '#c87f0a';
              const phaseLabel = state.phase === 'green' ? 'خضراء' : state.phase === 'red' ? 'حمراء' : 'صفراء';
              return (
                <div key={sig.id} style={{
                  background: `${phaseColor}11`,
                  border: `1.5px solid ${phaseColor}44`,
                  borderRadius: '10px',
                  padding: '10px 12px',
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                    <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: phaseColor, flexShrink: 0 }} />
                    <span style={{ fontSize: '12px', fontWeight: '700', color: 'var(--text)', flex: 1 }}>{sig.label}</span>
                    <span style={{ fontSize: '10px', color: state.status === 'adaptive' ? '#2563eb' : 'var(--muted)', background: state.status === 'adaptive' ? '#2563eb22' : 'var(--surface2)', padding: '2px 6px', borderRadius: '6px', cursor: 'pointer', border: '1px solid currentColor' }}
                      onClick={() => handleSignalStatusToggle(sig.id)}
                    >
                      {state.status === 'adaptive' ? '🤖 ذكي' : '⏱ ثابت'}
                    </span>
                  </div>
                  <div style={{ display: 'flex', gap: '6px', marginBottom: '8px' }}>
                    {['green', 'yellow', 'red'].map(p => (
                      <button key={p} onClick={() => handleSignalPhaseChange(sig.id, p)}
                        style={{
                          flex: 1, padding: '5px 0', borderRadius: '7px', border: 'none', cursor: 'pointer', fontSize: '11px', fontWeight: '600',
                          background: state.phase === p ? (p === 'green' ? '#059669' : p === 'red' ? '#c0392b' : '#c87f0a') : 'var(--surface2)',
                          color: state.phase === p ? 'white' : 'var(--muted)',
                          transition: 'all 0.2s',
                        }}
                      >
                        {p === 'green' ? '🟢 خضراء' : p === 'yellow' ? '🟡 صفراء' : '🔴 حمراء'}
                      </button>
                    ))}
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '10px', color: 'var(--muted)' }}>
                    <span>🚗 {sig.waitingCars || 0} سيارة تنتظر</span>
                    <span>🟢 {state.greenTime || sig.greenTime}ث | 🔴 {state.redTime || sig.redTime}ث</span>
                  </div>
                  <div style={{ marginTop: '6px', fontSize: '10px', color: phaseColor, fontWeight: '600', textAlign: 'center' }}>
                    {state.phase === 'red' ? `⚠️ إضافة ${Math.round((state.redTime || sig.redTime) * 0.05)} كم للمسار المحيط` :
                     state.phase === 'green' ? '✅ مسار سالك — لا تأثير' :
                     '⚠️ تباطؤ — تأثير متوسط على المسار'}
                  </div>
                </div>
              );
            })}
          </div>
          <div style={{ padding: '12px', marginTop: '4px' }}>
            <button onClick={refreshAnalysis} style={{ width: '100%', padding: '10px', borderRadius: '10px', border: 'none', cursor: 'pointer', background: 'var(--green-d)', color: 'white', fontWeight: '700', fontSize: '13px', fontFamily: 'Tajawal, sans-serif' }}>
              🔄 تحديث حالة الإشارات
            </button>
          </div>
        </div>
        </div>
      )}
    </aside>
  );
}
