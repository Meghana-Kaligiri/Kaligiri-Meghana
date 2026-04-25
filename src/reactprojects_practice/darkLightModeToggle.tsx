import { useState } from "react";

const ThemeToggle = () => {
  const [darkMode, setDarkMode] = useState(false);

  const toggleTheme = () => {
    setDarkMode(!darkMode);
  };

  return (
    <div
      style={{
        backgroundColor: darkMode ? "#121212" : "#ffffff",
        color: darkMode ? "#ffffff" : "#000000",
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "column",
      }}
    >
      <h1>{darkMode ? "Dark Mode 🌙" : "Light Mode ☀️"}</h1>

      <button onClick={toggleTheme}>
        Switch to {darkMode ? "Light" : "Dark"} Mode
      </button>
    </div>
  );
};

export default ThemeToggle;

// React → required to create components
// useState → a React Hook used to store and update state (data that changes)

// 2. Creating Component
// const ThemeToggle = () => {
// This is a functional component
// It returns UI (JSX)

// 3. Creating State
// const [darkMode, setDarkMode] = useState(false);

// 👉 Very important line

// darkMode → current value (true/false)
// setDarkMode → function to update it
// false → initial value (Light mode by default)
 
// 4. Toggle Function
// const toggleTheme = () => {
//   setDarkMode(!darkMode);
// };
// !darkMode → flips the value
// false → true
// true → false

// 👉 So:

// If Light → becomes Dark
// If Dark → becomes Light

// 5. Return UI (JSX)
// return (

// This is what gets displayed on screen

// useState (state management)
// ✅ Event handling (onClick)
// ✅ Conditional rendering (ternary)
// ✅ Dynamic styling
// ✅ Functional components