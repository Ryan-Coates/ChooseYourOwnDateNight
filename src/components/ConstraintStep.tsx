import { useState } from 'react';
import { constraintOptions } from '../data/constraints';
import type { Constraints } from '../types';
import styles from './ConstraintStep.module.css';

interface Props {
  onConfirm: (constraints: Constraints) => void;
  onBack: () => void;
}

const EMPTY: Constraints = { stayHome: false, budget: false, diet: false };

export function ConstraintStep({ onConfirm, onBack }: Props) {
  const [selected, setSelected] = useState<Constraints>(EMPTY);

  const toggle = (key: keyof Constraints) => {
    setSelected((s) => ({ ...s, [key]: !s[key] }));
  };

  const noneSelected = !selected.stayHome && !selected.budget && !selected.diet;

  return (
    <div className={styles.wrapper}>
      <div className={styles.header}>
        <h2 className={styles.title}>Before we begin…</h2>
        <p className={styles.subtitle}>
          Are any of these a factor tonight?<br />
          <span className={styles.hint}>Pick as many as apply — or none at all.</span>
        </p>
      </div>

      <div className={styles.options}>
        {constraintOptions.map((opt) => {
          const active = selected[opt.key];
          return (
            <button
              key={opt.key}
              className={`${styles.option} ${active ? styles.active : ''}`}
              onClick={() => toggle(opt.key)}
              aria-pressed={active}
            >
              <span className={styles.emoji}>{opt.emoji}</span>
              <span className={styles.optionText}>
                <span className={styles.label}>{opt.label}</span>
                <span className={styles.desc}>{opt.description}</span>
              </span>
              <span className={styles.check}>{active ? '✓' : ''}</span>
            </button>
          );
        })}
      </div>

      <button className={styles.cta} onClick={() => onConfirm(selected)}>
        {noneSelected ? "Nothing holding us back → Let's go!" : "Got it → Let's plan the night"}
      </button>

      <button className={styles.back} onClick={onBack}>← Back</button>
    </div>
  );
}

