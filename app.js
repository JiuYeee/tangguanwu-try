// src/engine/types.ts
var COLS = 4;
var ROWS = 3;
var MSG_JAR_FULL = "\u5DF2\u7ECF\u88C5\u6EE1\uFF0C\u5148\u63D0\u4EA4\u3002";
var MSG_SUBMIT_EMPTY = "\u5148\u628A\u7F50\u5B50\u88C5\u6EE1";
var MSG_BLOCKED = "\u8D70\u4E0D\u8FC7\u53BB\u3002";
function colorLabel(color) {
  switch (color) {
    case "pink":
      return { short: "\u7C89", adjective: "\u7C89\u8272" };
    case "yellow":
      return { short: "\u9EC4", adjective: "\u9EC4\u8272" };
    case "cyan":
      return { short: "\u9752", adjective: "\u9752\u8272" };
  }
}
function wrongColorMessage(jarColor) {
  const { short, adjective } = colorLabel(jarColor);
  return `${short}\u7F50\u53EA\u80FD\u88C5${adjective}\u7CD6\u679C\u3002`;
}
function cellKey(cell) {
  return `${cell.col},${cell.row}`;
}
function cellsEqual(a, b) {
  return a.col === b.col && a.row === b.row;
}
function inBounds(cell, cols = COLS, rows = ROWS) {
  return cell.col >= 1 && cell.col <= cols && cell.row >= 1 && cell.row <= rows;
}
var ORTHO = [
  { col: 1, row: 0 },
  { col: -1, row: 0 },
  { col: 0, row: 1 },
  { col: 0, row: -1 }
];
function neighbors(cell, cols = COLS, rows = ROWS) {
  return ORTHO.map((d) => ({ col: cell.col + d.col, row: cell.row + d.row })).filter(
    (n) => inBounds(n, cols, rows)
  );
}
function isOrthoAdjacent(a, b) {
  return Math.abs(a.col - b.col) + Math.abs(a.row - b.row) === 1;
}

// src/engine/levels.ts
var LEVELS = [
  {
    id: "C1",
    grid: [
      ["\u7C89\u7F50", "\u7C89\u7CD6", "\xB7", "\u9EC4\u7CD6"],
      ["\xB7", "\xB7", "\xB7", "\xB7"],
      ["\xB7", "\u7C89\u7CD6", "\xB7", "\xB7"]
    ],
    orderColors: ["pink"]
  },
  {
    id: "C2",
    grid: [
      ["\u7C89\u7CD6", "\u7C89\u7CD6", "\xB7", "\u7C89\u7F50"],
      ["\u9EC4\u7CD6", "\xB7", "\xB7", "\xB7"],
      ["\xB7", "\xB7", "\xB7", "\xB7"]
    ],
    orderColors: ["pink"]
  },
  {
    id: "C3",
    grid: [
      ["\u7C89\u7F50", "\u9EC4\u7CD6", "\u7C89\u7CD6", "\u9EC4\u7F50"],
      ["\u7C89\u7CD6", "\xB7", "\xB7", "\u9EC4\u7CD6"],
      ["\xB7", "\xB7", "\xB7", "\xB7"]
    ],
    orderColors: ["pink", "yellow"]
  },
  {
    id: "C4",
    grid: [
      ["\u7C89\u7CD6", "\u9EC4\u7F50", "\u7C89\u7F50", "\u9EC4\u7CD6"],
      ["\u7C89\u7CD6", "\xB7", "\xB7", "\u9EC4\u7CD6"],
      ["\xB7", "\xB7", "\xB7", "\xB7"]
    ],
    orderColors: ["pink", "yellow"]
  },
  {
    id: "C5",
    grid: [
      ["\u7C89\u7CD6", "\u9EC4\u7F50", "\u7C89\u7F50", "\u9EC4\u7CD6"],
      ["\u9752\u7CD6", "\u9EC4\u7CD6", "\u7C89\u7CD6", "\xB7"],
      ["\xB7", "\xB7", "\xB7", "\xB7"]
    ],
    orderColors: ["pink", "yellow"]
  },
  {
    id: "C6",
    grid: [
      ["\u7C89\u7CD6", "\u9EC4\u7F50", "\u7C89\u7F50", "\u9EC4\u7CD6"],
      ["\u9752\u7CD6", "\u9EC4\u7CD6", "\u7C89\u7CD6", "\u9752\u7CD6"],
      ["\xB7", "\xB7", "\xB7", "\xB7"]
    ],
    orderColors: ["pink", "yellow"]
  }
];
var TOKEN_COLOR = {
  \u7C89\u7F50: "pink",
  \u7C89\u7CD6: "pink",
  \u9EC4\u7F50: "yellow",
  \u9EC4\u7CD6: "yellow",
  \u9752\u7CD6: "cyan"
};
var LEVEL_IDS = LEVELS.map((l) => l.id);
var STEP_MIN = {
  C1: 3,
  C2: 3,
  C3: 5,
  C4: 5,
  C5: 6,
  C6: 7
};
function isLevelId(value) {
  return LEVEL_IDS.includes(value);
}
function pos(col, row) {
  return { col, row };
}
function createGame(levelId) {
  const def = LEVELS.find((l) => l.id === levelId);
  if (!def) throw new Error(`unknown level: ${levelId}`);
  const candies = [];
  const jars = [];
  const counts = {};
  for (let r = 0; r < ROWS; r++) {
    const row = def.grid[r];
    if (!row || row.length !== COLS) {
      throw new Error(`level ${levelId} row ${r + 1} is not ${COLS} cells`);
    }
    for (let c = 0; c < COLS; c++) {
      const token = row[c];
      if (token === "\xB7") continue;
      const cell = pos(c + 1, r + 1);
      const color = TOKEN_COLOR[token];
      if (!color) throw new Error(`unexpected token ${token} in ${levelId}`);
      const n = counts[token] = (counts[token] ?? 0) + 1;
      if (token.endsWith("\u7F50")) {
        jars.push({
          id: `${levelId}-jar-${color}-${n}`,
          kind: "jar",
          color,
          pos: cell,
          capacity: 2,
          filled: 0,
          submitted: false
        });
      } else {
        candies.push({
          id: `${levelId}-candy-${color}-${n}`,
          kind: "candy",
          color,
          pos: cell
        });
      }
    }
  }
  const orders = def.orderColors.map((color) => {
    const jar = jars.find((j) => j.color === color);
    if (!jar) throw new Error(`${levelId} order color ${color} has no jar`);
    return { jarId: jar.id, color, capacity: jar.capacity };
  });
  return {
    levelId,
    cols: COLS,
    rows: ROWS,
    candies,
    jars,
    orders,
    steps: 0,
    won: false,
    history: []
  };
}

