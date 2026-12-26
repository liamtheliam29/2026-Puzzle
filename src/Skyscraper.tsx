import { useState } from "react";
import { Puzzle } from "./Puzzle";
import "./Skyscraper.css";
// import "./types.ts";
import type { Board } from "./types";

type SkyscraperProps = {
  solve: (solution: Board<number>) => void;
  solution?: Board<number>;
  title: string;
};

// type Board<T> = Array<Array<undefined | T>>;

const startingBoardState: Board<number> = Array.from(Array(9)).map(() =>
  Array.from(Array(9)),
);

startingBoardState[0][2] = 4;
startingBoardState[0][3] = 3;
startingBoardState[0][4] = 3;
startingBoardState[1][0] = 3;
startingBoardState[2][2] = 4;
startingBoardState[2][7] = 2;
startingBoardState[3][7] = 4;
startingBoardState[4][0] = 2;
startingBoardState[5][7] = 5;
startingBoardState[6][6] = 2;
startingBoardState[7][2] = 1;
startingBoardState[7][5] = 4;

function validInput(inputVal: string): number | undefined {
  const numVal = Number(inputVal);
  if (isNaN(numVal)) return undefined;
  if (numVal > 6 || numVal < 1) return undefined;

  return numVal;
}

function checkBoardState(virtBoard: Board<number>) {
  let testArray: (number | undefined)[] = [];

  for (let i = 0; i < 6; i++) {
    testArray = [];
    for (let j = 0; j < 6; j++) {
      testArray[j] = virtBoard[i][j];
    }
    if (testArray.includes(undefined)) return false;
    if (!(Array.from(new Set(testArray)).length === 6)) return false;
  }

  for (let i = 0; i < 6; i++) {
    testArray = [];
    for (let j = 0; j < 6; j++) {
      testArray[j] = virtBoard[j][i];
    }
    if (testArray.includes(undefined)) return false;
    if (!(Array.from(new Set(testArray)).length === 6)) return false;
  }

//   for (let i = 0; i < 9; i++) {
//     testArray = [];
//     for (let j = 0; j < 9; j++) {
//       const { x, y } = blockToCoord(i, j);
//       testArray[j] = virtBoard[x][y];
//     }
//     if (testArray.includes(undefined)) return false;
//     if (!(Array.from(new Set(testArray)).length === 9)) return false;
//   }

  return true;
}

export function Skyscraper({ solve, solution, title }: SkyscraperProps) {
    const solved = !(typeof solution === "string" && solution === ""); 
  const [startingBoard] = useState<Board<number>>(startingBoardState);
  const [virtBoard, setVirtBoard] = useState<Board<number>>(solved ? solution as Board<number> : startingBoard.slice(1, 7).map(row => row.slice(1, 7)));

  return (
    <Puzzle title={title} solution= {solved ? "Puzzle Solved!" : undefined}>
      <div className="skyscraper-board">
        {Array.from(Array(8)).map((_, colIndex) => (
          <div>
            {Array.from(Array(8)).map((_, rowIndex) => {
                // const { x, y } = blockToCoord(rowIndex, colIndex);

                if (rowIndex === 0 || rowIndex ===7 || colIndex === 0 || colIndex === 7) {
                    return (
                        <div className="skyscraper-outer-cells">
                            {startingBoard[rowIndex][colIndex]}
                        </div>
                    )
                }

              if (startingBoard[rowIndex][colIndex] || solved) {
                // not editable
                return (
                  <div className="skyscraper-inner-cells" style={{backgroundColor: "lightgray",}}>
                    {virtBoard[rowIndex - 1][colIndex - 1]}
                  </div>
                );
              }
              return (
                <div className="skyscraper-inner-cells">
                  <input
                    className="skyscraper-input-cells"
                    type="text"
                    onChange={(e) => {
                    //   const { x, y } = blockToCoord(blockIndex, cellIndex);
                    //   const { blockNum, cellNum } = coordToBlock(x, y);
                      // const newVal = Number(e.target.value);
                      // console.log("Location: ", blockIndex, cellIndex);
                      // console.log("Coordinates: ", x, y);
                      // console.log("BlockVal: ", blockNum, cellNum);

                      const x = rowIndex - 1;
                      const y = colIndex - 1;

                        e.target.value = validInput(e.target.value) === undefined ? "" : e.target.value;

                      virtBoard[x][y] = validInput(e.target.value);

                      setVirtBoard(virtBoard);

                      console.log(virtBoard);
                    }}
                    value={
                      virtBoard[rowIndex - 1][colIndex - 1]
                    }
                  />
                </div>
              );
            })}
          </div>
        ))}
      </div>
      <button
        onClick={() => {
          if (checkBoardState(virtBoard)) {
            solve(virtBoard);
            console.log("check passed");
          }
        }}
        style={{
            border: "2px black solid",
        }}
      >
        check Puzzle
      </button>
    </Puzzle>
  );
}
