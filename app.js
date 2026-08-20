/* Mood Cast — pick an emotion, meet a fictional character who embodies it. */

(function () {
  "use strict";

  var pickerEl = document.getElementById("emotions");
  var stageEl = document.getElementById("stage");
  var countEl = document.getElementById("count");

  var current = null; // active emotion object
  var lastIndex = -1; // last character index shown, to avoid instant repeats

  /* ---------- setup ---------- */

  function buildPicker() {
    var frag = document.createDocumentFragment();

    EMOTIONS.forEach(function (emotion) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "chip";
      btn.dataset.id = emotion.id;
      btn.setAttribute("aria-pressed", "false");
      btn.innerHTML =
        '<span class="face" aria-hidden="true">' +
        emotion.emoji +
        '</span><span class="name"></span>';
      btn.querySelector(".name").textContent = emotion.label;
      btn.addEventListener("click", function () {
        select(emotion.id, { scroll: true });
      });
      frag.appendChild(btn);
    });

    pickerEl.appendChild(frag);
  }

  function totalCharacters() {
    return EMOTIONS.reduce(function (sum, e) {
      return sum + e.characters.length;
    }, 0);
  }

  /* ---------- theming ---------- */

  function applyTheme(emotion) {
    var root = document.documentElement;
    root.style.setProperty("--from", emotion.theme.from);
    root.style.setProperty("--to", emotion.theme.to);
    root.style.setProperty("--emo-ink", emotion.theme.ink);
    root.dataset.emotion = emotion.id;
  }

  /* ---------- selection + rendering ---------- */

  function select(id, opts) {
    var emotion = EMOTIONS_BY_ID.get(id);
    if (!emotion) return;

    var isNewEmotion = !current || current.id !== emotion.id;
    current = emotion;
    if (isNewEmotion) lastIndex = -1;

    Array.prototype.forEach.call(pickerEl.children, function (btn) {
      btn.setAttribute("aria-pressed", String(btn.dataset.id === id));
    });

    applyTheme(emotion);
    if (location.hash.slice(1) !== id) {
      history.replaceState(null, "", "#" + id);
    }

    render(nextCharacter(emotion));

    if (opts && opts.scroll) {
      stageEl.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  }

  function nextCharacter(emotion) {
    var list = emotion.characters;
    if (list.length === 1) {
      lastIndex = 0;
      return list[0];
    }
    var i;
    do {
      i = Math.floor(Math.random() * list.length);
    } while (i === lastIndex);
    lastIndex = i;
    return list[i];
  }

  function render(character) {
    var card = document.createElement("article");
    card.className = "card";

    var portrait = document.createElement("div");
    portrait.className = "portrait";
    portrait.setAttribute("role", "img");
    portrait.setAttribute("aria-label", current.label + " character portrait");
    portrait.textContent = character.emoji;

    var body = document.createElement("div");

    var badge = document.createElement("p");
    badge.className = "badge";
    badge.textContent = current.emoji + " " + current.label;

    var name = document.createElement("h2");
    name.textContent = character.name;

    var source = document.createElement("p");
    source.className = "source";
    source.textContent = character.source;

    var line = document.createElement("p");
    line.className = "line";
    line.textContent = character.line;

    var actions = document.createElement("div");
    actions.className = "actions";

    var again = document.createElement("button");
    again.type = "button";
    again.className = "btn";
    again.textContent = "Another " + current.label.toLowerCase() + " character";
    again.addEventListener("click", function () {
      render(nextCharacter(current));
    });

    var surprise = document.createElement("button");
    surprise.type = "button";
    surprise.className = "btn ghost";
    surprise.textContent = "Surprise me";
    surprise.addEventListener("click", function () {
      var pool = EMOTIONS.filter(function (e) {
        return e.id !== current.id;
      });
      select(pool[Math.floor(Math.random() * pool.length)].id, {});
    });

    var tally = document.createElement("span");
    tally.className = "tally";
    tally.textContent =
      current.characters.length + " in the " + current.label.toLowerCase() + " cast";

    actions.append(again, surprise, tally);
    body.append(badge, name, source, line, actions);
    card.append(portrait, body);

    stageEl.replaceChildren(card);
  }

  /* ---------- boot ---------- */

  buildPicker();
  countEl.textContent =
    totalCharacters() + " characters across " + EMOTIONS.length + " feelings";

  window.addEventListener("hashchange", function () {
    var id = location.hash.slice(1);
    if (id && (!current || current.id !== id)) select(id, {});
  });

  var initial = location.hash.slice(1);
  if (EMOTIONS_BY_ID.has(initial)) select(initial, {});
})();
