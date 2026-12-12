import fs from "node:fs";
import vm from "node:vm";
import assert from "node:assert/strict";
import JSInterpreter from "./web/interpreter.js";
let { course, cases } = vm.runInNewContext(
  fs.readFileSync("web/course.js", "utf8") + ";({course,cases})",
);
const tests = course.map((unit, t) =>
  unit.slice(1).map((task, d) => {
    const code = "function solve(a,k){" + task[3] + "}";
    return cases(t, d).map(([a, k]) => {
      const source = code + ";solve(" + JSON.stringify(a) + "," + k + ")";
      const answer = vm.runInNewContext(source);
      let interpreter = new JSInterpreter(source);
      interpreter.run();
      assert.equal(interpreter.value, answer, task[0]);
      assert(Number.isInteger(answer));
      return [a, k, answer];
    });
  }),
);
fs.writeFileSync("web/checks.js", "const checks=" + JSON.stringify(tests));
console.log(
  "Verified",
  tests.flat().length,
  "problems and",
  tests.flat(2).length,
  "checks",
);
