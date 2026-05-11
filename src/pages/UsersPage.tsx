import { useState } from 'react';
import { users } from '@/data/mockData';
import { User } from '@/types';
import styles from '@/pages/UsersPage.module.css';
import clsx from 'clsx';
import { Search, UserPlus, MoreVertical } from 'lucide-react';

type FilterStatus = 'all' | 'active' | 'inactive' | 'pending';

export default function UsersPage() {
  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState<FilterStatus>('all');

  const filtered = users.filter((u: User) => {
    const matchSearch =
      u.name.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase());
    const matchStatus = filterStatus === 'all' || u.status === filterStatus;
    return matchSearch && matchStatus;
  });

  return (
    <div className={styles.page}>
      <div className={styles.toolbar}>
        <div className={styles.searchBox}>
          <Search size={15} className={styles.searchIcon} />
          <input
            className={styles.searchInput}
            type="text"
            placeholder="Search users..."
            value={search}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSearch(e.target.value)}
          />
        </div>
        <div className={styles.filters}>
          {(['all', 'active', 'inactive', 'pending'] as FilterStatus[]).map((s) => (
            <button
              key={s}
              className={clsx(styles.filterBtn, filterStatus === s && styles.filterBtnActive)}
              onClick={() => setFilterStatus(s)}
            >
              {s.charAt(0).toUpperCase() + s.slice(1)}
            </button>
          ))}
        </div>
        <button className={styles.addBtn}>
          <UserPlus size={15} /> Add User
        </button>
      </div>

      <div className={styles.tableWrap}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>User</th>
              <th>Role</th>
              <th>Status</th>
              <th>Joined</th>
              <th>Last Active</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((user) => (
              <tr key={user.id} className={styles.tr}>
                <td>
                  <div className={styles.userCell}>
                    <div className={styles.avatar}>{user.avatar}</div>
                    <div>
                      <p className={styles.userName}>{user.name}</p>
                      <p className={styles.userEmail}>{user.email}</p>
                    </div>
                  </div>
                </td>
                <td>
                  <span className={styles.role}>{user.role}</span>
                </td>
                <td>
                  <span className={clsx(styles.status, styles[`status_${user.status}`])}>
                    {user.status}
                  </span>
                </td>
                <td className={styles.dateCell}>{user.joinedAt}</td>
                <td className={styles.dateCell}>{user.lastActive}</td>
                <td>
                  <button className={styles.menuBtn}>
                    <MoreVertical size={15} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filtered.length === 0 && (
          <div className={styles.empty}>No users found.</div>
        )}
      </div>
    </div>
  );
}
