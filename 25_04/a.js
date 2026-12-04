import { input_a as input_a } from "./input.js";
console.time("part A");

const barcodes = input_a()
  .split("\n")
  .map((i) => i.split(""));
let cost = barcodes.map((code) => {
  let cost = 1;
  // размер группы для проверки
  for (let n = 1; n <= code.length; n++) {
    let valid = true;
    // Перебор позиции внутри группы
    for (let tt = 0; tt < n; tt++) {
      //перебор групп для сравнения
      let sym = code[tt];
      for (let pos = n + tt; pos < code.length; pos += n) {
        if (sym == "?" && code[pos] != "?") {
          sym = code[pos];
        }

        if (sym != "?" && code[pos] != "?" && sym != code[pos]) {
          valid = false;
          break;
        }
      }
      if (!valid) {
        break;
      }
    }
    if (valid) {
      cost = n;
      break;
    }
  }

  return cost;
});

const cost_all = cost.reduce((i, sum) => (sum += i), 0);

console.log("A", cost_all);
console.timeEnd("part A");
