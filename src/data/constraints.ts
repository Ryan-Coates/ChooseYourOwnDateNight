import type { Constraints } from '../types';

export interface ConstraintOption {
  key: keyof Constraints;
  label: string;
  emoji: string;
  description: string;
}

export const constraintOptions: ConstraintOption[] = [
  {
    key: 'stayHome',
    label: 'Gotta stay home',
    emoji: '🏠',
    description: "Not going anywhere tonight",
  },
  {
    key: 'budget',
    label: 'Budget date',
    emoji: '🪙',
    description: "Keeping the costs down",
  },
  {
    key: 'diet',
    label: 'On a diet',
    emoji: '🥗',
    description: "Watching what we eat",
  },
];

