import { input_a as input_a } from "./input.js";
console.time("part A");

const program = input_a().split("");
const map = 'roygbv'.split("");
let pos = 0;

program.map((item) => { 
  let ind = map.findIndex(m => m == item); 
  const this_pos = pos % map.length;
  if (this_pos >= ind) { 
    ind += map.length;
  }
  const step = ind - this_pos;
  pos += step;
})






console.log("A", pos);
console.timeEnd("part A");
