// ─── Constraints ─────────────────────────────────────────────────────────────
export interface Constraints {
  stayHome: boolean;
  budget: boolean;
  diet: boolean;
}

// ─── Adventure nodes ─────────────────────────────────────────────────────────

export interface Choice {
  id: string;
  label: string;
  emoji: string;
  nextId: string;
}

export interface ActivityChoice {
  id: string;
  label: string;
  emoji: string;
}

/** A single-answer branching step */
export interface ChoiceNode {
  id: string;
  type: 'choice';
  narrative: string;
  prompt: string;
  emoji: string;
  choices: Choice[];
}

/** A multi-select step — user picks 1+ options then confirms */
export interface MultiSelectNode {
  id: string;
  type: 'multiselect';
  narrative: string;
  prompt: string;
  emoji: string;
  choices: ActivityChoice[];
}

export interface DateResult {
  id: string;
  type: 'result';
  title: string;
  emoji: string;
  description: string;
  tips: string[];
  tags: string[];
}

export type AdventureNode = ChoiceNode | MultiSelectNode | DateResult;

// ─── App state ───────────────────────────────────────────────────────────────
export type Phase = 'welcome' | 'constraints' | 'adventure' | 'result';

export interface AppState {
  phase: Phase;
  constraints: Constraints;
  /** Stack of node IDs the user has visited, for back-navigation */
  adventureHistory: string[];
  currentNodeId: string | null;
  /** Stored when user picks a transport option */
  transport: string | null;
  /** Stored when user picks a distance option */
  distance: string | null;
  /** Toggled selections on the multi-select activity step */
  selectedActivities: string[];
  result: DateResult | null;
}
