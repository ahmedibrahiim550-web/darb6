// ═══════════════════════════════════════════════════════════
//  FleetPanel v3 — إدارة الأسطول المحسّنة
//  ✅ بيانات مفصلة للسائق: رقم بطاقة، اسم رباعي، ترخيص
//  ✅ قائمة قابلة للتمرير لجميع المركبات
//  ✅ زر "تحسين المسار" يشغل الخوارزمية ويفتح الخريطة
//  ✅ فلاتر حالة + بحث
//  ✅ مقترح خوارزمية لكل مركبة
// ═══════════════════════════════════════════════════════════
import React, { useState, useMemo } from 'react';
import styles from './FleetPanel.module.css';
import { MOCK_FLEET_EXTENDED, FLEET_STATS_EXT } from '../../data/mockData';

const STATUS_META = {
  moving:  { label: 'يتحرك',  color: '#2d5a3d', bg: 'var(--green-bg)' },
  idle:    { label: 'خامل',   color: '#c87f0a', bg: 'var(--amber-bg)' },
  stopped: { label: 'متوقف',  color: '#c0392b', bg: 'var(--red-bg)'   },
};
const TYPE_ICON  = { truck: '🚛', van: '🚐', car: '🚗', bus: '🚌', motorcycle: '🏍' };
const TYPE_LABEL = { truck: 'شاحنة', van: 'فان', car: 'سيارة', bus: 'حافلة', motorcycle: 'دراجة' };

const SUGGESTED_ALGO = {
  moving:  { id: 'astar',    label: 'A*',      color: '#2563eb', reason: 'الأسرع للمركبات المتحركة — يستخدم heuristic جغرافي' },
  idle:    { id: 'dijkstra', label: 'Dijkstra', color: '#2d5a3d', reason: 'أمثل للتخطيط المسبق — يضمن أقصر مسار' },
  stopped: { id: 'genetic',  label: 'Genetic',  color: '#db2777', reason: 'يجد أفضل مسار بديل — مناسب للمركبات المتوقفة' },
};

function RatingStars({ rating }) {
  const full = Math.floor(rating);
  return (
    <span className={styles.stars}>
      {'★'.repeat(full)}{'☆'.repeat(5 - full)}
      <span className={styles.ratingNum}> {rating.toFixed(1)}</span>
    </span>
  );
}

function FuelBar({ pct }) {
  const color = pct > 60 ? '#2d5a3d' : pct > 30 ? '#c87f0a' : '#c0392b';
  return (
    <div className={styles.fuelBar}>
      <div className={styles.fuelFill} style={{ width: `${pct}%`, background: color }} />
    </div>
  );
}

function VehicleCard({ v, selected, onSelect }) {
  const sm = STATUS_META[v.status] || STATUS_META.idle;
  return (
    <div
      className={`${styles.vCard} ${selected ? styles.vCardSelected : ''}`}
      onClick={() => onSelect(v.id)}
      role="button" tabIndex={0}
      onKeyDown={e => e.key === 'Enter' && onSelect(v.id)}
      aria-selected={selected}
    >
      <div className={styles.vTop}>
        <span className={styles.vIcon}>{TYPE_ICON[v.type] || '🚗'}</span>
        <div className={styles.vInfo}>
          <div className={styles.vId}>{v.id}</div>
          <div className={styles.vDriver}>{v.driver}</div>
          <div className={styles.vPlate}>🚘 {v.vehiclePlate}</div>
        </div>
        <span className={styles.vStatus} style={{ color: sm.color, background: sm.bg }}>{sm.label}</span>
      </div>
      <div className={styles.vRoute}>📍 {v.route}</div>
      <div className={styles.vMeta}>
        <span>🏎 {v.speed} كم/س</span>
        <span>⛽ {v.fuel}%</span>
        <span>⏱ {v.eta}</span>
      </div>
      {v.alerts.length > 0 && (
        <div className={styles.vAlerts}>
          {v.alerts.map((a, i) => <span key={i} className={styles.vAlert}>⚠ {a}</span>)}
        </div>
      )}
    </div>
  );
}

