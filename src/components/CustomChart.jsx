import React, { useState } from 'react';

// Color map for categories
const CATEGORY_COLORS = {
  Music: '#8b5cf6',   // Purple
  Tech: '#06b6d4',    // Cyan
  Art: '#ec4899',     // Pink
  Food: '#10b981',    // Emerald
  Business: '#eab308' // Amber
};

export const CustomChart = ({ type, data }) => {
  const [hoveredIndex, setHoveredIndex] = useState(null);

  if (type === 'line') {
    // Process transactions to get revenue by date
    // Sort transactions by timestamp (ascending)
    const sortedTxs = [...data].sort((a, b) => new Date(a.timestamp) - new Date(b.timestamp));
    
    // Group and aggregate by date
    const dailyData = {};
    sortedTxs.forEach(tx => {
      const dateStr = new Date(tx.timestamp).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
      dailyData[dateStr] = (dailyData[dateStr] || 0) + tx.amountPaid;
    });

    const dates = Object.keys(dailyData);
    const revenues = Object.values(dailyData);

    if (dates.length === 0) {
      return (
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', color: '#71717a' }}>
          No transaction history available.
        </div>
      );
    }

    const padding = 40;
    const width = 500;
    const height = 200;
    const chartWidth = width - padding * 2;
    const chartHeight = height - padding * 2;

    const maxRevenue = Math.max(...revenues, 100) * 1.1; // 10% headroom

    // Calculate point coordinates
    const points = dates.map((date, idx) => {
      const x = padding + (idx / Math.max(dates.length - 1, 1)) * chartWidth;
      const y = height - padding - (dailyData[date] / maxRevenue) * chartHeight;
      return { x, y, date, revenue: dailyData[date] };
    });

    // Construct path string
    let pathD = '';
    if (points.length > 0) {
      pathD = `M ${points[0].x} ${points[0].y}`;
      for (let i = 1; i < points.length; i++) {
        pathD += ` L ${points[i].x} ${points[i].y}`;
      }
    }

    // Construct area path (closes the shape at the bottom for gradient fill)
    let areaD = '';
    if (points.length > 0) {
      areaD = `${pathD} L ${points[points.length - 1].x} ${height - padding} L ${points[0].x} ${height - padding} Z`;
    }

    return (
      <div className="chart-container-inner" style={{ position: 'relative' }}>
        <svg viewBox={`0 0 ${width} ${height}`} width="100%" height="100%">
          <defs>
            <linearGradient id="lineGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0.0" />
            </linearGradient>
          </defs>

          {/* Grid lines */}
          {[0, 0.25, 0.5, 0.75, 1].map((ratio, i) => {
            const y = padding + ratio * chartHeight;
            const value = Math.round(maxRevenue * (1 - ratio));
            return (
              <g key={i}>
                <line
                  x1={padding}
                  y1={y}
                  x2={width - padding}
                  y2={y}
                  stroke="rgba(255, 255, 255, 0.05)"
                  strokeWidth="1"
                />
                <text
                  x={padding - 8}
                  y={y + 4}
                  fill="#71717a"
                  fontSize="9"
                  textAnchor="end"
                >
                  ${value}
                </text>
              </g>
            );
          })}

          {/* Area under the line */}
          {areaD && <path d={areaD} fill="url(#lineGrad)" />}

          {/* Main Line */}
          {pathD && (
            <path
              d={pathD}
              fill="none"
              stroke="#8b5cf6"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          )}

          {/* Points */}
          {points.map((pt, idx) => (
            <g key={idx}>
              <circle
                cx={pt.x}
                cy={pt.y}
                r={hoveredIndex === idx ? 6 : 4}
                fill={hoveredIndex === idx ? '#ec4899' : '#8b5cf6'}
                stroke="#09090b"
                strokeWidth="2"
                onMouseEnter={() => setHoveredIndex(idx)}
                onMouseLeave={() => setHoveredIndex(null)}
                style={{ cursor: 'pointer', transition: 'r 0.2s' }}
              />
              {/* Date labels */}
              {idx % Math.max(1, Math.round(points.length / 5)) === 0 && (
                <text
                  x={pt.x}
                  y={height - padding + 18}
                  fill="#71717a"
                  fontSize="9"
                  textAnchor="middle"
                >
                  {pt.date}
                </text>
              )}
            </g>
          ))}
        </svg>

        {/* Hover Tooltip HTML */}
        {hoveredIndex !== null && points[hoveredIndex] && (
          <div
            style={{
              position: 'absolute',
              top: `${points[hoveredIndex].y - 45}px`,
              left: `${points[hoveredIndex].x}px`,
              transform: 'translateX(-50%)',
              background: '#18181b',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              padding: '6px 10px',
              borderRadius: '4px',
              pointerEvents: 'none',
              fontSize: '11px',
              boxShadow: '0 4px 10px rgba(0,0,0,0.5)',
              zIndex: 10,
              whiteSpace: 'nowrap'
            }}
          >
            <span style={{ color: '#a1a1aa' }}>{points[hoveredIndex].date}:</span>{' '}
            <strong style={{ color: '#f4f4f5' }}>${points[hoveredIndex].revenue}</strong>
          </div>
        )}
      </div>
    );
  }

  if (type === 'donut') {
    // Aggregate revenue by category
    const categoryData = {};
    data.forEach(tx => {
      // Find event category
      // Since transactions log titles, we should aggregate based on the transactions.
      // But let's retrieve the category from the event or fallback to mock category mapping
      let category = 'Music'; // Fallback
      if (tx.eventId === 'evt-2') category = 'Tech';
      if (tx.eventId === 'evt-3') category = 'Art';
      if (tx.eventId === 'evt-4') category = 'Food';
      if (tx.eventId === 'evt-5') category = 'Business';

      categoryData[category] = (categoryData[category] || 0) + tx.amountPaid;
    });

    const categories = Object.keys(categoryData);
    const values = Object.values(categoryData);
    const totalVal = values.reduce((sum, v) => sum + v, 0);

    if (totalVal === 0) {
      return (
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', color: '#71717a' }}>
          No category sales data.
        </div>
      );
    }

    const size = 180;
    const center = size / 2;
    const strokeWidth = 22;
    const radius = center - strokeWidth;
    const circumference = 2 * Math.PI * radius;

    let currentOffset = 0;
    const segments = categories.map((cat, idx) => {
      const percentage = (categoryData[cat] / totalVal) * 100;
      const strokeDasharray = `${(percentage / 100) * circumference} ${circumference}`;
      const strokeDashoffset = -currentOffset;
      currentOffset += (percentage / 100) * circumference;

      return {
        category: cat,
        value: categoryData[cat],
        percentage,
        strokeDasharray,
        strokeDashoffset,
        color: CATEGORY_COLORS[cat] || '#8b5cf6'
      };
    });

    return (
      <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', height: '100%', flexWrap: 'wrap' }}>
        <div style={{ position: 'relative', width: `${size}px`, height: `${size}px`, flexShrink: 0 }}>
          <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
            {segments.map((seg, idx) => (
              <circle
                key={idx}
                cx={center}
                cy={center}
                r={radius}
                fill="transparent"
                stroke={seg.color}
                strokeWidth={strokeWidth}
                strokeDasharray={seg.strokeDasharray}
                strokeDashoffset={seg.strokeDashoffset}
                transform={`rotate(-90 ${center} ${center})`}
                onMouseEnter={() => setHoveredIndex(idx)}
                onMouseLeave={() => setHoveredIndex(null)}
                style={{
                  cursor: 'pointer',
                  transition: 'stroke-width 0.2s',
                  strokeWidth: hoveredIndex === idx ? strokeWidth + 4 : strokeWidth
                }}
              />
            ))}
            {/* Center hole text */}
            <circle cx={center} cy={center} r={radius - strokeWidth / 2} fill="#09090b" />
            <text
              x={center}
              y={center - 4}
              textAnchor="middle"
              fill="#71717a"
              fontSize="10"
              fontWeight="600"
            >
              TOTAL REVENUE
            </text>
            <text
              x={center}
              y={center + 14}
              textAnchor="middle"
              fill="#f4f4f5"
              fontSize="16"
              fontWeight="800"
              fontFamily="Outfit"
            >
              ${totalVal}
            </text>
          </svg>
        </div>

        {/* Legend Panel */}
        <div className="chart-legend">
          {segments.map((seg, idx) => (
            <div
              key={idx}
              className="legend-item"
              onMouseEnter={() => setHoveredIndex(idx)}
              onMouseLeave={() => setHoveredIndex(null)}
              style={{
                cursor: 'pointer',
                opacity: hoveredIndex !== null && hoveredIndex !== idx ? 0.5 : 1,
                transition: 'opacity 0.2s'
              }}
            >
              <div className="legend-color" style={{ backgroundColor: seg.color }} />
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                <span style={{ fontWeight: '600', color: '#f4f4f5' }}>{seg.category}</span>
                <span style={{ fontSize: '0.75rem', color: '#71717a' }}>
                  ${seg.value} ({Math.round(seg.percentage)}%)
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return null;
};
