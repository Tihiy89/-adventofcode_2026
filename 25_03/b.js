import { input_a as input_a } from "./input.js";
console.time("part B");

const map = input_a().split("\n").map(i => i.split(''));
let count_three_sqrt = 0;

for (let row = 0; row < map.length; row++) { 
  for (let col = 0; col < map[row].length; col++) {

    const cell = map[row][col];
    if (cell == '#') {
      for (let c2_row = row; c2_row < map.length; c2_row++) {
        for (let c2_col = col + 1; c2_col < map[row].length; c2_col++) {
          const d_row = c2_row - row;
          const d_col = c2_col - col;

          const cell_2 = (map[row + d_row] ?? [])[col + d_col];
          const cell_3= (map[row + d_col] ?? [])[col - d_row];
          const cell_4= (map[row + d_row+d_col] ?? [])[col -d_row+ d_col];

          if (cell_2 == '#' && cell_3 == '#' && cell_4 == '#') {
             count_three_sqrt++;
          }        
        } 
      }      
    }    
  }
}

console.log("B", count_three_sqrt);
console.timeEnd("part B");
