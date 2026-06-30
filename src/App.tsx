import { useAdventure } from './hooks/useAdventure';
import { adventureNodes } from './data/adventure';
import { WelcomeScreen } from './components/WelcomeScreen';
import { ConstraintStep } from './components/ConstraintStep';
import { AdventureStep } from './components/AdventureStep';
import { ResultScreen } from './components/ResultScreen';
import type { ChoiceNode, MultiSelectNode } from './types';
import './App.css';

export default function App() {
  const {
    state,
    startConstraints,
    confirmConstraints,
    makeChoice,
    toggleActivity,
    confirmActivities,
    goBack,
    restart,
  } = useAdventure();

  const { phase, constraints, currentNodeId, result, selectedActivities } = state;

  return (
    <div className="app">
      <div className="card-container">
        {phase === 'welcome' && (
          <WelcomeScreen onStart={startConstraints} />
        )}

        {phase === 'constraints' && (
          <ConstraintStep
            onConfirm={confirmConstraints}
            onBack={goBack}
          />
        )}

        {phase === 'adventure' && currentNodeId && (
          <AdventureStep
            node={adventureNodes[currentNodeId] as ChoiceNode | MultiSelectNode}
            selectedActivities={selectedActivities}
            onChoose={makeChoice}
            onToggleActivity={toggleActivity}
            onConfirmActivities={confirmActivities}
            onBack={goBack}
          />
        )}

        {phase === 'result' && result && (
          <ResultScreen result={result} onRestart={restart} />
        )}
      </div>
    </div>
  );
}
