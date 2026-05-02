// ══════════════════════════════════════════════════════════════
//  AlgorithmComparison v2 — لوحة مقارنة الخوارزميات
//  ✅ يختار خوارزمية واحدة فقط كالأفضل بمبررات علمية
//  ✅ تفاصيل المسار غنية جداً عند الضغط على "تفاصيل"
//  ✅ زر الذهاب للخريطة من نافذة التفاصيل
//  ✅ مقارنة واقعية بمعايير متعددة: وقت، وقود، CO₂، تكلفة
// ══════════════════════════════════════════════════════════════
import React, { useState, useCallback, useRef, useEffect } from 'react';
import {
  runDijkstra, runAStar, runBellmanFord, runFloydWarshall, runGeneticAlgorithm,
} from '../../data/mockData';
import styles from './AlgorithmComparison.module.css';

// ── ثوابت الخوارزميات ──────────────────────────────────────
const ALGO_META = [
  {
    id: 'dijkstra', name: 'Dijkstra (UCS)', shortName: 'Dijkstra',
    badge: 'OPTIMAL', icon: '🟢', color: '#2d5a3d', bgColor: 'rgba(45,90,61,0.08)',
    desc: 'يضمن المسار الأمثل بالتكلفة الأقل، يستكشف العقد تصاعدياً حسب التكلفة التراكمية',
    complexity: 'O((V+E) log V)',
    strategy: 'جشع موجّه بالتكلفة',
    pros: ['يضمن الحل الأمثل دائماً', 'لا يحتاج إلى heuristic', 'مناسب للشبكات الكبيرة'],
    cons: ['أبطأ من A* في الشبكات الجغرافية', 'يستكشف عقداً لا داعي لها'],
    bestFor: 'التخطيط المسبق للمسارات الطويلة',
    worstCase: 'الشبكات الضخمة جداً (>10,000 عقدة)',
  },
  {
    id: 'astar', name: 'A* Algorithm', shortName: 'A*',
    badge: 'FAST', icon: '⭐', color: '#2563eb', bgColor: 'rgba(37,99,235,0.08)',
    desc: 'يستخدم heuristic جغرافي (المسافة الإقليدية) لتوجيه البحث نحو الهدف بذكاء، أسرع من Dijkstra',
    complexity: 'O(E log V)',
    strategy: 'heuristic + تكلفة فعلية',
    pros: ['أسرع من Dijkstra للشبكات الجغرافية', 'يضمن الحل الأمثل مع heuristic مقبول', 'يقلل العقد المستكشفة'],
    cons: ['يحتاج إلى heuristic جيد', 'لا يعمل مع أوزان سالبة'],
    bestFor: 'الملاحة الجغرافية الفورية',
    worstCase: 'heuristic غير مقبول',
  },
  {
    id: 'bellman', name: 'BFS Algorithm', shortName: 'BFS',
    badge: 'EXPLORE', icon: '🔍', color: '#7c3aed', bgColor: 'rgba(124,58,237,0.08)',
    desc: 'يستكشف كل العقد على نفس مستوى العمق قبل التعمق — يجد أقصر مسار بعدد الحواف',
    complexity: 'O(V + E)',
    strategy: 'بحث بالعرض أولاً',
    pros: ['أسرع خوارزمية للشبكات غير الموزونة', 'بسيط وسهل التطبيق', 'ذاكرة قابلة للتنبؤ'],
    cons: ['لا يأخذ الأوزان في الاعتبار', 'قد لا يعطي المسار الأقصر بالمسافة'],
    bestFor: 'الشبكات غير الموزونة أو الشبكات البسيطة',
    worstCase: 'الشبكات الموزونة مع فروق كبيرة في الأوزان',
  },
  {
    id: 'floyd', name: 'MST (Prim)', shortName: 'MST',
    badge: 'SPANNING', icon: '🌳', color: '#c87f0a', bgColor: 'rgba(200,127,10,0.08)',
    desc: 'يبني شجرة امتداد ذات أدنى تكلفة ثم يستخرج المسار — يُستخدم لتخطيط الشبكة بأكملها',
    complexity: 'O(E log V)',
    strategy: 'شجرة الحد الأدنى',
    pros: ['رائع لتحسين شبكة المرور ككل', 'يضمن أدنى تكلفة إجمالية للشبكة', 'مفيد للبنية التحتية'],
    cons: ['ليس الأمثل لمسار واحد بين نقطتين', 'أبطأ للاستخدام الفوري'],
    bestFor: 'تخطيط البنية التحتية وشبكات الطرق',
    worstCase: 'البحث الفوري عن مسار واحد',
  },
  {
    id: 'genetic', name: 'Genetic Algorithm', shortName: 'Genetic',
    badge: 'EVOLVE', icon: '🧬', color: '#db2777', bgColor: 'rgba(219,39,119,0.08)',
    desc: 'خوارزمية تطورية تحاكي الانتقاء الطبيعي عبر أجيال متعددة لإيجاد حلول قريبة من الأمثل',
    complexity: 'O(G × P × N)',
    strategy: 'تطور + انتقاء طبيعي',
    pros: ['يجد حلولاً جيدة للمشاكل المعقدة', 'مرن مع القيود المتعددة', 'مناسب لـ TSP'],
    cons: ['لا يضمن الحل الأمثل', 'نتائجه غير محددة (عشوائية)', 'أبطأ لمسارات بسيطة'],
    bestFor: 'المشاكل المعقدة: VRP, TSP، تحسين أسطول',
    worstCase: 'المسارات البسيطة بين نقطتين فقط',
  },
];

