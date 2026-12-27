import React from "react";

async function getWords() {
  const resp = await fetch("/2026-Puzzle/words-len-6.txt");
  const words = await resp.text();
  //  console.log(words);
  return words.split("\n");
}

export function useGetWords() {
  const [words, setWords] = React.useState<Array<string>>([]);

  React.useEffect(() => {
    getWords().then((words) => setWords(words));
  }, []);

  return words;
}
