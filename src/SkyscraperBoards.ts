import type { Board } from "./types";

//53
export const skyscraperBoard1: Board<number> = Array.from(Array(8)).map(() =>
  Array.from(Array(8)),
);

skyscraperBoard1[0][2] = 4;
skyscraperBoard1[0][3] = 3;
skyscraperBoard1[0][4] = 3;
skyscraperBoard1[1][0] = 3;
skyscraperBoard1[2][2] = 4;
skyscraperBoard1[2][7] = 2;
skyscraperBoard1[3][7] = 4;
skyscraperBoard1[4][0] = 2;
skyscraperBoard1[5][7] = 5;
skyscraperBoard1[6][6] = 2;
skyscraperBoard1[7][2] = 1;
skyscraperBoard1[7][5] = 4;

//52
export const skyscraperBoard2: Board<number> = Array.from(Array(8)).map(() =>
  Array.from(Array(8)),
);

skyscraperBoard2[0][5] = 3;
skyscraperBoard2[1][7] = 4;
skyscraperBoard2[2][0] = 2;
skyscraperBoard2[2][4] = 4;
skyscraperBoard2[3][6] = 3;
skyscraperBoard2[4][0] = 1;
skyscraperBoard2[5][3] = 1;
skyscraperBoard2[5][7] = 3;
skyscraperBoard2[6][0] = 4;
skyscraperBoard2[7][5] = 3;
skyscraperBoard2[7][6] = 3;


//54
export const skyscraperBoard3: Board<number> = Array.from(Array(8)).map(() =>
  Array.from(Array(8)),
);

skyscraperBoard3[0][2] = 4;
skyscraperBoard3[0][5] = 3;
skyscraperBoard3[0][6] = 3;
skyscraperBoard3[1][0] = 1;
skyscraperBoard3[1][5] = 2;
skyscraperBoard3[2][7] = 3;
skyscraperBoard3[3][0] = 2;
skyscraperBoard3[3][4] = 3;
skyscraperBoard3[4][0] = 4;
skyscraperBoard3[4][7] = 1;
skyscraperBoard3[5][7] = 3;
skyscraperBoard3[7][1] = 4;
skyscraperBoard3[7][2] = 2;
skyscraperBoard3[7][3] = 3;
skyscraperBoard3[7][5] = 3;
skyscraperBoard3[7][6] = 3;


//51
export const skyscraperBoard4: Board<number> = Array.from(Array(8)).map(() =>
  Array.from(Array(8)),
);

skyscraperBoard4[0][1] = 3;
skyscraperBoard4[0][2] = 5;
skyscraperBoard4[0][3] = 2;
skyscraperBoard4[0][6] = 1;
skyscraperBoard4[1][0] = 4;
skyscraperBoard4[2][0] = 4;
skyscraperBoard4[3][4] = 6;
skyscraperBoard4[4][0] = 3;
skyscraperBoard4[4][7] = 3;
skyscraperBoard4[5][4] = 2;
skyscraperBoard4[5][7] = 3;
skyscraperBoard4[6][1] = 1;


//50
export const skyscraperBoard5: Board<number> = Array.from(Array(8)).map(() =>
  Array.from(Array(8)),
);

skyscraperBoard5[0][4] = 6;
skyscraperBoard5[0][6] = 2;
skyscraperBoard5[1][0] = 4;
skyscraperBoard5[2][7] = 3;
skyscraperBoard5[4][7] = 4;
skyscraperBoard5[5][5] = 3;
skyscraperBoard5[5][7] = 4;
skyscraperBoard5[6][0] = 3;
skyscraperBoard5[7][5] = 2;
skyscraperBoard5[7][6] = 4;
