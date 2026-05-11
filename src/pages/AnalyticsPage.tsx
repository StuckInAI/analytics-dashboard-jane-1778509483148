import { revenueData, weeklyData, trafficData } from '@/data/mockData';
import LineChart from '@/components/ui/LineChart';
import BarChart from '@/components/ui/BarChart';
import DonutChart from '@/components/ui/DonutChart';
import styles from '@/pages/AnalyticsPage.module.css';

const metrics = [
  { label: 'Page Views', value: '2.4M', change: '+18.3%', up: true },
  { label: 'Avg Session', value: '4m 32s', change: '+6.1%', up: true },
  { label: 'Bounce Rate', value: '38.2%', change: '-4.7%', up: false },
  { label: 'Retention', value: '67.5%', change: '+9.2%', up: true },
];

export default function AnalyticsPage() {
  return (
    <div className={styles.page}>
      <div className={styles.metricsRow}>
        {metrics.map((m) => (
          <div key={m.label} className={styles.metricCard}>
            <p className={styles.metricLabel}>{m.label}</p>
            <p className={styles.metricValue}>{m.value}</p>
            <p className={m.up ? styles.metricUp : styles.metricDown}>{m.change}</p>
          </div>
        ))}
      </div>

      <div className={styles.card}>
        <div className={styles.cardHeader}>
          <h2 className={styles.cardTitle}>Revenue Trend</h2>
          <p className={styles.cardSub}>Year over year comparison</p>
        </div>
        <LineChart data={revenueData} height={220} showSecondary />
      </div>

      <div className={styles.grid2}>
        <div className={styles.card}>
          <div className={styles.cardHeader}>
            <h2 className={styles.cardTitle}>Weekly Sessions</h2>
            <p className={styles.cardSub}>This week vs last week</p>
          </div>
          <BarChart data={weeklyData} height={200} showSecondary />
        </div>

        <div className={styles.card}>
          <div className={styles.cardHeader}>
            <h2 className={styles.cardTitle}>Traffic Sources</h2>
            <p className={styles.cardSub}>Distribution by channel</p>
          </div>
          <DonutChart data={trafficData} size={160} />
        </div>
      </div>
    </div>
  );
}
