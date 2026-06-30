import type { Constraints, DateResult } from '../types';
import { results } from './results';

export function resolveResult(
  constraints: Constraints,
  transport: string | null,
  distance: string | null,
  activities: string[],
): DateResult {
  const acts = new Set(activities);
  const { stayHome, budget, diet } = constraints;

  if (stayHome) {
    return resolveHomeResult(budget, diet, acts);
  }
  return resolveOutResult(budget, distance || 'local', acts);
}

function resolveHomeResult(budget: boolean, diet: boolean, acts: Set<string>): DateResult {
  if (acts.size === 0) return results['home-cosy'];

  const hasShow     = acts.has('show');
  const hasEating   = acts.has('eating');
  const hasDrinking = acts.has('drinking');
  const hasActivity = acts.has('activity');
  const hasCreative = acts.has('creative');
  const multi       = acts.size >= 2;

  if (multi) {
    if (hasEating && hasShow)     return results['home-dinner-movie'];
    if (hasEating && hasDrinking) return results['home-cook-drinks'];
    return results['home-full'];
  }

  if (hasShow)     return results['home-movie'];
  if (hasEating)   return diet ? results['home-cook-healthy'] : results['home-cook'];
  if (hasDrinking) return budget ? results['home-drinks-budget'] : results['home-drinks'];
  if (hasActivity) return results['home-games'];
  if (hasCreative) return results['home-creative'];

  return results['home-cosy'];
}

function resolveOutResult(budget: boolean, distance: string, acts: Set<string>): DateResult {
  const hasEating   = acts.has('eating');
  const hasDrinking = acts.has('drinking');
  const hasShow     = acts.has('show');
  const hasActivity = acts.has('activity');
  const hasOutdoors = acts.has('outdoors');
  const multi       = acts.size >= 2;

  if (distance === 'local') {
    if (hasOutdoors)                 return results['local-outdoor'];
    if (hasShow && !multi)           return results['local-cinema'];
    if (hasActivity && !multi)       return results['local-activity'];
    if (hasEating && !multi)         return budget ? results['local-eat-budget'] : results['local-eat'];
    if (hasDrinking && !multi)       return results['local-pub'];
    return budget ? results['local-mixed-budget'] : results['local-mixed'];
  }

  if (distance === 'medium') {
    if (hasOutdoors)                 return results['medium-outdoor'];
    if (hasShow && hasEating)        return results['medium-dinner-show'];
    if (hasShow)                     return results['medium-show'];
    if (hasEating && hasDrinking)    return budget ? results['medium-eat-budget'] : results['medium-eat-drinks'];
    if (hasEating)                   return budget ? results['medium-eat-budget'] : results['medium-restaurant'];
    if (hasDrinking)                 return results['medium-cocktails'];
    if (hasActivity)                 return results['medium-activity'];
    return results['medium-mixed'];
  }

  // far
  if (hasOutdoors || hasActivity)  return results['far-adventure'];
  if (hasShow && hasEating)        return results['far-big-night'];
  if (hasShow)                     return results['far-show'];
  if (hasEating)                   return budget ? results['far-eat-budget'] : results['far-dining'];
  if (hasDrinking)                 return results['far-big-night'];
  return results['far-big-night'];
}