// src/engine/engine.ts
function cloneState(state) {
  return {
    levelId: state.levelId,
    cols: state.cols,
    rows: state.rows,
    candies: state.candies.map((c) => ({ ...c, pos: { ...c.pos } })),
    jars: state.jars.map((j) => ({ ...j, pos: { ...j.pos } })),
    orders: state.orders.map((o) => ({ ...o })),
    steps: state.steps,
    won: state.won,
    history: state.history.map((h) => ({
      candies: h.candies.map((c) => ({ ...c, pos: { ...c.pos } })),
      jars: h.jars.map((j) => ({ ...j, pos: { ...j.pos } })),
      steps: h.steps,
      won: h.won
    }))
  };
}
function snapshotOf(state) {
  return {
    candies: state.candies.map((c) => ({ ...c, pos: { ...c.pos } })),
    jars: state.jars.map((j) => ({ ...j, pos: { ...j.pos } })),
    steps: state.steps,
    won: state.won
  };
}
function restore(state, snap) {
  return {
    ...state,
    candies: snap.candies.map((c) => ({ ...c, pos: { ...c.pos } })),
    jars: snap.jars.map((j) => ({ ...j, pos: { ...j.pos } })),
    steps: snap.steps,
    won: snap.won
  };
}
function occupierAt(state, cell, ignoreId) {
  const candy = state.candies.find(
    (c) => c.id !== ignoreId && cellsEqual(c.pos, cell)
  );
  if (candy) return candy;
  const jar = state.jars.find(
    (j) => !j.submitted && j.id !== ignoreId && cellsEqual(j.pos, cell)
  );
  return jar;
}
function pieceById(state, id) {
  return state.candies.find((c) => c.id === id) ?? state.jars.find((j) => j.id === id);
}
function pieceAt(state, cell) {
  return occupierAt(state, cell);
}
function isCellEmpty(state, cell, ignoreId) {
  return inBounds(cell, state.cols, state.rows) && !occupierAt(state, cell, ignoreId);
}
function unsubmittedJars(state) {
  return state.jars.filter((j) => !j.submitted);
}
function fullUnsubmittedOrderJars(state) {
  const orderIds = new Set(state.orders.map((o) => o.jarId));
  return state.jars.filter(
    (j) => !j.submitted && j.filled >= j.capacity && orderIds.has(j.id)
  );
}
function canSubmit(state) {
  return !state.won && fullUnsubmittedOrderJars(state).length > 0;
}
function findPath(state, from, to, ignoreId) {
  if (!inBounds(from, state.cols, state.rows) || !inBounds(to, state.cols, state.rows)) {
    return void 0;
  }
  if (cellsEqual(from, to)) return [{ ...from }];
  const startKey = cellKey(from);
  const goalKey = cellKey(to);
  const prev = /* @__PURE__ */ new Map();
  prev.set(startKey, null);
  const queue = [{ ...from }];
  while (queue.length) {
    const cur = queue.shift();
    for (const n of neighbors(cur, state.cols, state.rows)) {
      const k = cellKey(n);
      if (prev.has(k)) continue;
      if (!isCellEmpty(state, n, ignoreId)) continue;
      prev.set(k, cur);
      if (k === goalKey) {
        const path = [{ ...n }];
        let walk = cur;
        while (walk) {
          path.push({ ...walk });
          walk = prev.get(cellKey(walk)) ?? null;
        }
        path.reverse();
        return path;
      }
      queue.push(n);
    }
  }
  return void 0;
}
function reachableEmptyCells(state, pieceId) {
  const piece = pieceById(state, pieceId);
  if (!piece || piece.kind === "jar" && piece.submitted) return [];
  const found = [];
  const seen = /* @__PURE__ */ new Set([cellKey(piece.pos)]);
  const queue = [piece.pos];
  while (queue.length) {
    const cur = queue.shift();
    for (const n of neighbors(cur, state.cols, state.rows)) {
      const k = cellKey(n);
      if (seen.has(k)) continue;
      if (!isCellEmpty(state, n, piece.id)) continue;
      seen.add(k);
      found.push(n);
      queue.push(n);
    }
  }
  return found;
}
function legalActions(state, pieceId) {
  const piece = pieceById(state, pieceId);
  if (!piece || piece.kind === "jar" && piece.submitted || state.won) {
    return { moves: [], inserts: [] };
  }
  const moves = reachableEmptyCells(state, pieceId);
  const inserts = [];
  if (piece.kind === "candy") {
    for (const jar of unsubmittedJars(state)) {
      const path = insertPath(state, piece, jar);
      if (path) {
        if (piece.color === jar.color && jar.filled < jar.capacity) {
          inserts.push({ jarId: jar.id, jarPos: { ...jar.pos }, path });
        }
      }
    }
  }
  return { moves, inserts };
}
function insertPath(state, candy, jar) {
  if (jar.submitted) return void 0;
  if (isOrthoAdjacent(candy.pos, jar.pos)) {
    return [{ ...candy.pos }, { ...jar.pos }];
  }
  let best;
  for (const adj of neighbors(jar.pos, state.cols, state.rows)) {
    const pathToAdj = findPath(state, candy.pos, adj, candy.id);
    if (!pathToAdj) continue;
    const full = [...pathToAdj, { ...jar.pos }];
    if (!best || full.length < best.length) best = full;
  }
  return best;
}
function fail(state, reason, message) {
  return { ok: false, state, reason, message };
}
function validateWalk(state, path, ignoreId, allowLastOccupiedBy) {
  if (path.length < 2) return { ok: false, reason: "cancelled" };
  for (const cell of path) {
    if (!inBounds(cell, state.cols, state.rows)) {
      return { ok: false, reason: "off-board", message: MSG_BLOCKED };
    }
  }
  for (let i = 1; i < path.length; i++) {
    if (!isOrthoAdjacent(path[i - 1], path[i])) {
      return { ok: false, reason: "blocked", message: MSG_BLOCKED };
    }
    const last = i === path.length - 1;
    const occ = occupierAt(state, path[i], ignoreId);
    if (occ) {
      if (last && allowLastOccupiedBy && occ.id === allowLastOccupiedBy.id) continue;
      return { ok: false, reason: "blocked", message: MSG_BLOCKED };
    }
  }
  return { ok: true };
}
function applyPath(state, pieceId, path) {
  if (state.won) return fail(state, "cancelled");
  const piece = pieceById(state, pieceId);
  if (!piece) return fail(state, "cancelled");
  if (piece.kind === "jar" && piece.submitted) return fail(state, "cancelled");
  if (path.length === 0) return fail(state, "cancelled");
  if (!cellsEqual(path[0], piece.pos)) return fail(state, "blocked", MSG_BLOCKED);
  if (path.length === 1) return fail(state, "cancelled");
  const dest = path[path.length - 1];
  const destOcc = occupierAt(state, dest, piece.id);
  if (destOcc && destOcc.kind === "jar") {
    if (piece.kind !== "candy") {
      return fail(state, "not-a-candy", MSG_BLOCKED);
    }
    const walk2 = validateWalk(state, path, piece.id, destOcc);
    if (!walk2.ok) return fail(state, walk2.reason, walk2.message);
    return tryInsert(state, piece, destOcc, path);
  }
  const walk = validateWalk(state, path, piece.id);
  if (!walk.ok) return fail(state, walk.reason, walk.message);
  if (cellsEqual(dest, piece.pos)) return fail(state, "cancelled");
  const next = cloneState(state);
  next.history = [...state.history, snapshotOf(state)];
  const moving = pieceById(next, piece.id);
  if (!moving) return fail(state, "cancelled");
  moving.pos = { ...dest };
  next.steps += 1;
  return { ok: true, state: next, kind: "move" };
}
function tryInsert(state, candy, jar, path) {
  if (candy.color !== jar.color) {
    return fail(state, "wrong-color", wrongColorMessage(jar.color));
  }
  if (jar.filled >= jar.capacity) {
    return fail(state, "jar-full", MSG_JAR_FULL);
  }
  const next = cloneState(state);
  next.history = [...state.history, snapshotOf(state)];
  next.candies = next.candies.filter((c) => c.id !== candy.id);
  const nextJar = next.jars.find((j) => j.id === jar.id);
  if (!nextJar) return fail(state, "cancelled");
  nextJar.filled += 1;
  next.steps += 1;
  return { ok: true, state: next, kind: "insert" };
}
function submitJars(state) {
  if (state.won) return fail(state, "cancelled");
  const ready = fullUnsubmittedOrderJars(state);
  if (ready.length === 0) {
    return fail(state, "empty-submit", MSG_SUBMIT_EMPTY);
  }
  const next = cloneState(state);
  next.history = [...state.history, snapshotOf(state)];
  const ids = new Set(ready.map((j) => j.id));
  for (const jar of next.jars) {
    if (ids.has(jar.id)) jar.submitted = true;
  }
  next.steps += 1;
  const orderIds = next.orders.map((o) => o.jarId);
  next.won = orderIds.every((id) => next.jars.some((j) => j.id === id && j.submitted));
  return { ok: true, state: next, kind: "submit" };
}
function undo(state) {
  if (state.history.length === 0) return fail(state, "nothing-to-undo");
  const history = state.history.slice();
  const prev = history.pop();
  const next = restore(state, prev);
  next.history = history;
  return { ok: true, state: next, kind: "undo" };
}
function restart(levelId) {
  return { ok: true, state: createGame(levelId), kind: "restart" };
}

