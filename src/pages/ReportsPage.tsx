import styles from '@/pages/ReportsPage.module.css';
import clsx from 'clsx';
import { FileText, Download, Eye, Calendar } from 'lucide-react';

type Report = {
  id: string;
  name: string;
  type: string;
  size: string;
  date: string;
  status: 'ready' | 'processing' | 'scheduled';
};

const reports: Report[] = [
  { id: 'R001', name: 'Monthly Revenue Report', type: 'PDF', size: '2.4 MB', date: '2024-01-15', status: 'ready' },
  { id: 'R002', name: 'User Growth Analysis', type: 'XLSX', size: '1.1 MB', date: '2024-01-14', status: 'ready' },
  { id: 'R003', name: 'Q4 Performance Summary', type: 'PDF', size: '5.8 MB', date: '2024-01-10', status: 'ready' },
  { id: 'R004', name: 'Traffic Sources Deep Dive', type: 'CSV', size: '840 KB', date: '2024-01-08', status: 'ready' },
  { id: 'R005', name: 'Annual Audit Report', type: 'PDF', size: 'Pending', date: '2024-01-20', status: 'processing' },
  { id: 'R006', name: 'Churn Rate Forecast', type: 'XLSX', size: 'Scheduled', date: '2024-01-22', status: 'scheduled' },
];

const summaryItems = [
  { label: 'Reports Generated', value: '142', sub: 'This month' },
  { label: 'Total Downloads', value: '3,812', sub: 'All time' },
  { label: 'Scheduled', value: '4', sub: 'Upcoming' },
  { label: 'Data Processed', value: '1.2 TB', sub: 'This quarter' },
];

export default function ReportsPage() {
  return (
    <div className={styles.page}>
      <div className={styles.summaryGrid}>
        {summaryItems.map((item) => (
          <div key={item.label} className={styles.summaryCard}>
            <p className={styles.summaryValue}>{item.value}</p>
            <p className={styles.summaryLabel}>{item.label}</p>
            <p className={styles.summarySub}>{item.sub}</p>
          </div>
        ))}
      </div>

      <div className={styles.card}>
        <div className={styles.cardHeader}>
          <div className={styles.cardTitleWrap}>
            <FileText size={18} className={styles.cardIcon} />
            <h2 className={styles.cardTitle}>All Reports</h2>
          </div>
          <button className={styles.generateBtn}>
            <Calendar size={14} /> Schedule New
          </button>
        </div>

        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Report Name</th>
                <th>Type</th>
                <th>Size</th>
                <th>Date</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {reports.map((r) => (
                <tr key={r.id} className={styles.tr}>
                  <td>
                    <div className={styles.reportName}>
                      <FileText size={14} className={styles.fileIcon} />
                      <span>{r.name}</span>
                    </div>
                  </td>
                  <td><span className={styles.typeTag}>{r.type}</span></td>
                  <td className={styles.muted}>{r.size}</td>
                  <td className={styles.muted}>{r.date}</td>
                  <td>
                    <span className={clsx(styles.statusBadge, styles[`status_${r.status}`])}>
                      {r.status}
                    </span>
                  </td>
                  <td>
                    <div className={styles.actions}>
                      <button className={styles.actionBtn} title="View">
                        <Eye size={14} />
                      </button>
                      <button className={styles.actionBtn} title="Download" disabled={r.status !== 'ready'}>
                        <Download size={14} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
