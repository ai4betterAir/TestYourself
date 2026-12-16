"use strict";
(() => {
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
    race: [
      "Snakes and Ladders",
      "Roll to reach 25. Climb green ladders and slide down red snakes.",
    ],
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
  const jumps = { 3: 11, 8: 15, 14: 21, 12: 5, 19: 10, 23: 16 };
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
      "assets/together/" + (Object.keys(titles).indexOf(key) + 1) + ".webp";
    options();
  }
  for (const [i, [key, [name, desc]]] of Object.entries(titles).entries()) {
    const b = button($("catalog"), "", () => choose(key));
    const img = add(b, "img");
    img.alt = "";
    img.src = "assets/together/" + (i + 1) + ".webp";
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
  function local(m) {
    reset();
    mode = m;
    side = 1;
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
  function winner(b) {
    const width = game === "tic" ? 3 : 7,
      n = width === 3 ? 3 : 4;
    for (let i = 0; i < b.length; i++)
      if (b[i])
        for (const [dx, dy] of [
          [1, 0],
          [0, 1],
          [1, 1],
          [-1, 1],
        ]) {
          const end = (i % width) + (n - 1) * dx;
          if (end < 0 || end >= width) continue;
          const line = Array.from(
            { length: n },
            (_, j) => i + j * (dy * width + dx),
          );
          if (line.every((k) => b[k] === b[i])) return line;
        }
  }
  function bot() {
    const { b, a, bNum } = state;
    if (game === "race") return 0;
    if (game === "maths") return random(4) ? a + bNum : a + bNum + 1;
    const open = b
      .map((v, i) => i)
      .filter((i) => !b[i] && (game !== "four" || i < 7));
    if (game === "memory") {
      const known = open.filter((i) => seen[i]);
      const pick = known.find((i) =>
        state.first != null
          ? seen[i] === b[state.first]
          : known.some((k) => k !== i && seen[k] === seen[i]),
      );
      return pick ?? shuffle(open.filter((i) => !seen[i]))[0] ?? open[0];
    }
    for (const t of [2, 1])
      for (const i of open) {
        const test = [...b];
        let j = i;
        if (game === "four") while (j + 7 < 42 && !test[j + 7]) j += 7;
        test[j] = t;
        if (winner(test)) return i;
      }
    return shuffle(open)[0];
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
      s.line = winner(b);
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
      s.land = Math.min(25, points[t - 1] + s.roll);
      points[t - 1] = jumps[s.land] || s.land;
      if (points[t - 1] === 25) s.w = t;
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
  function render() {
    const s = state,
      { t, w, points, b } = s,
      table = $("table"),
      online = isOnline();
    const labels = ["Blue Rocket", "Orange Star"];
    if (mode === "cpu") labels[1] = "Computer";
    if (mode !== "local") labels[side - 1] = "You";
    $("kind").textContent = modes[mode];
    $("name").textContent = titles[game][0];
    $("safety").hidden = !online;
    const can = !w && !s.miss && (mode === "local" || side === t);
    Array.from($("players").children).forEach((el, i) => {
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
    let help = titles[game][1];
    table.className = game;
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
            ? labels[v - 1]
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
          if (game === "tic") add(el, "b");
          if (s.line?.includes(i)) el.classList.add("winner");
          if (s.last === i) el.classList.add("new");
        }
      });
    } else if (game === "race") {
      for (let row = 4; row >= 0; row--)
        for (let col = 0; col < 5; col++) {
          const i = row * 5 + (row % 2 ? 4 - col : col) + 1;
          const tile = add(table, "div", i, "tile");
          if (i === 25) tile.classList.add("finish");
          if (jumps[i])
            add(
              tile,
              "span",
              (jumps[i] > i ? "↑" : "↓") + jumps[i],
              jumps[i] < i ? "down" : "up",
            );
          const pawns = add(tile, "div", "", "pawns");
          points.forEach((pos, j) => {
            if (pos === i) add(pawns, "b", j ? "O" : "B", "p" + (j + 1));
          });
        }
      cell(0, "Roll the die", "Roll the die").className = "roll";
      if (s.roll)
        help =
          labels[2 - t] +
          " rolled " +
          s.roll +
          ". " +
          (jumps[s.land] ? s.land + " → " + jumps[s.land] + ". " : "") +
          help;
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
    $("help").textContent = help;
    $("after").replaceChildren();
    if (w) {
      if (online) button($("after"), "Play again", () => choose(game));
      else button($("after"), "Play again", () => local(mode));
      button($("after"), "All games", home);
    } else if (mode === "cpu" && t === 2 && !s.miss)
      timer = setTimeout(() => move(bot()), 850);
  }
  connect();
})();