// src/engine/solutions.ts
function p(...pairs) {
  return pairs.map(([col, row]) => ({ col, row }));
}
var OFFICIAL = {
  C1: [
    { kind: "path", path: p([2, 1], [1, 1]) },
    { kind: "path", path: p([2, 3], [2, 2], [2, 1], [1, 1]) },
    { kind: "submit" }
  ],
  C2: [
    { kind: "path", path: p([2, 1], [3, 1], [4, 1]) },
    { kind: "path", path: p([1, 1], [2, 1], [3, 1], [4, 1]) },
    { kind: "submit" }
  ],
  C3: [
    { kind: "path", path: p([1, 2], [1, 1]) },
    { kind: "path", path: p([4, 2], [4, 1]) },
    { kind: "path", path: p([2, 1], [2, 2], [3, 2], [4, 2], [4, 1]) },
    { kind: "path", path: p([3, 1], [2, 1], [1, 1]) },
    { kind: "submit" }
  ],
  C4: [
    { kind: "path", path: p([1, 2], [2, 2], [3, 2], [3, 1]) },
    { kind: "path", path: p([1, 1], [1, 2], [2, 2], [3, 2], [3, 1]) },
    { kind: "path", path: p([4, 2], [3, 2], [2, 2], [2, 1]) },
    { kind: "path", path: p([4, 1], [4, 2], [3, 2], [2, 2], [2, 1]) },
    { kind: "submit" }
  ],
  C5: [
    { kind: "path", path: p([2, 2], [2, 1]) },
    { kind: "path", path: p([3, 2], [3, 1]) },
    { kind: "path", path: p([4, 1], [4, 2], [3, 2], [2, 2], [2, 1]) },
    { kind: "submit" },
    { kind: "path", path: p([1, 1], [2, 1], [3, 1]) },
    { kind: "submit" }
  ],
  C6: [
    { kind: "path", path: p([2, 2], [2, 1]) },
    { kind: "path", path: p([3, 2], [3, 1]) },
    { kind: "path", path: p([2, 1], [2, 2]) },
    { kind: "path", path: p([1, 1], [2, 1], [3, 1]) },
    { kind: "submit" },
    { kind: "path", path: p([4, 1], [3, 1], [3, 2], [2, 2]) },
    { kind: "submit" }
  ]
};
function playOfficial(levelId) {
  let state = createGame(levelId);
  const steps = OFFICIAL[levelId];
  const expectedSteps = STEP_MIN[levelId];
  for (let i = 0; i < steps.length; i++) {
    const step = steps[i];
    let result;
    if (step.kind === "submit") {
      result = submitJars(state);
    } else {
      const from = step.path[0];
      const piece = pieceAt(state, from);
      if (!piece) {
        return {
          ok: false,
          state,
          steps: state.steps,
          expectedSteps,
          failedAt: i
        };
      }
      result = applyPath(state, piece.id, step.path);
    }
    if (!result.ok) {
      return {
        ok: false,
        state,
        steps: state.steps,
        expectedSteps,
        failedAt: i,
        fail: result
      };
    }
    state = result.state;
  }
  return {
    ok: state.won && state.steps === expectedSteps,
    state,
    steps: state.steps,
    expectedSteps
  };
}

