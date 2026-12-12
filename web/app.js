const $ = (s) => document.querySelector(s),
  icon = (n) => '<i data-lucide="' + n + '"></i>',
  colors = ["#54e6bd", "#a693ff", "#63b7ff", "#ffae60", "#ed8fd2"],
  topics = [
    "Arrays",
    "Sorting",
    "Binary Search",
    "Two Pointers",
    "Dynamic Programming",
    "Graphs",
    "BFS & DFS",
    "Shortest Paths",
  ],
  deps = [[], [0], [1], [1], [0], [0], [5], [6]],
  tips = [
    "Trace the index and value at each step.",
    "Choose an ordering and explain what it guarantees.",
    "Write down which half can be discarded before coding.",
    "Explain when each pointer should move.",
    "Define the state and base cases before writing a transition.",
    "Sketch the adjacency list for a small example.",
    "Track when a node enters the visited set.",
    "Check edge weights before choosing a traversal.",
  ],
  pages = [
    "Dashboard",
    "Learning Path",
    "Concept Map",
    "Analytics",
    "Practice",
  ],
  icons = [
    "layout-dashboard",
    "route",
    "network",
    "chart-no-axes-combined",
    "code",
  ],
  levels = ["Easy", "Medium", "Hard"],
  outcomes = ["Independent solve", "Solved with help", "Failed", "Abandoned"],
  today = () => new Date().toISOString().slice(0, 10);
let page = 0,
  p,
  R,
  M,
  path,
  focus;
const save = () => {
    if (!guest) localStorage.setItem(profileKey, JSON.stringify(p));
  },
  pct = (n) => Math.round(n * 100) + "%",
  avg = (a) => a.reduce((x, y) => x + y, 0) / (a.length || 1),
  sol = (a) => a.filter((x) => x.o < 2),
  rate = (a) => (a.length ? pct(sol(a).length / a.length) : "—"),
  time = (a) =>
    sol(a).length ? Math.round(avg(sol(a).map((x) => x.m))) + " min" : "—",
  rows = (t, a = R) => a.filter((x) => x.t === t),
  score = (a) =>
    Math.round(
      a
        .slice(-10)
        .reduce(
          (s, x) =>
            s * 0.6 +
            0.4 *
              Math.max(
                0,
                [95, 58, 12, 0][x.o] +
                  (x.o < 2
                    ? x.d * 5 - x.r * 4 - Math.max(0, x.m - 25 - x.d * 15) * 0.4
                    : 0),
              ),
          0,
        ),
    ),
  box = (n, c = 0) =>
    '<span class="icon" style="--c:' +
    colors[c % 5] +
    '">' +
    icon(n) +
    "</span>",
  btn = (s, f, c = "btn") =>
    '<button class="' + c + '" onclick="' + f + '">' + s + "</button>",
  link = (s, i) => btn(s + icon("arrow-right"), "go(" + i + ")", "link"),
  head = (a, b = "") => "<div class=row><h2>" + a + "</h2>" + b + "</div>",
  options = (a, n) =>
    a
      .map(
        (v, i) =>
          '<option value="' +
          i +
          '" ' +
          (i === n ? "selected" : "") +
          ">" +
          v +
          "</option>",
      )
      .join(""),
  join = (a) => a.join("");
