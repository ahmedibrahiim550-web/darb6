// ═══════════════════════════════════════════════════════════
//  ParkingPanel v2 — مواقف السيارات الذكية
//  ✅ "اتجه إلى الموقف" → ينتقل للخريطة + يشغل خوارزمية
//  ✅ "احجز مكان" → نافذة حجز تجريبية كاملة
//  ✅ بيانات تجريبية منظمة مع إحداثيات حقيقية
//  ✅ تحديث متكرر وهمي للأماكن المتاحة
// ═══════════════════════════════════════════════════════════
import React, { useState, useEffect } from 'react';
import styles from './ParkingPanel.module.css';
import { MOCK_PARKING_EXTENDED } from '../../data/mockData';

const TYPE_LABEL = { covered: '🏢 مغطى', open: '🌤 مفتوح', valet: '🎩 فاليه' };

function OccupancyBar({ pct, avColor }) {
  return (
    <div className={styles.bar}>
      <div className={styles.barFill} style={{ width: `${100 - pct}%`, background: avColor }} />
    </div>
  );
}

function ParkingCard({ p, selected, onSelect, liveAvail }) {
  const avail = liveAvail ?? p.available;
  const pct = Math.round((avail / p.total) * 100);
  const avColor = pct > 40 ? '#2d5a3d' : pct > 15 ? '#c87f0a' : '#c0392b';
  return (
    <div
      className={`${styles.card} ${selected ? styles.cardSelected : ''}`}
      onClick={() => onSelect(p.id)}
    >
      <div className={styles.cardTop}>
        <div className={styles.cardName}>{p.name}</div>
        <span className={styles.cardType}>{TYPE_LABEL[p.type]}</span>
      </div>
      <div className={styles.cardMeta}>
        <span style={{ color: avColor, fontWeight: 800 }}>{avail} فراغ</span>
        <span className={styles.dist}>📍 {p.distance} كم</span>
        <span className={styles.price}>💰 {p.price} ج/ساعة</span>
      </div>
      <OccupancyBar pct={pct} avColor={avColor} />
      <div className={styles.barLabel} style={{ color: avColor }}>{pct}% متاح</div>
    </div>
  );
}

// Modal حجز مكان
function BookingModal({ parking, onConfirm, onCancel }) {
  const [hours, setHours] = useState(2);
  const [plate, setPlate] = useState('');
  const [name, setName] = useState('');
  const total = hours * parking.price;

  return (
    <div className={styles.bookingOverlay} onClick={e => e.target === e.currentTarget && onCancel()}>
      <div className={styles.bookingModal}>
        <div className={styles.bookingHeader}>
          <span>📋 حجز مكان في {parking.name}</span>
          <button onClick={onCancel} className={styles.closeSmall}>✕</button>
        </div>
        <div className={styles.bookingBody}>
          <div className={styles.bookingRow}>
            <label className={styles.bookingLabel}>اسمك</label>
            <input className={styles.bookingInput} value={name} onChange={e => setName(e.target.value)} placeholder="أحمد محمد" />
          </div>
          <div className={styles.bookingRow}>
            <label className={styles.bookingLabel}>رقم اللوحة</label>
            <input className={styles.bookingInput} value={plate} onChange={e => setPlate(e.target.value.toUpperCase())} placeholder="أ أ أ 1234" />
          </div>
          <div className={styles.bookingRow}>
            <label className={styles.bookingLabel}>عدد الساعات</label>
            <div className={styles.hoursControl}>
              <button className={styles.hourBtn} onClick={() => setHours(h => Math.max(1, h - 1))}>−</button>
              <span className={styles.hoursVal}>{hours}</span>
              <button className={styles.hourBtn} onClick={() => setHours(h => Math.min(24, h + 1))}>+</button>
            </div>
          </div>
          <div className={styles.bookingSummary}>
            <div className={styles.summaryRow}><span>السعر في الساعة</span><span>{parking.price} ج</span></div>
            <div className={styles.summaryRow}><span>عدد الساعات</span><span>{hours}</span></div>
            <div className={`${styles.summaryRow} ${styles.summaryTotal}`}>
              <span>الإجمالي</span><span>{total} ج</span>
            </div>
          </div>
        </div>
        <div className={styles.bookingActions}>
          <button className={styles.cancelBookBtn} onClick={onCancel}>إلغاء</button>
          <button
            className={styles.confirmBookBtn}
            disabled={!name.trim() || !plate.trim()}
            onClick={() => onConfirm({ name, plate, hours, total, parkingId: parking.id, parkingName: parking.name })}
          >
            ✅ تأكيد الحجز
          </button>
        </div>
      </div>
    </div>
  );
}

