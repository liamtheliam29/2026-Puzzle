import { useState } from "react";
import { Puzzle } from "./Puzzle";
import "./Skyscraper.css"

type SkyscraperProps = {
  solve: (solution: string) => void;
  solution?: string;
  title: string;
};

type Board<T> = Array<Array<undefined | T>>;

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

//assumed values between 0-8
function blockToCoord(blockNum: number, cellNum: number) {
  return {
    x: Math.floor(blockNum / 3) * 3 + Math.floor(cellNum / 3),
    y: (blockNum % 3) * 3 + (cellNum % 3),
  };
}

// //assumed values between 0-8
// function coordToBlock(x: number, y: number) {
//   return {
//     blockNum: Math.floor(x / 3) * 3 + Math.floor(y / 3),
//     cellNum: (y % 3) + (x % 3) * 3,
//   };
// }

function validInput(inputVal: string): number | undefined {
  const numVal = Number(inputVal);
  if (isNaN(numVal)) return undefined;
  if (numVal > 6 || numVal < 1) return undefined;

  return numVal;
}

function checkBoardState(virtBoard: Board<number>) {
  let testArray: number[] = [];

  for (let i = 0; i < 6; i++) {
    testArray = [];
    for (let j = 0; j < 6; j++) {
      testArray[j] = virtBoard[i][j];
    }
    if (testArray.includes(undefined)) return false;
    if (!(Array.from(new Set(testArray)).length === 9)) return false;
  }

  for (let i = 0; i < 6; i++) {
    testArray = [];
    for (let j = 0; j < 6; j++) {
      testArray[j] = virtBoard[j][i];
    }
    if (testArray.includes(undefined)) return false;
    if (!(Array.from(new Set(testArray)).length === 9)) return false;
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
  const [startingBoard] = useState<Board<number>>(startingBoardState);
  const [virtBoard, setVirtBoard] = useState<Board<number>>(startingBoard.slice(0, 7).map(row => row.slice(0, 7)));

  return (
    <Puzzle title={title} solution={solution}>
      <div className="skyscraper-board">
        {Array.from(Array(8)).map((_, colIndex) => (
          <div>
            {Array.from(Array(8)).map((_, rowIndex) => {
                // const { x, y } = blockToCoord(rowIndex, colIndex);

                if (rowIndex === 0 || rowIndex ===7 || colIndex === 0 || colIndex === 7) {
                    return (
                        <div
                            className="skyscraper-outer-cells"
                            // style={{
                            // display: "flex",
                            // alignItems: "center",
                            // justifyContent: "center",
                            // // border: "2px green solid"
                            // }}
                        >
                            {startingBoard[rowIndex][colIndex]}
                        </div>
                    )
                }

              if (startingBoard[rowIndex][colIndex]) {
                // not editable
                return (
                  <div className="skyscraper-inner-cells"
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    {startingBoard[rowIndex][colIndex]}
                  </div>
                );
              }
              return (
                <div className="skyscraper-inner-cells">
                  <input
                    className="skyscraper-input-cells"
                    type="text"
                    // onChange={(e) => {
                    // //   const { x, y } = blockToCoord(blockIndex, cellIndex);
                    // //   const { blockNum, cellNum } = coordToBlock(x, y);
                    //   // const newVal = Number(e.target.value);
                    //   // console.log("Location: ", blockIndex, cellIndex);
                    //   // console.log("Coordinates: ", x, y);
                    //   // console.log("BlockVal: ", blockNum, cellNum);

                    //   virtBoard[x][y] = validInput(e.target.value);

                    //   e.target.value = isNaN(virtBoard[x][y])
                    //     ? ""
                    //     : virtBoard[x][y];

                    //   setVirtBoard(virtBoard);

                    //   console.log(virtBoard);
                    // }}
                    // value={
                    //   virtBoard[blockToCoord(blockIndex, cellIndex).x][
                    //     blockToCoord(blockIndex, cellIndex).y
                    //   ]
                    // }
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
            solve("solved!");
            // console.log("check passed");
          }
        }}
      >
        check Puzzle
      </button>
    </Puzzle>
  );
}
