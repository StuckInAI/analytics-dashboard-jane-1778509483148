import { ChartDataPoint } from '@/types';
import styles from '@/components/ui/DonutChart.module.css';

type DonutChartProps = {
  data: ChartDataPoint[];
  size?: number;
};

const COLORS = [
  'var(--color-primary)',
  'var(--color-success)',
  'var(--color-warning)',
  'var(--color-info)',
  'var(--color-danger)',
];

export default function DonutChart({ data, size = 140 }: DonutChartProps) {
  const total = data.reduce((sum, d) => sum + d.value, 0);
  const radius = 50;
  const circumference = 2 * Math.PI * radius;
  const center = 60;
  const strokeWidth = 14;

  let offset = 0;
  const segments = data.map((point, i) => {
    const pct = point.value / total;
    const dashLen = pct * circumference;
    const dashGap = circumference - dashLen;
    const rotation = offset * 360 - 90;
    offset += pct;
    return { point, dashLen, dashGap, rotation, color: COLORS[i % COLORS.length] };
  });

  return (
    <div className={styles.wrap}>
      <svg width={size} height={size} viewBox={`0 0 ${center * 2} ${center * 2}`}>
        {segments.map((seg) => (
          <circle
            key={seg.point.label}
            cx={center}
            cy={center}
            r={radius}
            fill="none"
            stroke={seg.color}
            strokeWidth={strokeWidth}
            strokeDasharray={`${seg.dashLen} ${seg.dashGap}`}
            strokeDashoffset={0}
            transform={`rotate(${seg.rotation}, ${center}, ${center})`}
            strokeLinecap="round"
          />
        ))}
        <circle cx={center} cy={center} r={radius - strokeWidth / 2 - 4} fill="var(--color-bg-card)" />
        <text x={center} y={center - 5} textAnchor="middle" fill="var(--color-text-primary)" fontSize="12" fontWeight="700">
          {total}%
        </text>
        <text x={center} y={center + 10} textAnchor="middle" fill="var(--color-text-muted)" fontSize="8">
          Total
        </text>
      </svg>
      <div className={styles.legend}>
        {data.map((point, i) => (
          <div key={point.label} className={styles.legendItem}>
            <span className={styles.dot} style={{ background: COLORS[i % COLORS.length] }} />
            <span className={styles.legendLabel}>{point.label}</span>
            <span className={styles.legendValue}>{point.value}%</span>
          </div>
        ))}
      </div>
    </div>
  );
}
