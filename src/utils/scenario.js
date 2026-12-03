export const SCENARIOS = ['normal', 'slow', 'empty', 'error'];

/** Reads the development test scenario from the page URL (?scenario=slow). */
export function getScenario() {
  const value = new URLSearchParams(window.location.search).get('scenario');
  return SCENARIOS.includes(value) ? value : 'normal';
}

/** Keeps the URL in sync so a scenario can be bookmarked or shared. */
export function setScenarioInUrl(scenario) {
  const url = new URL(window.location.href);
  if (scenario === 'normal') {
    url.searchParams.delete('scenario');
  } else {
    url.searchParams.set('scenario', scenario);
  }
  window.history.replaceState(null, '', url);
}
