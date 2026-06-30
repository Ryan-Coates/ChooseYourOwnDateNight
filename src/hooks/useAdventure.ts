import { useState, useCallback } from 'react';
import { adventureNodes, TRANSPORT_NODE_ID, HOME_ACTIVITIES_NODE_ID } from '../data/adventure';
import { resolveResult } from '../data/resolveResult';
import type { AppState, Constraints, Choice } from '../types';

const DEFAULT_CONSTRAINTS: Constraints = { stayHome: false, budget: false, diet: false };

const initialState: AppState = {
  phase: 'welcome',
  constraints: DEFAULT_CONSTRAINTS,
  adventureHistory: [],
  currentNodeId: null,
  transport: null,
  distance: null,
  selectedActivities: [],
  result: null,
};

export function useAdventure() {
  const [state, setState] = useState<AppState>(initialState);

  /** Welcome → Constraints screen */
  const startConstraints = useCallback(() => {
    setState((s) => ({ ...s, phase: 'constraints' }));
  }, []);

  /** Constraints → Adventure. Routes to home-activities or transport based on stayHome. */
  const confirmConstraints = useCallback((constraints: Constraints) => {
    const startNode = constraints.stayHome ? HOME_ACTIVITIES_NODE_ID : TRANSPORT_NODE_ID;
    setState((s) => ({
      ...s,
      constraints,
      phase: 'adventure',
      currentNodeId: startNode,
      adventureHistory: [],
      transport: null,
      distance: null,
      selectedActivities: [],
      result: null,
    }));
  }, []);

  /** Single-choice selection — navigates to the next node. */
  const makeChoice = useCallback((choice: Choice) => {
    setState((s) => {
      const history = [...s.adventureHistory];
      if (s.currentNodeId) history.push(s.currentNodeId);

      // Store transport or distance when leaving those nodes
      const transport = s.currentNodeId === 'transport' ? choice.id : s.transport;
      const distance  = s.currentNodeId === 'distance'  ? choice.id : s.distance;

      const nextNode = adventureNodes[choice.nextId];
      if (!nextNode) return s;

      return {
        ...s,
        adventureHistory: history,
        currentNodeId: choice.nextId,
        transport,
        distance,
      };
    });
  }, []);

  /** Toggle an activity on/off in the multi-select step. */
  const toggleActivity = useCallback((id: string) => {
    setState((s) => {
      const already = s.selectedActivities.includes(id);
      return {
        ...s,
        selectedActivities: already
          ? s.selectedActivities.filter((a) => a !== id)
          : [...s.selectedActivities, id],
      };
    });
  }, []);

  /** Confirm the multi-select and resolve to a final result. */
  const confirmActivities = useCallback(() => {
    setState((s) => {
      const result = resolveResult(
        s.constraints,
        s.transport,
        s.distance,
        s.selectedActivities,
      );
      return { ...s, phase: 'result', result };
    });
  }, []);

  /** Universal back — handles all phases. */
  const goBack = useCallback(() => {
    setState((s) => {
      // Back from result → return to multiselect, keep selections
      if (s.phase === 'result') {
        return { ...s, phase: 'adventure', result: null };
      }

      // Back from adventure
      if (s.phase === 'adventure') {
        if (s.adventureHistory.length === 0) {
          return { ...s, phase: 'constraints', currentNodeId: null };
        }
        const history = [...s.adventureHistory];
        const prevId = history.pop()!;

        // Clear stored values when backing past those steps
        const transport = prevId === 'transport' ? null : s.transport;
        const distance  = (prevId === 'distance' || prevId === 'transport') ? null : s.distance;
        // Clear activity selections when backing past the multiselect
        const selectedActivities =
          s.currentNodeId === 'activities-out' || s.currentNodeId === 'activities-home'
            ? []
            : s.selectedActivities;

        return {
          ...s,
          adventureHistory: history,
          currentNodeId: prevId,
          transport,
          distance,
          selectedActivities,
        };
      }

      // Back from constraints → welcome
      if (s.phase === 'constraints') {
        return { ...s, phase: 'welcome' };
      }

      return s;
    });
  }, []);

  const restart = useCallback(() => setState(initialState), []);

  return {
    state,
    startConstraints,
    confirmConstraints,
    makeChoice,
    toggleActivity,
    confirmActivities,
    goBack,
    restart,
  };
}