function order(t) {
  return [...new Set([...deps[t].flatMap(order), t])];
}
function go(i) {
  if (runner) runner.terminate();
  lab = null;
  page = i;
  render();
  scrollTo(0, 0);
}
function compute() {
  R = p.rows.slice().sort((a, b) => a.date.localeCompare(b.date));
  M = topics.map((_, i) => score(rows(i)));
  path = order(p.goal);
  focus = path.find((i) => M[i] < 70) ?? p.goal;
}
function render() {
  compute();
  $("#bar").innerHTML =
    '<div class="logo flex">' +
    icon("square-terminal") +
    "AlgoPath</div><nav>" +
    join(
      pages.map((s, i) =>
        btn(icon(icons[i]) + s, "go(" + i + ")", page === i ? "on" : ""),
      ),
    ) +
    "</nav>" +
    btn(
      "<span class=avatar>" +
        p.name.slice(0, 2).toUpperCase() +
        "</span>" +
        p.name +
        icon("chevron-down"),
      "profiles()",
      "",
    );
  $("main").innerHTML =
    "<div class=row><div><h1>" +
    (page
      ? pages[page]
      : (R.length ? "Welcome back, " : "Welcome, ") + p.name + "!") +
    "</h1><p>" +
    [
      R.length
        ? "Your competitive programming progress at a glance."
        : "Solve your first challenge here. Your path updates automatically.",
      "Build toward " + topics[p.goal] + ". Reach 70% mastery to advance.",
      "Follow the prerequisites from left to right. Select a goal to update your path.",
      "Compare your results and review past attempts.",
      "Choose a challenge or follow the recommended path.",
    ][page] +
    "</p></div>" +
    btn(icon("plus") + "Log past result", "logForm()", "btn primary") +
    "</div>" +
    [dashboard, learning, mapView, analytics, library][page]();
  lucide.createIcons();
}
function hero() {
  return (
    '<div class="card hero"><img src="peak.svg" alt=""><section><div class="tag flex">' +
    icon("crosshair") +
    "Today’s focus</div><h2>" +
    topics[focus] +
    "</h2><p>" +
    (focus !== p.goal
      ? "Strengthen this prerequisite for " + topics[p.goal] + ". "
      : "") +
    tips[focus] +
    '</p><div class="flex actions">' +
    btn(
      icon("play") + "Start practice",
      "practice(" + focus + ")",
      "btn primary",
    ) +
    btn("Why this topic? " + icon("circle-help"), "why()", "") +
    "</div></section></div>"
  );
}
function stats() {
  let days = new Set(R.map((x) => x.date)),
    st = 0;
  while (
    days.has(
      new Date(Date.now() - 86400000 * (st + (!days.has(today()) ? 1 : 0)))
        .toISOString()
        .slice(0, 10),
    )
  )
    st++;
  return (
    "<div class=stats>" +
    join(
      ["Solved attempts", "Success rate", "Avg. solve time", "Day streak"].map(
        (s, i) => {
          let data = Array.from({ length: 14 }, (_, j) =>
              R.filter(
                (x) =>
                  x.date ===
                  new Date(Date.now() - 86400000 * (13 - j))
                    .toISOString()
                    .slice(0, 10),
              ),
            ).map(
              (a) =>
                [
                  sol(a).length,
                  sol(a).length / (a.length || 1),
                  avg(sol(a).map((x) => x.m)),
                  a.length,
                ][i],
            ),
            points = data
              .map(
                (v, j) =>
                  j * 8 + "," + (37 - (31 * v) / (Math.max(...data) || 1)),
              )
              .join(" ");
          return (
            '<div class="card stat"><div class=flex>' +
            box(["circle-check-big", "target", "timer", "flame"][i], i) +
            "<small>" +
            s +
            "</small></div><strong>" +
            [sol(R).length, rate(R), time(R), st][i] +
            '</strong><svg class=spark viewBox="0 0 104 42" style="color:' +
            colors[i] +
            '"><defs><linearGradient id="g' +
            i +
            '" x2="0" y2="1"><stop stop-color="currentColor" stop-opacity=".35"/><stop offset="1" stop-color="currentColor" stop-opacity="0"/></linearGradient></defs><polygon points="0,42 ' +
            points +
            ' 104,42" fill="url(#g' +
            i +
            ')"/><polyline points="' +
            points +
            '" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-width="2.3"/></svg></div>'
          );
        },
      ),
    ) +
    "</div>"
  );
}
function steps() {
  return join(
    path.map(
      (t, i) =>
        '<div class="row item"><div class=flex>' +
        box(
          M[t] >= 70 ? "check" : t === focus ? "play" : "circle-dashed",
          M[t] >= 70 ? 0 : 2,
        ) +
        "<div><h3>" +
        topics[t] +
        "</h3><small>Stage " +
        (i + 1) +
        " · " +
        M[t] +
        "% mastery</small></div></div>" +
        btn(
          (M[t] >= 70 ? "Mastered" : t === focus ? "In progress" : "Up next") +
            icon("chevron-right"),
          "practice(" + t + ")",
          "pill",
        ) +
        "</div>",
    ),
  );
}
function bars(ids) {
  return join(
    ids.map(
      (t, i) =>
        '<div class=topic style="--c:' +
        colors[i % 5] +
        '"><div class=row>' +
        btn(topics[t], "practice(" + t + ")", "") +
        "<b>" +
        M[t] +
        '%</b></div><div class=track><div style="width:' +
        M[t] +
        '%"></div></div></div>',
    ),
  );
}
function dashboard() {
  return (
    hero() +
    stats() +
    "<div class=grid><div class=card>" +
    head("Learning path", link("View path", 1)) +
    steps() +
    "</div><div class=card>" +
    head("Topic mastery", link("View all", 3)) +
    bars([0, 1, 2, 3, 4]) +
    "</div></div>"
  );
}
function learning() {
  return (
    hero() +
    "<div class=card>" +
    head("What to work on") +
    "<p>" +
    diagnose(p.goal) +
    "</p>" +
    (focus === p.goal ? "" : "<p>" + diagnose(focus) + "</p>") +
    "</div>" +
    "<div class=grid><div class=card>" +
    head("Your stages", link("Change goal", 2)) +
    steps() +
    "</div><div class=card>" +
    head("How to advance") +
    "<p>Mastery weights your last 10 results, favoring recent independent solves. Harder solves earn more credit. Retries, hints and extra time reduce it. Failures can reopen earlier stages.</p><p>For each stage, explain your approach, code it, then try another problem without hints.</p></div></div>"
  );
}
function mapView() {
  return (
    '<div class="card block">' +
    join(
      topics.map(
        (s, i) =>
          '<div class="row item"><div class="flex wrap">' +
          join(
            order(i)
              .map((t) =>
                btn(
                  topics[t] + " " + M[t] + "%",
                  "practice(" + t + ")",
                  "pill",
                ),
              )
              .join("→")
              .split(""),
          ) +
          "</div>" +
          btn(
            i === p.goal ? "Current goal" : "Set goal",
            "p.goal=" + i + ";save();go(1)",
            "btn",
          ) +
          "</div>",
      ),
    ) +
    "</div>"
  );
}
function modal(title, html) {
  let d = $("dialog");
  d.innerHTML = head(title, btn(icon("x"), "closeBox()", "muted")) + html;
  d.showModal();
  lucide.createIcons();
}
function closeBox() {
  $("dialog").close();
}
function why() {
  if (!R.length)
    return modal(
      "Your first step",
      "<p>" +
        topics[focus] +
        " is the starting point for " +
        topics[p.goal] +
        ". Begin with an easy problem so we can estimate your level.</p>" +
        btn("Start practice", "practice(" + focus + ")", "btn primary"),
    );
  let a = rows(focus),
    g = rows(p.goal).filter((x) => x.o >= 2).length;
  modal(
    "Why " + topics[focus] + "?",
    "<p>" +
      g +
      " failed or abandoned attempts on " +
      topics[p.goal] +
      ". " +
      (focus !== p.goal
        ? topics[focus] +
          " is the first prerequisite below 70%. This is a possible gap to test."
        : "Your goal is " + topics[p.goal] + ".") +
      "</p><p>" +
      a.length +
      " attempts · " +
      M[focus] +
      "% mastery · " +
      a.filter((x) => x.o === 0).length +
      " independent solves.</p><p>" +
      tips[focus] +
      "</p>" +
      btn("Practice now", "practice(" + focus + ")", "btn primary"),
  );
}
function logForm(t = focus, d = 0, after = false) {
  modal(
    "Log practice",
    '<form onsubmit="record(event)">' +
      [
        ["Topic", "t", topics, t],
        ["Difficulty", "d", levels, d],
        ["Result", "o", outcomes, 0],
        ["Source", "contest", ["Practice", "Completed contest"], 0],
        [
          "Learning phase",
          "after",
          ["Before this path", "Following this path"],
          after ? 1 : 0,
        ],
      ]
        .map(
          ([s, n, a, i]) =>
            "<label>" +
            s +
            '<select name="' +
            n +
            '">' +
            options(a, i) +
            "</select></label>",
        )
        .join("") +
      '<div class=flex><label>Minutes<input type=number name=m required min=1 max=1440 value=25></label><label>Retries<input type=number required min=0 max=999 name=r value=0></label></div><label>Date<input type=date name=date required max="' +
      today() +
      '" value="' +
      today() +
      '"></label><button class="btn primary">Save result</button></form>',
  );
}
function record(e) {
  e.preventDefault();
  let x = Object.fromEntries(new FormData(e.target));
  for (let k in x) if (k !== "date") x[k] = +x[k];
  p.rows.push(x);
  save();
  closeBox();
  render();
  modal(
    "Result saved",
    "<p>" +
      topics[x.t] +
      " mastery is now " +
      M[x.t] +
      "%. Your next focus is " +
      topics[focus] +
      ".</p>" +
      btn("Continue", "closeBox()", "btn primary"),
  );
}
function summary(a) {
  return (
    a.length +
    " attempts · " +
    rate(a) +
    " solved · " +
    time(a) +
    " per solve · " +
    avg(a.map((x) => x.r)).toFixed(1) +
    " retries on average · " +
    a.filter((x) => x.o === 3).length +
    " abandoned"
  );
}
function analytics() {
  return (
    "<div class=block>" +
    stats() +
    "</div><div class=grid><div class=card>" +
    head("Learning progress") +
    join(
      [
        "Before this path",
        "Following this path",
        ...levels,
        "Completed contests",
      ].map(
        (s, i) =>
          "<div class=item><b>" +
          s +
          "</b><p>" +
          summary(
            R.filter((x) =>
              i < 2 ? +x.after === i : i === 5 ? x.contest : x.d === i - 2,
            ),
          ) +
          "</p></div>",
      ),
    ) +
    "</div><div class=card>" +
    head("Mastery over time") +
    historyBars() +
    '</div></div><div class="card block">' +
    head("Attempt history") +
    (R.length
      ? join(
          R.slice()
            .reverse()
            .map(
              (x) =>
                '<div class="row item"><b>' +
                topics[x.t] +
                (x.task ? " · " + x.task : "") +
                " · " +
                levels[x.d] +
                "</b><small>" +
                x.date +
                " · " +
                (x.contest ? "Contest" : "Practice") +
                " · " +
                outcomes[x.o] +
                " · " +
                x.m +
                " min · " +
                x.r +
                " retries</small></div>",
            ),
        )
      : "<p>Log a result to get started.</p>") +
    "</div>"
  );
}
