importScripts("interpreter.js");
onmessage = ({ data: { code, tests } }) => {
  try {
    for (let i = 0; i < tests.length; i++) {
      const [a, k, answer] = tests[i];
      const vm = new JSInterpreter(
        code + "\n;solve(" + JSON.stringify(a) + "," + k + ");",
      );
      let steps = 0;
      while (vm.step())
        if (++steps > 150000)
          throw Error("Step limit reached. Check your loop conditions.");
      if (vm.value !== answer) {
        postMessage({ i, got: String(vm.value).slice(0, 80) });
        return;
      }
    }
    postMessage({ passed: true });
  } catch (err) {
    postMessage({ error: String(err).slice(0, 240) });
  }
};
