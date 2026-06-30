import type { AdventureNode } from '../types';

export const adventureNodes: Record<string, AdventureNode> = {

  // ── STEP 1: Transport ─────────────────────────────────────────────────────
  transport: {
    id: 'transport',
    type: 'choice',
    narrative: "A tall man with a familiar face stands before you, a mischievous smile at the corner of his lips. He wants to take you somewhere special tonight...",
    prompt: "How are you travelling?",
    emoji: '🌙',
    choices: [
      { id: 'car',     label: 'By car',              emoji: '🚗', nextId: 'distance' },
      { id: 'bicycle', label: 'By bicycle',           emoji: '🚲', nextId: 'distance' },
      { id: 'walk',    label: 'On foot',              emoji: '🚶', nextId: 'distance' },
      { id: 'transit', label: 'Public transport',     emoji: '🚌', nextId: 'distance' },
    ],
  },

  // ── STEP 2: Distance ──────────────────────────────────────────────────────
  distance: {
    id: 'distance',
    type: 'choice',
    narrative: "He wonders where to take you, his mind already painting pictures of the evening ahead...",
    prompt: "How far is he taking you?",
    emoji: '🗺️',
    choices: [
      { id: 'local',  label: 'Keep it local',  emoji: '📍', nextId: 'activities-out' },
      { id: 'medium', label: 'A bit further',   emoji: '🌆', nextId: 'activities-out' },
      { id: 'far',    label: 'Go all out',      emoji: '✨', nextId: 'activities-out' },
    ],
  },

  // ── STEP 3: Activities — going out ────────────────────────────────────────
  'activities-out': {
    id: 'activities-out',
    type: 'multiselect',
    narrative: "The destination draws near. He turns to you with that look — the one that says he's thought of everything...",
    prompt: "What kind of night is it going to be?",
    emoji: '🎭',
    choices: [
      { id: 'eating',   label: 'Eating',               emoji: '🍽️' },
      { id: 'drinking', label: 'Drinking',              emoji: '🍷' },
      { id: 'show',     label: 'Going to a show',       emoji: '🎭' },
      { id: 'activity', label: 'An activity',           emoji: '🎯' },
      { id: 'outdoors', label: 'Something outdoors',    emoji: '🌿' },
    ],
  },

  // ── STEP 3 alt: Activities — staying home ────────────────────────────────
  'activities-home': {
    id: 'activities-home',
    type: 'multiselect',
    narrative: "The front door closes. The outside world fades away. Tonight, home is the whole world...",
    prompt: "What does the perfect night in look like?",
    emoji: '🏠',
    choices: [
      { id: 'eating',   label: 'Cooking together',      emoji: '🍳' },
      { id: 'drinking', label: 'Drinks at home',         emoji: '🍸' },
      { id: 'show',     label: 'Movies or TV',           emoji: '🎬' },
      { id: 'activity', label: 'Games or activities',    emoji: '🎲' },
      { id: 'creative', label: 'Something creative',     emoji: '🎨' },
    ],
  },
};

export const TRANSPORT_NODE_ID = 'transport';
export const HOME_ACTIVITIES_NODE_ID = 'activities-home';
