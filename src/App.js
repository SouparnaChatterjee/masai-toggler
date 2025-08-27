import React, { useReducer } from "react";

// Step 1: Initial State
const initialState = {
  theme: "light",
};

// Step 2: Reducer Function
const reducer = (state, action) => {
  switch (action.type) {
    case "TOGGLE_THEME":
      return {
        ...state,
        theme: state.theme === "light" ? "dark" : "light",
      };
    default:
      return state;
  }
};

function App() {
  // Step 3: useReducer
  const [state, dispatch] = useReducer(reducer, initialState);

  // Step 4: Theme Styles
  const themeStyles = {
    light: {
      backgroundColor: "#fff",
      color: "#000",
      padding: "20px",
      height: "100vh",
    },
    dark: {
      backgroundColor: "#000",
      color: "#fff",
      padding: "20px",
      height: "100vh",
    },
  };

  return (
    <div style={themeStyles[state.theme]}>
      <h1>Current Theme: {state.theme}</h1>
      <button onClick={() => dispatch({ type: "TOGGLE_THEME" })}>
        Toggle Theme
      </button>
    </div>
  );
}

export default App;
