import { PropsWithChildren } from "react";

interface PuzzleProps {
  puzzleComplete: boolean;
}

export function Puzzle({ title, children }: PropsWithChildren<PuzzleProps>) {
  return (
    <details styles={{ color: "red" }}>
      <summary>{title}</summary>
      <div>{children}</div>
    </details>
  );
}
