# React useReducer Theme Toggle

## Overview
This project demonstrates the usage of the **useReducer** hook in React by implementing a theme toggle (Light/Dark mode).  
It helps in understanding how to manage state transitions in a predictable and centralized manner.

## Features
- Toggle between Light and Dark themes
- Uses `useReducer` instead of `useState`
- Applies dynamic styles based on the current theme

## Code Explanation
1. **Initial State**: `{ theme: "light" }`
2. **Reducer**: Handles the `TOGGLE_THEME` action.
3. **Dispatch**: Button click dispatches the action to switch the theme.
4. **UI Update**: Background and text colors change dynamically.

## Commands to Run
```bash
# Install dependencies
npm install

# Start development server
npm start