// نافذة تأكيد الحجز
function ConfirmationModal({ booking, onClose }) {
  const code = `BK-${Math.random().toString(36).substring(2,7).toUpperCase()}`;
  return (
    <div className={styles.bookingOverlay}>
      <div className={styles.confirmModal}>
        <div className={styles.confirmIcon}>✅</div>
        <div className={styles.confirmTitle}>تم الحجز بنجاح!</div>
        <div className={styles.confirmCode}>كود الحجز: <strong>{code}</strong></div>
        <div className={styles.confirmDetails}>
          <div>🅿 {booking.parkingName}</div>
          <div>👤 {booking.name}</div>
          <div>🚗 {booking.plate}</div>
          <div>⏱ {booking.hours} ساعات</div>
          <div>💰 {booking.total} ج</div>
        </div>
        <button className={styles.confirmBookBtn} onClick={onClose}>حسناً</button>
      </div>
    </div>
  );
}

export default function ParkingPanel({ onClose, onNavigateToParking, onRunAlgoForParking }) {
  const [selected, setSelected] = useState(null);
  const [showBooking, setShowBooking] = useState(false);
  const [confirmedBooking, setConfirmedBooking] = useState(null);
  // محاكاة تحديث الأماكن المتاحة كل 8 ثوان
  const [liveAvail, setLiveAvail] = useState({});

  useEffect(() => {
    const tick = () => {
      const upd = {};
      MOCK_PARKING_EXTENDED.forEach(p => {
        const delta = Math.floor(Math.random() * 5) - 2; // -2 to +2
        const cur = liveAvail[p.id] ?? p.available;
        upd[p.id] = Math.max(0, Math.min(p.total, cur + delta));
      });
      setLiveAvail(upd);
    };
    const id = setInterval(tick, 8000);
    return () => clearInterval(id);
  }, [liveAvail]);

  const sorted = [...MOCK_PARKING_EXTENDED].sort((a, b) => {
    const aAvail = liveAvail[a.id] ?? a.available;
    const bAvail = liveAvail[b.id] ?? b.available;
    return bAvail - aAvail;
  });
  const sel = MOCK_PARKING_EXTENDED.find(p => p.id === selected);
  const selAvail = sel ? (liveAvail[sel.id] ?? sel.available) : 0;
  const selPct = sel ? Math.round((selAvail / sel.total) * 100) : 0;
  const selColor = selPct > 40 ? '#2d5a3d' : selPct > 15 ? '#c87f0a' : '#c0392b';

  const handleNavigate = () => {
    if (!sel) return;
    if (onRunAlgoForParking) onRunAlgoForParking(sel);
    if (onNavigateToParking) onNavigateToParking(sel);
    onClose();
  };

  const handleBookConfirm = (booking) => {
    setShowBooking(false);
    setConfirmedBooking(booking);
    // تقليل مكان واحد من المتاح
    setLiveAvail(prev => ({
      ...prev,
      [sel.id]: Math.max(0, (prev[sel.id] ?? sel.available) - 1)
    }));
  };

  return (
    <>
      <div className={styles.overlay} onClick={e => e.target === e.currentTarget && onClose()}>
        <div className={styles.panel}>
          <div className={styles.header}>
            <div className={styles.title}>🅿 مواقف السيارات الذكية</div>
            <div className={styles.liveBadge}>📡 مباشر</div>
            <button className={styles.closeBtn} onClick={onClose}>✕</button>
          </div>

          <div className={styles.body}>
            {/* List */}
            <div className={styles.listCol}>
              <div className={styles.listHint}>🔄 يتجدد تلقائياً — مرتب حسب الأكثر توافراً</div>
              {sorted.map(p => (
                <ParkingCard
                  key={p.id} p={p}
                  selected={selected === p.id}
                  onSelect={setSelected}
                  liveAvail={liveAvail[p.id]}
                />
              ))}
            </div>

            {/* Detail */}
            <div className={styles.detailCol}>
              {sel ? (
                <>
                  <div className={styles.detailName}>{sel.name}</div>
                  <div className={styles.detailType}>{TYPE_LABEL[sel.type]}</div>
                  <div className={styles.detailAddress}>📍 {sel.address}</div>

                  <div className={styles.detailStats}>
                    <div className={styles.ds}>
                      <span className={styles.dsVal} style={{ color: selColor }}>{selAvail}</span>
                      <span className={styles.dsLbl}>مكان متاح</span>
                    </div>
                    <div className={styles.ds}>
                      <span className={styles.dsVal}>{sel.total}</span>
                      <span className={styles.dsLbl}>إجمالي</span>
                    </div>
                    <div className={styles.ds}>
                      <span className={styles.dsVal}>{sel.distance} كم</span>
                      <span className={styles.dsLbl}>البعد</span>
                    </div>
                    <div className={styles.ds}>
                      <span className={styles.dsVal}>{sel.price} ج</span>
                      <span className={styles.dsLbl}>الساعة</span>
                    </div>
                  </div>

                  {/* Occupancy gauge */}
                  <div className={styles.occupancySection}>
                    <div className={styles.occLabel}>نسبة الإشغال</div>
                    <div className={styles.occBarBig}>
                      <div className={styles.occFill} style={{ width: `${100 - selPct}%`, background: selColor }} />
                    </div>
                    <div className={styles.occPct} style={{ color: selColor }}>{selPct}% متاح</div>
                  </div>

                  {/* Features */}
                  <div className={styles.featuresSection}>
                    {sel.features.map((f, i) => (
                      <span key={i} className={styles.feature}>{f}</span>
                    ))}
                  </div>

                  {/* Map preview with algo info */}
                  <div className={styles.algoInfo}>
                    <span className={styles.algoIcon}>🧠</span>
                    <span>سيستخدم خوارزمية <strong>A*</strong> لإيجاد أسرع طريق إليك</span>
                  </div>

                  {/* Action buttons — FUNCTIONAL */}
                  <div className={styles.actionBtns}>
                    <button
                      className={styles.navBtn}
                      onClick={handleNavigate}
                      title="يفتح الخريطة ويشغل خوارزمية A* لإيجاد أسرع طريق"
                    >
                      🗺 اتجه إلى الموقف
                    </button>
                    <button
                      className={styles.reserveBtn}
                      onClick={() => setShowBooking(true)}
                      disabled={selAvail === 0}
                    >
                      {selAvail === 0 ? '⛔ الموقف ممتلئ' : '📋 احجز مكان الآن'}
                    </button>
                  </div>
                </>
              ) : (
                <div className={styles.empty}>
                  <div className={styles.emptyIcon}>🅿</div>
                  <div className={styles.emptyText}>اختر موقفاً لعرض التفاصيل</div>
                  <div className={styles.emptyHint}>يمكنك الاتجاه للموقف أو حجز مكان بضغطة واحدة</div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {showBooking && sel && (
        <BookingModal
          parking={sel}
          onConfirm={handleBookConfirm}
          onCancel={() => setShowBooking(false)}
        />
      )}

      {confirmedBooking && (
        <ConfirmationModal
          booking={confirmedBooking}
          onClose={() => setConfirmedBooking(null)}
        />
      )}
    </>
  );
}
