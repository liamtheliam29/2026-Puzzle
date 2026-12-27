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

  const [puzzleIntro, setPuzzleIntro] = useLocalStorage("puzzleIntroKey", "");
  const [puzzleIntroSolution, setPuzzleIntroSolution] = React.useState("");
  const [puzzleEnd, setPuzzleEnd] = useLocalStorage("puzzleEndKey", "");
  
  // Puzzle Group 1 State
  const [wordSample, setWordSample] = useLocalStorage("wordleSample", "")
  const [word1, setWord1] = useLocalStorage("wordle1Key", "");
  const [word2, setWord2] = useLocalStorage("wordle2Key", "");
  const [word3, setWord3] = useLocalStorage("wordle3Key", "");
  const [word4, setWord4] = useLocalStorage("wordle4Key", "");
  const [word5, setWord5] = useLocalStorage("wordle5Key", "");
  const [word6, setWord6] = useLocalStorage("wordle6Key", "");
  // Puzzle Group 2 State
  const [sky1, setSky1] = useLocalStorage<"" | Board<number>>("sky1Key", "");
  const [tps1, setTps1] = useLocalStorage("testPuzzle1Key", "");
  const [tps4, setTps4] = React.useState("");
  const [tps5, setTps5] = React.useState("");
  const [tps6, setTps6] = React.useState("");

  // Puzzle Group Unlock States
  const displaySamplePuzzle = puzzleIntro !== "";
  const displayPuzzleGroup1 = wordSample !== "" && puzzleIntro !== "";
  const displayPuzzleGroup2 = word1 !== "" && word2 !== "" && word3 !== "" && word4 !== "" && word5 !== "" && word6 !== "";
  const displayPuzzleGroup3 = word1 !== "" && word2 !== "" && word3 !== "" && word4 !== "" && word5 !== "";

  return (
    <>
      <h1>2026 Puzzle</h1>
      <p>This is some text that will rhyme. I would make it work, but I dont have the time. </p>
      
      {displaySamplePuzzle ? (
        <>
          <p>Surely you know how this works, </p>
          <Wordle solution={wordSample} solve={setWordSample} checkString="butter" title="Sample Wordle Puzzle" />
        </>
      ) : (
        <>
          <div style={{display: "flex", flexFlow: "column", gap: "1rem"}}>
            <input
              type="text"
              onChange={({ target: { value } }) => {
                setPuzzleIntroSolution(value);
              }}
              value={puzzleIntroSolution}
            />
            <button
              onClick={() => {
                if (puzzleIntroSolution.toLocaleLowerCase() === "hello") {
                  setPuzzleIntro("Solved")
                }
              }}
              style={{
              border: "2px black solid",
              }}
            >
            Start The Puzzle!
            </button>
          </div>
      </>
      )}
      {/* Display step 1 of the puzzle */}
      {displayPuzzleGroup1 ? (
        <>
          <Wordle solution={word1} solve={setWord1} checkString="butter" title="Wordle #1" />
          <Wordle solution={word2} solve={setWord2} checkString="butter" title="Wordle #2" />
          <Wordle solution={word3} solve={setWord3} checkString="butter" title="Wordle #3" />
          <Wordle solution={word4} solve={setWord4} checkString="butter" title="Wordle #4" />
          <Wordle solution={word5} solve={setWord5} checkString="butter" title="Wordle #5" />
          <Wordle solution={word6} solve={setWord6} checkString="butter" title="Wordle #6" />
          {/* <TestPuzzle solution={tps1} solve={setTps1} checkString="donuts" /> */}
        </>
      ) : undefined }
      {/* Display step 2 of the puzzle */}
      {displayPuzzleGroup2 ? (
        <>
          <Skyscraper solution={sky1} solve={setSky1} title="Skyscraper" />
          <TestPuzzle solution={tps4} solve={setTps4} checkString="puzzle" />
          <TestPuzzle solution={tps5} solve={setTps5} checkString="donuts" />
          <TestPuzzle solution={tps6} solve={setTps6} checkString="donuts" />
          {/* <Sudoku solution={sudokuSolution} solve={setSudokuSolution} /> */}
        </>
      ) : undefined}

      {/* Display step 3 of the puzzle */}
      {displayPuzzleGroup3 ? (
        <>
          You have completed the games, but do not think the next part will be the same.
          {/* <input
            disabled={isSolved}
            type="text"
            onChange={({ target: { value } }) => {
              setPotentialSolution(value);
            }}
            value={potentialSolition}
          /> */}
          <button
            onClick={() => {

            }}
          />
        </>
      ) : undefined}

    </>
  );
}

export default App;