function InfoRow({ icon, label, value, highlight }) {
  return (
    <div className={styles.infoRow}>
      <span className={styles.infoIcon}>{icon}</span>
      <span className={styles.infoLabel}>{label}</span>
      <span className={styles.infoValue} style={highlight ? { color: highlight, fontWeight: 700 } : {}}>{value}</span>
    </div>
  );
}

export default function FleetPanel({ onClose, onNavigateToRoute, onRunAlgoForVehicle }) {
  const [selectedId, setSelectedId] = useState(null);
  const [filter, setFilter]         = useState('all');
  const [search, setSearch]         = useState('');
  const [activeTab, setActiveTab]   = useState('driver');

  const filteredFleet = useMemo(() => {
    let list = MOCK_FLEET_EXTENDED;
    if (filter !== 'all') list = list.filter(v => v.status === filter);
    if (search.trim()) {
      const q = search.trim().toLowerCase();
      list = list.filter(v =>
        v.id.toLowerCase().includes(q) ||
        v.driver.toLowerCase().includes(q) ||
        v.route.toLowerCase().includes(q) ||
        (v.nationalId && v.nationalId.includes(q)) ||
        (v.vehiclePlate && v.vehiclePlate.toLowerCase().includes(q))
      );
    }
    return list;
  }, [filter, search]);

  const selectedV = MOCK_FLEET_EXTENDED.find(v => v.id === selectedId);
  const suggested = selectedV ? SUGGESTED_ALGO[selectedV.status] : null;

  const handleOptimizeRoute = () => {
    if (!selectedV) return;
    if (onRunAlgoForVehicle) onRunAlgoForVehicle(selectedV, suggested?.id || 'dijkstra');
    if (onNavigateToRoute) onNavigateToRoute(selectedV);
    onClose();
  };

  const handleViewOnMap = () => {
    if (!selectedV || !onNavigateToRoute) return;
    onNavigateToRoute(selectedV);
    onClose();
  };

  const stats = FLEET_STATS_EXT;
  const maskId = id => id ? `${id.slice(0, 5)}${'*'.repeat(6)}${id.slice(-3)}` : '—';

  return (
    <div className={styles.overlay} onClick={e => e.target === e.currentTarget && onClose()}>
      <div className={styles.panel}>
        <div className={styles.header}>
          <div className={styles.title}>🚛 إدارة الأسطول</div>
          <div className={styles.headerBadge}>{MOCK_FLEET_EXTENDED.length} مركبة</div>
          <button className={styles.closeBtn} onClick={onClose} aria-label="إغلاق">✕</button>
        </div>

        <div className={styles.statsRow}>
          {[
            { val: stats.activeNow,     lbl: 'يتحرك',    color: 'var(--green-d)' },
            { val: stats.idleNow,       lbl: 'خامل',     color: '#c87f0a' },
            { val: stats.stoppedNow,    lbl: 'متوقف',    color: '#c0392b' },
            { val: stats.totalVehicles, lbl: 'إجمالي',   color: 'inherit' },
            { val: stats.totalKmToday,  lbl: 'كم اليوم', color: 'var(--green-d)' },
            { val: stats.deliveries,    lbl: 'توصيلة',   color: '#2563eb' },
          ].map((s, i) => (
            <div key={i} className={styles.statItem}>
              <span className={styles.statNum} style={{ color: s.color }}>{s.val}</span>
              <span className={styles.statLbl}>{s.lbl}</span>
            </div>
          ))}
        </div>

        <div className={styles.searchBar}>
          <input
            className={styles.searchInput}
            placeholder="🔍 بحث بالاسم أو اللوحة أو رقم الهوية..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>

        <div className={styles.filters}>
          {['all','moving','idle','stopped'].map(f => (
            <button
              key={f}
              className={`${styles.filterBtn} ${filter === f ? styles.filterActive : ''}`}
              onClick={() => setFilter(f)}
            >
              {f === 'all'
                ? `الكل (${MOCK_FLEET_EXTENDED.length})`
                : `${STATUS_META[f]?.label} (${MOCK_FLEET_EXTENDED.filter(v=>v.status===f).length})`}
            </button>
          ))}
        </div>

        <div className={styles.body}>
          <div className={styles.listCol}>
            {filteredFleet.length === 0 && (
              <div className={styles.emptyState}>لا توجد مركبات مطابقة</div>
            )}
            {filteredFleet.map(v => (
              <VehicleCard key={v.id} v={v} selected={selectedId === v.id} onSelect={setSelectedId} />
            ))}
          </div>

          <div className={styles.detailCol}>
            {selectedV ? (
              <>
                <div className={styles.detailHeader}>
                  <span className={styles.detailIcon}>{TYPE_ICON[selectedV.type] || '🚗'}</span>
                  <div style={{ flex: 1 }}>
                    <div className={styles.detailId}>{selectedV.id}</div>
                    <div className={styles.detailDriver}>{selectedV.driver}</div>
                    <div className={styles.detailRating}><RatingStars rating={selectedV.rating || 4.0} /></div>
                  </div>
                  <span className={styles.detailStatus}
                    style={{ color: STATUS_META[selectedV.status]?.color, background: STATUS_META[selectedV.status]?.bg }}>
                    {STATUS_META[selectedV.status]?.label}
                  </span>
                </div>

                <div className={styles.detailTabs}>
                  {[
                    { id: 'driver',  label: '👤 السائق' },
                    { id: 'vehicle', label: '🚘 المركبة' },
                    { id: 'route',   label: '🗺 المسار' },
                  ].map(t => (
                    <button
                      key={t.id}
                      className={`${styles.detailTab} ${activeTab === t.id ? styles.detailTabActive : ''}`}
                      onClick={() => setActiveTab(t.id)}
                    >
                      {t.label}
                    </button>
                  ))}
                </div>

                {activeTab === 'driver' && (
                  <div className={styles.detailSection}>
                    <div className={styles.driverCard}>
                      <div className={styles.driverAvatar}>{selectedV.driver.charAt(0)}</div>
                      <div className={styles.driverName}>{selectedV.driver}</div>
                      <div className={styles.driverSub}>{TYPE_LABEL[selectedV.type]} · {selectedV.totalTrips?.toLocaleString()} رحلة</div>
                    </div>
                    <div className={styles.infoGrid}>
                      <InfoRow icon="🪪" label="رقم البطاقة الوطنية" value={maskId(selectedV.nationalId)} />
                      <InfoRow icon="📋" label="رقم الترخيص" value={selectedV.licenseNo || '—'} />
                      <InfoRow icon="📱" label="رقم الهاتف" value={selectedV.phone} />
                      <InfoRow icon="📧" label="البريد الإلكتروني" value={selectedV.email || '—'} />
                      <InfoRow icon="📅" label="تاريخ الانضمام" value={selectedV.joinDate || '—'} />
                      <InfoRow icon="⭐" label="تقييم الأداء" value={`${selectedV.rating?.toFixed(1)} / 5.0`} highlight="#c87f0a" />
                      <InfoRow icon="🚗" label="إجمالي الرحلات" value={selectedV.totalTrips?.toLocaleString()} highlight="var(--green-d)" />
                    </div>
                    {selectedV.alerts.length > 0 && (
                      <div className={styles.alertsSection}>
                        <div className={styles.dsTitle}>🚨 تنبيهات نشطة</div>
                        {selectedV.alerts.map((a, i) => (
                          <div key={i} className={styles.alertRow}>⚠ {a}</div>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                {activeTab === 'vehicle' && (
                  <div className={styles.detailSection}>
                    <div className={styles.infoGrid}>
                      <InfoRow icon="🔖" label="لوحة الترخيص" value={selectedV.vehiclePlate} highlight="var(--green-d)" />
                      <InfoRow icon="🚙" label="الموديل" value={selectedV.vehicleModel || '—'} />
                      <InfoRow icon="📦" label="نوع المركبة" value={TYPE_LABEL[selectedV.type]} />
                      <InfoRow icon="🛣"  label="عداد المسافة" value={`${selectedV.odometer?.toLocaleString()} كم`} />
                      <InfoRow icon="🔧" label="الصيانة القادمة" value={selectedV.nextMaintenance || '—'} />
                    </div>
                    <div style={{ marginTop: 12 }}>
                      <div className={styles.dsTitle}>⛽ مستوى الوقود</div>
                      <FuelBar pct={selectedV.fuel} />
                      <div className={styles.fuelPct}>{selectedV.fuel}%
                        {selectedV.fuel < 30 && <span className={styles.fuelWarn}> ⚠ منخفض — يحتاج تزود</span>}
                      </div>
                    </div>
                    {suggested && (
                      <div style={{ marginTop: 12 }}>
                        <div className={styles.dsTitle}>🧠 خوارزمية مقترحة</div>
                        <div className={styles.algoSuggest} style={{ borderColor: suggested.color }}>
                          <span className={styles.algoName} style={{ color: suggested.color, background: suggested.color + '22' }}>
                            {suggested.label}
                          </span>
                          <span className={styles.algoReason}>{suggested.reason}</span>
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {activeTab === 'route' && (
                  <div className={styles.detailSection}>
                    <div className={styles.dsTitle}>🗺 المسار الحالي</div>
                    <div className={styles.detailRoute}>{selectedV.route}</div>
                    <div className={styles.routeMeta}>
                      <span>⏱ {selectedV.eta}</span>
                      <span>📏 {selectedV.distanceKm} كم</span>
                      <span>🏎 {selectedV.speed} كم/س</span>
                    </div>
                    <div className={styles.infoGrid} style={{ marginTop: 12 }}>
                      <InfoRow icon="🌡" label="الحالة" value={STATUS_META[selectedV.status]?.label} />
                      <InfoRow icon="🌐" label="خط العرض" value={selectedV.lat?.toFixed(5)} />
                      <InfoRow icon="🌐" label="خط الطول" value={selectedV.lng?.toFixed(5)} />
                      <InfoRow icon="🅰" label="عقدة البداية" value={selectedV.startNodeId} />
                      <InfoRow icon="🅱" label="عقدة النهاية" value={selectedV.endNodeId} />
                    </div>
                    {suggested && (
                      <div className={styles.algoSuggest} style={{ borderColor: suggested.color, marginTop: 12 }}>
                        <span className={styles.algoName} style={{ color: suggested.color, background: suggested.color + '22' }}>
                          {suggested.label}
                        </span>
                        <span className={styles.algoReason}>{suggested.reason}</span>
                      </div>
                    )}
                  </div>
                )}

                <div className={styles.actionBtns}>
                  <button className={styles.mapBtn} onClick={handleViewOnMap}>
                    🗺 عرض على الخريطة
                  </button>
                  <button className={styles.routeBtn} onClick={handleOptimizeRoute}>
                    ⚡ تحسين المسار بـ {suggested?.label || 'Dijkstra'}
                  </button>
                </div>
              </>
            ) : (
              <div className={styles.emptyDetail}>
                <div className={styles.emptyIcon}>🚛</div>
                <div className={styles.emptyText}>اختر مركبة من القائمة</div>
                <div className={styles.emptyHint}>
                  يمكنك عرض بيانات السائق الكاملة، بيانات المركبة، وتحسين المسار بضغطة واحدة
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
