import React from "react";
import "./App.css";
import { useLocalStorage } from "./hooks/useLocalStorage";
import { Puzzle } from "./Puzzle";
import { Sudoku } from "./Sudoku";
import { Wordle } from "./Wordle";
import { TestPuzzle } from "./TestPuzzle";

function App() {
  const [count, setCount] = useLocalStorage("count", 0);
  const [sudokuSolution, setSudokuSolution] = React.useState("");
  // Puzzle Group 1 State
  const [word1, setWord1] = useLocalStorage("wordle1Key", "");
  const [tps1, setTps1] = useLocalStorage("testPuzzle1Key", "");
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
      <Wordle solution={word1} solve={setWord1} checkString="butter" />
      <TestPuzzle solution={tps1} solve={setTps1} checkString="donuts" />
      <TestPuzzle solution={tps2} solve={setTps2} checkString="friend" />
      <TestPuzzle solution={tps3} solve={setTps3} checkString="shield" />
      {/* Puzzle Group 2: not always available */}
      {displayPuzzleGroup2 ? (
        <>
          <TestPuzzle solution={tps4} solve={setTps4} checkString="puzzle" />
          <TestPuzzle solution={tps5} solve={setTps5} checkString="donuts" />
          <TestPuzzle solution={tps6} solve={setTps6} checkString="donuts" />
        </>
      ) : undefined}
    </>
  );
}

export default App;
