import { TrendingUp, TrendingDown, DollarSign, Users, ShoppingCart, BarChart2 } from 'lucide-react';
import { StatCard as StatCardType } from '@/types';
import styles from '@/components/ui/StatCard.module.css';
import clsx from 'clsx';

type StatCardProps = {
  card: StatCardType;
};

function getIcon(icon: string, size: number = 20) {
  switch (icon) {
    case 'dollar': return <DollarSign size={size} />;
    case 'users': return <Users size={size} />;
    case 'shopping': return <ShoppingCart size={size} />;
    case 'chart': return <BarChart2 size={size} />;
    default: return <BarChart2 size={size} />;
  }
}

export default function StatCard({ card }: StatCardProps) {
  const isPositive = card.change >= 0;
  return (
    <div className={clsx(styles.card, styles[card.color])}>
      <div className={styles.top}>
        <div className={styles.iconWrap}>
          {getIcon(card.icon)}
        </div>
        <div className={clsx(styles.badge, isPositive ? styles.badgeUp : styles.badgeDown)}>
          {isPositive ? <TrendingUp size={11} /> : <TrendingDown size={11} />}
          {Math.abs(card.change)}%
        </div>
      </div>
      <div className={styles.body}>
        <p className={styles.title}>{card.title}</p>
        <p className={styles.value}>{card.value}</p>
        <p className={styles.sub}>{card.changeLabel}</p>
      </div>
    </div>
  );
}
