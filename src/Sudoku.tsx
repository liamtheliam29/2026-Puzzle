import { useState } from "react";
import "./Sudoku.css";
import { Puzzle } from "./Puzzle";

type Board<T> = Array<Array<undefined | T>>;

const startingBoardState: Board<number>;

//assumed values between 0-8
function blockToCoord(blockNum: number, cellNum: number) {
  return {
    x: Math.floor(blockNum / 3) * 3 + Math.floor(cellNum / 3),
    y: (blockNum % 3) * 3 + (cellNum % 3),
  };
}

function validInput(inputVal: string): number | undefined {
  const numVal = Number(inputVal);
  if (isNaN(numVal)) return undefined;
  if (numVal > 9 || numVal < 1) return undefined;

  return numVal;
}

function checkBoardState(virtBoard: Board<number>) {

}

export function Sudoku() {
  const [virtBoard, setVirtBoard] = useState<Board<number>>(
    // Array.from(Array(9)).map(() => Array.from(Array(9))),
  );

  return (
    <Puzzle title="Sudoku Puzzle">
      <div className="sudokuBoard">
        {Array.from(Array(9)).map((_, blockIndex) => (
          <div className="sudokuBlock">
            {Array.from(Array(9)).map((_, cellIndex) => (
              <div className="sudokuCell" id="sudokuCell">
                <input
                  className="sudokuNum"
                  type="text"
                  // inputmode="numeric"
                  // pattern="[0-9]*"
                  onChange={(e) => {
                    const { x, y } = blockToCoord(blockIndex, cellIndex);
                    // const newVal = Number(e.target.value);
                    // console.log("Location: ", blockIndex, cellIndex);
                    // console.log("Coordinates: ", x, y);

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
            ))}
          </div>
        ))}
      </div>
    </Puzzle>
  );
}
