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
  // Puzzle Group 1 State
  const [tps1, setTps1] = React.useState("");
  const [tps2, setTps2] = React.useState("");
  const [tps3, setTps3] = React.useState("");
  // Puzzle Group 2 State
  const [tps4, setTps4] = React.useState("");
  const [tps5, setTps5] = React.useState("");
  const [tps6, setTps6] = React.useState("");

  const displayPuzzleGroup2 = tps1 !== "" && tps2 !== "" && tps3 !== "";

  return (
    <>
      <Puzzle title="Puzzle #1">some default content</Puzzle>
      <div className="card">
        <button onClick={() => setCount(count + 1)}>count is {count}</button>
      </div>
      <Sudoku solution={sudokuSolution} solve={setSudokuSolution} />
      <p />
      {/* Puzzle Group 1: always available */}
      <TestPuzzle solution={tps1} solve={setTps1} />
      <TestPuzzle solution={tps2} solve={setTps2} />
      <TestPuzzle solution={tps3} solve={setTps3} />
      {/* Puzzle Group 2: always available */}
      {displayPuzzleGroup2 ? (
        <>
          <TestPuzzle solution={tps4} solve={setTps4} />
          <TestPuzzle solution={tps5} solve={setTps5} />
          <TestPuzzle solution={tps6} solve={setTps6} />
        </>
      ) : undefined}
    </>
  );
}

export default App;
