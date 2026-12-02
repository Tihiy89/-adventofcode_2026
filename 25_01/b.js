import { input_a as input_a } from "./input.js";
console.time("part B");

const arr = input_a().split("\n");
const r = arr.reduce((acc, i, ind) => {
  let iind = acc.findIndex(item => item.num == i);
  if (iind == -1) { 
    iind = acc.length;
    acc.push({ num: i, count: 0 });
  }    
  acc[iind].count++;
  return acc;
}, []);
r.sort((a, b) => b.count - a.count);
r.reverse();

console.log("B", +r[0].num * +r[1].num * +r[2].num);
console.timeEnd("part B");