// ── محرك اختيار الأفضل ─────────────────────────────────────
function determineBestAlgo(results) {
  const valid = Object.entries(results)
    .filter(([, r]) => r && isFinite(r.distance) && r.path.length >= 2)
    .map(([id, r]) => ({ id, ...r }));

  if (valid.length === 0) return null;

  // نقاط المعايير: مسافة (40%) + وقت حساب (20%) + عدد عقد أقل (20%) + تعقيد (20%)
  const minDist = Math.min(...valid.map(v => v.distance));
  const maxDist = Math.max(...valid.map(v => v.distance));
  const minTime = Math.min(...valid.map(v => v._time || 0));
  const maxTime = Math.max(...valid.map(v => v._time || 0));
  const minNodes = Math.min(...valid.map(v => v.path.length));
  const maxNodes = Math.max(...valid.map(v => v.path.length));

  const scored = valid.map(v => {
    const distScore  = maxDist === minDist ? 100 : (1 - (v.distance - minDist) / (maxDist - minDist)) * 100;
    const timeScore  = maxTime === minTime ? 100 : (1 - ((v._time || 0) - minTime) / (maxTime - minTime)) * 100;
    const nodeScore  = maxNodes === minNodes ? 100 : (1 - (v.path.length - minNodes) / (maxNodes - minNodes)) * 100;
    const total = distScore * 0.5 + timeScore * 0.25 + nodeScore * 0.25;
    return { id: v.id, score: total, distScore, timeScore, nodeScore };
  });

  scored.sort((a, b) => b.score - a.score);
  return scored[0];
}

