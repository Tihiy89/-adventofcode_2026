import { input_a as input_a } from "./input.js";
console.time("part A");

const map = input_a().split("\n").map(i => i.split(''));
let count_three_sqrt = 0;

for (let row = 0; row < map.length; row++) { 
  for (let col = 0; col < map[row].length; col++) { 

    const cell = map[row][col];
    if (cell == '#') {
      const max_size = Math.min(map.length - row , map[row].length - col );
      for (let tt = 1; tt < max_size; tt++) { 
        if(
        map[row + tt][col + tt]== '#'
        && map[row + tt][col]== '#'
        && map[row][col + tt] == '#')
        { 
          count_three_sqrt++;
        }
        // 
      }
    }    
  }
}

console.log("A",count_three_sqrt);
console.timeEnd("part A");
