let lab, runner;
function diagnose(t) {
  const recent = rows(t).slice(-5),
    n = recent.length;
  if (!n)
    return "No results yet. Try the first challenge to establish a baseline.";
  const count = (f) => recent.filter(f).length;
  if (count((x) => x.issue === "syntax") >= 2)
    return "Repeated code errors suggest an implementation gap. Trace one loop by hand before resubmitting.";
  if (count((x) => x.o >= 2) >= 2) {
    const gap = order(t).find((i) => i !== t && M[i] < 70);
    return gap !== undefined
      ? "Review " +
          topics[gap] +
          " first. It is below 70% and may explain these missed problems."
      : "Try the worked example and trace a boundary case. Repeated misses suggest the approach needs review.";
  }
  if (count((x) => x.o === 1) >= 2)
    return "You solved several with hints. Rebuild the solution without the hint to check recall.";
  if (count((x) => x.r >= 2) >= 2)
    return "Frequent retries suggest a testing gap. Try an empty or single-item input before submitting.";
  if (count((x) => x.m > 25 + 15 * x.d) >= 2)
    return "Recent solves took longer than the practice target. Rehearse the core loop before adding complexity.";
  return (
    "You solved " +
    count((x) => x.o === 0) +
    " of the last " +
    n +
    " independently. " +
    (M[t] >= 70
      ? "Try a harder variation or the next topic."
      : "Build consistency with another independent solve.")
  );
}
function recommend(t) {
  const a = rows(t),
    last = a.at(-1);
  if (last && last.o >= 2) return Math.max(0, last.d - 1);
  if (last && last.o === 1) return last.d;
  return M[t] < 35 ? 0 : M[t] < 60 ? 1 : 2;
}
function library() {
  return (
    '<div class="grid catalog">' +
    join(
      topics.map(
        (name, t) =>
          "<article class=card>" +
          head(name, "<span class=pill>" + M[t] + "%</span>") +
          "<p>" +
          diagnose(t) +
          "</p>" +
          join(
            course[t]
              .slice(1)
              .map(
                ([title], d) =>
                  '<div class="row item">' +
                  btn(
                    (rows(t).some((x) => x.task === title && x.o < 2)
                      ? icon("circle-check-big")
                      : "") + title,
                    "practice(" + t + "," + d + ")",
                    "",
                  ) +
                  '<span class=pill style="--c:' +
                  colors[d === 2 ? 3 : d] +
                  '">' +
                  levels[d] +
                  "</span></div>",
              ),
          ) +
          "</article>",
      ),
    ) +
    "</div>"
  );
}
function practice(t, d = recommend(t)) {
  closeBox();
  if (runner) runner.terminate();
  const [title, statement, hint, solution] = course[t][d + 1],
    tests = checks[t][d];
  lab = {
    t,
    d,
    title,
    tests,
    start: Date.now(),
    tries: 0,
    help: false,
    done: false,
  };
  const a = rows(t),
    prior = a.at(-1);
  const why =
    d !== recommend(t)
      ? "You picked this level from the library."
      : !prior
        ? "Begin with the core technique."
        : prior.o >= 2
          ? "Revisit the basics after your last attempt."
          : prior.o === 1
            ? "Try this level again without help."
            : "Your mastery is " +
              M[t] +
              "%. This level builds on recent results.";
  $("main").innerHTML =
    btn(icon("arrow-left") + " Back to " + pages[page], "go(page)", "link") +
    '<section class="grid lab"><article class=card><div class="flex wrap"><span class=tag>' +
    topics[t] +
    "</span><span class=pill>" +
    levels[d] +
    "</span></div><h1>" +
    title +
    "</h1><p>" +
    why +
    "</p><h3>Learn the idea</h3><p>" +
    course[t][0] +
    "</p><h3>Your task</h3><p id=statement></p><p><small>" +
    (t >= 5
      ? "a contains directed edges [from, to, weight]. There are k vertices numbered 0 to k−1, with 2 ≤ k ≤ 5 and positive weights. Parallel edges are allowed."
      : "a has " +
        (t === 1 ? "1" : "0") +
        " to 20 integers from −100 to 100. k is an integer from 0 to 20. Ignore k unless mentioned.") +
    "</small></p><h3>Example calls</h3>" +
    join(
      tests
        .slice(0, 2)
        .map(
          ([a, k, b]) =>
            "<pre>solve(" +
            JSON.stringify(a) +
            ", " +
            k +
            ") → " +
            b +
            "</pre>",
        ),
    ) +
    "<details id=hint><summary>Show hint · assisted solve</summary><p>" +
    hint +
    '</p></details><details id=answer><summary>Study solution · assisted solve</summary><pre></pre></details></article><article class="card editor">' +
    head("JavaScript", "<span class=muted>ES5 · use var</span>") +
    "<p>Return a number. Run examples for free. Submit to check all " +
    tests.length +
    ' cases and record your result.</p><textarea aria-label="Solution code" spellcheck=false maxlength=6000></textarea><div class="flex wrap">' +
    btn(icon("play") + "Run examples", "judge(false)") +
    btn("Submit code " + icon("arrow-right"), "judge(true)", "btn primary") +
    "</div><pre aria-live=polite id=feedback>Ready to test your solution.</pre><div id=next>" +
    btn("Finish as abandoned", "finishLab(3)", "muted") +
    "</div></article></section>";
  $("#statement").textContent = statement;
  $("#answer pre").textContent = solution.replaceAll(";", ";\n");
  $("textarea").value =
    t === 0 && d === 0
      ? "function solve(a, k) {\n  var total = 0;\n  for (var i = 0; i < a.length; i++) {\n    // Add a[i] to total here.\n  }\n  return total;\n}"
      : "function solve(a, k) {\n  // Write your solution here\n  \n}";
  for (const e of [$("#hint"), $("#answer")])
    e.ontoggle = () => {
      if (e.open) lab.help = true;
    };
  lucide.createIcons();
  scrollTo(0, 0);
}
function judge(submit) {
  if (lab.done || lab.busy) return;
  const attempt = lab;
  attempt.busy = true;
  $("#feedback").textContent = "Checking…";
  const w = (runner = new Worker("judge.js"));
  let timer = setTimeout(
    () =>
      end({ error: "Time limit reached. Check for a loop that never ends." }),
    4500,
  );
  w.onmessage = (e) => end(e.data);
  w.onerror = () =>
    end(
      { error: "Could not load the judge. Reload the page and try again." },
      true,
    );
  w.postMessage({
    code: $("textarea").value,
    tests: submit ? lab.tests : lab.tests.slice(0, 2),
  });
  function end(result, offline = false) {
    clearTimeout(timer);
    w.terminate();
    if (attempt !== lab || !$("#feedback") || !attempt.busy) return;
    lab.busy = false;
    let msg = result.error;
    if (result.passed)
      msg = submit
        ? "All " + lab.tests.length + " tests passed!"
        : "Both examples passed. Submit when ready.";
    else if (!msg) {
      let [a, k, b] = lab.tests[result.i];
      msg =
        "Test " +
        (result.i + 1) +
        " failed\nsolve(" +
        JSON.stringify(a) +
        ", " +
        k +
        ")\nExpected " +
        b +
        " · Received " +
        result.got +
        "\n" +
        tips[lab.t];
    }
    $("#feedback").textContent = msg;
    if (!submit || offline) return;
    if (result.passed) return finishLab(lab.help ? 1 : 0);
    lab.tries++;
    lab.issue = result.error ? "syntax" : "logic";
    recordLab(2);
    $("#next").innerHTML =
      "<p>Attempt saved. Edit your code and resubmit, or " +
      btn("review your path", "go(1)", "link inline") +
      ".</p>";
  }
}
function recordLab(o) {
  const { t, d, title, start, tries, issue } = lab;
  const row = {
    t,
    d,
    task: title,
    m: Math.max(1, Math.ceil((Date.now() - start) / 60000)),
    r: Math.max(0, tries - (o === 2 ? 1 : 0)),
    o,
    issue,
    date: today(),
    contest: false,
    after: true,
  };
  if (lab.row) Object.assign(lab.row, row);
  else {
    p.rows.push(row);
    lab.row = row;
  }
  save();
  compute();
}
function finishLab(o) {
  if (lab.busy || lab.done) return;
  lab.done = true;
  recordLab(o);
  $(".editor textarea").readOnly = true;
  document
    .querySelectorAll(".editor .flex button")
    .forEach((b) => (b.disabled = true));
  $("#next").innerHTML =
    "<h3>" +
    outcomes[o] +
    " · " +
    M[lab.t] +
    "% mastery</h3><p>" +
    diagnose(lab.t) +
    '</p><div class="flex wrap block">' +
    btn("Next · " + topics[focus], "practice(focus)", "btn primary") +
    btn("View path", "go(1)") +
    "</div>";
}
function historyBars() {
  return join(
    topics.map((name, i) => {
      let a = rows(i),
        before = a.filter((x) => !x.after),
        guided = a.filter((x) => x.after);
      return (
        '<div class=topic style="--c:' +
        colors[i % 5] +
        '"><div class=row>' +
        btn(name, "practice(" + i + ")", "") +
        "<b>" +
        (before.length ? score(before) + "%" : "—") +
        " → " +
        M[i] +
        '%</b></div><div class=track><div style="width:' +
        M[i] +
        '%"></div></div><small>Baseline → current · ' +
        guided.filter((x) => !x.o).length +
        " independent solves on path</small></div>"
      );
    }),
  );
}
