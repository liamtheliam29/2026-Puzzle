import React from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import { useLocalStorage } from "./hooks/useLocalStorage";
import { Puzzle } from "./Puzzle";
import { Sudoku } from "./Sudoku";
import { TestPuzzle } from "./TestPuzzle";

function App() {
  const [count, setCount] = useLocalStorage("count", 0);
  const [testPuzzleSolution, setTestPuzzleSolution] = React.useState("");
  const [sudokuSolution, setSudokuSolution] = React.useState("");

  return (
    <>
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Vite + React</h1>
      <Puzzle title="Puzzle #1">some default content</Puzzle>
      <div className="card">
        <button onClick={() => setCount(count + 1)}>count is {count}</button>
        <p>
          Edit <code>src/App.tsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
      <Sudoku />
      <p />
      <TestPuzzle solution={testPuzzleSolution} solve={setTestPuzzleSolution} />
    </>
  );
}

export default App;