// src/web/fail-hint.ts
function failedHintToastMs(opts) {
  return opts?.toastMs;
}

// src/web/main.ts
var SAVE_KEY = "tangguanwu.empty-jars.v1";
var DESIGN_W = 1080;
var DESIGN_H = 1920;
var ASSETS = new URL("./assets/", import.meta.url);
function asset(name) {
  return new URL(name, ASSETS).href;
}
var CANDY_ART = {
  pink: asset("candy-pink.png"),
  yellow: asset("candy-yellow.png"),
  cyan: asset("candy-cyan.png")
};
var JAR_OPEN = {
  pink: asset("jar-pink-open.png"),
  yellow: asset("jar-yellow-open.png")
};
var JAR_SEALED = {
  pink: asset("jar-pink-sealed.png"),
  yellow: asset("jar-yellow-sealed.png")
};
var ORDER_ICON = {
  pink: asset("icon-order-pink.png"),
  yellow: asset("icon-order-yellow.png")
};
var phone = document.getElementById("phone");
var stage = document.getElementById("stage");
var screen = "shop";
var sheet = null;
var game = createGame("C1");
var save = loadSave();
var toastTimer = 0;
var drag = null;
var lastHint = "";
function loadSave() {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return { v: 1, cleared: [] };
    const parsed = JSON.parse(raw);
    if (parsed?.v !== 1) return { v: 1, cleared: [] };
    const cleared = (parsed.cleared ?? []).filter(isLevelId);
    return { v: 1, cleared, current: parsed.current, inProgress: parsed.inProgress };
  } catch {
    return { v: 1, cleared: [] };
  }
}
function persist() {
  try {
    const payload = {
      v: 1,
      cleared: save.cleared,
      current: game.levelId,
      inProgress: game.won || game.steps === 0 ? void 0 : { levelId: game.levelId, state: game }
    };
    save = payload;
    localStorage.setItem(SAVE_KEY, JSON.stringify(payload));
  } catch {
  }
}
function isCleared(id) {
  return save.cleared.includes(id);
}
function isUnlocked(id) {
  const i = LEVEL_IDS.indexOf(id);
  if (i <= 0) return true;
  return isCleared(LEVEL_IDS[i - 1]);
}
function firstPlayable() {
  if (save.inProgress && isLevelId(save.inProgress.levelId)) return save.inProgress.levelId;
  for (const id of LEVEL_IDS) {
    if (!isCleared(id)) return id;
  }
  return save.current && isLevelId(save.current) ? save.current : "C1";
}
function layoutPhone() {
  const vv = window.visualViewport;
  if (vv) {
    stage.style.top = `${vv.offsetTop}px`;
    stage.style.left = `${vv.offsetLeft}px`;
    stage.style.width = `${Math.max(1, vv.width)}px`;
    stage.style.height = `${Math.max(1, vv.height)}px`;
    stage.style.right = "auto";
    stage.style.bottom = "auto";
  }
  const w = Math.max(1, stage.clientWidth || window.innerWidth);
  const h = Math.max(1, stage.clientHeight || window.innerHeight);
  const cs = getComputedStyle(phone);
  const padT = Number.parseFloat(cs.paddingTop) || 0;
  const padR = Number.parseFloat(cs.paddingRight) || 0;
  const padB = Number.parseFloat(cs.paddingBottom) || 0;
  const padL = Number.parseFloat(cs.paddingLeft) || 0;
  const availW = Math.max(1, w - padL - padR);
  const availH = Math.max(1, h - padT - padB);
  const frameW = Math.min(availW, availH * DESIGN_W / DESIGN_H);
  const frameH = frameW * DESIGN_H / DESIGN_W;
  phone.style.setProperty("--avail-w", `${availW}px`);
  phone.style.setProperty("--avail-h", `${availH}px`);
  phone.style.setProperty("--frame-w", `${frameW}px`);
  phone.style.setProperty("--frame-h", `${frameH}px`);
  phone.style.setProperty("--x", `${frameW / DESIGN_W}px`);
  phone.style.setProperty("--y", `${frameH / DESIGN_H}px`);
  phone.style.transform = "";
}
function showToast(message, ms = 1700) {
  lastHint = message;
  const el = document.getElementById("toast");
  if (!el) return;
  el.textContent = message;
  el.classList.add("is-on");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => el.classList.remove("is-on"), ms);
}
function applyResult(result, opts) {
  if (result.ok) {
    game = result.state;
    if (game.won && !save.cleared.includes(game.levelId)) {
      save.cleared = [...save.cleared, game.levelId];
    }
    persist();
    render();
    return;
  }
  render();
  if (!opts?.silent && result.message) showToast(result.message, failedHintToastMs(opts));
}
function startLevel(id, opts) {
  if (opts?.resume && save.inProgress && save.inProgress.levelId === id && save.inProgress.state) {
    game = save.inProgress.state;
  } else {
    game = createGame(id);
  }
  save.current = id;
  if (game.steps === 0) save.inProgress = void 0;
  persist();
  screen = "play";
  sheet = null;
  drag = null;
  render();
}
function nextLevelId(id) {
  const i = LEVEL_IDS.indexOf(id);
  if (i < 0 || i >= LEVEL_IDS.length - 1) return null;
  return LEVEL_IDS[i + 1];
}
function render() {
  if (screen === "shop") renderShop();
  else renderPlay();
}
function renderShop() {
  phone.innerHTML = `
    <div class="screen" id="shop-screen">
      <div class="scene-extend" aria-hidden="true"></div>
      <div class="art-frame">
        <img class="bg" alt="" src="${asset("shop-bg.png")}" />
        <button class="hotspot" id="btn-start" aria-label="\u5F00\u59CB\u6E38\u620F"></button>
        <button class="hotspot" id="tab-shop" aria-label="\u5C0F\u5E97"></button>
        <button class="hotspot" id="tab-album" aria-label="\u56FE\u9274"></button>
        <button class="hotspot" id="tab-levels" aria-label="\u5173\u5361"></button>
        <button class="hotspot" id="tab-lore" aria-label="\u6765\u5386"></button>
      </div>
      ${sheet ? renderSheet() : ""}
    </div>
  `;
  bind("btn-start", () => startLevel(firstPlayable(), { resume: true }));
  bind("tab-shop", () => {
    sheet = null;
    render();
  });
  bind("tab-album", () => {
    sheet = "album";
    render();
  });
  bind("tab-levels", () => {
    sheet = "levels";
    render();
  });
  bind("tab-lore", () => {
    sheet = "lore";
    render();
  });
  if (sheet) bindSheet();
}
function renderSheet() {
  if (sheet === "album") {
    return sheetFrame("\u56FE\u9274", `<p>\u56FE\u9274\u5373\u5C06\u63A8\u51FA\u3002<br>\u672C\u8F6E\u8BD5\u73A9\u5148\u901A\u5173\u524D 6 \u5173\u5373\u53EF\u3002</p>`);
  }
  if (sheet === "lore") {
    return sheetFrame("\u6765\u5386", `<p>\u6545\u4E8B\u9875\u5373\u5C06\u63A8\u51FA\u3002<br>\u5E97\u540D\u662F\u300C\u5976\u5976\u7684\u7CD6\u7F50\u5C4B\u300D\u3002</p>`);
  }
  if (sheet === "levels") {
    const cards = LEVEL_IDS.map((id) => {
      const locked = !isUnlocked(id);
      const cleared = isCleared(id);
      const cls = `level-card${locked ? " is-locked" : ""}${cleared ? " is-cleared" : ""}`;
      const note = locked ? "\u672A\u89E3\u9501" : cleared ? "\u5DF2\u901A\u5173" : "\u5F00\u59CB";
      return `<button class="${cls}" data-level="${id}" ${locked ? "disabled" : ""}>${id}<small>${note}</small></button>`;
    }).join("");
    return sheetFrame("\u5173\u5361", `<div class="level-grid">${cards}</div>`);
  }
  return "";
}
function sheetFrame(title, body) {
  return `
    <div class="sheet-backdrop" id="sheet-backdrop">
      <div class="sheet" role="dialog" aria-label="${title}">
        <h2>${title}</h2>
        ${body}
        <button class="sheet-close" id="sheet-close" type="button">\u8FD4\u56DE</button>
      </div>
    </div>`;
}
function bindSheet() {
  bind("sheet-close", () => {
    sheet = null;
    render();
  });
  document.getElementById("sheet-backdrop")?.addEventListener("click", (ev) => {
    if (ev.target === ev.currentTarget) {
      sheet = null;
      render();
    }
  });
  if (sheet === "levels") {
    phone.querySelectorAll(".level-card").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.level;
        if (id && isLevelId(id) && isUnlocked(id)) startLevel(id);
      });
    });
  }
}
function renderPlay() {
  const levelNum = game.levelId.slice(1);
  const ready = canSubmit(game);
  const orders = game.orders.map((o) => {
    const jar = game.jars.find((j) => j.id === o.jarId);
    const done = !!jar?.submitted;
    return `<div class="order-item${done ? " is-done" : ""}">
        <img alt="" src="${ORDER_ICON[o.color] ?? ""}" />
        <span class="cap">${o.capacity}</span>
        ${done ? `<span class="check">\u2713</span>` : ""}
      </div>`;
  }).join("");
  const sealed = game.jars.filter((j) => j.submitted).map((j) => `<img class="sealed" alt="" src="${JAR_SEALED[j.color] ?? JAR_OPEN[j.color]}" />`).join("");
  phone.innerHTML = `
    <div class="screen" id="play-screen">
      <div class="scene-extend" aria-hidden="true"></div>
      <div class="art-frame">
        <img class="bg" alt="" src="${asset("level-bg.png")}" />
        <button class="hotspot" id="btn-avatar" aria-label="\u8FD4\u56DE\u5C0F\u5E97"></button>
        <div id="level-badge">${levelNum}</div>
        <div id="order-chip">${orders}</div>
        <div id="tray-wrap">
          <img id="tray-art" alt="" src="${asset("tray.png")}" />
          <div id="board"></div>
        </div>
        <div id="shelf-slots">${sealed}</div>
        <div id="dock">
          <button class="dock-btn" id="btn-undo" aria-label="\u64A4\u9500"${game.history.length ? "" : " disabled"}>
            <img alt="" src="${asset("btn-undo.png")}" />
          </button>
          <button class="dock-btn" id="btn-restart" aria-label="\u91CD\u5F00">
            <img alt="" src="${asset("btn-restart.png")}" />
          </button>
          <button class="dock-btn" id="btn-submit" aria-label="\u63D0\u4EA4"${ready ? "" : ""}>
            <img alt="" src="${asset(ready ? "btn-submit-on.png" : "btn-submit-off.png")}" />
          </button>
        </div>
        <div id="toast"${lastHint ? "" : ""}></div>
      </div>
      ${game.won ? renderWin() : ""}
    </div>
  `;
  paintBoard();
  bindPlay();
}
function renderWin() {
  const next = nextLevelId(game.levelId);
  return `
    <div id="win-backdrop">
      <div id="win-card">
        <h2>\u8FC7\u5173</h2>
        <p>${game.levelId} \u7684\u8BA2\u5355\u5DF2\u7ECF\u4EA4\u9F50\u4E86\u3002</p>
        <div class="win-actions">
          ${next ? `<button class="btn-rose" id="btn-next" type="button">\u4E0B\u4E00\u5173</button>` : ""}
          <button class="btn-cream" id="btn-win-shop" type="button">\u8FD4\u56DE\u5C0F\u5E97</button>
          <button class="btn-cream" id="btn-win-replay" type="button">\u91CD\u73A9\u672C\u5173</button>
        </div>
      </div>
    </div>`;
}
function cellStyle(cell) {
  const left = (cell.col - 1) * 25;
  const top = (cell.row - 1) * (100 / 3);
  return `left:${left}%;top:${top}%;`;
}
function paintBoard() {
  const board = document.getElementById("board");
  if (!board) return;
  const cells = [];
  for (let row = 1; row <= 3; row++) {
    for (let col = 1; col <= 4; col++) {
      cells.push(`<div class="cell" data-col="${col}" data-row="${row}" style="${cellStyle({ col, row })}"></div>`);
    }
  }
  const pieces = [];
  for (const candy of game.candies) {
    pieces.push(pieceHtml(candy.id, candy.pos, "candy", CANDY_ART[candy.color], candy.color, 0, 0));
  }
  for (const jar of unsubmittedJars(game)) {
    pieces.push(pieceHtml(jar.id, jar.pos, "jar", JAR_OPEN[jar.color], jar.color, jar.filled, jar.capacity));
  }
  board.innerHTML = cells.join("") + pieces.join("");
  board.querySelectorAll(".piece").forEach((el) => bindPiece(el));
}
function pieceHtml(id, pos2, kind, src, color, filled, cap) {
  const dots = kind === "jar" ? `<span class="jar-dots">${Array.from(
    { length: cap },
    (_, i) => `<i class="${i < filled ? `is-on ${color}` : ""}"></i>`
  ).join("")}</span>` : "";
  return `<div class="piece${kind === "jar" ? " is-jar" : ""}" data-id="${id}" style="${cellStyle(pos2)}">
    <img alt="" src="${src ?? ""}" />
    ${dots}
  </div>`;
}
function bind(id, fn) {
  document.getElementById(id)?.addEventListener("click", fn);
}
function bindPlay() {
  bind("btn-avatar", () => {
    persist();
    screen = "shop";
    sheet = null;
    render();
  });
  bind("btn-undo", () => applyResult(undo(game)));
  bind("btn-restart", () => {
    applyResult(restart(game.levelId));
  });
  bind("btn-submit", () => applyResult(submitJars(game)));
  bind("btn-next", () => {
    const n = nextLevelId(game.levelId);
    if (n) startLevel(n);
  });
  bind("btn-win-shop", () => {
    screen = "shop";
    sheet = null;
    render();
  });
  bind("btn-win-replay", () => startLevel(game.levelId));
}
function bindPiece(el) {
  el.addEventListener("pointerdown", onPointerDown);
}
function onPointerDown(ev) {
  if (game.won) return;
  const el = ev.currentTarget;
  const id = el.dataset.id;
  if (!id) return;
  const piece = pieceById(game, id);
  if (!piece || piece.kind === "jar" && piece.submitted) return;
  ev.preventDefault();
  ev.stopPropagation();
  el.setPointerCapture(ev.pointerId);
  drag = {
    pointerId: ev.pointerId,
    pieceId: id,
    start: { ...piece.pos },
    current: { ...piece.pos },
    path: [{ ...piece.pos }],
    insertJarId: null
  };
  el.classList.add("is-dragging");
  el.addEventListener("pointermove", onPointerMove);
  el.addEventListener("pointerup", onPointerUp);
  el.addEventListener("pointercancel", onPointerUp);
}
function boardEl() {
  return document.getElementById("board");
}
function pointerToCell(ev) {
  const board = boardEl();
  if (!board) return null;
  const r = board.getBoundingClientRect();
  if (r.width <= 0 || r.height <= 0) return null;
  const fx = (ev.clientX - r.left) / r.width;
  const fy = (ev.clientY - r.top) / r.height;
  return {
    fx,
    fy,
    col: Math.floor(fx * 4) + 1,
    row: Math.floor(fy * 3) + 1
  };
}
function cellCenterFrac(cell) {
  return { x: (cell.col - 0.5) / 4, y: (cell.row - 0.5) / 3 };
}
function dist2(ax, ay, bx, by) {
  const dx = ax - bx;
  const dy = ay - by;
  return dx * dx + dy * dy;
}
function onPointerMove(ev) {
  if (!drag || ev.pointerId !== drag.pointerId) return;
  ev.preventDefault();
  const loc = pointerToCell(ev);
  if (!loc) return;
  const piece = pieceById(game, drag.pieceId);
  if (!piece) return;
  const reach = [{ ...drag.start }, ...reachableEmptyCells(game, drag.pieceId)];
  let best = drag.current;
  let bestD = Infinity;
  for (const c of reach) {
    const p2 = cellCenterFrac(c);
    const d = dist2(loc.fx, loc.fy, p2.x, p2.y);
    if (d < bestD) {
      bestD = d;
      best = c;
    }
  }
  let insertJarId = null;
  if (piece.kind === "candy") {
    for (const jar of unsubmittedJars(game)) {
      const jp = cellCenterFrac(jar.pos);
      const overJar = dist2(loc.fx, loc.fy, jp.x, jp.y) < 0.035;
      const path2 = insertPath(game, piece, jar);
      if (!path2) continue;
      const onMouth = path2.length >= 2 && cellsEqual(best, path2[path2.length - 2]);
      if (overJar || onMouth && dist2(loc.fx, loc.fy, jp.x, jp.y) < 0.06) {
        insertJarId = jar.id;
        best = path2[path2.length - 2];
        break;
      }
    }
  }
  drag.current = best;
  drag.insertJarId = insertJarId;
  const path = findPath(game, drag.start, best, drag.pieceId) ?? [drag.start];
  drag.path = path;
  placeDragging(best, !!insertJarId);
  highlight(insertJarId ? unsubmittedJars(game).find((j) => j.id === insertJarId)?.pos : best, insertJarId);
}
function placeDragging(cell, insertReady) {
  if (!drag) return;
  const el = phone.querySelector(`.piece[data-id="${CSS.escape(drag.pieceId)}"]`);
  if (!el) return;
  el.style.left = `${(cell.col - 1) * 25}%`;
  el.style.top = `${(cell.row - 1) * (100 / 3)}%`;
  el.classList.toggle("is-insert-ready", insertReady);
}
function highlight(cell, jarId) {
  phone.querySelectorAll(".cell.is-target").forEach((n) => n.classList.remove("is-target"));
  if (!cell) return;
  const el = phone.querySelector(`.cell[data-col="${cell.col}"][data-row="${cell.row}"]`);
  el?.classList.add("is-target");
}
function onPointerUp(ev) {
  if (!drag || ev.pointerId !== drag.pointerId) return;
  ev.preventDefault();
  const el = ev.currentTarget;
  el.releasePointerCapture(ev.pointerId);
  el.removeEventListener("pointermove", onPointerMove);
  el.removeEventListener("pointerup", onPointerUp);
  el.removeEventListener("pointercancel", onPointerUp);
  el.classList.remove("is-dragging", "is-insert-ready");
  const current = drag;
  drag = null;
  const piece = pieceById(game, current.pieceId);
  if (!piece) {
    render();
    return;
  }
  let path;
  if (current.insertJarId && piece.kind === "candy") {
    const jar = game.jars.find((j) => j.id === current.insertJarId);
    if (jar) path = insertPath(game, piece, jar);
  } else if (!cellsEqual(current.current, current.start)) {
    path = findPath(game, current.start, current.current, current.pieceId);
  }
  if (!path || path.length < 2) {
    const legal = legalActions(game, current.pieceId);
    const noLegalPath = legal.moves.length === 0 && legal.inserts.length === 0;
    render();
    if (noLegalPath) showToast(MSG_BLOCKED);
    return;
  }
  applyResult(applyPath(game, current.pieceId, path));
}
function qaParkPieceAt(start, visual) {
  const piece = pieceAt(game, start);
  if (!piece) return;
  const el = phone.querySelector(`.piece[data-id="${CSS.escape(piece.id)}"]`);
  if (!el) return;
  el.style.left = `${(visual.col - 1) * 25}%`;
  el.style.top = `${(visual.row - 1) * (100 / 3)}%`;
}
function qaCellClientPoint(cell) {
  const board = boardEl();
  if (!board) return null;
  const r = board.getBoundingClientRect();
  if (r.width <= 0 || r.height <= 0) return null;
  return {
    x: r.left + (cell.col - 0.5) / 4 * r.width,
    y: r.top + (cell.row - 0.5) / 3 * r.height
  };
}
function qaPointerInsert(start, jar) {
  const piece = pieceAt(game, start);
  if (!piece) return false;
  const el = phone.querySelector(`.piece[data-id="${CSS.escape(piece.id)}"]`);
  if (!el) return false;
  const from = qaCellClientPoint(start);
  const mid = qaCellClientPoint({ col: jar.col, row: jar.row + 1 });
  const to = qaCellClientPoint(jar);
  if (!from || !mid || !to) return false;
  const opts = (x, y) => ({
    pointerId: 1,
    pointerType: "mouse",
    isPrimary: true,
    bubbles: true,
    cancelable: true,
    clientX: x,
    clientY: y,
    buttons: 1
  });
  try {
    el.dispatchEvent(new PointerEvent("pointerdown", opts(from.x, from.y)));
    el.dispatchEvent(new PointerEvent("pointermove", opts(mid.x, mid.y)));
    el.dispatchEvent(new PointerEvent("pointermove", opts(to.x, to.y)));
    el.dispatchEvent(new PointerEvent("pointerup", { ...opts(to.x, to.y), buttons: 0 }));
    return true;
  } catch {
    return false;
  }
}
function playSteps(id, count) {
  let state = createGame(id);
  const steps = OFFICIAL[id];
  for (let i = 0; i < count; i++) {
    const step = steps[i];
    const result = step.kind === "submit" ? submitJars(state) : applyPath(state, pieceAt(state, step.path[0]).id, step.path);
    if (!result.ok) {
      throw new Error(`scene failed at step ${i} of ${id}: ${result.reason} ${result.message ?? ""}`);
    }
    state = result.state;
  }
  return state;
}
function applyBootScene() {
  const scene = new URLSearchParams(location.search).get("scene");
  if (!scene) {
    render();
    return;
  }
  if (scene === "shop") {
    screen = "shop";
    sheet = null;
    render();
    return;
  }
  if (scene === "album" || scene === "lore" || scene === "levels") {
    screen = "shop";
    sheet = scene;
    render();
    return;
  }
  if (scene === "c1-start") {
    startLevel("C1");
    return;
  }
  if (scene === "c1-filled") {
    game = playSteps("C1", 2);
    save.current = "C1";
    screen = "play";
    render();
    return;
  }
  if (scene === "c1-win") {
    game = playOfficial("C1").state;
    screen = "play";
    render();
    return;
  }
  if (scene === "c1-wrong") {
    game = createGame("C1");
    screen = "play";
    render();
    qaParkPieceAt({ col: 4, row: 1 }, { col: 1, row: 2 });
    const yellow = pieceAt(game, { col: 4, row: 1 });
    const result = applyPath(game, yellow.id, [
      { col: 4, row: 1 },
      { col: 4, row: 2 },
      { col: 3, row: 2 },
      { col: 2, row: 2 },
      { col: 1, row: 2 },
      { col: 1, row: 1 }
    ]);
    applyResult(result, { toastMs: 6e4 });
    return;
  }
  if (scene === "c1-wrong-mid") {
    game = createGame("C1");
    screen = "play";
    render();
    qaParkPieceAt({ col: 4, row: 1 }, { col: 1, row: 2 });
    return;
  }
  if (scene === "c1-wrong-drag") {
    game = createGame("C1");
    screen = "play";
    render();
    requestAnimationFrame(() => {
      const ok = qaPointerInsert({ col: 4, row: 1 }, { col: 1, row: 1 });
      if (!ok) {
        const yellow = pieceAt(game, { col: 4, row: 1 });
        qaParkPieceAt({ col: 4, row: 1 }, { col: 1, row: 2 });
        const result = applyPath(game, yellow.id, [
          { col: 4, row: 1 },
          { col: 4, row: 2 },
          { col: 3, row: 2 },
          { col: 2, row: 2 },
          { col: 1, row: 2 },
          { col: 1, row: 1 }
        ]);
        applyResult(result, { toastMs: 6e4 });
        return;
      }
      if (lastHint) showToast(lastHint, 6e4);
    });
    return;
  }
  if (scene === "c1-jar-full") {
    game = playSteps("C1", 2);
    game = {
      ...game,
      candies: [
        ...game.candies,
        { id: "qa-extra-pink", kind: "candy", color: "pink", pos: { col: 4, row: 2 } }
      ]
    };
    screen = "play";
    render();
    qaParkPieceAt({ col: 4, row: 2 }, { col: 1, row: 2 });
    const extra = pieceAt(game, { col: 4, row: 2 });
    const result = applyPath(game, extra.id, [
      { col: 4, row: 2 },
      { col: 3, row: 2 },
      { col: 2, row: 2 },
      { col: 1, row: 2 },
      { col: 1, row: 1 }
    ]);
    applyResult(result, { toastMs: 6e4 });
    return;
  }
  if (scene === "c2-start") {
    startLevel("C2");
    return;
  }
  if (scene === "c2-blocked") {
    game = createGame("C2");
    screen = "play";
    render();
    showToast(MSG_BLOCKED, 6e4);
    return;
  }
  if (scene === "c1-submit-empty") {
    game = createGame("C1");
    screen = "play";
    const result = submitJars(game);
    render();
    if (result.message) showToast(result.message, 6e4);
    return;
  }
  if (scene === "c1-wrong-product") {
    game = createGame("C1");
    screen = "play";
    render();
    qaParkPieceAt({ col: 4, row: 1 }, { col: 1, row: 2 });
    const yellow = pieceAt(game, { col: 4, row: 1 });
    const result = applyPath(game, yellow.id, [
      { col: 4, row: 1 },
      { col: 4, row: 2 },
      { col: 3, row: 2 },
      { col: 2, row: 2 },
      { col: 1, row: 2 },
      { col: 1, row: 1 }
    ]);
    applyResult(result);
    if (lastHint) showToast(lastHint, 6e4);
    return;
  }
  if (scene === "c1-submit-empty-product") {
    game = createGame("C1");
    screen = "play";
    render();
    document.getElementById("btn-submit")?.click();
    if (lastHint) showToast(lastHint, 6e4);
    return;
  }
  if (scene === "c1-jar-full-product") {
    game = playSteps("C1", 2);
    game = {
      ...game,
      candies: [
        ...game.candies,
        { id: "qa-extra-pink", kind: "candy", color: "pink", pos: { col: 4, row: 2 } }
      ]
    };
    screen = "play";
    render();
    qaParkPieceAt({ col: 4, row: 2 }, { col: 1, row: 2 });
    const extra = pieceAt(game, { col: 4, row: 2 });
    const result = applyPath(game, extra.id, [
      { col: 4, row: 2 },
      { col: 3, row: 2 },
      { col: 2, row: 2 },
      { col: 1, row: 2 },
      { col: 1, row: 1 }
    ]);
    applyResult(result);
    if (lastHint) showToast(lastHint, 6e4);
    return;
  }
  if (scene === "c1-moved") {
    game = createGame("C1");
    const yellow = pieceAt(game, { col: 4, row: 1 });
    const result = applyPath(game, yellow.id, [
      { col: 4, row: 1 },
      { col: 4, row: 2 }
    ]);
    if (result.ok) game = result.state;
    screen = "play";
    render();
    return;
  }
  if (scene === "c1-undo") {
    game = createGame("C1");
    const yellow = pieceAt(game, { col: 4, row: 1 });
    const moved = applyPath(game, yellow.id, [
      { col: 4, row: 1 },
      { col: 4, row: 2 }
    ]);
    if (!moved.ok) throw new Error("undo scene setup failed");
    const undone = undo(moved.state);
    if (!undone.ok) throw new Error("undo failed");
    game = undone.state;
    screen = "play";
    render();
    showToast("\u5DF2\u64A4\u9500", 6e4);
    return;
  }
  if (scene === "c1-restart") {
    game = playSteps("C1", 2);
    const again = restart(game.levelId);
    game = again.state;
    screen = "play";
    render();
    showToast("\u5DF2\u91CD\u5F00", 6e4);
    return;
  }
  if (scene === "c6-start") {
    startLevel("C6");
    return;
  }
  if (scene === "c6-win") {
    game = playOfficial("C6").state;
    screen = "play";
    render();
    return;
  }
  render();
}
window.addEventListener("resize", layoutPhone);
window.visualViewport?.addEventListener("resize", layoutPhone);
window.visualViewport?.addEventListener("scroll", layoutPhone);
window.addEventListener("orientationchange", () => {
  requestAnimationFrame(layoutPhone);
});
layoutPhone();
applyBootScene();
requestAnimationFrame(layoutPhone);
