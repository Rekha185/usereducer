import React, { useReducer } from "react";

// Step 1: Define the initial state
const initialState = { count: 0 };

// Step 2: Create the reducer function
function reducer(state, action) {
  switch (action.type) {
    case "INCREMENT":
      return { count: state.count + 1 };
    case "DECREMENT":
      return { count: state.count - 1 };
      case "RESET":
        return { count: 0 };
      default:
        return state;
    }
  }
  
  function Counter() {
    // Step 3: useReducer hook
    const [state, dispatch] = useReducer(reducer, initialState);
  
    return (
      <div>
        <h1>useReducer Counter Example</h1>
        <h2>Count: {state.count}</h2>
        <button onClick={() => dispatch({ type: "INCREMENT" })}>➕ Increment</button>
      <button onClick={() => dispatch({ type: "DECREMENT" })}>➖ Decrement</button>
      <button onClick={() => dispatch({ type: "RESET" })}>🔄 Reset</button>
    </div>
  );
}

export default Counter;