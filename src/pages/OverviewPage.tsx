import { statCards, revenueData, trafficData, transactions, users } from '@/data/mockData';
import StatCard from '@/components/ui/StatCard';
import BarChart from '@/components/ui/BarChart';
import DonutChart from '@/components/ui/DonutChart';
import LineChart from '@/components/ui/LineChart';
import styles from '@/pages/OverviewPage.module.css';
import { ArrowUpRight, Clock } from 'lucide-react';
import clsx from 'clsx';

export default function OverviewPage() {
  return (
    <div className={styles.page}>
      {/* Stat Cards */}
      <div className={styles.statsGrid}>
        {statCards.map((card) => (
          <StatCard key={card.id} card={card} />
        ))}
      </div>

      {/* Charts Row */}
      <div className={styles.chartsRow}>
        {/* Revenue Chart */}
        <div className={styles.card}>
          <div className={styles.cardHeader}>
            <div>
              <h2 className={styles.cardTitle}>Revenue Overview</h2>
              <p className={styles.cardSub}>Monthly revenue for 2024</p>
            </div>
            <div className={styles.legend}>
              <span className={styles.legendItem}>
                <span className={styles.dotPrimary} /> This Year
              </span>
              <span className={styles.legendItem}>
                <span className={styles.dotSecondary} /> Last Year
              </span>
            </div>
          </div>
          <LineChart data={revenueData} height={180} showSecondary />
        </div>

        {/* Traffic Donut */}
        <div className={clsx(styles.card, styles.cardNarrow)}>
          <div className={styles.cardHeader}>
            <div>
              <h2 className={styles.cardTitle}>Traffic Sources</h2>
              <p className={styles.cardSub}>Channel breakdown</p>
            </div>
          </div>
          <DonutChart data={trafficData} size={150} />
        </div>
      </div>

      {/* Bottom Row */}
      <div className={styles.bottomRow}>
        {/* Recent Transactions */}
        <div className={clsx(styles.card, styles.cardWide)}>
          <div className={styles.cardHeader}>
            <div>
              <h2 className={styles.cardTitle}>Recent Transactions</h2>
              <p className={styles.cardSub}>Last 6 transactions</p>
            </div>
            <button className={styles.viewAll}>View All <ArrowUpRight size={13} /></button>
          </div>
          <div className={styles.txList}>
            {transactions.map((tx) => (
              <div key={tx.id} className={styles.txRow}>
                <div className={styles.txLeft}>
                  <div className={clsx(
                    styles.txDot,
                    tx.type === 'credit' ? styles.txDotCredit : styles.txDotDebit
                  )} />
                  <div>
                    <p className={styles.txDesc}>{tx.description}</p>
                    <p className={styles.txMeta}>{tx.id} · {tx.category}</p>
                  </div>
                </div>
                <div className={styles.txRight}>
                  <span className={clsx(
                    styles.txAmount,
                    tx.type === 'credit' ? styles.txCredit : styles.txDebit
                  )}>
                    {tx.type === 'credit' ? '+' : '-'}${tx.amount}
                  </span>
                  <span className={clsx(
                    styles.txStatus,
                    styles[`status_${tx.status}`]
                  )}>
                    {tx.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Weekly Activity */}
        <div className={styles.card}>
          <div className={styles.cardHeader}>
            <div>
              <h2 className={styles.cardTitle}>Weekly Activity</h2>
              <p className={styles.cardSub}>Sessions this week</p>
            </div>
          </div>
          <BarChart data={[]} height={160} />
          {/* Recent Users */}
          <div className={styles.miniUserList}>
            {users.slice(0, 4).map((user) => (
              <div key={user.id} className={styles.miniUser}>
                <div className={styles.miniAvatar}>{user.avatar}</div>
                <div className={styles.miniUserInfo}>
                  <p className={styles.miniUserName}>{user.name}</p>
                  <p className={styles.miniUserRole}>{user.role}</p>
                </div>
                <div className={clsx(styles.statusDot, styles[`dot_${user.status}`])} />
              </div>
            ))}
          </div>
          <div className={styles.onlineInfo}>
            <Clock size={12} />
            <span>Updated just now</span>
          </div>
        </div>
      </div>
    </div>
  );
}
