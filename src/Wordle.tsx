import React from "react";
import { Puzzle } from "./Puzzle";
import "./Wordle.css";
import { useGetWords } from "./hooks/useGetWords";

//import { WORDS_OF_LENGTH_SIX } from "./data/words";

const NUMBER_OF_GUESSES = 5;

type WordleProps = {
  solve: (solution: string) => void;
  solution?: string;
  checkString: string;
  title: string;
};

export function Wordle({ solve, solution, checkString, title }: WordleProps) {
  const wordList = useGetWords();
  const isSolved = solution !== "";
  const [potentialSolition, setPotentialSolution] = React.useState("");
  const [error, setError] = React.useState("");
  // console.log(wordlist);

  //const [lastSolution, setLastSolutuion] = React.useState("");

  const [guessedWords, setGuessedWords] = React.useState<Array<string>>([]);

  return (
    <Puzzle title={title} solution={solution}>
      <div className="wordle-board">
        {Array.from(Array(NUMBER_OF_GUESSES), (_, guessIndex) => (
          <WordleRow
            key={guessIndex}
            word={
              guessIndex >= guessedWords.length
                ? undefined
                : guessedWords[guessIndex]
            }
            checkString={checkString}
          />
        ))}
      </div>
      <form className="wordle-submit">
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
            onClick={(e) => {
              e.preventDefault();
              setError("");
              setPotentialSolution("");
              if (potentialSolition.length !== 6) {
                setError("Must be 6 letters long.");
                return;
              }

              if (!isValidWord(potentialSolition, wordList)) {
                setError("Must be a valid word.");
                return;
              }

              setGuessedWords([...guessedWords, potentialSolition]);

              if (potentialSolition !== checkString) {
                return;
              }

              solve(potentialSolition);
            }}
          />
        </label>
        {/* display error */}
        {error ? <div className="error">{error}</div> : undefined}
      </form>
    </Puzzle>
  );
  /*
  return (
    <Puzzle title="Wordle" solution={solution}>
      <div className="wordleBoard">
        {Array.from(Array(30)).map((word) => (
          <div className="wordleCell" style={{ backgroundColor: "red" }}></div>
        ))}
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
  */
}

type WordleRowProps = {
  word: string | undefined;
  checkString: string;
};

function WordleRow({ word, checkString }: WordleRowProps) {
  const formattedWord = formatGuessedWord(word);
  return (
    <div className="wordle-row">
      {formattedWord.map((letter, index) => (
        <WordleLetter
          key={index}
          letter={letter}
          checkString={checkString}
          index={index}
        />
      ))}
    </div>
  );
}

function formatGuessedWord(word: string | undefined): Array<string> {
  // takes a string or undefined, should return an array of length 6 of single character strings
  // so that it can be formatted as 6 grid squares in the wordle row component

  if (word === undefined) {
    return Array.from(Array(6), () => " ");
  }

  return Array.from(word);
}

function isValidWord(word: string, wordList: Array<string>): boolean {
  return wordList.includes(word);
}

type WordleLetterProps = {
  letter: string;
  checkString: string;
  index: number;
};

function WordleLetter({ letter, checkString, index }: WordleLetterProps) {
  const letterStyle = styleLetter(letter, checkString, index);
  return <span className={`wordle-tile ${letterStyle}`}>{letter}</span>;
}

function styleLetter(letter: string, checkString: string, index: number) {
  //1. empty tile
  //2. letter not used
  //3. letter in word not in position
  //4. letter in word and in position

  if (letter === " ") return "tile-empty";

  if (!checkString.includes(letter)) return "tile-not-used";

  if (checkString[index] === letter) return "tile-correct-position";

  return "tile-incorrect-position";
}
