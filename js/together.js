import { createFourPicker, fourLine, rankFourMoves } from "./four-strategy.js?v=1";
import { createTicOpponent, ticLine } from "./tic-strategy.js?v=1";

(() => {
  const ticOpponent = createTicOpponent();
  const pickFour = createFourPicker();
  let fourWorker;
  const $ = (id) => document.getElementById(id),
    query = new URLSearchParams(location.search);
  const year = /^[1-6]$/.test(query.get("year")) ? query.get("year") : "K";
  $("games").href += "?year=" + year;
  $("account").href =
    "sign-in.html?next=" +
    encodeURIComponent("play-together.html?year=" + year);
  const titles = {
    tic: ["Tic-Tac-Toe", "Make a line of three."],
    four: [
      "Four in a Row",
      "Drop a counter into any column. Make a line of four.",
    ],
    memory: [
      "Memory Match",
      "Turn over two cards. Each pair earns one point. Take turns.",
    ],
    race: ["Snakes and Ladders", "Race to 100. Ten snakes and ten ladders."],
    maths: ["Maths Battle", "Take turns adding. First to five points wins."],
  };
  const modes = {
    quick: "Quick Play",
    family: "Family",
    class: "Classmates",
    code: "Private code",
    local: "On this device",
    cpu: "Computer",
  };
  // The SVG, pawns and movement paths share one coordinate system.
  const jumps = {
    2: 22,
    5: 25,
    10: 30,
    13: 33,
    34: 53,
    38: 58,
    46: 75,
    70: 90,
    74: 93,
    78: 98,
    17: 3,
    35: 6,
    49: 12,
    56: 24,
    60: 21,
    73: 52,
    84: 59,
    92: 72,
    95: 65,
    99: 61,
  };
  const square = (n) => {
    const row = Math.floor((n - 1) / 10),
      col = (n - 1) % 10;
    return [(row % 2 ? 9 - col : col) * 100 + 50, (9 - row) * 100 + 65];
  };
  // Each curve runs from the head to the tail in the board coordinate system.
  const bends = {
    99: "C204 151 37 123 93 216 S2 299",
    95: "C422 84 360 143 449 205 S398 280",
    92: "C779 131 924 140 879 204 Q835 238",
    84: "C433 267 246 242 300 349 C341 431 169 379",
    73: "C627 353 818 300 786 390 Q777 430",
    60: "C166 540 5 573 52 649 Q94 720",
    56: "C520 550 294 507 368 631 Q426 723",
    49: "C908 636 787 621 868 712 Q920 801",
    35: "C370 771 634 730 538 844 Q496 897",
    17: "C227 799 134 942",
  };
  function raceArt() {
    const colours = ["#fff9e5", "#0765c8", "#ffda37", "#348314"];
    const hues = [
      ["#064c49", "#10b8a7", "#99ffe5"],
      ["#773908", "#f29b09", "#fff091"],
      ["#274408", "#81b41f", "#e4ff8c"],
    ];
    let tiles = "",
      routes = "",
      labels = "";
    for (let n = 1; n <= 100; n++) {
      const [x, y] = square(n),
        k = ((x - 50) / 100 + 2 * Math.floor(y / 100)) % 4;
      const shade = n === 1 ? 2 : n === 100 ? 0 : k;
      tiles +=
        '<rect x="' +
        (x - 49) +
        '" y="' +
        (y - 64) +
        '" width="98" height="98" rx="4" fill="' +
        colours[shade] +
        '"/>';
      labels +=
        '<text class="num" x="' +
        (x - 42) +
        '" y="' +
        (y - 31) +
        '" fill="' +
        (shade % 2 ? "white" : "#061d48") +
        '" stroke="' +
        colours[shade] +
        '">' +
        n +
        "</text>";
      if (n === 1 || n === 100)
        labels +=
          '<text class="ends" x="' +
          (n === 1 ? x + 13 : x) +
          '" text-anchor="middle" y="' +
          (n === 1 ? y - 35 : y - 10) +
          '">' +
          (n === 1 ? "START" : "FINISH") +
          "</text>";
      if (n === 100)
        labels +=
          '<path d="M38 94 V60 H70 L61 71 L70 82 H38" fill="#ef3d21" stroke="#96260e" stroke-width="3"/>';
      if (!jumps[n]) continue;
      const [u, v] = square(jumps[n]);
      const path =
        "M" + x + " " + y + " " + (bends[n] || "L") + " " + u + " " + v;
      routes +=
        '<g fill="none" stroke-linecap="round"><title>' +
        (n > jumps[n] ? "Slide" : "Climb") +
        " from " +
        n +
        " to " +
        jumps[n] +
        '</title><path id="path' +
        n +
        '" d="' +
        path +
        '"/>';
      if (n < jumps[n]) {
        const len = Math.hypot(u - x, v - y),
          count = Math.round(len / 32);
        let rails = "M-17 0v" + len + " M17 0v" + len;
        for (let j = 0; j < count; j++)
          rails += " M-17 " + ((j + 0.5) * len) / count + "h34";
        routes +=
          '<g transform="translate(' +
          x +
          " " +
          y +
          ") rotate(" +
          (Math.atan2(x - u, v - y) * 180) / Math.PI +
          ')">';
        for (const [w, c] of [
          [12, "#803909"],
          [8, "#ec9436"],
          [3, "#ffe7a0"],
        ])
          routes +=
            '<path d="' +
            rails +
            '" stroke="' +
            c +
            '" stroke-width="' +
            w +
            '" transform="translate(' +
            (w === 3 ? -2 : 0) +
            ' 0)"/>';
        routes += "</g>";
      } else {
        const [edge, mid, light] =
          hues[Object.keys(bends).indexOf(String(n)) % 3];
        const curve = document.createElementNS(
          "http://www.w3.org/2000/svg",
          "path",
        );
        curve.setAttribute("d", path);
        const length = curve.getTotalLength(),
          dir = curve.getPointAtLength(5);
        // Overlap progressively finer strokes to taper each tail.
        for (const [w, c, shift] of [
          [29, edge, 0],
          [23, mid, -1],
          [5, light, -6],
        ]) {
          for (let j = 0; j < 12; j++) {
            const f = j / 12,
              width = w * (1 - f * f);
            routes +=
              '<path d="' +
              path +
              '" stroke="' +
              c +
              '" stroke-width="' +
              width +
              '" stroke-dasharray="' +
              (length / 12 + 2) +
              " " +
              (length + 1) +
              '" transform="translate(' +
              (shift * width) / w +
              ' 0)" ' +
              (j ? 'stroke-dashoffset="-' + (length * f - 2) + '"' : "") +
              "/>";
          }
        }
        routes +=
          '<path d="' +
          path +
          '" stroke="' +
          light +
          '" stroke-width="5" stroke-dasharray="1 17" opacity=".83"/>';
        routes +=
          '<g transform="translate(' +
          x +
          " " +
          y +
          ") rotate(" +
          (Math.atan2(dir.y - y, dir.x - x) * 180) / Math.PI +
          ')"><ellipse rx="21" ry="16" fill="' +
          mid +
          '" stroke="' +
          edge +
          '" stroke-width="3"/><ellipse cx="-5" cy="-7" rx="8" ry="3" fill="' +
          light +
          '"/></g>';
      }
      routes += "</g>";
    }
    return (
      '<svg viewBox="0 0 1000 1000" role="img" aria-label="Start at 1, finish at 100. ' +
      Object.entries(jumps)
        .map(([n, m]) => n + " to " + m)
        .join(", ") +
      '">' +
      tiles +
      '<g class="routes">' +
      routes +
      "</g>" +
      labels +
      "</svg>"
    );
  }
  let artwork;
  function pawn(parent, i) {
    const p = add(parent, "span", "", "pawn token" + i);
    p.setAttribute("aria-hidden", "true");
    p.innerHTML = "<i></i>";
    return p;
  }
  function die(parent, num) {
    const box = add(parent, "div", "", "die");
    box.setAttribute("role", "img");
    box.setAttribute("aria-label", "Die showing " + num);
    for (let j = 1; j <= 9; j++)
      add(
        box,
        "b",
        "",
        [
          [],
          [5],
          [1, 9],
          [1, 5, 9],
          [1, 3, 7, 9],
          [1, 3, 5, 7, 9],
          [1, 3, 4, 6, 7, 9],
        ][num].includes(j)
          ? "dot"
          : "",
      );
    return box;
  }
  let lastPositions = null,
    raceFrame = 0;
  function paintRace(s, labels, can) {
    const table = $("table"),
      board = add(table, "div", "", "race-board");
    board.innerHTML = artwork ??= raceArt();
    const panel = add(table, "div", "", "dice-panel");
    const brand = add(panel, "img", "", "race-logo");
    brand.src = "assets/acorn-and-shine-logo-display.webp";
    brand.alt = "Acorn & Shine";
    add(panel, "div", "Snakes & Ladders", "race-title");
    add(panel, "div", "First to 100 wins!", "goal");
    panel.append($("players"));
    const current = s.w || s.t;
    const turn = add(panel, "div", $("turn").textContent, "race-turn");
    turn.setAttribute("aria-hidden", "true");
    const cube = die(panel, s.roll || 1);
    const roll = button(
      panel,
      s.w ? "Finished!" : can ? "Roll the die" : "Waiting…",
      () => move(0),
      "roll",
    );
    roll.disabled = !can;
    const mover = 2 - s.t,
      from = lastPositions?.[mover],
      to = s.points[mover];
    const slide = s.land && jumps[s.land];
    const result = add(panel, "div", "", "result");
    if (s.roll) {
      add(result, "strong", labels[mover] + " rolled " + s.roll);
      add(
        result,
        "div",
        slide
          ? (to > s.land ? "Climb! " : "Slide! ") + s.land + " → " + to
          : "Landed on " + to,
      );
    } else {
      add(result, "strong", "↑  Climb a ladder");
      add(result, "div", "↓  Slide down a snake");
    }
    const tokens = [pawn(board, 0), pawn(board, 1)];
    const set = (i, [x, y], together = false) => {
      const token = tokens[i];
      token.style.left = (x + (together ? (i ? 21 : -21) : 0)) / 10 + "%";
      token.style.top = y / 10 + "%";
    };
    const finish = () =>
      s.points.forEach((n, i) =>
        set(i, square(n), s.points[0] === s.points[1]),
      );
    finish();
    const animate =
      s.roll &&
      from &&
      s.land === Math.min(100, from + s.roll) &&
      !matchMedia("(prefers-reduced-motion: reduce)").matches;
    lastPositions = [...s.points];
    cancelAnimationFrame(raceFrame);
    if (!animate) return 0;
    const steps = s.land - from,
      wait = 340,
      walk = steps * 140,
      duration = wait + walk + (slide ? 640 : 0);
    const now = performance.now();
    cube.classList.add("toss");
    roll.disabled = true;
    roll.textContent = "Rolling…";
    result.style.visibility = "hidden";
    turn.textContent =
      labels[mover] === "You" ? "Your roll" : labels[mover] + "’s roll";
    const playerBoxes = $("players").children;
    for (let i = 0; i < 2; i++)
      playerBoxes[i].classList.toggle("active", mover === i);
    playerBoxes[mover].querySelector("strong").textContent = from;
    $("after").hidden = true;
    function frame(time) {
      if (!board.isConnected) return;
      const elapsed = time - now - wait;
      if (elapsed >= duration - wait) {
        finish();
        roll.disabled = !can;
        roll.textContent = s.w
          ? "Finished!"
          : can
            ? "Roll the die"
            : "Waiting…";
        result.style.visibility = "";
        turn.textContent = $("turn").textContent;
        playerBoxes[mover].querySelector("strong").textContent = to;
        for (let i = 0; i < 2; i++)
          playerBoxes[i].classList.toggle("active", current === i + 1);
        $("after").hidden = false;
        return;
      }
      if (elapsed < walk) {
        const step = Math.max(0, elapsed / 140),
          k = Math.floor(step),
          f = step - k;
        const [x, y] = square(from + k),
          [u, v] = square(from + k + 1);
        set(mover, [
          x + (u - x) * f,
          y + (v - y) * f - 12 * Math.sin(Math.PI * f),
        ]);
        playerBoxes[mover].querySelector("strong").textContent = from + k;
      } else {
        const path = board.querySelector("#path" + s.land),
          progress = (elapsed - walk) / 640;
        const point = path.getPointAtLength(path.getTotalLength() * progress);
        const pos = point
          .matrixTransform(path.getCTM())
          .matrixTransform(board.querySelector("svg").getCTM().inverse());
        set(mover, [pos.x, pos.y]);
        playerBoxes[mover].querySelector("strong").textContent = s.land;
        roll.textContent = to > s.land ? "Climbing…" : "Sliding…";
      }
      raceFrame = requestAnimationFrame(frame);
    }
    frame(now);
    return duration;
  }
  const symbols = ["", "🍎", "🍋", "🍇", "🍉", "🥕", "🍓"];
  const random = (n) => Math.floor(Math.random() * n);
  function shuffle(a) {
    for (let i = a.length - 1; i > 0; i--) {
      const j = random(i + 1);
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }
  function add(parent, tag, text = "", cls = "") {
    const e = document.createElement(tag);
    e.className = cls;
    e.textContent = text;
    parent.append(e);
    return e;
  }
  function button(parent, label, fn, cls = "") {
    let b = add(parent, "button", label, cls);
    b.onclick = fn;
    return b;
  }
  let game,
    mode,
    state,
    client,
    info,
    room,
    side,
    rev,
    deck,
    seen = {},
    timer,
    epoch = 0,
    busy = false,
    screen = "home",
    accountId;
  const isOnline = () => Boolean(room);
  const message = (text) => ($("notice").textContent = text);
  function show(id) {
    screen = id;
    for (const e of document.querySelectorAll("main>section"))
      e.hidden = e.id !== id;
    message("");
    window.scrollTo(0, 0);
  }
  function reset() {
    clearTimeout(timer);
    fourWorker?.terminate();
    fourWorker = null;
    cancelAnimationFrame(raceFrame);
    lastPositions = null;
    $("after").hidden = false;
    epoch++;
    busy = false;
    room = null;
    state = null;
    rev = -1;
    seen = {};
    $("safety").open = false;
  }
  function home() {
    reset();
    show("home");
  }
  function choose(key) {
    reset();
    game = key;
    show("match");
    $("title").textContent = titles[key][0];
    $("preview").src =
      "assets/together/" +
      (key === "race" ? "race" : Object.keys(titles).indexOf(key) + 1) +
      ".webp";
    options();
  }
  for (const [i, [key, [name, desc]]] of Object.entries(titles).entries()) {
    const b = button($("catalog"), "", () => choose(key));
    const img = add(b, "img");
    img.alt = "";
    img.src = "assets/together/" + (key === "race" ? "race" : i + 1) + ".webp";
    add(b, "strong", name);
    add(b, "span", desc.split(".")[0] + ".");
  }
  document.querySelectorAll("[data-home]").forEach((b) => (b.onclick = home));
  document
    .querySelectorAll("[data-leave]")
    .forEach((b) => (b.onclick = () => leave("leave")));
  for (const op of ["block", "report"])
    $(op).onclick = () => {
      if (
        confirm(
          op === "block"
            ? "Block this player and leave?"
            : "Report this game, block this player and leave?",
        )
      )
        leave(op);
    };
  $("local").onclick = () => local("local");
  $("cpu").onclick = () => local("cpu");

  async function api(req) {
    const { data, error } = await client.rpc("play_together", { req });
    if (error || !data)
      throw Error("Connection interrupted. Please try again.");
    if (data.error) throw Error(data.error);
    return data;
  }
  function options() {
    const box = $("online");
    box.replaceChildren();
    if (!info) {
      add(box, "p", "Checking your account…");
      return;
    }
    if (info.role !== "student") {
      add(
        box,
        "p",
        info.role === "guest"
          ? "Sign in with a student account to play online."
          : info.role === "offline"
            ? "Online games are unavailable. Please try again later."
            : "Online matches are for students. Adults can manage access under All games.",
      );
      if (info.role === "guest")
        add(box, "a", "Student sign in →").href = $("account").href;
      if (info.role === "offline") button(box, "Retry", connect);
      return;
    }
    const available = info.modes || [];
    add(
      box,
      "p",
      "Family and class play need adult approval. Quick Play matches students in the same year with parent permission.",
      "note",
    );
    const list = add(box, "div", "", "modes");
    for (const m of ["family", "class", "quick"])
      if (available.includes(m)) button(list, modes[m], () => start(m));
    if (available.includes("code")) {
      button(list, "Create code", () => start("code"));
      add(
        box,
        "p",
        "Use the same game and code with an approved classmate or sibling.",
      );
      const form = add(box, "form"),
        input = add(form, "input");
      input.inputMode = "numeric";
      input.pattern = "[0-9]{6}";
      input.maxLength = 6;
      input.placeholder = "6 digits";
      input.required = true;
      input.setAttribute("aria-label", "Six digit game code");
      add(form, "button", "Join");
      form.onsubmit = (e) => {
        e.preventDefault();
        start("code", input.value);
      };
    }
    if (!available.length)
      add(
        box,
        "p",
        "Ask your linked parent or teacher to turn on Play Together.",
      );
    button(box, "Refresh access", refreshInfo, "back");
  }
  function settings() {
    const box = $("admin");
    box.replaceChildren();
    if (!["parent", "teacher"].includes(info.role)) return;
    add(box, "h2", "Online play settings");
    add(
      box,
      "p",
      info.role === "teacher"
        ? "Enable matching and private codes within each active class."
        : "Enable Family for both siblings to match or use a private code. Quick Play allows matching with other approved students in the same year.",
    );
    if (!info.settings?.length)
      add(box, "p", "No approved children or active classes available.");
    for (const item of info.settings || []) {
      const row = add(box, "div", "", "row");
      add(row, "strong", item.name);
      for (const m of info.role === "teacher"
        ? ["class"]
        : ["family", "quick"]) {
        const on = item.modes?.includes(m) || false;
        const b = button(
          row,
          modes[m] + (on ? " · On" : " · Off"),
          async () => {
            if (busy) return;
            if (
              !on &&
              m === "quick" &&
              !confirm(
                "Allow this child to play with unknown students in the same year using game names?",
              )
            )
              return;
            busy = true;
            try {
              info = await api({
                op: "permission",
                mode: m,
                id: item.id,
                enabled: !on,
              });
              settings();
              message("Settings updated.");
            } catch (e) {
              message(e.message);
            } finally {
              busy = false;
            }
          },
        );
        b.setAttribute("aria-pressed", on);
      }
    }
  }
  async function refreshInfo() {
    try {
      info = await api({ op: "info" });
      settings();
      if (screen === "match") options();
    } catch (e) {
      message(e.message);
    }
  }
  async function connect() {
    try {
      const mod = await import("./supabase-client.js?v=20260921");
      client = mod.supabase;
      const { data, error } = await client.auth.getSession();
      if (error) throw error;
      const id = data.session?.user.id;
      if (accountId === undefined) {
        accountId = id || null;
        client.auth.onAuthStateChange((event, session) => {
          if ((session?.user.id || null) !== accountId) location.reload();
        });
      }
      if (!id) info = { role: "guest" };
      else {
        $("account").textContent = "Dashboard";
        $("account").href = "dashboard.html";
        info = await api({ op: "info" });
        settings();
        if (info.role === "student" && screen === "home") {
          const old = await api({ op: "resume" });
          if (!old.closed && screen === "home") accept(old);
        }
      }
    } catch {
      info = { role: "offline" };
    }
    if (screen === "match") options();
  }
  async function start(m, code) {
    if (busy) return;
    busy = true;
    message("");
    const token = epoch;
    $("online")
      .querySelectorAll("button")
      .forEach((b) => (b.disabled = true));
    try {
      const result = await api({ op: "start", mode: m, game, code });
      if (token === epoch) accept(result);
      else if (result.waiting)
        api({ op: "leave", room: result.room }).catch(() => {});
    } catch (e) {
      if (token === epoch) {
        options();
        message(e.message);
        try {
          const old = await api({ op: "resume" });
          if (!old.closed && token === epoch) accept(old);
        } catch {}
      }
    } finally {
      if (token === epoch) busy = false;
    }
  }
  function accept(data) {
    if (data.closed) {
      home();
      message("The game ended or the invitation expired.");
      return;
    }
    const changed = data.rev !== rev || room !== data.room;
    ({ room, game, mode, side, rev, state } = data);
    if (data.waiting) {
      if (screen !== "wait") show("wait");
      $("waiting").textContent = "Waiting for a player";
      $("pin").textContent = data.code || "";
      $("instructions").textContent =
        titles[game][0] +
        " · " +
        (data.code
          ? "Share this code privately with an approved classmate or sibling."
          : "Another student needs to choose " +
            modes[mode] +
            " for this game.");
    } else if (changed) {
      if (screen !== "play") show("play");
      render();
    }
    if (!state.w) schedule();
  }
  function schedule(delay = 1600) {
    clearTimeout(timer);
    timer = setTimeout(() => sync("poll"), delay);
  }
  async function sync(op, move) {
    if (!room) return;
    if (busy) {
      if (op === "poll") schedule();
      return;
    }
    const token = epoch;
    clearTimeout(timer);
    busy = op !== "poll";
    try {
      const data = await api({ op, room, rev, move });
      if (
        token === epoch &&
        (op !== "poll" || (!busy && (data.closed || data.rev >= rev)))
      ) {
        message("");
        accept(data);
      }
    } catch (e) {
      if (token === epoch && (op !== "poll" || !busy)) {
        message("Reconnecting…");
        schedule(3200);
      }
    } finally {
      if (token === epoch && op !== "poll") busy = false;
    }
  }
  async function leave(op) {
    const old = room;
    if (!old) {
      home();
      return;
    }
    const token = epoch;
    clearTimeout(timer);
    try {
      await api({ op, room: old });
      if (token !== epoch) return;
      home();
      if (op !== "leave")
        message(
          op === "report"
            ? "Report recorded. Player blocked."
            : "Player blocked.",
        );
    } catch {
      if (token === epoch) {
        message("Could not confirm. Try again or close this page.");
        schedule();
      }
    }
  }
  function local(m, humanSide = 1) {
    reset();
    mode = m;
    side = humanSide;
    let max = year === "K" || year === "1" ? 5 : Number(year) < 4 ? 10 : 30;
    deck = shuffle([1, 2, 3, 4, 5, 6, 1, 2, 3, 4, 5, 6]);
    state = {
      t: 1,
      w: 0,
      points: game === "race" ? [1, 1] : [0, 0],
      b: Array({ tic: 9, four: 42, memory: 12 }[game] || 0).fill(0),
      max,
      a: 1 + random(max),
      bNum: 1 + random(max),
    };
    show("play");
    render();
  }
  // Let the worker think while the last counter lands. Slow or unavailable
  // workers get a shorter local search instead of holding up the turn.
  function scheduleFour(s) {
    let choices;
    try {
      fourWorker ??= new Worker(new URL("./four-worker.js?v=1", import.meta.url), {
        type: "module",
      });
      fourWorker.onmessage = (event) => { choices = event.data; };
      fourWorker.postMessage({ board: s.b, turn: s.t });
    } catch {
      fourWorker?.terminate();
      fourWorker = null;
    }
    timer = setTimeout(() => {
      if (state !== s || s.w || s.t === side) return;
      if (!choices?.length) {
        fourWorker?.terminate();
        fourWorker = null;
        choices = rankFourMoves(s.b, s.t, 35);
      }
      move(pickFour(s.b, choices));
    }, 850);
  }
  function bot() {
    const { b, a, bNum } = state;
    if (game === "tic") return ticOpponent(b, state.t);
    if (game === "race") return 0;
    if (game === "maths") return random(4) ? a + bNum : a + bNum + 1;
    // Memory Match remembers cards already turned over.
    const open = b.map((v, i) => i).filter((i) => !b[i]);
    const known = open.filter((i) => seen[i]);
    const pick = known.find((i) =>
      state.first != null
        ? seen[i] === b[state.first]
        : known.some((k) => k !== i && seen[k] === seen[i]),
    );
    return pick ?? shuffle(open.filter((i) => !seen[i]))[0] ?? open[0];
  }
  function move(m) {
    const s = state;
    if (!s || s.w || s.miss || busy) return;
    if (isOnline()) {
      if (s.t === side) sync("move", m);
      return;
    }
    const { t, b, points } = s;
    s.last = m;
    s.t = 3 - t;
    if (game === "tic" || game === "four") {
      if (game === "four") while (m + 7 < 42 && !b[m + 7]) m += 7;
      b[m] = t;
      s.last = m;
      s.line = game === "tic" ? ticLine(b) : fourLine(b);
      s.w = s.line ? t : b.includes(0) ? 0 : 3;
    } else if (game === "memory") {
      b[m] = seen[m] = deck[m];
      if (s.first == null) {
        s.first = m;
        s.t = t;
      } else {
        if (b[s.first] === b[m]) points[t - 1]++;
        else s.miss = [s.first, m];
        delete s.first;
        if (!b.includes(0))
          s.w = points[0] === points[1] ? 3 : points[0] > points[1] ? 1 : 2;
      }
    } else if (game === "race") {
      s.roll = 1 + random(6);
      s.land = Math.min(100, points[t - 1] + s.roll);
      points[t - 1] = jumps[s.land] || s.land;
      if (points[t - 1] === 100) s.w = t;
    } else {
      s.right = m === s.a + s.bNum;
      s.prev = s.a + " + " + s.bNum + " = " + (s.a + s.bNum);
      if (s.right && ++points[t - 1] === 5) s.w = t;
      s.a = 1 + random(s.max);
      s.bNum = 1 + random(s.max);
    }
    render();
    if (s.miss)
      timer = setTimeout(() => {
        s.miss.forEach((i) => (b[i] = 0));
        delete s.miss;
        render();
      }, 1450);
  }
  // Share the same moulded pieces between the grid and the player key.
  function piece(node, player) {
    const holder = add(node, "span", "", "piece");
    holder.setAttribute("aria-hidden", "true");
    const shape =
      player === 1 ? "M25 25L75 75M25 75L75 25" : "M50 18a32 32 0 1 0 .01 0Z";
    const [side, edge, top, glint] =
      player === 1
        ? ["#06358b", "#0954c6", "#188bfa", "#9ae6ff"]
        : ["#a63705", "#dc5109", "#ff8519", "#ffed9b"];
    const stroke = (c, w, y) =>
      `<path d="${shape}" transform="translate(0 ${y})" stroke="${c}" stroke-width="${w}"/>`;
    holder.innerHTML = `<svg viewBox="0 0 100 100" fill="none" stroke-linecap="round">${stroke(side, 22, 5)}${stroke(edge, 22, 1)}${stroke(glint, 19, -1)}${stroke(top, 19, 1)}${stroke("white", 2, -6).replace("stroke-width", 'opacity=".36" stroke-width')}</svg>`;
  }
  function ticPanel(labels, s) {
    const panel =
      $("play").querySelector(".tic-info") ||
      add($("play"), "div", "", "tic-info");
    panel.querySelector(".tic-guide")?.remove();
    panel.append($("name"), $("players"), $("turn"), $("help"), $("after"));
    Array.from($("players").children).forEach((el, i) => {
      el.replaceChildren();
      piece(el, i + 1);
      add(el, "span", labels[i]);
      el.setAttribute("aria-label", labels[i] + (i ? ", O" : ", X"));
    });
    $("turn").textContent += s.w ? "" : s.t === 1 ? " · X" : " · O";
    const guide = add(panel, "div", "", "tic-guide");
    guide.setAttribute("aria-hidden", "true");
    for (const line of [
      [3, 4, 5],
      [1, 4, 7],
      [0, 4, 8],
    ]) {
      const sample = add(guide, "span");
      for (let i = 0; i < 9; i++)
        add(sample, "i", "", line.includes(i) ? "lit" : "");
    }
    guide.hidden = !!s.w;
  }
  function render() {
    const panel = $("play").querySelector(".tic-info");
    if (panel && game !== "tic") {
      $("table").before($("name"), $("players"), $("turn"));
      $("table").after($("help"), $("after"));
      panel.remove();
    }
    $("play").classList.toggle("tic-mode", game === "tic");
    const s = state,
      { t, w, points, b } = s,
      table = $("table"),
      online = isOnline();
    const labels = ["Blue Rocket", "Orange Star"];
    if (mode === "cpu") labels[2 - side] = "Computer";
    if (mode !== "local") labels[side - 1] = "You";
    $("kind").textContent = modes[mode];
    $("name").textContent = titles[game][0];
    $("safety").hidden = !online;
    const can = !w && !s.miss && (mode === "local" || side === t);
    Array.from($("players").children).forEach((el, i) => {
      el.removeAttribute("aria-label");
      el.className = (!w && t === i + 1) || w === i + 1 ? "active" : "";
      el.textContent =
        labels[i] +
        " · " +
        (game === "tic"
          ? ["X", "O"][i]
          : game === "four"
            ? ["Blue", "Orange"][i]
            : points[i]);
    });
    $("turn").textContent =
      w === 3
        ? "It’s a draw!"
        : w
          ? labels[w - 1] + (labels[w - 1] === "You" ? " win!" : " wins!")
          : s.miss
            ? "Try to remember these cards"
            : labels[t - 1] === "You"
              ? "Your turn"
              : labels[t - 1] + "’s turn";
    let delay = 0;
    $("play").classList.toggle("race-mode", game === "race");
    $("after").hidden = false;
    if (game === "race")
      Array.from($("players").children).forEach((el, i) => {
        el.replaceChildren();
        pawn(el, i);
        add(el, "span", labels[i]);
        add(el, "strong", points[i]);
      });
    let help = titles[game][1];
    table.className = game;
    if (table.contains($("players"))) $("turn").before($("players"));
    table.replaceChildren();
    function cell(m, text, label, locked = false) {
      const el = button(table, text, () => move(m));
      el.disabled = !can || locked;
      el.setAttribute("aria-label", label);
      return el;
    }
    if (game === "tic" || game === "four" || game === "memory") {
      b.forEach((v, i) => {
        const memory = game === "memory",
          four = game === "four",
          m = four ? i % 7 : i;
        const desc = memory
          ? symbols[v] || "Hidden"
          : v
            ? labels[v - 1] + (game === "tic" ? (v === 1 ? ", X" : ", O") : "")
            : "Empty";
        const el = cell(
          m,
          memory ? symbols[v] || "?" : "",
          (four
            ? "Column " + (m + 1) + ", row " + (1 + Math.floor(i / 7))
            : "Space " + (i + 1)) +
            ", " +
            desc,
          !!b[m],
        );
        if (v) {
          el.classList.add("p" + v);
          if (game === "tic") piece(el, v);
          if (s.line?.includes(i)) el.classList.add("winner");
          if (s.last === i) el.classList.add("new");
        }
      });
    } else if (game === "race") {
      delay = paintRace(s, labels, can);
    } else {
      const total = s.a + s.bNum;
      add(table, "div", w ? s.prev : s.a + " + " + s.bNum + " = ?", "sum");
      const offset = (s.a * 7 + s.bNum * 5 + points[0]) % 3;
      if (!w)
        for (let j = 0; j < 3; j++) {
          let val = total + ((j + offset) % 3) - 1;
          cell(val, val, "Answer " + val);
        }
      if (s.prev)
        help =
          (s.right ? "Correct! " : "The answer was ") + s.prev + ". " + help;
    }
    if (game === "tic") {
      ticPanel(labels, s);

      help = w
        ? w === 3
          ? "All nine squares are full."
          : "Three in a row!"
        : "Get three in a row.";
    }
    $("help").textContent = help;
    $("after").replaceChildren();
    if (w) {
      if (online) button($("after"), "Play again", () => choose(game));
      else if ((game === "tic" || game === "four") && mode === "cpu") {
        const nextSide = 3 - side;
        const pieces = game === "tic" ? ["X", "O"] : ["Blue", "Orange"];
        $("help").textContent = nextSide === 1
          ? "Next round, you start as " + pieces[0] + "."
          : "Next round, the computer starts. You play " + pieces[1] + ".";
        button($("after"), "Play again", () => local(mode, nextSide));
      } else button($("after"), "Play again", () => local(mode));
      button($("after"), "All games", home);
    } else if (mode === "cpu" && t !== side && !s.miss) {
      if (game === "four") scheduleFour(s);
      else timer = setTimeout(() => move(bot()), 850 + delay);
    }
  }
  if (["race", "tic", "four"].includes(query.get("game"))) choose(query.get("game"));
  connect();
})();
