import React from "react";
import { Puzzle } from "./Puzzle";
import "./Wordle.css";
// import wordlist from 'wordlist-english'; // ES Modules

type WordleProps = {
  solve: (solution: string) => void;
  solution?: string;
  checkString: string;
};



export function Wordle({ solve, solution, checkString }: WordleProps) {
  const isSolved = solution !== "";
  const [potentialSolition, setPotentialSolution] = React.useState("");
  // console.log(wordlist);
  
  const [lastSolution, setLastSolutuion] = React.useState("");
  return (
    <Puzzle title="Wordle" solution={solution}>
      <div className="wordleBoard">
        {Array.from(Array(5)).map((_, rowIndex) => 
          Array.from(Array(6)).map((_, colIndex) => (
            return (
              <div className="wordleCell">

              </div>
            );
        ))
        )}
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
        <label style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
          <span>Guess the word!</span>
          <input
            disabled={isSolved}
            type="text"
            onChange={({ target: { value } }) => {
              setPotentialSolution(value);
            }}
            value={potentialSolition}
          />
        </label>
        <label style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
          <span>Submit</span>
          <input
            type="submit"
            disabled={isSolved || potentialSolition === ""}
            onClick={() => {
              if (potentialSolition === checkString) {
                solve(potentialSolition);
              } else {
                setLastSolutuion(potentialSolition);
                setPotentialSolution("");
              }
            }}
          />
        </label>
        {lastSolution !== "" && !isSolved ? (
          <p>
            The answer wasn't <em>{lastSolution}</em>
          </p>
        ) : undefined}
        {isSolved ? (
          <p>
            Congrats! You solved the puzzle! The answer is:{" "}
            <em>{checkString}</em>
          </p>
        ) : undefined}
      </div>
    </Puzzle>
  );
}