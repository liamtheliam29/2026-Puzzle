import React from "react";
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
