import styles from './ProgressBar.module.css';

interface Props {
  current: number;
  total: number;
  label?: string;
}

export function ProgressBar({ current, total, label }: Props) {
  const pct = Math.round((current / total) * 100);
  return (
    <div className={styles.wrapper} role="progressbar" aria-valuenow={current} aria-valuemax={total}>
      {label && <span className={styles.label}>{label}</span>}
      <div className={styles.track}>
        <div className={styles.fill} style={{ width: `${pct}%` }} />
      </div>
      <span className={styles.counter}>{current} / {total}</span>
    </div>
  );
}
