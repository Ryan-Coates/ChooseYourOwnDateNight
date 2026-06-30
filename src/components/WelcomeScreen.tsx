import styles from './WelcomeScreen.module.css';

interface Props {
  onStart: () => void;
}

export function WelcomeScreen({ onStart }: Props) {
  return (
    <div className={styles.wrapper}>
      <div className={styles.hearts} aria-hidden="true">
        <span>💕</span>
        <span>🌙</span>
        <span>✨</span>
      </div>
      <h1 className={styles.title}>Choose Your Own<br />Date Night</h1>
      <p className={styles.tagline}>
        A choose-your-own-adventure for the two of you.<br />
        Answer a few questions, follow the path, and discover tonight's perfect plan.
      </p>
      <button className={styles.cta} onClick={onStart}>
        Start Planning ✨
      </button>
      <p className={styles.hint}>Takes about 2 minutes</p>
    </div>
  );
}
