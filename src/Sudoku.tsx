import { useState } from "react";
import "./Sudoku.css";
import { Puzzle } from "./Puzzle";

type SudokuProps = {
  solve: (solution: string) => void;
  solution?: string;
};

const SUDOKU_SOLUTION = "solved Board"

type Board<T> = Array<Array<undefined | T>>;

const startingBoardState: Board<number> = Array.from(Array(9)).map(() =>
  Array.from(Array(9)),
);

startingBoardState[0][0] = 2;
startingBoardState[0][1] = 9;
startingBoardState[0][4] = 4;
startingBoardState[0][5] = 5;
startingBoardState[0][6] = 8;
startingBoardState[0][8] = 1;
startingBoardState[1][1] = 8;
startingBoardState[1][4] = 2;
startingBoardState[1][5] = 6;
startingBoardState[1][6] = 3;
startingBoardState[2][1] = 4;
startingBoardState[2][3] = 8;
startingBoardState[2][4] = 9;
startingBoardState[2][8] = 6;
startingBoardState[3][2] = 8;
startingBoardState[3][5] = 3;
startingBoardState[3][8] = 7;
startingBoardState[4][0] = 4;
startingBoardState[4][1] = 3;
startingBoardState[4][2] = 2;
startingBoardState[5][1] = 1;
startingBoardState[5][6] = 6;
startingBoardState[6][2] = 5;
startingBoardState[6][4] = 7;
startingBoardState[7][5] = 2;
startingBoardState[7][8] = 8;
startingBoardState[8][0] = 1;
startingBoardState[8][4] = 5;
startingBoardState[8][2] = 3;
startingBoardState[8][3] = 4;

//assumed values between 0-8
function blockToCoord(blockNum: number, cellNum: number) {
  return {
    x: Math.floor(blockNum / 3) * 3 + Math.floor(cellNum / 3),
    y: (blockNum % 3) * 3 + (cellNum % 3),
  };
}

//assumed values between 0-8
function coordToBlock(x: number, y: number) {
  return {
    blockNum: Math.floor(x / 3) * 3 + Math.floor(y / 3),
    cellNum: (y % 3) + (x % 3) * 3,
  };
}

function validInput(inputVal: string): number | undefined {
  const numVal = Number(inputVal);
  if (isNaN(numVal)) return undefined;
  if (numVal > 9 || numVal < 1) return undefined;

  return numVal;
}

function checkBoardState(virtBoard: Board<number>) {
  let testArray:number[] = [];

  for (let i = 0; i < 9; i++) {
    testArray = [];
    for (let j = 0; j < 9; j++) {
      testArray[j] = virtBoard[i][j];
    }
    if (testArray.includes(undefined)) return false;
    console.log(testArray);
    
    if (!(Array.from(new Set(testArray)).length === 9)) return false;
  }

  for (let j = 0; j < 9; j++) {
    testArray = [];
    for (let i = 0; i < 9; i++) {
      testArray[j] = virtBoard[i][j];
    }
    if (testArray.includes(undefined)) return false;
    console.log(testArray);
    if (!(Array.from(new Set(testArray)).length === 9)) return false;
  }

  for (let i = 0; i < 9; i++) {
    testArray = [];
    for (let j = 0; j < 9; j++) {
      const { x, y } = blockToCoord(i, j)
      testArray[j] = virtBoard[x][y];
    }
    if (testArray.includes(undefined)) return false;
    console.log(testArray);
    if (!(Array.from(new Set(testArray)).length === 9)) return false;
  }

  return true;
}

export function Sudoku({ solve, solution }: SudokuProps) {
  const [startingBoard] = useState<Board<number>>(startingBoardState);
  const [virtBoard, setVirtBoard] = useState<Board<number>>(startingBoard);

  return (
    <Puzzle title="Sudoku Puzzle">
      <div className="sudokuBoard">
        {Array.from(Array(9)).map((_, blockIndex) => (
          <div className="sudokuBlock">
            {Array.from(Array(9)).map((_, cellIndex) => {
              const { x, y } = blockToCoord(blockIndex, cellIndex);
              if (startingBoard[x][y]) {
                // not editable
                return (
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    {startingBoard[x][y]}
                  </div>
                );
              }
              return (
                <div className="sudokuCell" id="sudokuCell">
                  <input
                    className="sudokuNum"
                    type="text"
                    // inputmode="numeric"
                    // pattern="[0-9]*"
                    onChange={(e) => {
                      const { x, y } = blockToCoord(blockIndex, cellIndex);
                      const { blockNum, cellNum } = coordToBlock(x, y);
                      // const newVal = Number(e.target.value);
                      // console.log("Location: ", blockIndex, cellIndex);
                      // console.log("Coordinates: ", x, y);
                      // console.log("BlockVal: ", blockNum, cellNum);
                      

                      virtBoard[x][y] = validInput(e.target.value);

                      e.target.value = isNaN(virtBoard[x][y])
                        ? ""
                        : virtBoard[x][y];

                      setVirtBoard(virtBoard);

                      console.log(virtBoard);
                    }}
                    value={
                      virtBoard[blockToCoord(blockIndex, cellIndex).x][
                        blockToCoord(blockIndex, cellIndex).y
                      ] //|| ""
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
            console.log("check passed");
          } else {
            console.log("check Failed loser");
          }
        }}
      >
          check Puzzle</button>
    </Puzzle>
  );
}
