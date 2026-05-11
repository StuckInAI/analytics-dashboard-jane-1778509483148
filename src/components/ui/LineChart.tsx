import { ChartDataPoint } from '@/types';
import styles from '@/components/ui/LineChart.module.css';

type LineChartProps = {
  data: ChartDataPoint[];
  height?: number;
  showSecondary?: boolean;
};

export default function LineChart({ data, height = 180, showSecondary = true }: LineChartProps) {
  const maxValue = Math.max(...data.map((d) => Math.max(d.value, d.secondary ?? 0)));
  const minValue = 0;
  const range = maxValue - minValue;
  const W = 500;
  const H = height;
  const pad = { top: 10, right: 10, bottom: 30, left: 10 };
  const innerW = W - pad.left - pad.right;
  const innerH = H - pad.top - pad.bottom;

  const getX = (i: number) => pad.left + (i / (data.length - 1)) * innerW;
  const getY = (val: number) => pad.top + (1 - (val - minValue) / range) * innerH;

  const buildPath = (values: number[]) =>
    values
      .map((v, i) => `${i === 0 ? 'M' : 'L'} ${getX(i)} ${getY(v)}`)
      .join(' ');

  const buildArea = (values: number[]) => {
    const linePath = buildPath(values);
    return `${linePath} L ${getX(values.length - 1)} ${H - pad.bottom} L ${getX(0)} ${H - pad.bottom} Z`;
  };

  const primaryValues = data.map((d) => d.value);
  const secondaryValues = data.map((d) => d.secondary ?? 0);

  return (
    <div className={styles.wrap}>
      <svg width="100%" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" className={styles.svg}>
        <defs>
          <linearGradient id="primaryGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--color-primary)" stopOpacity="0.3" />
            <stop offset="100%" stopColor="var(--color-primary)" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="secondaryGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--color-info)" stopOpacity="0.15" />
            <stop offset="100%" stopColor="var(--color-info)" stopOpacity="0" />
          </linearGradient>
        </defs>

        {showSecondary && (
          <>
            <path d={buildArea(secondaryValues)} fill="url(#secondaryGrad)" />
            <path d={buildPath(secondaryValues)} fill="none" stroke="var(--color-info)" strokeWidth="1.5" strokeDasharray="4 3" opacity="0.6" />
          </>
        )}

        <path d={buildArea(primaryValues)} fill="url(#primaryGrad)" />
        <path d={buildPath(primaryValues)} fill="none" stroke="var(--color-primary-light)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />

        {data.map((point, i) => (
          <g key={point.label}>
            <circle cx={getX(i)} cy={getY(point.value)} r={3} fill="var(--color-primary-light)" />
            <text
              x={getX(i)}
              y={H - pad.bottom + 16}
              textAnchor="middle"
              fill="var(--color-text-muted)"
              fontSize="10"
            >
              {point.label}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
}
