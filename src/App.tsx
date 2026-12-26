import React from "react";
import "./App.css";
import { useLocalStorage } from "./hooks/useLocalStorage";
// import { Puzzle } from "./Puzzle";
// import { Sudoku } from "./Sudoku";
import { Wordle } from "./Wordle";
import { TestPuzzle } from "./TestPuzzle";
import { Skyscraper } from "./Skyscraper";
import type { Board } from "./types";

function App() {
  // const [count, setCount] = useLocalStorage("count", 0);
  // const [sudokuSolution, setSudokuSolution] = React.useState("");
  // Puzzle Group 1 State
  const [wordSample, setWordSample] = useLocalStorage("wordleSample", "")
  const [word1, setWord1] = useLocalStorage("wordle1Key", "");
  const [word2, setWord2] = useLocalStorage("wordle2Key", "");
  const [word3, setWord3] = useLocalStorage("wordle3Key", "");
  const [word4, setWord4] = useLocalStorage("wordle4Key", "");
  const [word5, setWord5] = useLocalStorage("wordle5Key", "");
  const [sky1, setSky1] = useLocalStorage<"" | Board<number>>("sky1Key", "");
  const [tps1, setTps1] = useLocalStorage("testPuzzle1Key", "");
  // Puzzle Group 2 State
  const [tps4, setTps4] = React.useState("");
  const [tps5, setTps5] = React.useState("");
  const [tps6, setTps6] = React.useState("");

  const displayPuzzleGroup2 = word1 !== "" && word2 !== "" && word3 !== "" && word4 !== "" && word5 !== "";

  return (
    <>
      <Wordle solution={wordSample} solve={setWordSample} checkString="butter" title="Sample Wordle Puzzle" />
      <br />This is some text that will rhyme. I would make it work, but I dont have the time. <br /><br />
      {/* Puzzle Group 1: always available */}
      <Wordle solution={word1} solve={setWord1} checkString="butter" title="Wordle #1" />
      <Wordle solution={word2} solve={setWord2} checkString="butter" title="Wordle #2" />
      <Wordle solution={word3} solve={setWord3} checkString="butter" title="Wordle #3" />
      <Wordle solution={word4} solve={setWord4} checkString="butter" title="Wordle #4" />
      <Wordle solution={word5} solve={setWord5} checkString="butter" title="Wordle #5" />
      <Skyscraper solution={sky1} solve={setSky1} title="Skyscraper" />
      <TestPuzzle solution={tps1} solve={setTps1} checkString="donuts" />
      {/* Puzzle Group 2: not always available */}
      {displayPuzzleGroup2 ? (
        <>
          <TestPuzzle solution={tps4} solve={setTps4} checkString="puzzle" />
          <TestPuzzle solution={tps5} solve={setTps5} checkString="donuts" />
          <TestPuzzle solution={tps6} solve={setTps6} checkString="donuts" />
          {/* <Sudoku solution={sudokuSolution} solve={setSudokuSolution} /> */}
        </>
      ) : undefined}
    </>
  );
}

export default App;