// ── نافذة تفاصيل المسار الغنية ─────────────────────────────
function RouteDetailModal({ result, meta, nodes, onClose, onViewOnMap }) {
  if (!result || !meta) return null;
  const getNode = id => nodes.find(n => n.id === id);
  const pathNodes = result.path.map(id => getNode(id)).filter(Boolean);

  // حساب إحصائيات لكل خطوة
  const segmentDist = pathNodes.length > 1 ? result.distance / (pathNodes.length - 1) : 0;
  const totalTime   = Math.round(result.distance * 2.4);
  const totalFuel   = (result.distance * 0.08).toFixed(2);
  const totalCO2    = (result.distance * 0.185).toFixed(2);
  const totalCost   = (result.distance * 1.75).toFixed(2);

  const SPEED_ESTIMATE = 25; // كم/ساعة متوسط في المدينة

  return (
    <div className={styles.modalOverlay} onClick={onClose}>
      <div className={styles.modalBox} onClick={e => e.stopPropagation()}>
        {/* ── رأس النافذة ── */}
        <div className={styles.modalHeader} style={{ borderColor: meta.color }}>
          <div className={styles.modalTitleRow}>
            <span className={styles.modalIcon}>{meta.icon}</span>
            <div>
              <div className={styles.modalTitle}>{meta.name}</div>
              <div className={styles.modalSubtitle} style={{ color: meta.color }}>{meta.strategy}</div>
            </div>
            <span className={styles.modalBadge} style={{ background: meta.color }}>{meta.badge}</span>
          </div>
          <button className={styles.modalClose} onClick={onClose} aria-label="إغلاق">✕</button>
        </div>

        <div className={styles.modalBody}>
          {/* ── إحصائيات سريعة ── */}
          <div className={styles.modalStats}>
            <div className={styles.modalStat}>
              <span className={styles.msVal} style={{ color: meta.color }}>{pathNodes.length}</span>
              <span className={styles.msLbl}>نقطة توقف</span>
            </div>
            <div className={styles.modalStat}>
              <span className={styles.msVal} style={{ color: meta.color }}>
                {isFinite(result.distance) ? result.distance.toFixed(2) : '∞'}
              </span>
              <span className={styles.msLbl}>كيلومتر</span>
            </div>
            <div className={styles.modalStat}>
              <span className={styles.msVal} style={{ color: meta.color }}>
                {isFinite(result.distance) ? totalTime : '—'}
              </span>
              <span className={styles.msLbl}>دقيقة</span>
            </div>
            <div className={styles.modalStat}>
              <span className={styles.msVal} style={{ color: meta.color }}>
                {isFinite(result.distance) ? totalFuel : '—'}
              </span>
              <span className={styles.msLbl}>لتر وقود</span>
            </div>
            <div className={styles.modalStat}>
              <span className={styles.msVal} style={{ color: '#059669' }}>
                {isFinite(result.distance) ? totalCO2 : '—'}
              </span>
              <span className={styles.msLbl}>كغ CO₂</span>
            </div>
            <div className={styles.modalStat}>
              <span className={styles.msVal} style={{ color: '#c87f0a' }}>
                {isFinite(result.distance) ? totalCost : '—'}
              </span>
              <span className={styles.msLbl}>جنيه تقريبي</span>
            </div>
          </div>

          {/* ── معلومات الخوارزمية التفصيلية ── */}
          <div className={styles.algoDeepDiv}>
            <div className={styles.addTitle} style={{ color: meta.color }}>📊 تفاصيل الخوارزمية</div>
            <div className={styles.addGrid}>
              <div className={styles.addRow}>
                <span className={styles.addKey}>التعقيد الزمني</span>
                <code className={styles.addVal} style={{ color: meta.color }}>{meta.complexity}</code>
              </div>
              <div className={styles.addRow}>
                <span className={styles.addKey}>الاستراتيجية</span>
                <span className={styles.addVal}>{meta.strategy}</span>
              </div>
              <div className={styles.addRow}>
                <span className={styles.addKey}>التكلفة الإجمالية</span>
                <span className={styles.addVal} style={{ color: meta.color, fontWeight: 700 }}>
                  {isFinite(result.distance) ? result.distance.toFixed(3) + ' كم' : 'لا يوجد مسار'}
                </span>
              </div>
              <div className={styles.addRow}>
                <span className={styles.addKey}>وقت الحساب</span>
                <span className={styles.addVal}>{result._time?.toFixed(2) || '< 1'} ms</span>
              </div>
              <div className={styles.addRow}>
                <span className={styles.addKey}>الأفضل لـ</span>
                <span className={styles.addVal}>{meta.bestFor}</span>
              </div>
              <div className={styles.addRow}>
                <span className={styles.addKey}>الأسوأ في</span>
                <span className={styles.addVal}>{meta.worstCase}</span>
              </div>
            </div>

            <div className={styles.prosConsGrid}>
              <div className={styles.prosBox}>
                <div className={styles.prosTitle}>✅ المزايا</div>
                {meta.pros?.map((p, i) => <div key={i} className={styles.prosItem}>• {p}</div>)}
              </div>
              <div className={styles.consBox}>
                <div className={styles.consTitle}>⚠ العيوب</div>
                {meta.cons?.map((c, i) => <div key={i} className={styles.consItem}>• {c}</div>)}
              </div>
            </div>
          </div>

          {/* ── خطوات المسار التفصيلية ── */}
          <div className={styles.modalNodeList}>
            <div className={styles.nodeListTitle}>
              <span>🗺 خطوات المسار التفصيلية</span>
              <span className={styles.nodeCount}>{pathNodes.length} نقطة</span>
            </div>
            <div className={styles.nodeSteps}>
              {pathNodes.map((node, idx) => {
                const segTime = Math.round((segmentDist / SPEED_ESTIMATE) * 60);
                const isFirst = idx === 0;
                const isLast  = idx === pathNodes.length - 1;
                return (
                  <div key={node.id} className={styles.nodeStep}>
                    <div className={styles.nodeStepLeft}>
                      <div
                        className={styles.nodeStepNum}
                        style={{ background: isFirst ? '#059669' : isLast ? '#c0392b' : meta.color }}
                      >
                        {isFirst ? '🚦' : isLast ? '🏁' : idx + 1}
                      </div>
                      {!isLast && (
                        <div className={styles.nodeStepLine} style={{ background: meta.color + '40' }} />
                      )}
                    </div>
                    <div className={styles.nodeStepRight}>
                      <div className={styles.nodeStepMain}>
                        <div className={styles.nodeStepName}>{node.label}</div>
                        <div className={styles.nodeStepType}>
                          {node.type || 'نقطة مرور'} · {isFirst ? 'نقطة البداية' : isLast ? 'نقطة النهاية' : `خطوة ${idx}`}
                        </div>
                        <div className={styles.nodeStepCoords}>
                          📍 {node.x?.toFixed(0)}, {node.y?.toFixed(0)}
                        </div>
                      </div>
                      {!isLast && (
                        <div className={styles.nodeStepEdge}>
                          <span>📏 {segmentDist.toFixed(2)} كم</span>
                          <span>⏱ ~{segTime} د</span>
                          <span>⛽ {(segmentDist * 0.08).toFixed(2)} L</span>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* ── وصف الخوارزمية ── */}
          <div className={styles.algoDescBox} style={{ borderColor: meta.color + '40', background: meta.bgColor }}>
            <div className={styles.algoDescTitle} style={{ color: meta.color }}>⚙ كيف تعمل الخوارزمية؟</div>
            <p className={styles.algoDescText}>{meta.desc}</p>
          </div>

          {/* ── زر الخريطة ── */}
          <button
            className={styles.viewOnMapBtn}
            style={{ background: meta.color }}
            onClick={() => { onViewOnMap && onViewOnMap(result); onClose(); }}
          >
            🗺 عرض هذا المسار على الخريطة
          </button>
        </div>
      </div>
    </div>
  );
}

// ── بطاقة نتيجة خوارزمية ────────────────────────────────────
function AlgoResultCard({ meta, result, isRunning, isBest, bestScore, onDetails, rank }) {
  const noPath = !result || !isFinite(result.distance) || result.path.length < 2;

  return (
    <div
      className={`${styles.algoCard} ${isBest ? styles.algoCardBest : ''} ${isRunning ? styles.algoCardRunning : ''}`}
      style={{ borderColor: isBest ? meta.color : undefined }}
    >
      {isBest && <div className={styles.bestBadge} style={{ background: meta.color }}>🏆 الأفضل — الخوارزمية المُختارة</div>}
      {rank && !isBest && <div className={styles.rankBadge}>#{rank}</div>}

      <div className={styles.cardHeader}>
        <span className={styles.cardIcon}>{meta.icon}</span>
        <div className={styles.cardInfo}>
          <div className={styles.cardName}>{meta.shortName}</div>
          <div className={styles.cardStrategy}>{meta.strategy}</div>
        </div>
        <span className={styles.algoBadge} style={{ color: meta.color, borderColor: meta.color + '40' }}>
          {meta.badge}
        </span>
      </div>

      {isRunning ? (
        <div className={styles.runningState}>
          <div className={styles.runDots}>
            <span style={{ '--i': 0 }} />
            <span style={{ '--i': 1 }} />
            <span style={{ '--i': 2 }} />
          </div>
          <span>جارٍ الحساب...</span>
        </div>
      ) : noPath ? (
        <div className={styles.noPath}>⚠ لا يوجد مسار</div>
      ) : (
        <div className={styles.cardMetrics}>
          <div className={styles.metric}>
            <span className={styles.metricVal} style={{ color: meta.color }}>
              {result.distance.toFixed(2)}
            </span>
            <span className={styles.metricLbl}>كم</span>
          </div>
          <div className={styles.metricSep} />
          <div className={styles.metric}>
            <span className={styles.metricVal}>{Math.round(result.distance * 2.4)}</span>
            <span className={styles.metricLbl}>دقيقة</span>
          </div>
          <div className={styles.metricSep} />
          <div className={styles.metric}>
            <span className={styles.metricVal}>{result.path.length}</span>
            <span className={styles.metricLbl}>عقدة</span>
          </div>
          <div className={styles.metricSep} />
          <div className={styles.metric}>
            <span className={styles.metricVal} style={{ color: '#059669', fontSize: 11 }}>
              {(result.distance * 0.185).toFixed(1)}
            </span>
            <span className={styles.metricLbl}>CO₂كغ</span>
          </div>
        </div>
      )}

      {!isRunning && !noPath && (
        <>
          {result._relPct !== undefined && (
            <div className={styles.relBar}>
              <div
                className={styles.relBarFill}
                style={{ width: `${result._relPct}%`, background: isBest ? meta.color : meta.color + '80' }}
              />
            </div>
          )}
          {isBest && bestScore && (
            <div className={styles.scoreBar}>
              <span className={styles.scoreLabel}>نقاط الأداء الشاملة</span>
              <span className={styles.scoreVal} style={{ color: meta.color }}>{bestScore.toFixed(0)}/100</span>
            </div>
          )}
          <button
            className={styles.detailsBtn}
            style={{ color: meta.color, borderColor: meta.color + '30' }}
            onClick={() => onDetails(meta, result)}
          >
            عرض التفاصيل والمسار الكامل ←
          </button>
        </>
      )}
    </div>
  );
}

// ── المكوّن الرئيسي ─────────────────────────────────────────
export default function AlgorithmComparison({ nodes, edges, onClose, showToast, onViewRouteOnMap }) {
  const [startNode, setStartNode] = useState(nodes[0]?.id || 'A');
  const [endNode, setEndNode]     = useState(nodes[nodes.length - 1]?.id || 'L');
  const [results, setResults]     = useState({});
  const [running, setRunning]     = useState(false);
  const [runningId, setRunningId] = useState(null);
  const [detailModal, setDetailModal] = useState(null);
  const timersRef = useRef([]);

  useEffect(() => () => timersRef.current.forEach(clearTimeout), []);

  const runAll = useCallback(() => {
    if (running) return;
    timersRef.current.forEach(clearTimeout);
    timersRef.current = [];
    setResults({});
    setRunning(true);
    setRunningId(null);

    const algos = [
      { id: 'dijkstra', fn: runDijkstra },
      { id: 'astar',    fn: runAStar },
      { id: 'bellman',  fn: runBellmanFord },
      { id: 'floyd',    fn: runFloydWarshall },
      { id: 'genetic',  fn: runGeneticAlgorithm },
    ];

    algos.forEach(({ id, fn }, idx) => {
      const startDelay = idx * 650;
      const t1 = setTimeout(() => {
        setRunningId(id);
        const t2 = setTimeout(() => {
          const t0  = performance.now();
          const res = fn(nodes, edges, startNode, endNode);
          const elapsed = performance.now() - t0;
          setResults(prev => ({ ...prev, [id]: { ...res, _time: elapsed } }));
          setRunningId(null);
          if (idx === algos.length - 1) {
            setRunning(false);
            showToast?.('✅ تمت المقارنة! تم اختيار الخوارزمية الأفضل.');
          }
        }, 520);
        timersRef.current.push(t2);
      }, startDelay);
      timersRef.current.push(t1);
    });
  }, [running, nodes, edges, startNode, endNode, showToast]);

  const enrichedResults = React.useMemo(() => {
    const valid = Object.entries(results)
      .filter(([, r]) => r && isFinite(r.distance) && r.path.length >= 2);
    if (valid.length === 0) return results;

    const minDist = Math.min(...valid.map(([, r]) => r.distance));
    const maxDist = Math.max(...valid.map(([, r]) => r.distance));
    const range = maxDist - minDist || 1;
    const bestData = determineBestAlgo(results);

    const enriched = { ...results };
    valid.forEach(([id, r]) => {
      enriched[id] = {
        ...r,
        _relPct: id === bestData?.id ? 100 : Math.max(20, ((r.distance - minDist) / range) * 80 + 20),
        _isBest: id === bestData?.id,
        _score:  bestData?.id === id ? bestData.score : null,
      };
    });
    return enriched;
  }, [results]);

  const bestData = React.useMemo(() => determineBestAlgo(results), [results]);

  const rankedAlgos = React.useMemo(() => {
    return ALGO_META
      .map(m => ({ meta: m, result: enrichedResults[m.id] }))
      .filter(({ result }) => result && isFinite(result?.distance))
      .sort((a, b) => a.result.distance - b.result.distance)
      .map((item, i) => ({ ...item, rank: i + 1 }));
  }, [enrichedResults]);

  const totalNodesVisited = Object.values(enrichedResults)
    .filter(r => r && isFinite(r?.distance))
    .reduce((sum, r) => sum + r.path.length, 0);

  const hasResults = Object.keys(results).length > 0;
  const allDone = Object.keys(results).length === ALGO_META.length && !running;
  const bestMeta = bestData ? ALGO_META.find(m => m.id === bestData.id) : null;

  return (
    <div className={styles.overlay}>
      <div className={styles.panel}>
        {/* ── رأس اللوحة ── */}
        <div className={styles.header}>
          <div className={styles.headerLeft}>
            <div className={styles.headerIcon}>⚡</div>
            <div>
              <div className={styles.headerTitle}>مقارنة الخوارزميات</div>
              <div className={styles.headerSub}>تشغيل {ALGO_META.length} خوارزميات — اختيار الأفضل تلقائياً</div>
            </div>
          </div>
          <button className={styles.closeBtn} onClick={onClose} aria-label="إغلاق">✕</button>
        </div>

        <div className={styles.body}>
          {/* ── إعداد المسار ── */}
          <div className={styles.setupSection}>
            <div className={styles.setupTitle}>⚙ إعداد المسار المقارن</div>
            <div className={styles.setupRow}>
              <div className={styles.setupField}>
                <label className={styles.setupLabel}>🚦 نقطة البداية</label>
                <select className={styles.setupSelect} value={startNode}
                  onChange={e => setStartNode(e.target.value)} disabled={running}>
                  {nodes.map(n => <option key={n.id} value={n.id}>{n.label}</option>)}
                </select>
              </div>
              <div className={styles.setupArrow}>→</div>
              <div className={styles.setupField}>
                <label className={styles.setupLabel}>🏁 نقطة النهاية</label>
                <select className={styles.setupSelect} value={endNode}
                  onChange={e => setEndNode(e.target.value)} disabled={running}>
                  {nodes.map(n => <option key={n.id} value={n.id}>{n.label}</option>)}
                </select>
              </div>
            </div>
            <button
              className={`${styles.runAllBtn} ${running ? styles.runAllBtnRunning : ''}`}
              onClick={runAll}
              disabled={running || startNode === endNode}
            >
              {running ? (
                <><span className={styles.spinner} /> جارٍ تشغيل {ALGO_META.length} خوارزميات...</>
              ) : (
                <>⚡ تشغيل جميع الخوارزميات واختيار الأفضل</>
              )}
            </button>
            {startNode === endNode && (
              <div className={styles.sameNodeWarn}>⚠ نقطة البداية والنهاية متطابقتان</div>
            )}
          </div>

          {/* ── الأفضل البارز ── */}
          {allDone && bestMeta && (
            <div className={styles.winnerBanner} style={{ borderColor: bestMeta.color, background: bestMeta.bgColor }}>
              <div className={styles.winnerLeft}>
                <span className={styles.winnerTrophy}>🏆</span>
                <div>
                  <div className={styles.winnerLabel}>الخوارزمية الأفضل لهذا المسار</div>
                  <div className={styles.winnerName} style={{ color: bestMeta.color }}>
                    {bestMeta.icon} {bestMeta.name}
                  </div>
                  <div className={styles.winnerReason}>
                    {bestMeta.bestFor}
                  </div>
                </div>
              </div>
              <div className={styles.winnerStats}>
                <div className={styles.wStat}>
                  <span className={styles.wStatVal} style={{ color: bestMeta.color }}>
                    {enrichedResults[bestMeta.id]?.distance.toFixed(2)}
                  </span>
                  <span className={styles.wStatLbl}>كم</span>
                </div>
                <div className={styles.wStat}>
                  <span className={styles.wStatVal}>
                    {Math.round((enrichedResults[bestMeta.id]?.distance || 0) * 2.4)}
                  </span>
                  <span className={styles.wStatLbl}>دقيقة</span>
                </div>
                <div className={styles.wStat}>
                  <span className={styles.wStatVal} style={{ color: '#059669' }}>
                    {bestData?.score?.toFixed(0)}/100
                  </span>
                  <span className={styles.wStatLbl}>نقاط</span>
                </div>
              </div>
            </div>
          )}

          {/* ── ملخص سريع ── */}
          {allDone && rankedAlgos.length > 0 && (
            <div className={styles.summaryBanner}>
              <div className={styles.summaryItem}>
                <span className={styles.sumIcon}>📊</span>
                <div>
                  <div className={styles.sumLabel}>مجموع العقد المزارة</div>
                  <div className={styles.sumVal}>{totalNodesVisited}</div>
                </div>
              </div>
              <div className={styles.summaryDiv} />
              <div className={styles.summaryItem}>
                <span className={styles.sumIcon}>📏</span>
                <div>
                  <div className={styles.sumLabel}>أقل مسافة</div>
                  <div className={styles.sumVal} style={{ color: bestMeta?.color }}>
                    {rankedAlgos[0].result.distance.toFixed(2)} كم
                  </div>
                </div>
              </div>
              <div className={styles.summaryDiv} />
              <div className={styles.summaryItem}>
                <span className={styles.sumIcon}>📈</span>
                <div>
                  <div className={styles.sumLabel}>فرق بين الأفضل والأسوأ</div>
                  <div className={styles.sumVal}>
                    {rankedAlgos.length > 1
                      ? `+${(rankedAlgos[rankedAlgos.length - 1].result.distance - rankedAlgos[0].result.distance).toFixed(2)} كم`
                      : '—'}
                  </div>
                </div>
              </div>
              <div className={styles.summaryDiv} />
              <div className={styles.summaryItem}>
                <span className={styles.sumIcon}>🌿</span>
                <div>
                  <div className={styles.sumLabel}>أقل انبعاثات CO₂</div>
                  <div className={styles.sumVal} style={{ color: '#059669' }}>
                    {(rankedAlgos[0].result.distance * 0.185).toFixed(2)} كغ
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ── شبكة بطاقات النتائج ── */}
          <div className={styles.cardsGrid}>
            {ALGO_META.map(meta => {
              const result = enrichedResults[meta.id];
              const isBest = result?._isBest === true;
              const rankInfo = rankedAlgos.find(r => r.meta.id === meta.id);
              return (
                <AlgoResultCard
                  key={meta.id}
                  meta={meta}
                  result={result}
                  isRunning={runningId === meta.id}
                  isBest={isBest}
                  bestScore={isBest ? bestData?.score : null}
                  rank={rankInfo?.rank}
                  onDetails={(m, r) => setDetailModal({ meta: m, result: r })}
                />
              );
            })}
          </div>

          {/* ── جدول المقارنة التفصيلية ── */}
          {allDone && rankedAlgos.length > 0 && (
            <div className={styles.compTable}>
              <div className={styles.compTableTitle}>📋 جدول المقارنة الشاملة</div>
              <div className={styles.tableWrap}>
                <table className={styles.table}>
                  <thead>
                    <tr>
                      <th>الترتيب</th>
                      <th>الخوارزمية</th>
                      <th>العقد</th>
                      <th>المسافة (كم)</th>
                      <th>الوقت (د)</th>
                      <th>الوقود (L)</th>
                      <th>CO₂ (كغ)</th>
                      <th>التكلفة (ج)</th>
                      <th>وقت الحساب</th>
                    </tr>
                  </thead>
                  <tbody>
                    {rankedAlgos.map(({ meta, result, rank }) => (
                      <tr
                        key={meta.id}
                        className={rank === 1 ? styles.bestRow : ''}
                        onClick={() => setDetailModal({ meta, result })}
                        style={{ cursor: 'pointer' }}
                      >
                        <td>
                          <span className={styles.rankCell} style={{ color: rank === 1 ? meta.color : undefined }}>
                            {rank === 1 ? '🥇' : rank === 2 ? '🥈' : rank === 3 ? '🥉' : `#${rank}`}
                          </span>
                        </td>
                        <td>
                          <div className={styles.tableAlgo}>
                            <span>{meta.icon}</span>
                            <span style={{ color: meta.color }}>{meta.shortName}</span>
                            {result._isBest && <span className={styles.tableBest}>✓ الأفضل</span>}
                          </div>
                        </td>
                        <td className={styles.tdNum}>{result.path.length}</td>
                        <td className={styles.tdNum} style={{ color: rank === 1 ? meta.color : undefined, fontWeight: rank === 1 ? 700 : 400 }}>
                          {result.distance.toFixed(2)}
                        </td>
                        <td className={styles.tdNum}>{Math.round(result.distance * 2.4)}</td>
                        <td className={styles.tdNum}>{(result.distance * 0.08).toFixed(2)}</td>
                        <td className={styles.tdNum}>{(result.distance * 0.185).toFixed(2)}</td>
                        <td className={styles.tdNum}>{(result.distance * 1.75).toFixed(2)}</td>
                        <td className={styles.tdNum} style={{ color: 'var(--muted)', fontSize: 11 }}>
                          {result._time?.toFixed(1)} ms
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className={styles.tableNote}>💡 انقر على صف لعرض تفاصيل الخوارزمية والمسار على الخريطة</div>
            </div>
          )}

          {/* ── مخطط المقارنة البصري ── */}
          {allDone && rankedAlgos.length > 1 && (
            <div className={styles.chartSection}>
              <div className={styles.chartTitle}>📊 مقارنة المسافة بصرياً</div>
              <div className={styles.barChart}>
                {rankedAlgos.map(({ meta, result }) => {
                  const maxDist = rankedAlgos[rankedAlgos.length - 1].result.distance;
                  const pct = (result.distance / maxDist) * 100;
                  return (
                    <div key={meta.id} className={styles.barRow}>
                      <div className={styles.barLabel}>
                        {meta.icon} {meta.shortName}
                        {result._isBest && <span className={styles.barBest}>★</span>}
                      </div>
                      <div className={styles.barTrack}>
                        <div
                          className={styles.barFill}
                          style={{ width: `${pct}%`, background: meta.color }}
                        >
                          <span className={styles.barVal}>{result.distance.toFixed(2)} كم</span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* ── حالة البداية ── */}
          {!hasResults && !running && (
            <div className={styles.emptyState}>
              <div className={styles.emptyIcon}>🔬</div>
              <div className={styles.emptyTitle}>ابدأ المقارنة</div>
              <div className={styles.emptyDesc}>
                اختر نقطة البداية والنهاية ثم اضغط «تشغيل جميع الخوارزميات»
                لترى المقارنة الشاملة وسيتم اختيار الخوارزمية الأفضل تلقائياً
              </div>
            </div>
          )}
        </div>
      </div>

      {detailModal && (
        <RouteDetailModal
          meta={detailModal.meta}
          result={detailModal.result}
          nodes={nodes}
          onClose={() => setDetailModal(null)}
          onViewOnMap={onViewRouteOnMap}
        />
      )}
    </div>
  );
}
