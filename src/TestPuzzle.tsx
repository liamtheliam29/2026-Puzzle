import React from "react";
import { Puzzle } from "./Puzzle";

type TestPuzzleProps = {
  solve: (solution: string) => void;
  solution?: string;
};

const TEST_PUZZLE_SOLUTION = "coding is hell";

export function TestPuzzle({ solve, solution }: TestPuzzleProps) {
  const isSolved = solution !== "";
  const [potentialSolition, setPotentialSolution] = React.useState("");
  const [lastSolution, setLastSolutuion] = React.useState("");
  return (
    <Puzzle title="newTest" solution={solution}>
      <p>(Pretend there's a wordle here or whatever)</p>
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
              if (potentialSolition === TEST_PUZZLE_SOLUTION) {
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
            <em>{TEST_PUZZLE_SOLUTION}</em>
          </p>
        ) : undefined}
      </div>
    </Puzzle>
  );
}
