let profileKey,
  guest = false;
const brand =
  '<div class="logo flex">' + icon("square-terminal") + "AlgoPath</div>";
async function start() {
  try {
    const res = await fetch("/me", { cache: "no-store" });
    if (!res.ok) throw Error();
    const { key } = await res.json();
    if (!key) return welcome();
    profileKey = "ap2-" + key;
    const stored = localStorage.getItem(profileKey);
    if (stored) {
      p = JSON.parse(stored);
      return go(0);
    }
    setup();
  } catch {
    welcome(
      "Sign-in is temporarily unavailable. Refresh to retry or try guest mode.",
    );
  }
}
function welcome(msg = "") {
  $("#bar").innerHTML =
    brand +
    '<a class="btn" target="_top" href="/signin-with-chatgpt">Log in ' +
    icon("arrow-right") +
    "</a>";
  $("main").innerHTML =
    '<div class="splash"><div class="intro"><div class="tag flex">' +
    icon("route") +
    ' Competitive programming</div><h1>Find your next<br><em>coding challenge.</em></h1><p>Learn the idea, write code and test it here. Your practice plan adapts after every challenge.</p><div class="flex wrap actions"><a class="btn primary" target="_top" href="/signin-with-chatgpt">Sign in with ChatGPT ' +
    icon("arrow-right") +
    "</a>" +
    btn("Start free as guest", "setup(true)") +
    "</div><p><small>" +
    (msg || "Guest progress lasts until you reload or leave.") +
    '</small></p></div></div><div class="guide">' +
    join(
      ["Choose your goal", "Practice step by step", "See your progress"].map(
        (s, i) =>
          '<div class="card">' +
          box(["target", "route", "chart-no-axes-combined"][i], i) +
          "<h2>" +
          s +
          "</h2><p>" +
          [
            "Start with arrays or build toward advanced algorithms.",
            "Follow prerequisites and get a problem at your level.",
            "Compare accuracy, speed and independent solves.",
          ][i] +
          "</p></div>",
      ),
    ) +
    "</div>";
  lucide.createIcons();
}
function leave() {
  return guest
    ? btn("Exit guest mode", "location.reload()")
    : '<a class="btn" target="_top" href="/signout-with-chatgpt">Log out</a>';
}
function setup(isGuest = false) {
  guest = isGuest;
  $("#bar").innerHTML = brand + leave();
  $("main").innerHTML =
    '<div class="card setup"><div class="tag">Getting started</div><h1>Welcome to AlgoPath</h1><p>Let’s build your first learning path.</p><form onsubmit="begin(event)"><label>What should we call you?<input autocomplete="given-name" required maxlength="26" placeholder="Your name"></label><label>What do you want to learn?<select>' +
    options(topics, 2) +
    '</select></label><p id=route></p><button class="btn primary">Start learning ' +
    icon("arrow-right") +
    "</button></form><small>" +
    (guest
      ? "Guest session · Progress disappears when you leave."
      : "Your name and results are saved for this account on this browser only.") +
    "</small></div>";
  let goal = $("select");
  goal.onchange = () =>
    ($("#route").textContent = order(+goal.value)
      .map((t) => topics[t])
      .join(" → "));
  goal.onchange();
  lucide.createIcons();
}
function begin(e) {
  e.preventDefault();
  let field = $("input"),
    name = field.value.trim();
  if (!name || /[<>&]/.test(name)) {
    field.setCustomValidity(
      "Enter a name without angle brackets or ampersands.",
    );
    field.oninput = () => field.setCustomValidity("");
    field.reportValidity();
    return;
  }
  p = { name, goal: +$("select").value, rows: [] };
  save();
  go(0);
}
function profiles() {
  modal(
    p.name,
    "<p>" +
      (guest
        ? "Guest session. Leaving clears this session."
        : "Progress is saved for your account in this browser.") +
      "</p>" +
      leave(),
  );
}
window.addEventListener("pageshow", (e) => {
  if (e.persisted) location.reload();
});
start();
