import type { DateResult } from '../types';
import styles from './ResultScreen.module.css';

interface Props {
  result: DateResult;
  onRestart: () => void;
}

function buildWhatsAppText(result: DateResult): string {
  const tips = result.tips.map((t) => `• ${t}`).join('\n');
  const text = `🌙 Our Date Night Plan: ${result.title} ${result.emoji}\n\n${result.description}\n\nTonight's tips:\n${tips}\n\nMade with Choose Your Own Date Night 💑`;
  return `https://wa.me/?text=${encodeURIComponent(text)}`;
}

export function ResultScreen({ result, onRestart }: Props) {
  return (
    <div className={styles.wrapper}>
      <div className={styles.card}>
        <div className={styles.emojiHero}>{result.emoji}</div>
        <h2 className={styles.title}>{result.title}</h2>
        <p className={styles.description}>{result.description}</p>

        <div className={styles.tips}>
          <h3 className={styles.tipsHeading}>✨ Tonight's tips</h3>
          <ul className={styles.tipsList}>
            {result.tips.map((tip, i) => (
              <li key={i} className={styles.tip}>{tip}</li>
            ))}
          </ul>
        </div>
      </div>

      <div className={styles.actions}>
        <a
          className={styles.whatsapp}
          href={buildWhatsAppText(result)}
          target="_blank"
          rel="noopener noreferrer"
        >
          Share on WhatsApp 💬
        </a>
        <button className={styles.restart} onClick={onRestart}>
          Start Over 🔄
        </button>
      </div>
    </div>
  );
}
