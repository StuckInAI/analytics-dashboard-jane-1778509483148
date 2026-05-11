import { ChartDataPoint } from '@/types';
import styles from '@/components/ui/BarChart.module.css';

type BarChartProps = {
  data: ChartDataPoint[];
  height?: number;
  showSecondary?: boolean;
};

export default function BarChart({ data, height = 160, showSecondary = true }: BarChartProps) {
  const maxValue = Math.max(...data.map((d) => Math.max(d.value, d.secondary ?? 0)));

  return (
    <div className={styles.chart} style={{ height: `${height}px` }}>
      {data.map((point) => {
        const primaryH = (point.value / maxValue) * 100;
        const secondaryH = point.secondary ? (point.secondary / maxValue) * 100 : 0;
        return (
          <div key={point.label} className={styles.group}>
            <div className={styles.bars}>
              {showSecondary && point.secondary !== undefined && (
                <div
                  className={styles.barSecondary}
                  style={{ height: `${secondaryH}%` }}
                  title={`${point.label}: ${point.secondary}`}
                />
              )}
              <div
                className={styles.barPrimary}
                style={{ height: `${primaryH}%` }}
                title={`${point.label}: ${point.value}`}
              />
            </div>
            <span className={styles.label}>{point.label}</span>
          </div>
        );
      })}
    </div>
  );
}
