import React, { useState, useEffect, useCallback } from 'react';
import { TRAFFIC_SIGNALS } from '../../data/mockData';

const PHASE_COLORS  = { green: '#059669', yellow: '#c87f0a', red: '#c0392b' };
const PHASE_CYCLE   = ['green', 'yellow', 'red'];
const PHASE_DURATION = { green: 30, yellow: 5, red: 25 }; // ثوان

export default function SignalOverlay({ show }) {
  const [phases, setPhases] = useState(
    Object.fromEntries(TRAFFIC_SIGNALS.map(s => [s.id, s.phase]))
  );
  const [countdowns, setCountdowns] = useState(
    Object.fromEntries(TRAFFIC_SIGNALS.map(s => [s.id, PHASE_DURATION[s.phase] || 30]))
  );
  const [lastUpdate, setLastUpdate] = useState(null);
  const [pulseIds, setPulseIds] = useState(new Set());

  // دوّر الإشارة مع countdown
  useEffect(() => {
    if (!show) return;
    const interval = setInterval(() => {
      setCountdowns(prev => {
        const next = { ...prev };
        const toChange = [];
        TRAFFIC_SIGNALS.forEach(sig => {
          next[sig.id] = (next[sig.id] || 1) - 1;
          if (next[sig.id] <= 0) toChange.push(sig.id);
        });
        if (toChange.length > 0) {
          setPhases(p => {
            const np = { ...p };
            toChange.forEach(id => {
              const cur = PHASE_CYCLE.indexOf(np[id]);
              np[id] = PHASE_CYCLE[(cur + 1) % 3];
              next[id] = PHASE_DURATION[np[id]] || 30;
            });
            return np;
          });
          setPulseIds(new Set(toChange));
          setTimeout(() => setPulseIds(new Set()), 800);
        }
        return next;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [show]);

  if (!show) return null;

  return (
    <g>
      {TRAFFIC_SIGNALS.map(sig => {
        const phase = phases[sig.id];
        const color = PHASE_COLORS[phase];
        const isAdaptive = sig.status === 'adaptive';
        const isPulsing  = pulseIds.has(sig.id);
        const countdown  = countdowns[sig.id] || 0;

        return (
          <g key={sig.id}>
            {/* حلقة توهج عند تغيير الحالة */}
            {isPulsing && (
              <circle cx={sig.x} cy={sig.y} r="28" fill={color} opacity="0.25">
                <animate attributeName="r" from="10" to="32" dur="0.8s" fill="freeze" />
                <animate attributeName="opacity" from="0.4" to="0" dur="0.8s" fill="freeze" />
              </circle>
            )}
            {isAdaptive && (
              <circle cx={sig.x} cy={sig.y} r="22" fill={color} opacity="0.10" />
            )}
            {/* الجسم */}
            <rect x={sig.x - 10} y={sig.y - 24} width="20" height="44" rx="4"
              fill="#1a1a1a" stroke={isPulsing ? color : '#444'} strokeWidth={isPulsing ? 2 : 1} />
            {/* المصابيح */}
            <circle cx={sig.x} cy={sig.y - 16} r="5.5"
              fill={phase === 'red' ? '#c0392b' : '#3a0000'}
              opacity={phase === 'red' ? 1 : 0.4} />
            <circle cx={sig.x} cy={sig.y - 2} r="5.5"
              fill={phase === 'yellow' ? '#c87f0a' : '#2a1800'}
              opacity={phase === 'yellow' ? 1 : 0.4} />
            <circle cx={sig.x} cy={sig.y + 12} r="5.5"
              fill={phase === 'green' ? '#059669' : '#001a08'}
              opacity={phase === 'green' ? 1 : 0.4} />
            {/* العد التنازلي */}
            <rect x={sig.x - 8} y={sig.y + 19} width="16" height="9" rx="2" fill="#000" opacity="0.7" />
            <text x={sig.x} y={sig.y + 27} textAnchor="middle" fontSize="7"
              fill={color} fontWeight="900" fontFamily="monospace">
              {countdown}s
            </text>
            {/* شارة ذكي/ثابت */}
            <text x={sig.x} y={sig.y + 38} textAnchor="middle" fontSize="7"
              fill={isAdaptive ? '#2563eb' : '#888'} fontWeight="700" fontFamily="monospace">
              {isAdaptive ? 'ذكي' : 'ثابت'}
            </text>
          </g>
        );
      })}
    </g>
  );
}
