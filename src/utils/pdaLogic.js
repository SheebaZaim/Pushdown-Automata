// PDA simulator logic returns array of configurations showing simulation steps
export function simulatePDA(pda) {
  const {
    startState,
    transitions,
    inputString,
  } = pda;

  if (!startState || transitions.length === 0 || !inputString) {
    return [];
  }

  // Each config: { state, unreadInput (string), stack (array of strings) }
  let configs = [];
  let stack = ['Z']; // Start with bottom stack symbol
  let state = startState;
  let unreadInput = inputString;

  // Configuration snapshot helper
  const snapshot = () => ({
    state,
    unreadInput,
    stack: [...stack],
  });

  configs.push(snapshot());

  // Simulate step by step
  while (true) {
    if (!unreadInput && stack.length === 1) {
      // Stack bottom symbol Z only and input finished
      break; // Accept condition
    }

    let inputSym = unreadInput.length > 0 ? unreadInput[0] : '';

    // Find valid transition
    let foundTransition = null;

    for (let t of transitions) {
      if (
        t.from === state &&
        (t.input === inputSym || t.input === '') && // epsilon transition support
        (t.pop === stack[stack.length - 1] || t.pop === '')
      ) {
        foundTransition = t;
        break;
      }
    }

    if (!foundTransition) {
      // No valid transition - rejected
      configs = [];
      break;
    }

    // Perform stack operations
    if (foundTransition.pop !== '') {
      stack.pop();
    }
    if (foundTransition.push !== '') {
      stack.push(foundTransition.push);
    }

    // Update current state
    state = foundTransition.to;

    // Update input string if input consumed
    if (foundTransition.input !== '') {
      unreadInput = unreadInput.substring(1);
    }

    configs.push(snapshot());
  }

  return configs;
}
