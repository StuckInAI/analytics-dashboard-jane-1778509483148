import { useState } from 'react';
import styles from '@/pages/SettingsPage.module.css';
import { User, Bell, Shield, Palette, Globe } from 'lucide-react';
import clsx from 'clsx';

type SettingsTab = 'profile' | 'notifications' | 'security' | 'appearance' | 'integrations';

const tabs: { id: SettingsTab; label: string; icon: React.ReactNode }[] = [
  { id: 'profile', label: 'Profile', icon: <User size={16} /> },
  { id: 'notifications', label: 'Notifications', icon: <Bell size={16} /> },
  { id: 'security', label: 'Security', icon: <Shield size={16} /> },
  { id: 'appearance', label: 'Appearance', icon: <Palette size={16} /> },
  { id: 'integrations', label: 'Integrations', icon: <Globe size={16} /> },
];

function Toggle({ checked, onChange }: { checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <button
      className={clsx(styles.toggle, checked && styles.toggleOn)}
      onClick={() => onChange(!checked)}
      role="switch"
      aria-checked={checked}
    >
      <span className={styles.toggleThumb} />
    </button>
  );
}

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState<SettingsTab>('profile');
  const [emailNotif, setEmailNotif] = useState(true);
  const [pushNotif, setPushNotif] = useState(false);
  const [weeklyDigest, setWeeklyDigest] = useState(true);
  const [twoFactor, setTwoFactor] = useState(false);

  return (
    <div className={styles.page}>
      <div className={styles.sidebar}>
        {tabs.map((tab) => (
          <button
            key={tab.id}
            className={clsx(styles.tabBtn, activeTab === tab.id && styles.tabBtnActive)}
            onClick={() => setActiveTab(tab.id)}
          >
            <span className={styles.tabIcon}>{tab.icon}</span>
            {tab.label}
          </button>
        ))}
      </div>

      <div className={styles.content}>
        {activeTab === 'profile' && (
          <div className={styles.section}>
            <h2 className={styles.sectionTitle}>Profile Settings</h2>
            <p className={styles.sectionSub}>Update your personal information</p>

            <div className={styles.avatarRow}>
              <div className={styles.bigAvatar}>JD</div>
              <div>
                <p className={styles.avatarName}>John Doe</p>
                <p className={styles.avatarRole}>Administrator</p>
                <button className={styles.changeAvatarBtn}>Change Photo</button>
              </div>
            </div>

            <div className={styles.formGrid}>
              <div className={styles.formGroup}>
                <label className={styles.label}>First Name</label>
                <input className={styles.input} defaultValue="John" />
              </div>
              <div className={styles.formGroup}>
                <label className={styles.label}>Last Name</label>
                <input className={styles.input} defaultValue="Doe" />
              </div>
              <div className={clsx(styles.formGroup, styles.formGroupFull)}>
                <label className={styles.label}>Email Address</label>
                <input className={styles.input} defaultValue="john.doe@example.com" type="email" />
              </div>
              <div className={clsx(styles.formGroup, styles.formGroupFull)}>
                <label className={styles.label}>Bio</label>
                <textarea className={styles.textarea} rows={3} defaultValue="Dashboard administrator with full access." />
              </div>
            </div>

            <div className={styles.formActions}>
              <button className={styles.cancelBtn}>Cancel</button>
              <button className={styles.saveBtn}>Save Changes</button>
            </div>
          </div>
        )}

        {activeTab === 'notifications' && (
          <div className={styles.section}>
            <h2 className={styles.sectionTitle}>Notification Preferences</h2>
            <p className={styles.sectionSub}>Control how you receive alerts</p>

            <div className={styles.toggleList}>
              <div className={styles.toggleRow}>
                <div>
                  <p className={styles.toggleLabel}>Email Notifications</p>
                  <p className={styles.toggleSub}>Receive updates via email</p>
                </div>
                <Toggle checked={emailNotif} onChange={setEmailNotif} />
              </div>
              <div className={styles.toggleRow}>
                <div>
                  <p className={styles.toggleLabel}>Push Notifications</p>
                  <p className={styles.toggleSub}>Browser push alerts</p>
                </div>
                <Toggle checked={pushNotif} onChange={setPushNotif} />
              </div>
              <div className={styles.toggleRow}>
                <div>
                  <p className={styles.toggleLabel}>Weekly Digest</p>
                  <p className={styles.toggleSub}>Summary email every Monday</p>
                </div>
                <Toggle checked={weeklyDigest} onChange={setWeeklyDigest} />
              </div>
            </div>
          </div>
        )}

        {activeTab === 'security' && (
          <div className={styles.section}>
            <h2 className={styles.sectionTitle}>Security</h2>
            <p className={styles.sectionSub}>Manage your account security</p>

            <div className={styles.toggleList}>
              <div className={styles.toggleRow}>
                <div>
                  <p className={styles.toggleLabel}>Two-Factor Authentication</p>
                  <p className={styles.toggleSub}>Add an extra layer of security</p>
                </div>
                <Toggle checked={twoFactor} onChange={setTwoFactor} />
              </div>
            </div>

            <div className={styles.formGrid} style={{ marginTop: 'var(--space-6)' }}>
              <div className={clsx(styles.formGroup, styles.formGroupFull)}>
                <label className={styles.label}>Current Password</label>
                <input className={styles.input} type="password" placeholder="••••••••" />
              </div>
              <div className={styles.formGroup}>
                <label className={styles.label}>New Password</label>
                <input className={styles.input} type="password" placeholder="••••••••" />
              </div>
              <div className={styles.formGroup}>
                <label className={styles.label}>Confirm Password</label>
                <input className={styles.input} type="password" placeholder="••••••••" />
              </div>
            </div>

            <div className={styles.formActions}>
              <button className={styles.saveBtn}>Update Password</button>
            </div>
          </div>
        )}

        {activeTab === 'appearance' && (
          <div className={styles.section}>
            <h2 className={styles.sectionTitle}>Appearance</h2>
            <p className={styles.sectionSub}>Customize the look and feel</p>
            <div className={styles.themeGrid}>
              {['Dark', 'Light', 'System'].map((theme) => (
                <button
                  key={theme}
                  className={clsx(styles.themeOption, theme === 'Dark' && styles.themeOptionActive)}
                >
                  <div className={styles.themePreview} data-theme={theme.toLowerCase()} />
                  <span>{theme}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'integrations' && (
          <div className={styles.section}>
            <h2 className={styles.sectionTitle}>Integrations</h2>
            <p className={styles.sectionSub}>Connect third-party services</p>
            <div className={styles.integrationList}>
              {[
                { name: 'Slack', desc: 'Get alerts in your Slack workspace', connected: true },
                { name: 'GitHub', desc: 'Sync repository activity', connected: false },
                { name: 'Zapier', desc: 'Automate workflows', connected: false },
                { name: 'Stripe', desc: 'Payment processing & analytics', connected: true },
              ].map((intg) => (
                <div key={intg.name} className={styles.integrationRow}>
                  <div className={styles.integrationIcon}>{intg.name[0]}</div>
                  <div className={styles.integrationInfo}>
                    <p className={styles.integrationName}>{intg.name}</p>
                    <p className={styles.integrationDesc}>{intg.desc}</p>
                  </div>
                  <button
                    className={clsx(
                      styles.connectBtn,
                      intg.connected ? styles.connectBtnActive : ''
                    )}
                  >
                    {intg.connected ? 'Connected' : 'Connect'}
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
