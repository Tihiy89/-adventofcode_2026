import { input_a as input_a } from "./input.js";
console.time("part B");

const program = input_a().split("");
const map = 'roygbv'.split("");
const map1 = 'oygbvr'.split("");
let pos = 0;

program.sort((a, b) => { 
  const ia = map1.findIndex(m => m == a); 
  const ib = map1.findIndex(m => m == b); 
  return ib - ia;
} )
program.map((item) => { 
  let ind = map.findIndex(m => m == item); 
  const this_pos = pos % map.length;
  if (this_pos >= ind) { 
    ind += map.length;
  }
  const step = ind - this_pos;
  pos += step;
})

console.log("B", pos);
console.timeEnd("part B");
