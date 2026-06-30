import type { ChoiceNode, MultiSelectNode, Choice } from '../types';
import styles from './AdventureStep.module.css';

// ── Single-choice node ────────────────────────────────────────────────────────

interface ChoiceProps {
  node: ChoiceNode;
  onChoose: (choice: Choice) => void;
  onBack: () => void;
}

function ChoiceStep({ node, onChoose, onBack }: ChoiceProps) {
  return (
    <div className={styles.wrapper}>
      <p className={styles.narrative}>{node.narrative}</p>
      <div className={styles.questionBlock}>
        <h2 className={styles.prompt}>{node.prompt}</h2>
      </div>
      <div className={styles.choices}>
        {node.choices.map((choice) => (
          <button
            key={choice.id}
            className={styles.choice}
            onClick={() => onChoose(choice)}
          >
            <span className={styles.choiceEmoji}>{choice.emoji}</span>
            <span className={styles.choiceLabel}>{choice.label}</span>
            <span className={styles.arrow}>→</span>
          </button>
        ))}
      </div>
      <button className={styles.back} onClick={onBack}>← Back</button>
    </div>
  );
}

// ── Multi-select node ─────────────────────────────────────────────────────────

interface MultiProps {
  node: MultiSelectNode;
  selectedActivities: string[];
  onToggle: (id: string) => void;
  onConfirm: () => void;
  onBack: () => void;
}

function MultiSelectStep({ node, selectedActivities, onToggle, onConfirm, onBack }: MultiProps) {
  const hasSelection = selectedActivities.length > 0;

  return (
    <div className={styles.wrapper}>
      <p className={styles.narrative}>{node.narrative}</p>
      <div className={styles.questionBlock}>
        <h2 className={styles.prompt}>{node.prompt}</h2>
        <p className={styles.multiHint}>Pick as many as you like</p>
      </div>
      <div className={styles.choices}>
        {node.choices.map((choice) => {
          const active = selectedActivities.includes(choice.id);
          return (
            <button
              key={choice.id}
              className={`${styles.choice} ${styles.toggle} ${active ? styles.toggleActive : ''}`}
              onClick={() => onToggle(choice.id)}
              aria-pressed={active}
            >
              <span className={styles.choiceEmoji}>{choice.emoji}</span>
              <span className={styles.choiceLabel}>{choice.label}</span>
              <span className={styles.checkmark}>{active ? '✓' : ''}</span>
            </button>
          );
        })}
      </div>
      <button
        className={styles.cta}
        onClick={onConfirm}
        disabled={!hasSelection}
      >
        {hasSelection ? 'Show me the plan ✨' : 'Pick at least one…'}
      </button>
      <button className={styles.back} onClick={onBack}>← Back</button>
    </div>
  );
}

// ── Combined export ───────────────────────────────────────────────────────────

interface Props {
  node: ChoiceNode | MultiSelectNode;
  selectedActivities: string[];
  onChoose: (choice: Choice) => void;
  onToggleActivity: (id: string) => void;
  onConfirmActivities: () => void;
  onBack: () => void;
}

export function AdventureStep({
  node,
  selectedActivities,
  onChoose,
  onToggleActivity,
  onConfirmActivities,
  onBack,
}: Props) {
  if (node.type === 'multiselect') {
    return (
      <MultiSelectStep
        node={node}
        selectedActivities={selectedActivities}
        onToggle={onToggleActivity}
        onConfirm={onConfirmActivities}
        onBack={onBack}
      />
    );
  }
  return <ChoiceStep node={node} onChoose={onChoose} onBack={onBack} />;
}

