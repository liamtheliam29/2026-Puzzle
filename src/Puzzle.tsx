import type { PropsWithChildren } from "react";
import "./Puzzle.css";

interface PuzzleProps {
  title: string;
  solution?: string;
}

export function Puzzle({
  title,
  solution = "",
  children,
}: PropsWithChildren<PuzzleProps>) {
  const puzzleComplete = solution !== "";
  return (
    <details>
      <summary>
        <span className={puzzleComplete ? "complete" : ""}>{title}</span>
        {puzzleComplete ? (
          <>
            {" "}
            <span className="solution">{solution}</span>
          </>
        ) : undefined}
      </summary>
      <div>{children}</div>
    </details>
  );
}
