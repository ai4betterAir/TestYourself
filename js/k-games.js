(() => {
  if (document.body.classList.contains("arcade")) return;
  const query = new URLSearchParams(location.search);
  if (/^[1-6]$/.test(query.get("year"))) return;
  const $ = (id) => document.getElementById(id);
  const el = (tag, cls = "") =>
    Object.assign(document.createElement(tag), { className: cls });
  const art = (key) => "assets/k-games/" + key + ".webp";
  const scene = (item, key) =>
    item.style.setProperty(
      "--scene",
      'url("' + new URL(art(key), document.baseURI).href + '")',
    );
  const feed = !!$("tray") && !!$("kindy");
  const head = document.querySelector("header");
  const home = $("back") || $("home");
  const brand = el("a", "brand");
  brand.href = home.href;
  const logo = el("img");
  logo.alt = "Acorn & Shine";
  logo.src = "assets/acorn-and-shine-logo-display.webp?v=g01-20261213";
  brand.append(logo);
  const select = el("select");
  select.setAttribute("aria-label", "Choose year");
  for (const y of ["K", 1, 2, 3, 4, 5, 6]) {
    const href = feed
      ? "feed-the-squirrel.html?year=" + y
      : $(y === "K" ? "K" : "Y" + y).href;
    select.add(new Option(y === "K" ? "Kindergarten" : "Year " + y, href));
  }
  select.onchange = () => location.assign(select.value);
  home.textContent = "⌂ Home";
  document.body.classList.add("kg");
  const all = $("allGames") || $("games");
  const originalNav = head.querySelector(".year-choice, nav");
  head.replaceChildren(brand, select, home);
  if (feed) {
    originalNav.hidden = true;
    home.before(originalNav);
  }
  if (!feed && !$("library").hidden) {
    const hero = document.querySelector(".hero");
    hero.querySelector("h1").innerHTML = "Play <em>&amp;</em> Learn";
    hero.querySelector("small").remove();
    hero.querySelector("span").remove();
    const cards = $("cards");
    const first = ["squirrel", "train", "animals", "words", "garden", "space"];
    cards.prepend(
      ...first.map((key) => cards.querySelector('[data-key="' + key + '"]')),
    );
    for (const [i, card] of [...cards.children].entries()) {
      const cover = el("img", "cover");
      cover.src = art(card.dataset.key);
      cover.alt = "";
      if (i > 5) cover.loading = "lazy";
      card.querySelector(".icon").replaceWith(cover);
    }
    cards.after($("acornGarden"));
    return;
  }
  const key = feed ? "squirrel" : query.get("game");
  document.body.dataset.play = key;
  const bar = document.querySelector(feed ? ".bar" : ".toolbar");
  const title = $("title") || document.querySelector(".scene h1");
  title.textContent = document.title.split(" | ")[0];
  all.textContent = "← All games";
  const progress = el("div", "meter");
  progress.append($("round"), $("stars"));
  const prompt = el("div", "ask");
  prompt.append($("question") || $("prompt"), $("listen").parentElement);
  bar.replaceChildren(all, title, progress);
  bar.classList.add("gamebar");
  const panel = $("panel") || document.querySelector(".scene");
  panel.classList.add("stage");
  panel.prepend(prompt);
  if (feed) {
    $("reset").textContent = "↺ Reset";
    const controls = el("div", "controls");
    controls.append($("play"), $("prize"), document.querySelector(".actions"));
    panel.append(controls);
    $("count").parentElement.replaceChildren($("count"));
    return;
  }
  panel.querySelector(".progress").remove();
  const board = $("board");
  function refresh() {
    const done = $("round").textContent === "All done!";
    panel.classList.toggle("complete", done);
    const cat = !done && board.dataset.word === "cat";
    panel.classList.toggle("cat", cat);
    scene(
      panel,
      key === "words"
        ? cat
          ? "nook"
          : "desk"
        : key === "animals"
          ? "orchard"
          : key,
    );
    if (key === "animals")
      for (const b of board.querySelectorAll(".choices button")) {
        if (b.querySelector("img")) continue;
        const img = el("img");
        img.alt = "";
        img.src = art(b.textContent.toLowerCase());
        b.prepend(img);
      }
  }
  refresh();
  if (["words", "animals"].includes(key))
    new MutationObserver(refresh).observe(board, { childList: true });
})();
