import React from "react";
import "./App.css";
import { useLocalStorage } from "./hooks/useLocalStorage";
// import { Puzzle } from "./Puzzle";
// import { Sudoku } from "./Sudoku";
import { Wordle } from "./Wordle";
import { TestPuzzle } from "./TestPuzzle";
import { Skyscraper } from "./Skyscraper";
import type { Board } from "./types";
import { SpinningTree } from "./SpinningTree";
import { skyscraperBoard1, skyscraperBoard2, skyscraperBoard5 } from "./SkyscraperBoards";

function App() {
  // const [count, setCount] = useLocalStorage("count", 0);
  // const [sudokuSolution, setSudokuSolution] = React.useState("");

  const [puzzleIntro, setPuzzleIntro] = useLocalStorage("puzzleIntroKey", "_____");
  const [puzzleIntroSolution, setPuzzleIntroSolution] = React.useState("");
  // const [puzzleEnd, setPuzzleEnd] = useLocalStorage("puzzleEndKey", "");
  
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
  const [sky2, setSky2] = useLocalStorage<"" | Board<number>>("sky2Key", "");
  // const [sky3, setSky3] = useLocalStorage<"" | Board<number>>("sky3Key", "");
  const [tps1, setTps1] = useLocalStorage("testPuzzle1Key", "");
  const [tps2, setTps2] = useLocalStorage("testPuzzle2Key", "");
  const [tps3, setTps3] = useLocalStorage("testPuzzle3Key", "");
  const [tps4, setTps4] = useLocalStorage("testPuzzle4Key", "");

  // Puzzle Group Unlock States
  const displaySamplePuzzle = puzzleIntro !== "_____";
  const displayPuzzleGroup1 = wordSample !== "" && puzzleIntro !== "";
  const displayPuzzleGroup2 = word1 !== "" && word2 !== "" && word3 !== "" && word4 !== "" && word5 !== "" && word6 !== "";
  const displayPuzzleGroup3 = sky1 !== "" && sky2 !== ""; // && sky3 !== "";
  const displayLock2 = tps1 !== "";
  const displayLock3 = tps2 !== "";
  const displayLock4 = tps3 !== "";
  // const displayLock4 = tps4 !== "";
  const displayPuzzleEnd = tps1 !== "" && tps2 !== "" && tps3 !== "" && tps4 !== "";  //puzzleEnd !== "";

  return (
    <>
      <h1>2026 Puzzle</h1>
      <p>Greetings! I wanted to create a puzzle using puzzles I enjoy. You will see what I mean... here is your warm up:<br />
      No need to be scared, Once you are paired. Put down your guard, It's not that hard, This puzzle is meant to be {puzzleIntro}.</p><br />

      {displaySamplePuzzle ? (
        <>
          <p>Realistically, you know how this works: You have to complete a wordle.<br />I made it a little harder: 6 letter words, only 5 guesses<br />(there is no punishment for messing up you just have to reload the page)</p>
          <Wordle solution={wordSample} solve={setWordSample} checkString="colors" title="Sample Wordle Puzzle" />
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
                if (puzzleIntroSolution.toLocaleLowerCase() === "shared") {
                  setPuzzleIntro(puzzleIntroSolution)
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
          <p>Excuse me, did I say one wordle? I meant 6... The real challenge is yet to come.</p>
          <Wordle solution={word1} solve={setWord1} checkString="chrome" title="Wordle #1" />
          <Wordle solution={word2} solve={setWord2} checkString="maroon" title="Wordle #2" />
          <Wordle solution={word3} solve={setWord3} checkString="bronze" title="Wordle #3" />
          <Wordle solution={word4} solve={setWord4} checkString="auburn" title="Wordle #4" />
          <Wordle solution={word5} solve={setWord5} checkString="almond" title="Wordle #5" />
          <Wordle solution={word6} solve={setWord6} checkString="cherry" title="Wordle #6" />
          {/* <TestPuzzle solution={tps1} solve={setTps1} checkString="donuts" /> */}
        </>
      ) : undefined }
      {/* Display step 2 of the puzzle */}
      {displayPuzzleGroup2 ? (
        <>
          <p>Expecting the rules of this puzzle to require explanation, I took the liberty of writing it down:<br />
            - The numbers out the outskirts represent how many "buildings" you can see from that position<br />
            - The numbers you fill in the cells represent the height of the buildings<br />
            - Sudoku rules apply: every row/column should have 1-6 no repeats<br />
          </p>
          <Skyscraper solution={sky1} solve={setSky1} title="Skyscraper #1" startingBoard={skyscraperBoard5}/>
          <Skyscraper solution={sky2} solve={setSky2} title="Skyscraper #2" startingBoard={skyscraperBoard2}/>
          {/* <Skyscraper solution={sky3} solve={setSky3} title="Skyscraper" startingBoard={skyscraperBoard3}/> */}
          {/* <Sudoku solution={sudokuSolution} solve={setSudokuSolution} /> */}
        </>
      ) : undefined}

      {/* Display step 3 of the puzzle */}
      {displayPuzzleGroup3 ? (
        <>
          <p>Now it is time for the finale. This may take a while so no need to dilly-dally.</p>
          
          <TestPuzzle solution={tps1} solve={setTps1} checkString="red" title="Lock 1" message="Half of the first solution. It follows this puzzle's theme." />
          {displayLock2 ? (
            <TestPuzzle solution={tps2} solve={setTps2} checkString="green" title="Lock 2" message="Don't make me spell it out for you section by section."/>
          ) : undefined }
          {displayLock3 ? (
            <TestPuzzle solution={tps3} solve={setTps3} checkString="canoe" title="Lock 3" message="Combine the sections: [S#1 - W#5] on 2. (Extra hint: running in a different languade"/>
          ) : undefined }
          {displayLock4 ? (
            <TestPuzzle solution={tps4} solve={setTps4} checkString="hooray" title="Lock 4" message="[S#2] on 4"/>
          ) : undefined }
        </>
      ) : undefined}

      {displayPuzzleEnd ? (
        <SpinningTree />
      ) : undefined}

    </>
  );
}

export default App;
