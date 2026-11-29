// ../assets/scripts/game/text.ts
var JAR_COLOR_ZH = {
  pink: "\u7C89",
  yellow: "\u9EC4",
  cyan: "\u9752"
};
var CANDY_COLOR_ZH = {
  rose: "\u73AB\u7470",
  ochre: "\u8D6D\u9EC4",
  cyan: "\u9752"
};
function jarName(color) {
  return `${JAR_COLOR_ZH[color]}\u7F50`;
}
function candyName(color) {
  return `${CANDY_COLOR_ZH[color]}\u7CD6\u679C`;
}
function occupantName(occ) {
  return occ.kind === "jar" ? jarName(occ.color) : candyName(occ.color);
}
function directionPhrase(dCol, dRow) {
  if (dCol === 1 && dRow === 0) return "\u53F3\u90BB";
  if (dCol === -1 && dRow === 0) return "\u5DE6\u90BB";
  if (dCol === 0 && dRow === 1) return "\u4E0B\u65B9";
  if (dCol === 0 && dRow === -1) return "\u4E0A\u65B9";
  if (dCol !== 0 && dRow !== 0) return `\u504F\u79FB(${dCol},${dRow})`;
  return "\u90BB\u683C";
}
function missingClause(m) {
  const where = directionPhrase(m.dCol, m.dRow);
  if (m.outOfBoard) return `${where}\u8D85\u51FA\u53F0\u9762`;
  if (m.occupiedBy) return `${where}\u88AB${occupantName(m.occupiedBy)}\u5360\u7528`;
  return `${where}\u4E0D\u591F`;
}
function formatOpenFail(reason) {
  const n = reason.missing.length;
  const verb = reason.action === "unseal" ? "\u62C6\u5C01\u65F6" : "\u5C55\u5F00\u65F6";
  const parts = reason.missing.map(missingClause).join("\uFF0C");
  return `${jarName(reason.color)}${verb}\u7F3A ${n} \u683C\uFF1A${parts}\u3002`;
}
function formatSealReject(color, missing, extra) {
  const bits = [];
  for (const e of extra) bits.push(`\u591A\u4E86 ${e.count} \u5757${candyName(e.color)}`);
  for (const m of missing) bits.push(`\u8FD8\u5DEE ${m.count} \u5757${candyName(m.color)}`);
  return `${jarName(color)}${bits.join("\uFF0C")}\uFF0C\u4E0D\u80FD\u5C01\u88C5\u3002`;
}
function formatOrderLine(orders) {
  return orders.map((o) => `${o.count === 1 ? "\u4E00\u53EA" : `${o.count} \u53EA`}${jarName(o.color)}`).join(" + ");
}
var MSG = {
  retrieveNoSpace: "\u53F0\u4E0A\u6CA1\u6709\u7A7A\u683C\uFF0C\u4E0D\u80FD\u53D6\u56DE\u3002",
  cannotMoveOpenJar: "\u6253\u5F00\u4E2D\u7684\u7F50\u4E0D\u80FD\u642C\uFF0C\u987B\u5148\u5C01\u88C5\u3002",
  targetOccupied: "\u76EE\u6807\u683C\u5DF2\u6709\u7269\u4EF6\uFF0C\u4E0D\u80FD\u642C\u5230\u8FD9\u91CC\u3002",
  targetOffBoard: "\u76EE\u6807\u4E0D\u5728\u53F0\u4E0A\u3002",
  loadTargetNotOpen: "\u53EA\u80FD\u628A\u7CD6\u679C\u88C5\u8FDB\u5DF2\u6253\u5F00\u4E14\u5C1A\u672A\u88C5\u6EE1\u7684\u7F50\u3002",
  loadJarFull: "\u8FD9\u53EA\u7F50\u5DF2\u7ECF\u88C5\u6EE1\uFF0C\u4E0D\u80FD\u518D\u88C5\u5165\u3002",
  loadSealed: "\u5BC6\u5C01\u7684\u7F50\u4E0D\u80FD\u88C5\u5165\uFF0C\u987B\u5148\u62C6\u5C01\u3002",
  unloadEmpty: "\u7F50\u662F\u7A7A\u7684\uFF0C\u4E0D\u80FD\u53D6\u51FA\u3002",
  unloadNeedColor: "\u5148\u9009\u8981\u53D6\u51FA\u7684\u7CD6\u679C\u3002",
  unloadPacked: "\u5DF2\u7ECF\u5C01\u88C5\u7684\u7F50\u4E0D\u80FD\u53D6\u51FA\uFF0C\u987B\u5148\u62C6\u5C01\u3002",
  deliverNotPacked: "\u8FD8\u6CA1\u5C01\u88C5\uFF0C\u4E0D\u80FD\u4EA4\u8D27\u3002",
  deliverNotNeeded: "\u8BA2\u5355\u4E0D\u9700\u8981\u8FD9\u79CD\u989C\u8272\uFF0C\u6216\u8FD9\u79CD\u989C\u8272\u5DF2\u7ECF\u4EA4\u6EE1\u3002",
  deliverSlotTaken: "\u8D27\u67B6\u8BE5\u4F4D\u5DF2\u6709\u7F50\u3002",
  deliverNotShelf: "\u8BF7\u70B9\u4EA4\u8D27\u67B6\u4E0A\u7684\u7A7A\u4F4D\u3002",
  deliverNeedPackedFirst: "\u8BF7\u5148\u70B9\u5DF2\u7ECF\u5C01\u597D\u7684\u7F50\u5B50\uFF0C\u518D\u70B9\u8D27\u67B6\u7A7A\u4F4D\u3002",
  adEmptyOnce: "\u8FD9\u4E00\u6B21\u770B\u4E0D\u6210\u3002\u5DF2\u53D1\u7684 1 \u679A\u5E78\u8FD0\u7CD6\u8FD8\u5728\uFF0C\u4E0D\u770B\u4E5F\u53EF\u4EE5\u79BB\u5F00\u3002",
  retrieveNotEmpty: "\u8BF7\u70B9\u53F0\u4E0A\u4E00\u4E2A\u7A7A\u683C\u6765\u53D6\u56DE\u3002",
  unsealNotPacked: "\u53EA\u6709\u5DF2\u5C01\u88C5\u3001\u8FD8\u5728\u53F0\u4E0A\u7684\u7F50\u53EF\u4EE5\u62C6\u5C01\u3002",
  sealNotOpen: "\u53EA\u6709\u5DF2\u6253\u5F00\u7684\u7F50\u53EF\u4EE5\u5C01\u88C5\u3002",
  confirmOpenNeedSealed: "\u8BF7\u5148\u70B9\u9009\u4E00\u53EA\u5BC6\u5C01\u7F50\uFF0C\u518D\u786E\u8BA4\u6253\u5F00\u3002",
  confirmOpenNeedPreview: "\u8BF7\u5148\u9884\u89C8\u5C55\u5F00\u4F4D\u7F6E\uFF0C\u518D\u786E\u8BA4\u6253\u5F00\u3002",
  alreadyFailed: "\u672C\u5173\u5DF2\u5931\u8D25\uFF0C\u4E0D\u80FD\u64A4\u9500\uFF0C\u8BF7\u91CD\u5F00\u3002",
  alreadyEndedUndo: "\u672C\u5173\u5DF2\u7ECF\u7ED3\u675F\uFF0C\u4E0D\u80FD\u64A4\u9500\u3002"
};

// ../assets/scripts/game/util.ts
function cellKey(cell) {
  return `${cell.col},${cell.row}`;
}
function inBoard(cell, width, height) {
  return cell.col >= 1 && cell.col <= width && cell.row >= 1 && cell.row <= height;
}
function offsetCell(cell, dCol, dRow) {
  return { col: cell.col + dCol, row: cell.row + dRow };
}
function cloneJson(value) {
  return JSON.parse(JSON.stringify(value));
}
function countsOf(colors) {
  const c = { rose: 0, ochre: 0, cyan: 0 };
  for (const color of colors) c[color] += 1;
  return c;
}
function recipeCounts(recipe) {
  const c = { rose: 0, ochre: 0, cyan: 0 };
  for (const part of recipe) c[part.color] += part.count;
  return c;
}
function recipeDiff(loaded, recipe) {
  const have = countsOf(loaded);
  const need = recipeCounts(recipe);
  const colors = ["rose", "ochre", "cyan"];
  const missing = [];
  const extra = [];
  for (const color of colors) {
    if (have[color] < need[color]) missing.push({ color, count: need[color] - have[color] });
    if (have[color] > need[color]) extra.push({ color, count: have[color] - need[color] });
  }
  return { missing, extra };
}
function uniqueId(prefix, n) {
  return `${prefix}-${n}`;
}

// ../assets/scripts/game/RuleEngine.ts
var RuleEngine = class {
  constructor() {
    this.state = null;
  }
  startLevel(level) {
    this.state = this.boot(level);
    return cloneJson(this.state.snapshot);
  }
  getSnapshot() {
    this.requireState();
    return cloneJson(this.state.snapshot);
  }
  canUndo() {
    if (!this.state) return false;
    const { snapshot, undoStack } = this.state;
    return snapshot.status === "playing" && undoStack.length > 0;
  }
  dispatch(command) {
    const ctx = this.requireState();
    const { snapshot } = ctx;
    if (snapshot.status === "failed") {
      if (command.type === "Restart") return this.doRestart();
      if (command.type === "Undo") {
        return reject(snapshot, MSG.alreadyFailed, "undo_after_fail");
      }
      return reject(snapshot, MSG.alreadyFailed, "already_failed");
    }
    if (snapshot.status === "won") {
      if (command.type === "Restart") return this.doRestart();
      if (command.type === "Undo") {
        return reject(snapshot, MSG.alreadyEndedUndo, "undo_after_win");
      }
      return { kind: "Noop", snapshot: cloneJson(snapshot) };
    }
    switch (command.type) {
      case "Select":
        return this.doSelect(command.target);
      case "Cancel":
        return this.doCancel();
      case "ConfirmOpen":
        return this.doConfirmOpen();
      case "Move":
        return this.doMove(command.to);
      case "LoadInto":
        return this.doLoadInto(command.jarId);
      case "PickContentColor":
        return this.doPickContentColor(command.color);
      case "UnloadTo":
        return this.doUnloadTo(command.to);
      case "Seal":
        return this.doSeal();
      case "Unseal":
        return this.doUnseal();
      case "Deliver":
        return this.doDeliver(command.slotIndex);
      case "Retrieve":
        return this.doRetrieve(command.to);
      case "Undo":
        return this.doUndo();
      case "Restart":
        return this.doRestart();
      default:
        return reject(snapshot, "\u672A\u77E5\u64CD\u4F5C\u3002", "unknown_command");
    }
  }
  boot(level) {
    const jars = level.jars.map((def) => ({
      id: def.id,
      color: def.color,
      cell: { ...def.startCell },
      status: "sealed",
      loaded: [],
      def: cloneJson(def)
    }));
    const candies = level.looseCandies.map((item, i) => ({
      id: uniqueId("candy", i + 1),
      color: item.color,
      cell: { ...item.cell }
    }));
    const snapshot = {
      levelId: level.id,
      width: level.width,
      height: level.height,
      step: 0,
      status: "playing",
      jars,
      candies,
      shelf: Array.from({ length: level.shelfSlots }, () => null),
      orders: level.orders.map((o) => ({ color: o.color, count: o.count, delivered: 0 })),
      selection: { kind: "none" },
      preview: null,
      pendingUnloadColor: null,
      rejectMessage: null
    };
    assertNoOverlap(snapshot);
    return {
      level: cloneJson(level),
      snapshot,
      undoStack: [],
      nextCandySeq: candies.length + 1
    };
  }
  requireState() {
    if (!this.state) throw new Error("RuleEngine: call startLevel first");
    return this.state;
  }
  occupyMap(snap) {
    const map = /* @__PURE__ */ new Map();
    for (const jar of snap.jars) {
      if (jar.status !== "delivered" && jar.cell) {
        map.set(cellKey(jar.cell), { kind: "jar", jarId: jar.id });
      }
    }
    for (const candy of snap.candies) {
      map.set(cellKey(candy.cell), { kind: "candy", candyId: candy.id });
    }
    return map;
  }
  emptyCount(snap) {
    const used = this.occupyMap(snap).size;
    return snap.width * snap.height - used;
  }
  occupantAt(snap, cell) {
    const map = this.occupyMap(snap);
    const ent = map.get(cellKey(cell));
    if (!ent) return void 0;
    if (ent.kind === "candy") {
      const candy = snap.candies.find((c) => c.id === ent.candyId);
      return candy ? { kind: "candy", color: candy.color } : void 0;
    }
    const jar = snap.jars.find((j) => j.id === ent.jarId);
    return jar ? { kind: "jar", color: jar.color, jarId: jar.id } : void 0;
  }
  jarById(snap, id) {
    return snap.jars.find((j) => j.id === id);
  }
  candyById(snap, id) {
    return snap.candies.find((c) => c.id === id);
  }
  isEmptyCell(snap, cell) {
    if (!inBoard(cell, snap.width, snap.height)) return false;
    return !this.occupyMap(snap).has(cellKey(cell));
  }
  buildPreview(snap, jar) {
    if (!jar.cell) {
      return { jarId: jar.id, cells: [] };
    }
    const cells = jar.def.footprint.map((fp, i) => {
      const color = jar.def.contents[i];
      const cell = offsetCell(jar.cell, fp.dCol, fp.dRow);
      const onBoard = inBoard(cell, snap.width, snap.height);
      if (!onBoard) {
        return {
          cell: null,
          dCol: fp.dCol,
          dRow: fp.dRow,
          color,
          ok: false,
          outOfBoard: true
        };
      }
      const occ = this.occupantAt(snap, cell);
      return {
        cell,
        dCol: fp.dCol,
        dRow: fp.dRow,
        color,
        ok: !occ,
        outOfBoard: false,
        occupiedBy: occ
      };
    });
    return { jarId: jar.id, cells };
  }
  missingFromPreview(preview) {
    return preview.cells.filter((c) => !c.ok).map((c) => ({
      cell: c.cell,
      dCol: c.dCol,
      dRow: c.dRow,
      outOfBoard: c.outOfBoard,
      occupiedBy: c.occupiedBy
    }));
  }
  clearSelection(snap) {
    snap.selection = { kind: "none" };
    snap.preview = null;
    snap.pendingUnloadColor = null;
    snap.rejectMessage = null;
  }
  selectJar(snap, jar) {
    snap.selection = { kind: "jar", jarId: jar.id };
    snap.pendingUnloadColor = null;
    snap.rejectMessage = null;
    const sealedOnBoard = (jar.status === "sealed" || jar.status === "packed") && jar.cell;
    snap.preview = sealedOnBoard ? this.buildPreview(snap, jar) : null;
  }
  /** 再点已选中且正在预览的罐：与点「取消」相同，完全收起预览与点选，不计步、不判负。 */
  cancelPreviewOnReselect(snap, jar) {
    if (snap.selection.kind !== "jar" || snap.selection.jarId !== jar.id || !snap.preview) {
      return false;
    }
    this.clearSelection(snap);
    return true;
  }
  applyStepped(next, events, stepped = true) {
    const ctx = this.state;
    if (stepped) {
      ctx.undoStack.push(cloneJson(ctx.snapshot));
      next.step = ctx.snapshot.step + 1;
    }
    next.rejectMessage = null;
    if (this.isWon(next)) {
      next.status = "won";
      next.preview = null;
      events.push({ type: "Won", levelId: next.levelId, step: next.step });
      ctx.snapshot = next;
      return { kind: "Won", snapshot: cloneJson(next), events };
    }
    ctx.snapshot = next;
    return { kind: "Applied", snapshot: cloneJson(next), stepped, events };
  }
  isWon(snap) {
    return snap.orders.every((o) => o.delivered >= o.count);
  }
  remainingOrder(snap, color) {
    const order = snap.orders.find((o) => o.color === color);
    if (!order) return 0;
    return order.count - order.delivered;
  }
  doSelect(target) {
    const snap = cloneJson(this.state.snapshot);
    if (target.kind === "board") {
      if (!inBoard(target.cell, snap.width, snap.height)) {
        return reject(this.state.snapshot, MSG.targetOffBoard, "off_board");
      }
      const occ = this.occupyMap(snap).get(cellKey(target.cell));
      if (!occ) {
        this.clearSelection(snap);
        this.state.snapshot = snap;
        return { kind: "Applied", snapshot: cloneJson(snap), stepped: false, events: [{ type: "Cancelled" }] };
      }
      if (occ.kind === "jar") {
        const jar = this.jarById(snap, occ.jarId);
        if (snap.selection.kind === "candy" && jar.status === "open") {
          return this.doLoadInto(jar.id);
        }
        if (this.cancelPreviewOnReselect(snap, jar)) {
          this.state.snapshot = snap;
          return {
            kind: "Applied",
            snapshot: cloneJson(snap),
            stepped: false,
            events: [{ type: "Cancelled" }]
          };
        }
        this.selectJar(snap, jar);
        this.state.snapshot = snap;
        const events = [
          { type: "Selected", target }
        ];
        if (snap.preview) events.push({ type: "Previewed", jarId: jar.id });
        return {
          kind: "Applied",
          snapshot: cloneJson(snap),
          stepped: false,
          events
        };
      }
      const candy = this.candyById(snap, occ.candyId);
      snap.selection = { kind: "candy", candyId: candy.id };
      snap.preview = null;
      snap.pendingUnloadColor = null;
      snap.rejectMessage = null;
      this.state.snapshot = snap;
      return {
        kind: "Applied",
        snapshot: cloneJson(snap),
        stepped: false,
        events: [{ type: "Selected", target }]
      };
    }
    if (target.kind === "jar") {
      const jar = this.jarById(snap, target.jarId);
      if (!jar) return reject(this.state.snapshot, "\u627E\u4E0D\u5230\u8FD9\u53EA\u7F50\u3002", "no_jar");
      if (snap.selection.kind === "candy" && jar.status === "open") {
        return this.doLoadInto(jar.id);
      }
      if (this.cancelPreviewOnReselect(snap, jar)) {
        this.state.snapshot = snap;
        return {
          kind: "Applied",
          snapshot: cloneJson(snap),
          stepped: false,
          events: [{ type: "Cancelled" }]
        };
      }
      this.selectJar(snap, jar);
      this.state.snapshot = snap;
      return {
        kind: "Applied",
        snapshot: cloneJson(snap),
        stepped: false,
        events: [{ type: "Selected", target }]
      };
    }
    if (target.kind === "candy") {
      const candy = this.candyById(snap, target.candyId);
      if (!candy) return reject(this.state.snapshot, "\u627E\u4E0D\u5230\u8FD9\u5757\u7CD6\u679C\u3002", "no_candy");
      snap.selection = { kind: "candy", candyId: candy.id };
      snap.preview = null;
      snap.pendingUnloadColor = null;
      snap.rejectMessage = null;
      this.state.snapshot = snap;
      return {
        kind: "Applied",
        snapshot: cloneJson(snap),
        stepped: false,
        events: [{ type: "Selected", target }]
      };
    }
    const slot = target.slotIndex;
    if (slot < 0 || slot >= snap.shelf.length) {
      return reject(this.state.snapshot, MSG.deliverNotShelf, "bad_shelf");
    }
    const jarId = snap.shelf[slot];
    if (!jarId) {
      if (snap.selection.kind === "jar") {
        return this.doDeliver(slot);
      }
      return reject(this.state.snapshot, MSG.deliverNeedPackedFirst, "empty_shelf");
    }
    snap.selection = { kind: "shelf", slotIndex: slot };
    snap.preview = null;
    snap.pendingUnloadColor = null;
    snap.rejectMessage = null;
    this.state.snapshot = snap;
    return {
      kind: "Applied",
      snapshot: cloneJson(snap),
      stepped: false,
      events: [{ type: "Selected", target }]
    };
  }
  doCancel() {
    const snap = cloneJson(this.state.snapshot);
    if (snap.selection.kind === "none" && !snap.preview) {
      return { kind: "Noop", snapshot: cloneJson(this.state.snapshot) };
    }
    this.clearSelection(snap);
    this.state.snapshot = snap;
    return {
      kind: "Applied",
      snapshot: cloneJson(snap),
      stepped: false,
      events: [{ type: "Cancelled" }]
    };
  }
  doConfirmOpen() {
    const cur = this.state.snapshot;
    if (cur.selection.kind !== "jar") {
      return reject(cur, MSG.confirmOpenNeedSealed, "no_sealed_selected");
    }
    const jar = this.jarById(cur, cur.selection.jarId);
    if (!jar || !jar.cell || jar.status !== "sealed" && jar.status !== "packed") {
      return reject(cur, MSG.confirmOpenNeedSealed, "no_sealed_selected");
    }
    if (!cur.preview) {
      return reject(cur, MSG.confirmOpenNeedPreview, "no_preview");
    }
    const preview = this.buildPreview(cur, jar);
    const missing = this.missingFromPreview(preview);
    if (missing.length > 0) {
      const reason = {
        jarId: jar.id,
        color: jar.color,
        action: "open",
        missing
      };
      const next2 = cloneJson(cur);
      next2.status = "failed";
      next2.failReason = reason;
      next2.preview = preview;
      next2.rejectMessage = null;
      this.state.snapshot = next2;
      const message = formatOpenFail(reason);
      return {
        kind: "Failed",
        message,
        reason,
        snapshot: cloneJson(next2)
      };
    }
    const next = cloneJson(cur);
    const live = this.jarById(next, jar.id);
    live.status = "open";
    live.loaded = [];
    for (let i = 0; i < live.def.footprint.length; i++) {
      const fp = live.def.footprint[i];
      const color = live.def.contents[i];
      const cell = offsetCell(live.cell, fp.dCol, fp.dRow);
      const candy = {
        id: uniqueId("candy", this.state.nextCandySeq++),
        color,
        cell
      };
      next.candies.push(candy);
    }
    this.selectJar(next, live);
    next.preview = null;
    return this.applyStepped(next, [{ type: "Opened", jarId: live.id }]);
  }
  doMove(to) {
    const cur = this.state.snapshot;
    if (!inBoard(to, cur.width, cur.height)) {
      return reject(cur, MSG.targetOffBoard, "off_board");
    }
    if (!this.isEmptyCell(cur, to)) {
      return reject(cur, MSG.targetOccupied, "occupied");
    }
    if (cur.selection.kind === "candy") {
      const next = cloneJson(cur);
      const candy = this.candyById(next, cur.selection.candyId);
      if (!candy) return reject(cur, "\u627E\u4E0D\u5230\u8FD9\u5757\u7CD6\u679C\u3002", "no_candy");
      candy.cell = { ...to };
      this.clearSelection(next);
      return this.applyStepped(next, [{ type: "Moved", kind: "candy", id: candy.id, to }]);
    }
    if (cur.selection.kind === "jar") {
      const jar = this.jarById(cur, cur.selection.jarId);
      if (!jar) return reject(cur, "\u627E\u4E0D\u5230\u8FD9\u53EA\u7F50\u3002", "no_jar");
      if (jar.status === "open") {
        return reject(cur, MSG.cannotMoveOpenJar, "move_open_jar");
      }
      if (jar.status === "delivered" || !jar.cell) {
        return reject(cur, "\u8BF7\u5148\u4ECE\u8D27\u67B6\u53D6\u56DE\uFF0C\u518D\u642C\u52A8\u3002", "move_delivered");
      }
      const next = cloneJson(cur);
      const live = this.jarById(next, jar.id);
      live.cell = { ...to };
      this.selectJar(next, live);
      return this.applyStepped(next, [{ type: "Moved", kind: "jar", id: live.id, to }]);
    }
    if (cur.selection.kind === "shelf") {
      return this.doRetrieve(to);
    }
    return reject(cur, "\u8BF7\u5148\u70B9\u9009\u8981\u642C\u52A8\u7684\u7CD6\u679C\u6216\u5BC6\u5C01\u7F50\u3002", "nothing_selected");
  }
  doLoadInto(jarId) {
    const cur = this.state.snapshot;
    if (cur.selection.kind !== "candy") {
      return reject(cur, "\u8BF7\u5148\u70B9\u9009\u4E00\u5757\u6563\u88C5\u7CD6\u679C\u3002", "no_candy_selected");
    }
    const jar = this.jarById(cur, jarId);
    if (!jar) return reject(cur, "\u627E\u4E0D\u5230\u8FD9\u53EA\u7F50\u3002", "no_jar");
    if (jar.status !== "open") {
      return reject(cur, jar.status === "packed" || jar.status === "sealed" ? MSG.loadSealed : MSG.loadTargetNotOpen, "load_not_open");
    }
    const capacity = jar.def.footprint.length;
    if (jar.loaded.length >= capacity) {
      return reject(cur, MSG.loadJarFull, "jar_full");
    }
    const next = cloneJson(cur);
    const candy = this.candyById(next, cur.selection.candyId);
    if (!candy) return reject(cur, "\u627E\u4E0D\u5230\u8FD9\u5757\u7CD6\u679C\u3002", "no_candy");
    const live = this.jarById(next, jarId);
    live.loaded.push(candy.color);
    next.candies = next.candies.filter((c) => c.id !== candy.id);
    this.selectJar(next, live);
    next.preview = null;
    return this.applyStepped(next, [{ type: "Loaded", jarId, color: candy.color }]);
  }
  doPickContentColor(color) {
    const cur = this.state.snapshot;
    if (cur.selection.kind !== "jar") {
      return reject(cur, "\u8BF7\u5148\u70B9\u9009\u4E00\u53EA\u6253\u5F00\u7684\u7F50\u3002", "no_jar_selected");
    }
    const jar = this.jarById(cur, cur.selection.jarId);
    if (!jar || jar.status !== "open") {
      return reject(cur, "\u53EA\u6709\u6253\u5F00\u4E2D\u7684\u7F50\u53EF\u4EE5\u53D6\u51FA\u7CD6\u679C\u3002", "not_open");
    }
    if (!jar.loaded.includes(color)) {
      return reject(cur, "\u7F50\u91CC\u6CA1\u6709\u8FD9\u79CD\u989C\u8272\u7684\u7CD6\u679C\u3002", "color_not_in_jar");
    }
    const next = cloneJson(cur);
    next.pendingUnloadColor = color;
    next.rejectMessage = null;
    this.state.snapshot = next;
    return {
      kind: "Applied",
      snapshot: cloneJson(next),
      stepped: false,
      events: [{ type: "Selected", color }]
    };
  }
  doUnloadTo(to) {
    const cur = this.state.snapshot;
    if (cur.selection.kind !== "jar") {
      return reject(cur, "\u8BF7\u5148\u70B9\u9009\u4E00\u53EA\u6253\u5F00\u7684\u7F50\u3002", "no_jar_selected");
    }
    const jar = this.jarById(cur, cur.selection.jarId);
    if (!jar) return reject(cur, "\u627E\u4E0D\u5230\u8FD9\u53EA\u7F50\u3002", "no_jar");
    if (jar.status !== "open") {
      return reject(cur, MSG.unloadPacked, "unload_packed");
    }
    if (jar.loaded.length === 0) {
      return reject(cur, MSG.unloadEmpty, "unload_empty");
    }
    if (!inBoard(to, cur.width, cur.height)) {
      return reject(cur, MSG.targetOffBoard, "off_board");
    }
    if (!this.isEmptyCell(cur, to)) {
      return reject(cur, MSG.targetOccupied, "occupied");
    }
    const uniqueColors = Array.from(new Set(jar.loaded));
    let color;
    if (uniqueColors.length === 1) {
      color = uniqueColors[0];
    } else if (cur.pendingUnloadColor && jar.loaded.includes(cur.pendingUnloadColor)) {
      color = cur.pendingUnloadColor;
    } else {
      return reject(cur, MSG.unloadNeedColor, "need_color");
    }
    const next = cloneJson(cur);
    const live = this.jarById(next, jar.id);
    const idx = live.loaded.indexOf(color);
    live.loaded.splice(idx, 1);
    const candy = {
      id: uniqueId("candy", this.state.nextCandySeq++),
      color,
      cell: { ...to }
    };
    next.candies.push(candy);
    next.pendingUnloadColor = uniqueColors.length === 1 ? null : next.pendingUnloadColor;
    this.selectJar(next, live);
    next.preview = null;
    return this.applyStepped(next, [{ type: "Unloaded", jarId: jar.id, color, to }]);
  }
  doSeal() {
    const cur = this.state.snapshot;
    if (cur.selection.kind !== "jar") {
      return reject(cur, MSG.sealNotOpen, "no_jar_selected");
    }
    const jar = this.jarById(cur, cur.selection.jarId);
    if (!jar || jar.status !== "open") {
      return reject(cur, MSG.sealNotOpen, "seal_not_open");
    }
    const { missing, extra } = recipeDiff(jar.loaded, jar.def.recipe);
    if (missing.length > 0 || extra.length > 0) {
      return reject(cur, formatSealReject(jar.color, missing, extra), "recipe_mismatch");
    }
    const next = cloneJson(cur);
    const live = this.jarById(next, jar.id);
    live.status = "packed";
    this.selectJar(next, live);
    next.preview = null;
    return this.applyStepped(next, [{ type: "Sealed", jarId: live.id }]);
  }
  doUnseal() {
    const cur = this.state.snapshot;
    if (cur.selection.kind !== "jar") {
      return reject(cur, MSG.unsealNotPacked, "no_jar_selected");
    }
    const jar = this.jarById(cur, cur.selection.jarId);
    if (!jar || jar.status !== "packed" || !jar.cell) {
      return reject(cur, MSG.unsealNotPacked, "unseal_not_packed");
    }
    const preview = this.buildPreview(cur, jar);
    const missing = this.missingFromPreview(preview);
    if (missing.length > 0) {
      const reason = {
        jarId: jar.id,
        color: jar.color,
        action: "unseal",
        missing
      };
      return reject(cur, formatOpenFail(reason), "unseal_blocked", reason);
    }
    const next = cloneJson(cur);
    const live = this.jarById(next, jar.id);
    live.status = "open";
    live.loaded = [];
    for (let i = 0; i < live.def.footprint.length; i++) {
      const fp = live.def.footprint[i];
      const color = live.def.contents[i];
      const cell = offsetCell(live.cell, fp.dCol, fp.dRow);
      next.candies.push({
        id: uniqueId("candy", this.state.nextCandySeq++),
        color,
        cell
      });
    }
    this.selectJar(next, live);
    next.preview = null;
    return this.applyStepped(next, [{ type: "Unsealed", jarId: live.id }]);
  }
  doDeliver(slotIndex) {
    const cur = this.state.snapshot;
    if (cur.selection.kind !== "jar") {
      return reject(cur, "\u8BF7\u5148\u70B9\u9009\u4E00\u53EA\u5DF2\u5C01\u88C5\u3001\u4E14\u8BA2\u5355\u8FD8\u9700\u8981\u7684\u7F50\u3002", "no_jar_selected");
    }
    const jar = this.jarById(cur, cur.selection.jarId);
    if (!jar) return reject(cur, "\u627E\u4E0D\u5230\u8FD9\u53EA\u7F50\u3002", "no_jar");
    if (jar.status !== "packed") {
      return reject(cur, MSG.deliverNotPacked, "not_packed");
    }
    if (this.remainingOrder(cur, jar.color) <= 0) {
      return reject(cur, MSG.deliverNotNeeded, "not_needed");
    }
    if (slotIndex < 0 || slotIndex >= cur.shelf.length) {
      return reject(cur, MSG.deliverNotShelf, "bad_shelf");
    }
    if (cur.shelf[slotIndex]) {
      return reject(cur, MSG.deliverSlotTaken, "slot_taken");
    }
    const next = cloneJson(cur);
    const live = this.jarById(next, jar.id);
    live.status = "delivered";
    live.cell = null;
    next.shelf[slotIndex] = live.id;
    const order = next.orders.find((o) => o.color === live.color);
    order.delivered += 1;
    this.clearSelection(next);
    return this.applyStepped(next, [{ type: "Delivered", jarId: live.id, slotIndex }]);
  }
  doRetrieve(to) {
    const cur = this.state.snapshot;
    let slotIndex = -1;
    let jarId = null;
    if (cur.selection.kind === "shelf") {
      slotIndex = cur.selection.slotIndex;
      jarId = cur.shelf[slotIndex];
    } else if (cur.selection.kind === "jar") {
      const jar = this.jarById(cur, cur.selection.jarId);
      if (jar && jar.status === "delivered") {
        slotIndex = cur.shelf.indexOf(jar.id);
        jarId = jar.id;
      }
    }
    if (!jarId || slotIndex < 0) {
      return reject(cur, "\u8BF7\u5148\u70B9\u9009\u8D27\u67B6\u4E0A\u5DF2\u4EA4\u8D27\u7684\u7F50\u3002", "no_shelf_jar");
    }
    if (this.emptyCount(cur) <= 0) {
      return reject(cur, MSG.retrieveNoSpace, "board_full");
    }
    if (!inBoard(to, cur.width, cur.height)) {
      return reject(cur, MSG.targetOffBoard, "off_board");
    }
    if (!this.isEmptyCell(cur, to)) {
      return reject(cur, MSG.retrieveNotEmpty, "not_empty");
    }
    const next = cloneJson(cur);
    const live = this.jarById(next, jarId);
    live.status = "packed";
    live.cell = { ...to };
    next.shelf[slotIndex] = null;
    const order = next.orders.find((o) => o.color === live.color);
    if (order && order.delivered > 0) order.delivered -= 1;
    this.selectJar(next, live);
    return this.applyStepped(next, [{ type: "Retrieved", jarId: live.id, to }]);
  }
  doUndo() {
    const ctx = this.state;
    if (ctx.snapshot.status !== "playing") {
      return reject(ctx.snapshot, MSG.alreadyEndedUndo, "undo_ended");
    }
    if (ctx.undoStack.length === 0) {
      return reject(ctx.snapshot, "\u5DF2\u7ECF\u56DE\u5230\u5F00\u5C40\uFF0C\u4E0D\u80FD\u518D\u64A4\u9500\u3002", "undo_empty");
    }
    const prev = ctx.undoStack.pop();
    ctx.snapshot = prev;
    return {
      kind: "Applied",
      snapshot: cloneJson(prev),
      stepped: false,
      events: [{ type: "Undone" }]
    };
  }
  doRestart() {
    const level = this.state.level;
    const seqKeep = 0;
    this.state = this.boot(level);
    void seqKeep;
    return {
      kind: "Applied",
      snapshot: cloneJson(this.state.snapshot),
      stepped: false,
      events: [{ type: "Restarted" }]
    };
  }
};
function reject(snapshot, message, reasonCode, reason) {
  const snap = cloneJson(snapshot);
  snap.rejectMessage = message;
  const result = { kind: "Rejected", message, reasonCode, snapshot: snap };
  if (reason) result.reason = reason;
  return result;
}
function assertNoOverlap(snap) {
  const seen = /* @__PURE__ */ new Set();
  const add = (cell, label) => {
    const k = cellKey(cell);
    if (seen.has(k)) {
      throw new Error(`Level ${snap.levelId}: overlap at ${k} (${label})`);
    }
    seen.add(k);
  };
  for (const jar of snap.jars) {
    if (jar.cell) add(jar.cell, jar.id);
  }
  for (const candy of snap.candies) add(candy.cell, candy.id);
}

// ../assets/scripts/game/levels/c1-c6.ts
var SCHEMA = 1;
function pinkRightRoseDownOchre(id, cell) {
  return {
    id,
    color: "pink",
    startCell: cell,
    footprint: [
      { dCol: 1, dRow: 0 },
      { dCol: 0, dRow: 1 }
    ],
    contents: ["rose", "ochre"],
    recipe: [
      { color: "rose", count: 1 },
      { color: "ochre", count: 1 }
    ]
  };
}
var LEVEL_C1 = {
  schemaVersion: SCHEMA,
  id: "C1",
  title: "\u7B2C1\u5173 \xB7 \u5148\u770B\u8BA2\u5355\uFF0C\u9884\u89C8\u540E\u518D\u6253\u5F00",
  teaching: "\u5148\u770B\u8BA2\u5355\uFF1B\u6253\u5F00\u524D\u80FD\u770B\u89C1\u4F1A\u5360\u54EA\u51E0\u683C\uFF1B\u8981\u628A\u5C55\u5F00\u51FA\u6765\u7684\u7CD6\u679C\u5168\u90E8\u88C5\u56DE\u624D\u80FD\u5C01\u88C5\uFF1B\u5C01\u597D\u540E\u4EA4\u5230\u8D27\u67B6\u3002",
  width: 4,
  height: 3,
  jars: [pinkRightRoseDownOchre("c1-pink", { col: 1, row: 1 })],
  looseCandies: [],
  orders: [{ color: "pink", count: 1 }],
  shelfSlots: 1,
  stepMin: 5
};
var LEVEL_C2 = {
  schemaVersion: SCHEMA,
  id: "C2",
  title: "\u7B2C2\u5173 \xB7 \u6253\u5F00\u4F1A\u66F4\u6324\uFF0C\u4E09\u4E2A\u4E00\u6837\u4E0D\u4F1A\u6D88\u5931",
  teaching: "\u6253\u5F00\u540E\u53F0\u4E0A\u66F4\u6324\uFF1B\u5373\u4F7F\u51FA\u73B0\u4E09\u5757\u540C\u8272\u7CD6\u679C\uFF0C\u4E5F\u4E0D\u4F1A\u6D88\u5931\u3002\u8FC7\u5173\u4ECD\u7136\u53EA\u4EA4\u7C89\u7F50\uFF0C\u4E0D\u7528\u628A\u6563\u88C5\u7CD6\u679C\u6E05\u5149\u3002",
  width: 4,
  height: 3,
  jars: [pinkRightRoseDownOchre("c2-pink", { col: 1, row: 1 })],
  looseCandies: [
    { color: "rose", cell: { col: 3, row: 1 } },
    { color: "rose", cell: { col: 4, row: 2 } }
  ],
  orders: [{ color: "pink", count: 1 }],
  shelfSlots: 1,
  stepMin: 5
};
var LEVEL_C3 = {
  schemaVersion: SCHEMA,
  id: "C3",
  title: "\u7B2C3\u5173 \xB7 \u5148\u642C\u5F00\u6321\u4F4D\u518D\u6253\u5F00",
  teaching: "\u70B9\u4E00\u4E0B\u9009\u4E2D\uFF0C\u518D\u70B9\u7A7A\u4F4D\u6765\u642C\u3002\u6307\u5B9A\u90BB\u683C\u88AB\u5360\u65F6\u4E0D\u8981\u786E\u8BA4\u6253\u5F00\uFF0C\u5148\u628A\u6321\u7740\u7684\u7CD6\u679C\u642C\u8D70\u3002",
  width: 4,
  height: 3,
  jars: [pinkRightRoseDownOchre("c3-pink", { col: 1, row: 1 })],
  looseCandies: [{ color: "cyan", cell: { col: 2, row: 1 } }],
  orders: [{ color: "pink", count: 1 }],
  shelfSlots: 1,
  stepMin: 6
};
var LEVEL_C4 = {
  schemaVersion: SCHEMA,
  id: "C4",
  title: "\u7B2C4\u5173 \xB7 \u5148\u4EA4\u8D27\u817E\u4F4D\uFF0C\u518D\u5F00\u4E0B\u4E00\u53EA",
  teaching: "\u4E24\u53EA\u8BA2\u5355\u7F50\u4F1A\u4E89\u540C\u4E00\u683C\u5C55\u5F00\u4F4D\u3002\u7B2C\u4E00\u53EA\u8FD8\u5F00\u7740\u3001\u6321\u683C\u6CA1\u6E05\u65F6\uFF0C\u4E0D\u8981\u53BB\u5F00\u7B2C\u4E8C\u53EA\u3002\u5148\u88C5\u6EE1\u3001\u5C01\u88C5\u5E76\u4EA4\u8D27\uFF0C\u518D\u5F00\u4E0B\u4E00\u53EA\u66F4\u5B89\u5168\u3002",
  width: 4,
  height: 3,
  jars: [
    pinkRightRoseDownOchre("c4-pink", { col: 1, row: 1 }),
    {
      id: "c4-yellow",
      color: "yellow",
      startCell: { col: 3, row: 1 },
      footprint: [
        { dCol: -1, dRow: 0 },
        { dCol: 0, dRow: 1 }
      ],
      contents: ["ochre", "cyan"],
      recipe: [
        { color: "ochre", count: 1 },
        { color: "cyan", count: 1 }
      ]
    }
  ],
  looseCandies: [
    { color: "cyan", cell: { col: 2, row: 2 } },
    { color: "rose", cell: { col: 4, row: 2 } },
    { color: "ochre", cell: { col: 1, row: 3 } },
    { color: "cyan", cell: { col: 2, row: 3 } },
    { color: "rose", cell: { col: 3, row: 3 } },
    { color: "ochre", cell: { col: 4, row: 3 } }
  ],
  orders: [
    { color: "pink", count: 1 },
    { color: "yellow", count: 1 }
  ],
  shelfSlots: 2,
  stepMin: 10
};
var LEVEL_C5 = {
  schemaVersion: SCHEMA,
  id: "C5",
  title: "\u7B2C5\u5173 \xB7 \u5FC5\u987B\u5148\u5904\u7406\u6321\u4F4F\u53E6\u4E00\u53EA\u7684\u90A3\u53EA\u7F50",
  teaching: "\u6709\u7684\u7F50\u5C55\u5F00\u65B9\u4F4D\u5C31\u5199\u7740\u4E0A\u65B9\u662F\u53E6\u4E00\u53EA\u7F50\u7684\u672C\u4F53\u3002\u90A3\u4E00\u53EA\u4E0D\u5C01\u88C5\u5E76\u642C\u8D70\u6216\u4EA4\u8D27\uFF0C\u53E6\u4E00\u53EA\u5C31\u6253\u4E0D\u5F00\u3002",
  width: 4,
  height: 3,
  jars: [
    {
      id: "c5-pink",
      color: "pink",
      startCell: { col: 2, row: 1 },
      footprint: [
        { dCol: -1, dRow: 0 },
        { dCol: 1, dRow: 0 }
      ],
      contents: ["rose", "ochre"],
      recipe: [
        { color: "rose", count: 1 },
        { color: "ochre", count: 1 }
      ]
    },
    {
      id: "c5-yellow",
      color: "yellow",
      startCell: { col: 2, row: 2 },
      footprint: [
        { dCol: 0, dRow: -1 },
        { dCol: 1, dRow: 0 }
      ],
      contents: ["cyan", "rose"],
      recipe: [
        { color: "cyan", count: 1 },
        { color: "rose", count: 1 }
      ]
    }
  ],
  looseCandies: [
    { color: "rose", cell: { col: 4, row: 1 } },
    { color: "ochre", cell: { col: 1, row: 2 } },
    { color: "cyan", cell: { col: 4, row: 2 } },
    { color: "cyan", cell: { col: 1, row: 3 } },
    { color: "rose", cell: { col: 2, row: 3 } },
    { color: "ochre", cell: { col: 3, row: 3 } }
  ],
  orders: [
    { color: "pink", count: 1 },
    { color: "yellow", count: 1 }
  ],
  shelfSlots: 2,
  stepMin: 10
};
var LEVEL_C6 = {
  schemaVersion: SCHEMA,
  id: "C6",
  title: "\u7B2C6\u5173 \xB7 \u603B\u7A7A\u683C\u591F\uFF0C\u4F46\u6307\u5B9A\u90BB\u683C\u4E0D\u591F",
  teaching: "\u80FD\u4E0D\u80FD\u6253\u5F00\uFF0C\u4E0D\u770B\u603B\u7A7A\u683C\u591F\u4E0D\u591F\uFF0C\u770B\u5199\u6B7B\u7684\u90A3\u51E0\u683C\u7A7A\u4E0D\u7A7A\u3002\u53F0\u4E0A\u90A3\u53EA\u9752\u7F50\u4E0D\u5728\u8BA2\u5355\u91CC\uFF0C\u5B98\u65B9\u89E3\u4E0D\u4F1A\u53BB\u6253\u5F00\u5B83\u3002",
  width: 4,
  height: 3,
  jars: [
    {
      id: "c6-pink",
      color: "pink",
      startCell: { col: 1, row: 1 },
      footprint: [
        { dCol: 1, dRow: 0 },
        { dCol: 0, dRow: 1 }
      ],
      contents: ["ochre", "rose"],
      recipe: [
        { color: "ochre", count: 1 },
        { color: "rose", count: 1 }
      ]
    },
    {
      id: "c6-yellow",
      color: "yellow",
      startCell: { col: 3, row: 1 },
      footprint: [
        { dCol: -1, dRow: 0 },
        { dCol: 0, dRow: 1 }
      ],
      contents: ["cyan", "rose"],
      recipe: [
        { color: "cyan", count: 1 },
        { color: "rose", count: 1 }
      ]
    },
    {
      id: "c6-cyan",
      color: "cyan",
      startCell: { col: 2, row: 3 },
      footprint: [
        { dCol: 0, dRow: -1 },
        { dCol: 1, dRow: 0 }
      ],
      contents: ["cyan", "rose"],
      recipe: [
        { color: "cyan", count: 1 },
        { color: "rose", count: 1 }
      ]
    }
  ],
  looseCandies: [
    { color: "cyan", cell: { col: 2, row: 1 } },
    { color: "cyan", cell: { col: 4, row: 1 } },
    { color: "rose", cell: { col: 1, row: 2 } },
    { color: "ochre", cell: { col: 4, row: 2 } }
  ],
  orders: [
    { color: "pink", count: 1 },
    { color: "yellow", count: 1 }
  ],
  shelfSlots: 2,
  stepMin: 12
};
var PLAYABLE_LEVELS = [
  LEVEL_C1,
  LEVEL_C2,
  LEVEL_C3,
  LEVEL_C4,
  LEVEL_C5,
  LEVEL_C6
];
var LEVEL_BY_ID = Object.fromEntries(
  PLAYABLE_LEVELS.map((l) => [l.id, l])
);
var CATALOG_LEVEL_IDS = [
  "C1",
  "C2",
  "C3",
  "C4",
  "C5",
  "C6",
  "C7",
  "C8",
  "C9",
  "C10",
  "C11",
  "C12"
];
function levelNumber(id) {
  const n = Number(id.replace(/^C/i, ""));
  return Number.isFinite(n) ? n : 0;
}
function nextLevelId(id) {
  const n = levelNumber(id);
  if (n < 1 || n >= 12) return n === 12 ? null : null;
  return `C${n + 1}`;
}

// ../assets/scripts/persist/types.ts
var SAVE_SCHEMA_VERSION = 1;
var SAVE_STORAGE_KEY = "kaiguanba.save";
var SAVE_BACKUP_KEY = "kaiguanba.save.bak";

// ../assets/scripts/persist/merge.ts
var DEFAULT_UNLOCKED = ["WB-0", "JAR-0"];
var DECO_BY_THRESHOLD = {
  1: ["DEC-001"],
  3: ["DEC-002"],
  6: ["DEC-003"],
  12: ["DEC-004"]
};
var COSMETIC_BY_THRESHOLD = {
  3: ["JAR-1"],
  6: ["WB-1"]
};
function nowIso(date = /* @__PURE__ */ new Date()) {
  const tz = 8 * 60;
  const local = new Date(date.getTime());
  const y = local.getFullYear();
  const m = pad(local.getMonth() + 1);
  const d = pad(local.getDate());
  const hh = pad(local.getHours());
  const mm = pad(local.getMinutes());
  const ss = pad(local.getSeconds());
  void tz;
  return `${y}-${m}-${d}T${hh}:${mm}:${ss}+08:00`;
}
function pad(n) {
  return n < 10 ? `0${n}` : String(n);
}
function levelIndex(levelId) {
  if (!levelId || levelId[0] !== "C") return 0;
  const n = Number(levelId.slice(1));
  return Number.isFinite(n) ? n : 0;
}
function lClear(cleared) {
  const idxs = (cleared ?? []).map(levelIndex).filter((n) => n >= 1 && n <= 12);
  return idxs.length ? Math.max(...idxs) : 0;
}
function unlockedThrough(cleared) {
  const s = new Set(cleared ?? []);
  let enterable = 1;
  while (enterable < 12 && s.has(`C${enterable}`)) enterable += 1;
  return `C${enterable}`;
}
function uniqueKeepOrder(items) {
  const seen = /* @__PURE__ */ new Set();
  const out = [];
  for (const x of items) {
    if (!seen.has(x)) {
      seen.add(x);
      out.push(x);
    }
  }
  return out;
}
function expectedTickets(cleared, doubled) {
  const first = new Set(cleared ?? []);
  const dbl = (doubled ?? []).filter((id) => first.has(id));
  return first.size + dbl.length;
}
function emptyCollection() {
  return { seenIds: [], unlockedIds: [], counts: {}, lastCountedAt: {} };
}
function defaultSettings() {
  return { sfx: true, music: true, vibrate: true, adsEnabled: false };
}
function newLocalId(now = /* @__PURE__ */ new Date()) {
  return `local-${now.getTime().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}
function createEmptySave(now = /* @__PURE__ */ new Date()) {
  return {
    schemaVersion: SAVE_SCHEMA_VERSION,
    updatedAt: nowIso(now),
    localId: newLocalId(now),
    progress: { clearedLevelIds: [], unlockedThrough: "C1" },
    tickets: { id: "TKT-1", balance: 0, doubledLevelIds: [], doubleClosedLevelIds: [] },
    decorations: { installedIds: [] },
    collection: emptyCollection(),
    cosmetics: { unlockedIds: ["WB-0", "JAR-0"], equipped: { workbench: "WB-0", jar: "JAR-0" } },
    flags: { storySeen: false },
    settings: defaultSettings(),
    policy: {}
  };
}
function normalize(blob) {
  const b = JSON.parse(JSON.stringify(blob));
  b.progress = b.progress ?? { clearedLevelIds: [], unlockedThrough: "C1" };
  b.progress.clearedLevelIds = uniqueKeepOrder(b.progress.clearedLevelIds ?? []);
  b.progress.unlockedThrough = unlockedThrough(b.progress.clearedLevelIds);
  b.tickets = b.tickets ?? { id: "TKT-1", balance: 0, doubledLevelIds: [], doubleClosedLevelIds: [] };
  b.tickets.id = "TKT-1";
  b.tickets.balance = Math.max(0, Number(b.tickets.balance) || 0);
  b.tickets.doubledLevelIds = uniqueKeepOrder(b.tickets.doubledLevelIds ?? []);
  b.tickets.doubleClosedLevelIds = uniqueKeepOrder(b.tickets.doubleClosedLevelIds ?? []);
  b.decorations = b.decorations ?? { installedIds: [] };
  b.decorations.installedIds = uniqueKeepOrder(b.decorations.installedIds ?? []);
  const col = b.collection ?? emptyCollection();
  b.collection = {
    seenIds: uniqueKeepOrder(col.seenIds ?? []),
    unlockedIds: uniqueKeepOrder(col.unlockedIds ?? []),
    counts: { ...col.counts ?? {} },
    lastCountedAt: { ...col.lastCountedAt ?? {} }
  };
  const cos = b.cosmetics ?? { unlockedIds: [], equipped: { workbench: "WB-0", jar: "JAR-0" } };
  cos.unlockedIds = uniqueKeepOrder([...DEFAULT_UNLOCKED, ...cos.unlockedIds ?? []]);
  cos.equipped = {
    workbench: cos.equipped?.workbench || "WB-0",
    jar: cos.equipped?.jar || "JAR-0"
  };
  if (!cos.unlockedIds.includes(cos.equipped.workbench)) cos.equipped.workbench = "WB-0";
  if (!cos.unlockedIds.includes(cos.equipped.jar)) cos.equipped.jar = "JAR-0";
  b.cosmetics = cos;
  b.flags = { storySeen: Boolean(b.flags?.storySeen) };
  b.settings = { ...defaultSettings(), ...b.settings ?? {} };
  b.policy = b.policy ?? {};
  b.schemaVersion = SAVE_SCHEMA_VERSION;
  b.localId = b.localId || newLocalId();
  return b;
}
function applyGrants(blob) {
  const next = normalize(blob);
  const lc = lClear(next.progress.clearedLevelIds);
  const deco = [];
  const cos = [];
  for (const [thr, ids] of Object.entries(DECO_BY_THRESHOLD)) {
    if (lc >= Number(thr)) deco.push(...ids);
  }
  for (const [thr, ids] of Object.entries(COSMETIC_BY_THRESHOLD)) {
    if (lc >= Number(thr)) cos.push(...ids);
  }
  next.decorations.installedIds = uniqueKeepOrder([...next.decorations.installedIds, ...deco]);
  next.cosmetics.unlockedIds = uniqueKeepOrder([...DEFAULT_UNLOCKED, ...next.cosmetics.unlockedIds, ...cos]);
  next.progress.unlockedThrough = unlockedThrough(next.progress.clearedLevelIds);
  const cleared = new Set(next.progress.clearedLevelIds);
  const closed = uniqueKeepOrder([
    ...next.tickets.doubleClosedLevelIds,
    ...next.tickets.doubledLevelIds.filter((id) => cleared.has(id))
  ]);
  next.tickets.doubleClosedLevelIds = closed;
  return next;
}
function alignLoadedSave(blob) {
  const next = applyGrants(blob);
  const due = expectedTickets(next.progress.clearedLevelIds, next.tickets.doubledLevelIds);
  if (next.tickets.balance < due) next.tickets.balance = due;
  return next;
}
function mergeProgress(local, remote) {
  if (!local && !remote) throw new Error("\u4E24\u4FA7\u90FD\u4E3A\u7A7A\uFF0C\u4E0D\u80FD\u5408\u5E76");
  if (!local) {
    const blob2 = alignLoadedSave(remote);
    blob2.updatedAt = nowIso();
    return { blob: blob2, conflicts: [] };
  }
  if (!remote) {
    const blob2 = alignLoadedSave(local);
    blob2.updatedAt = nowIso();
    return { blob: blob2, conflicts: [] };
  }
  const a = normalize(local);
  const b = normalize(remote);
  const conflicts = [];
  const cleared = uniqueKeepOrder([...a.progress.clearedLevelIds, ...b.progress.clearedLevelIds]);
  const best = { ...a.progress.bestSteps ?? {} };
  for (const [k, v] of Object.entries(b.progress.bestSteps ?? {})) {
    if (best[k] === void 0 || v < best[k]) best[k] = v;
  }
  const colA = a.collection ?? emptyCollection();
  const colB = b.collection ?? emptyCollection();
  const counts = { ...colA.counts };
  for (const [k, v] of Object.entries(colB.counts)) counts[k] = Math.max(counts[k] ?? 0, v);
  const lastAt = { ...colA.lastCountedAt };
  for (const [k, v] of Object.entries(colB.lastCountedAt)) {
    if (!lastAt[k] || v > lastAt[k]) lastAt[k] = v;
  }
  const installed = uniqueKeepOrder([...a.decorations.installedIds, ...b.decorations.installedIds]);
  const unlockedCos = uniqueKeepOrder([
    ...DEFAULT_UNLOCKED,
    ...a.cosmetics.unlockedIds,
    ...b.cosmetics.unlockedIds
  ]);
  const eqA = a.cosmetics.equipped;
  const eqB = b.cosmetics.equipped;
  const equipped = { workbench: eqA.workbench, jar: eqA.jar };
  for (const slot of ["workbench", "jar"]) {
    if (eqA[slot] !== eqB[slot]) {
      conflicts.push({ type: "equipped", slot, left: eqA[slot], right: eqB[slot] });
    }
  }
  let inProgress = a.inProgress ?? b.inProgress;
  if (a.inProgress && b.inProgress && JSON.stringify(a.inProgress) !== JSON.stringify(b.inProgress)) {
    conflicts.push({
      type: "inProgress",
      leftLevelId: a.inProgress.levelId,
      rightLevelId: b.inProgress.levelId
    });
    inProgress = void 0;
  } else if (a.inProgress) {
    inProgress = a.inProgress;
  } else if (b.inProgress) {
    inProgress = b.inProgress;
  }
  const clearedSet = new Set(cleared);
  const doubled = uniqueKeepOrder([...a.tickets.doubledLevelIds, ...b.tickets.doubledLevelIds]).filter(
    (id) => clearedSet.has(id)
  );
  const closed = uniqueKeepOrder([
    ...a.tickets.doubleClosedLevelIds,
    ...b.tickets.doubleClosedLevelIds,
    ...doubled,
    ...cleared
  ]);
  const expectedA = expectedTickets(a.progress.clearedLevelIds, a.tickets.doubledLevelIds);
  const expectedB = expectedTickets(b.progress.clearedLevelIds, b.tickets.doubledLevelIds);
  const expected = expectedTickets(cleared, doubled);
  const makeup = expected - Math.max(expectedA, expectedB);
  const balance = Math.max(a.tickets.balance, b.tickets.balance) + makeup;
  if (balance < 0) {
    throw new Error(`\u5408\u5E76\u540E\u4F59\u989D\u4E3A\u8D1F\uFF08${balance}\uFF09\uFF0C\u505C\u6B62\u5199\u5165`);
  }
  const policy = { ...b.policy ?? {}, ...a.policy ?? {} };
  const blob = {
    schemaVersion: SAVE_SCHEMA_VERSION,
    updatedAt: nowIso(),
    localId: a.localId || b.localId,
    progress: {
      clearedLevelIds: cleared,
      unlockedThrough: unlockedThrough(cleared),
      ...Object.keys(best).length ? { bestSteps: best } : {}
    },
    tickets: {
      id: "TKT-1",
      balance,
      doubledLevelIds: doubled,
      doubleClosedLevelIds: closed
    },
    decorations: { installedIds: installed },
    collection: {
      seenIds: uniqueKeepOrder([...colA.seenIds, ...colB.seenIds]),
      unlockedIds: uniqueKeepOrder([...colA.unlockedIds, ...colB.unlockedIds]),
      counts,
      lastCountedAt: lastAt
    },
    cosmetics: { unlockedIds: unlockedCos, equipped },
    flags: { storySeen: Boolean(a.flags.storySeen || b.flags.storySeen) },
    settings: { ...a.settings },
    policy
  };
  if (inProgress) blob.inProgress = inProgress;
  if (a.account && !b.account) blob.account = a.account;
  else if (b.account && !a.account) blob.account = b.account;
  const granted = applyGrants(blob);
  granted.tickets.balance = blob.tickets.balance;
  granted.tickets.doubledLevelIds = blob.tickets.doubledLevelIds;
  granted.tickets.doubleClosedLevelIds = uniqueKeepOrder([
    ...blob.tickets.doubleClosedLevelIds,
    ...granted.tickets.doubleClosedLevelIds
  ]);
  granted.updatedAt = blob.updatedAt;
  granted.localId = blob.localId;
  return { blob: granted, conflicts };
}
function validateForWrite(blob) {
  const n = normalize(blob);
  if (n.tickets.balance < 0) return "balance_negative";
  for (const id of DEFAULT_UNLOCKED) {
    if (!n.cosmetics.unlockedIds.includes(id)) return "missing_default_cosmetic";
  }
  if (!n.cosmetics.unlockedIds.includes(n.cosmetics.equipped.workbench)) return "equipped_locked";
  if (!n.cosmetics.unlockedIds.includes(n.cosmetics.equipped.jar)) return "equipped_locked";
  const cleared = new Set(n.progress.clearedLevelIds);
  const closed = new Set(n.tickets.doubleClosedLevelIds);
  for (const id of n.tickets.doubledLevelIds) {
    if (!cleared.has(id)) return "doubled_not_cleared";
    if (!closed.has(id) && !cleared.has(id)) return "doubled_not_closed";
  }
  return null;
}
function safeWriteCandidate(disk, memory) {
  if (!disk) return applyGrants(memory);
  const { blob } = mergeProgress(memory, disk);
  if (disk.localId) blob.localId = disk.localId;
  return blob;
}

// ../assets/scripts/meta/catalog.ts
var COLLECTION_DEFINED = [
  {
    id: "COL-001",
    name: "\u7C89\u7F50",
    jarColor: "pink",
    recipe: [
      { color: "rose", count: 1 },
      { color: "ochre", count: 1 }
    ]
  },
  {
    id: "COL-002",
    name: "\u9EC4\u7F50 \xB7 \u914D\u65B9\u4E00",
    jarColor: "yellow",
    recipe: [
      { color: "ochre", count: 1 },
      { color: "cyan", count: 1 }
    ]
  },
  {
    id: "COL-003",
    name: "\u9EC4\u7F50 \xB7 \u914D\u65B9\u4E8C",
    jarColor: "yellow",
    recipe: [
      { color: "cyan", count: 1 },
      { color: "rose", count: 1 }
    ]
  }
];
var UNIQUE_DEFINED = COLLECTION_DEFINED.length;
function collectionDisplayName(id) {
  return COLLECTION_DEFINED.find((e) => e.id === id)?.name ?? id;
}
function keyOf(color, recipe) {
  const c = recipeCounts(recipe);
  return `${color}|rose:${c.rose}|ochre:${c.ochre}|cyan:${c.cyan}`;
}
var KEY_TO_ID = new Map(COLLECTION_DEFINED.map((e) => [keyOf(e.jarColor, e.recipe), e.id]));
function collectionIdFor(jar) {
  return KEY_TO_ID.get(keyOf(jar.color, jar.recipe)) ?? null;
}
function deliveredCollectionIds(snapshot) {
  const ids = [];
  for (const jarId of snapshot.shelf) {
    if (!jarId) continue;
    const jar = snapshot.jars.find((j) => j.id === jarId);
    if (!jar || jar.status !== "delivered") continue;
    const id = collectionIdFor({ color: jar.color, recipe: jar.def.recipe });
    if (id) ids.push(id);
  }
  return ids;
}
function shelfCapacity(installedIds) {
  return installedIds.includes("DEC-001") ? 4 : 0;
}
function displayPercent(owned, defined) {
  if (defined <= 0) return 0;
  return Math.floor(100 * owned / defined);
}
var PRIZE_POOL = [];

// ../assets/scripts/meta/settlement.ts
function applyWinToSave(save, snapshot) {
  const next = JSON.parse(JSON.stringify(save ?? createEmptySave()));
  const levelId = snapshot.levelId;
  const already = new Set(next.progress.clearedLevelIds);
  const firstClear = !already.has(levelId);
  const L_clearBefore = lClear(next.progress.clearedLevelIds);
  const stamp = nowIso();
  const hits = deliveredCollectionIds(snapshot);
  const newCollectionIds = [];
  next.collection = next.collection ?? { seenIds: [], unlockedIds: [], counts: {}, lastCountedAt: {} };
  next.collection.counts = next.collection.counts ?? {};
  next.collection.lastCountedAt = next.collection.lastCountedAt ?? {};
  for (const id of hits) {
    if (!next.collection.unlockedIds.includes(id)) {
      next.collection.unlockedIds.push(id);
      newCollectionIds.push(id);
    }
    if (!next.collection.seenIds.includes(id)) next.collection.seenIds.push(id);
    next.collection.counts[id] = (next.collection.counts[id] ?? 0) + 1;
    next.collection.lastCountedAt[id] = stamp;
  }
  let ticketsGranted = 0;
  next.tickets = next.tickets ?? { id: "TKT-1", balance: 0, doubledLevelIds: [], doubleClosedLevelIds: [] };
  next.tickets.id = "TKT-1";
  if (firstClear) {
    already.add(levelId);
    next.progress.clearedLevelIds = Array.from(already);
    next.tickets.balance += 1;
    ticketsGranted = 1;
  }
  next.progress.unlockedThrough = unlockedThrough(next.progress.clearedLevelIds);
  const installedBefore = new Set(next.decorations.installedIds);
  const cosmeticBefore = new Set(next.cosmetics.unlockedIds);
  const granted = applyGrants(next);
  Object.assign(next, granted);
  const newDecorations = [];
  const names = {
    "DEC-001": { name: "\u57FA\u7840\u8D27\u67B6", kind: "environment" },
    "DEC-002": { name: "\u53F0\u9762\u5E03", kind: "environment" },
    "DEC-003": { name: "\u6696\u5149\u6302\u706F", kind: "environment" },
    "DEC-004": { name: "\u95E8\u5E18\u4E0E\u62DB\u724C", kind: "environment" },
    "JAR-1": { name: "\u7F50\u5B50\u9970\u9762\u4E00", kind: "cosmetic" },
    "WB-1": { name: "\u5DE5\u4F5C\u53F0\u6574\u7406", kind: "cosmetic" }
  };
  for (const id of next.decorations.installedIds) {
    if (!installedBefore.has(id) && names[id]) newDecorations.push({ id, ...names[id] });
  }
  for (const id of next.cosmetics.unlockedIds) {
    if (!cosmeticBefore.has(id) && names[id]) newDecorations.push({ id, ...names[id] });
  }
  if (typeof snapshot.step === "number") {
    next.progress.bestSteps = next.progress.bestSteps ?? {};
    const prev = next.progress.bestSteps[levelId];
    if (prev === void 0 || snapshot.step < prev) next.progress.bestSteps[levelId] = snapshot.step;
  }
  next.updatedAt = stamp;
  const L_clearNow = lClear(next.progress.clearedLevelIds);
  const owned = next.collection.unlockedIds.filter((id) => COLLECTION_DEFINED.some((e) => e.id === id)).length;
  const alreadyClosed = next.tickets.doubleClosedLevelIds.includes(levelId);
  const alreadyDoubled = next.tickets.doubledLevelIds.includes(levelId);
  const award = {
    firstClear,
    levelId,
    ticketsGranted,
    ticketsAfter: next.tickets.balance,
    canOfferDouble: firstClear && ticketsGranted === 1 && !alreadyDoubled && !alreadyClosed,
    doubled: false,
    newDecorations,
    newCollectionIds,
    collectionHits: hits,
    L_clear: L_clearNow,
    L_clearBefore,
    completion: { owned, defined: UNIQUE_DEFINED, percent: displayPercent(owned, UNIQUE_DEFINED) }
  };
  return { save: next, award };
}
function applyDoubleTicket(save, award) {
  if (!award.canOfferDouble || award.doubled || !award.firstClear) {
    return { save, award };
  }
  const next = JSON.parse(JSON.stringify(save));
  next.tickets = next.tickets ?? { id: "TKT-1", balance: 0, doubledLevelIds: [], doubleClosedLevelIds: [] };
  if (!next.tickets.doubledLevelIds.includes(award.levelId)) {
    next.tickets.doubledLevelIds.push(award.levelId);
    next.tickets.balance += 1;
  }
  if (!next.tickets.doubleClosedLevelIds.includes(award.levelId)) {
    next.tickets.doubleClosedLevelIds.push(award.levelId);
  }
  next.updatedAt = nowIso();
  const updated = {
    ...award,
    canOfferDouble: false,
    doubled: true,
    ticketsGranted: 2,
    ticketsAfter: next.tickets.balance
  };
  return { save: next, award: updated };
}
function closeDoubleOffer(save, levelId) {
  const next = JSON.parse(JSON.stringify(save));
  next.tickets = next.tickets ?? { id: "TKT-1", balance: 0, doubledLevelIds: [], doubleClosedLevelIds: [] };
  if (next.progress.clearedLevelIds.includes(levelId) && !next.tickets.doubleClosedLevelIds.includes(levelId)) {
    next.tickets.doubleClosedLevelIds.push(levelId);
    next.updatedAt = nowIso();
  }
  return next;
}
function canEnterLevel(save, levelId) {
  const gate = unlockedThrough(save.progress.clearedLevelIds);
  const n = Number(levelId.replace(/^C/i, ""));
  const g = Number(gate.replace(/^C/i, ""));
  return Number.isFinite(n) && n <= g;
}

// ../assets/scripts/meta/slotMachine.ts
function tryDraw(save) {
  const balance = save.tickets?.balance ?? 0;
  if (balance < 1) {
    return {
      save,
      result: { kind: "rejected", message: "\u8FD8\u6CA1\u6709\u5E78\u8FD0\u7CD6\u3002", reason: "no_tickets", deducted: false }
    };
  }
  const owned = new Set(save.cosmetics?.unlockedIds ?? []);
  const remaining = PRIZE_POOL.filter((p) => !owned.has(p.id));
  if (PRIZE_POOL.length === 0) {
    return {
      save,
      result: { kind: "rejected", message: "\u5956\u6C60\u5C1A\u672A\u5F00\u653E\u3002", reason: "pool_closed", deducted: false }
    };
  }
  if (remaining.length === 0) {
    return {
      save,
      result: { kind: "rejected", message: "\u672C\u671F\u5DF2\u96C6\u9F50\u3002", reason: "pool_complete", deducted: false }
    };
  }
  const pick = remaining[Math.floor(Math.random() * remaining.length)];
  const next = JSON.parse(JSON.stringify(save));
  next.tickets = next.tickets ?? { firstClearedLevelIds: [], doubledLevelIds: [], balance: 0 };
  next.tickets.balance -= 1;
  next.cosmetics = next.cosmetics ?? { unlockedIds: ["WB-0", "JAR-0"], equipped: { workbench: "WB-0", jar: "JAR-0" } };
  if (!next.cosmetics.unlockedIds.includes(pick.id)) next.cosmetics.unlockedIds.push(pick.id);
  next.updatedAt = (/* @__PURE__ */ new Date()).toISOString();
  return {
    save: next,
    result: { kind: "won", itemId: pick.id, deducted: true, balance: next.tickets.balance }
  };
}

// ../assets/scripts/platform/web/WebAdsPort.ts
var WebAdsPort = class {
  constructor(debugEnabled = false) {
    this.debugEnabled = debugEnabled;
  }
  isEnabled() {
    return this.debugEnabled === true;
  }
  maybeShowInterstitial(_ctx) {
    return { status: "skipped", reason: "web_ads_disabled" };
  }
  showRewarded(_ctx) {
    return { status: "failed", reason: "web_ads_disabled" };
  }
};

// ../assets/scripts/app/GameApp.ts
var GameApp = class {
  constructor(savePort, ads = new WebAdsPort()) {
    this.savePort = savePort;
    this.ads = ads;
    this.screen = "loading";
    this.shopTab = "main";
    this.notice = null;
    this.saveWarning = null;
    this.loadError = null;
    this.engine = null;
    this.award = null;
    this.currentLevelId = null;
    this.loadReady = false;
    this.leavingSettlement = false;
    /** 本次结算里已经点过一次空实现广告。按钮应隐藏或停用，提示保留。 */
    this.doubleAdAttempted = false;
    this.applyLoad(this.savePort.load());
  }
  applyLoad(loaded) {
    if (loaded.ok && "empty" in loaded && loaded.empty) {
      this.save = createEmptySave();
      this.loadError = null;
      return;
    }
    if (loaded.ok && "value" in loaded && loaded.value) {
      this.save = loaded.value;
      this.loadError = null;
      return;
    }
    this.save = createEmptySave();
    this.loadError = "\u672C\u673A\u5B58\u6863\u8BFB\u4E0D\u51FA\u6765\uFF0C\u53EF\u80FD\u662F\u683C\u5F0F\u8FC7\u65B0\u6216\u5DF2\u7ECF\u635F\u574F\u3002\u4E0D\u4F1A\u628A\u8FDB\u5EA6\u6E05\u6389\u53E6\u5B58\u4E00\u4EFD\u7A7A\u6863\u3002\u8BF7\u7A0D\u540E\u91CD\u8BD5\u3002";
  }
  retryLoad() {
    this.applyLoad(this.savePort.load());
    if (this.loadError) return false;
    this.finishLoading();
    return true;
  }
  persist() {
    const result = this.savePort.save(this.save);
    if (!result.ok) {
      this.saveWarning = "\u5B58\u6863\u6CA1\u6709\u5199\u4E0A\uFF0C\u8FDB\u5EA6\u8FD8\u5728\u8FD9\u4E00\u6B21\u6253\u5F00\u91CC\u3002\u8BF7\u7A0D\u540E\u518D\u8BD5\uFF0C\u5F53\u524D\u66F4\u9AD8\u7684\u8FDB\u5EA6\u4E0D\u4F1A\u88AB\u6E05\u6389\u3002";
      return false;
    }
    this.saveWarning = null;
    const again = this.savePort.load();
    if (again.ok && "value" in again && again.value) this.save = again.value;
    return true;
  }
  finishLoading(showStoryIfNeeded = true) {
    if (this.loadError) {
      this.screen = "loading";
      return;
    }
    this.loadReady = true;
    if (showStoryIfNeeded && !this.save.flags.storySeen) {
      this.screen = "story";
    } else {
      this.screen = "catalog";
    }
  }
  dismissStory(markSeen = true) {
    if (markSeen) {
      this.save.flags.storySeen = true;
      this.persist();
    }
    this.screen = "catalog";
  }
  rereadStory() {
    this.screen = "story";
  }
  openShop(tab = "main") {
    this.shopTab = tab;
    this.screen = "shop";
    this.notice = null;
  }
  closeShop() {
    this.screen = "catalog";
    this.shopTab = "main";
  }
  canPlay(levelId) {
    if (!LEVEL_BY_ID[levelId]) {
      return { ok: false, reason: "\u8FD9\u4E00\u5173\u8FD8\u6CA1\u6709\u5B8C\u6574\u5173\u5361\u6570\u636E\u3002" };
    }
    if (!canEnterLevel(this.save, levelId)) {
      return { ok: false, reason: "\u9700\u8981\u5148\u901A\u8FC7\u4E0A\u4E00\u5173\u3002" };
    }
    return { ok: true };
  }
  enterLevel(levelId) {
    const gate = this.canPlay(levelId);
    if (!gate.ok) {
      this.notice = { text: gate.reason ?? "\u4E0D\u80FD\u8FDB\u5165\u3002", tone: "reject" };
      return false;
    }
    const def = LEVEL_BY_ID[levelId];
    this.engine = new RuleEngine();
    this.engine.startLevel(def);
    this.currentLevelId = levelId;
    this.award = null;
    this.notice = null;
    this.screen = "level";
    return true;
  }
  get level() {
    return this.currentLevelId ? LEVEL_BY_ID[this.currentLevelId] ?? null : null;
  }
  get snapshot() {
    return this.engine?.getSnapshot() ?? null;
  }
  dispatch(command) {
    if (!this.engine) return null;
    const result = this.engine.dispatch(command);
    this.handleResult(result);
    return result;
  }
  selectBoard(cell) {
    if (!this.engine) return null;
    const snap = this.engine.getSnapshot();
    const occupied = snap.candies.some((c) => c.cell.col === cell.col && c.cell.row === cell.row) || snap.jars.some((j) => j.cell && j.cell.col === cell.col && j.cell.row === cell.row);
    if (!occupied) {
      if (snap.preview) {
        return this.dispatch({ type: "Cancel" });
      }
      if (snap.selection.kind === "candy" || snap.selection.kind === "jar" || snap.selection.kind === "shelf") {
        if (snap.selection.kind === "jar") {
          const jar = snap.jars.find((j) => j.id === snap.selection.jarId);
          if (jar?.status === "open") return this.dispatch({ type: "UnloadTo", to: cell });
          if (jar?.status === "packed" || jar?.status === "sealed") return this.dispatch({ type: "Move", to: cell });
        }
        if (snap.selection.kind === "candy") return this.dispatch({ type: "Move", to: cell });
        if (snap.selection.kind === "shelf") return this.dispatch({ type: "Retrieve", to: cell });
      }
    }
    return this.dispatch({ type: "Select", target: { kind: "board", cell } });
  }
  /** 点棋盘外的空白处：收起预览与点选，罐仍密封，不计步、不判负。 */
  clickBlank() {
    if (!this.engine) return null;
    const snap = this.engine.getSnapshot();
    if (snap.selection.kind === "none" && !snap.preview) return null;
    return this.dispatch({ type: "Cancel" });
  }
  selectShelf(slotIndex) {
    return this.dispatch({ type: "Select", target: { kind: "shelf", slotIndex } });
  }
  confirmOpen() {
    return this.dispatch({ type: "ConfirmOpen" });
  }
  sealOrUnseal() {
    const snap = this.snapshot;
    if (!snap || snap.selection.kind !== "jar") {
      this.notice = { text: "\u8BF7\u5148\u70B9\u9009\u4E00\u53EA\u7F50\u3002", tone: "reject" };
      return null;
    }
    const jar = snap.jars.find((j) => j.id === snap.selection.jarId);
    if (jar?.status === "open") return this.dispatch({ type: "Seal" });
    if (jar?.status === "packed") return this.dispatch({ type: "Unseal" });
    this.notice = { text: "\u8FD9\u53EA\u7F50\u73B0\u5728\u4E0D\u80FD\u5C01\u88C5\u6216\u62C6\u5C01\u3002", tone: "reject" };
    return null;
  }
  undo() {
    return this.dispatch({ type: "Undo" });
  }
  restart() {
    const result = this.dispatch({ type: "Restart" });
    if (result) this.screen = "level";
    this.award = null;
    this.notice = null;
    return result;
  }
  pickUnloadColor(color) {
    return this.dispatch({ type: "PickContentColor", color });
  }
  cancel() {
    return this.dispatch({ type: "Cancel" });
  }
  quitToCatalog() {
    this.engine = null;
    this.currentLevelId = null;
    this.award = null;
    this.notice = null;
    this.screen = "catalog";
  }
  goNextFromSettlement() {
    if (!this.award) return;
    this.closeOfferAndInterstitial();
    const nxt = nextLevelId(this.award.levelId);
    this.award = null;
    if (nxt && LEVEL_BY_ID[nxt] && canEnterLevel(this.save, nxt)) {
      this.enterLevel(nxt);
      return;
    }
    this.engine = null;
    this.currentLevelId = null;
    this.screen = "catalog";
    if (nxt && !LEVEL_BY_ID[nxt]) {
      this.notice = { text: "\u540E\u9762\u7684\u5173\u5361\u8FD8\u6CA1\u6709\u5B8C\u6574\u6570\u636E\uFF0C\u5148\u56DE\u5230\u76EE\u5F55\u5427\u3002", tone: "info" };
    }
  }
  goCatalogFromSettlement() {
    this.closeOfferAndInterstitial();
    this.engine = null;
    this.currentLevelId = null;
    this.award = null;
    this.screen = "catalog";
  }
  goShopFromSettlement() {
    this.closeOfferAndInterstitial();
    this.engine = null;
    this.currentLevelId = null;
    this.award = null;
    this.openShop("main");
  }
  /**
   * 点击「看广告，所得幸运糖 x2」。网页空实现立即失败：保留已发的 1 枚，不挡住离开。
   * 网页空实现点过一次后，界面隐藏或停用该按钮，提示保留；已发幸运糖不扣回。
   */
  tryWatchDouble() {
    if (!this.award?.canOfferDouble) {
      return { doubled: false, message: "\u8FD9\u4E00\u5173\u4E0D\u80FD\u518D\u7FFB\u500D\u3002" };
    }
    const result = this.ads.showRewarded({
      reason: "first_clear_ticket_double",
      levelId: this.award.levelId
    });
    if (result.status === "completed") {
      const applied = applyDoubleTicket(this.save, this.award);
      this.save = applied.save;
      this.award = applied.award;
      this.persist();
      this.notice = { text: "\u672C\u6B21\u6240\u5F97\u5DF2\u53D8\u4E3A 2 \u679A\u5E78\u8FD0\u7CD6\u3002", tone: "ok" };
      return { doubled: true, message: this.notice.text };
    }
    this.doubleAdAttempted = true;
    this.notice = {
      text: MSG.adEmptyOnce,
      tone: "info"
    };
    return { doubled: false, message: this.notice.text };
  }
  drawSlot() {
    const { save, result } = tryDraw(this.save);
    this.save = save;
    if (result.kind === "won") this.persist();
    this.notice = {
      text: result.kind === "rejected" ? result.message : "\u62BD\u5230\u4E86\u65B0\u76AE\u80A4\u3002",
      tone: result.kind === "rejected" ? "reject" : "ok"
    };
    return result;
  }
  equip(slot, id) {
    const unlocked = this.save.cosmetics?.unlockedIds ?? [];
    if (!unlocked.includes(id)) {
      this.notice = { text: "\u8FD8\u6CA1\u6709\u89E3\u9501\u8FD9\u5957\u5916\u89C2\u3002", tone: "reject" };
      return false;
    }
    this.save.cosmetics = this.save.cosmetics ?? {
      unlockedIds: ["WB-0", "JAR-0"],
      equipped: { workbench: "WB-0", jar: "JAR-0" }
    };
    this.save.cosmetics.equipped[slot] = id;
    this.persist();
    this.notice = { text: "\u5DF2\u7ECF\u6362\u4E0A\u3002\u8FDB\u5173\u5361\u9875\u65F6\u624D\u4F1A\u770B\u5230\u3002", tone: "ok" };
    return true;
  }
  get catalogIds() {
    return CATALOG_LEVEL_IDS;
  }
  isPlayable(id) {
    return Boolean(LEVEL_BY_ID[id]);
  }
  isCleared(id) {
    return this.save.progress.clearedLevelIds.includes(id);
  }
  isUnlocked(id) {
    return canEnterLevel(this.save, id);
  }
  ticketBalance() {
    return this.save.tickets?.balance ?? 0;
  }
  handleResult(result) {
    if (result.kind === "Rejected") {
      this.notice = { text: result.message, tone: "reject" };
      return;
    }
    if (result.kind === "Failed") {
      this.notice = { text: result.message, tone: "fail" };
      this.screen = "fail";
      return;
    }
    if (result.kind === "Won") {
      const applied = applyWinToSave(this.save, result.snapshot);
      this.save = applied.save;
      this.award = applied.award;
      this.doubleAdAttempted = false;
      this.persist();
      this.screen = "settlement";
      this.notice = null;
      return;
    }
    if (result.kind === "Applied" || result.kind === "Noop") {
      if (this.screen === "fail" && this.snapshot?.status === "playing") this.screen = "level";
      if (result.kind === "Applied" && !result.snapshot.rejectMessage) {
        if (this.notice?.tone === "reject") this.notice = null;
      }
    }
  }
  closeOfferAndInterstitial() {
    if (this.award) {
      this.save = closeDoubleOffer(this.save, this.award.levelId);
      this.persist();
    }
    this.maybeInterstitial();
  }
  maybeInterstitial() {
    if (!this.award) return;
    const n = levelNumber(this.award.levelId);
    if (n <= 5) return;
    this.ads.maybeShowInterstitial({
      reason: "level_cleared",
      levelId: this.award.levelId,
      clearCount: this.save.progress.clearedLevelIds.length
    });
  }
};

// ../assets/scripts/app/branding.ts
var GAME_TITLE = "\u5976\u5976\u7684\u7CD6\u7F50\u5C4B";
var GAME_TAGLINE = "\u4E61\u4E0B\u7684\u7CD6\u679C\u5C0F\u5E97";
var LUCKY_CANDY_NAME = "\u5E78\u8FD0\u7CD6";
var STORY_TEXT = "\u5976\u5976\u53BB\u4E16\u540E\uFF0C\u539F\u672C\u5728\u57CE\u91CC\u5DE5\u4F5C\u7684\u4F60\u56DE\u5230\u4E61\u4E0B\uFF0C\u7EE7\u627F\u4E86\u5976\u5976\u7684\u7CD6\u7F50\u5C4B\u3002\u5E97\u91CC\u8FD8\u7A7A\u7740\uFF0C\u8D27\u67B6\u4E5F\u8FD8\u6CA1\u652F\u4E0A\u3002\u628A\u5404\u5F0F\u7CD6\u679C\u88C5\u8FDB\u7F50\u5B50\u3001\u5C01\u597D\uFF0C\u5C31\u662F\u5728\u5B8C\u6210\u5305\u88C5\u3002\u4E00\u5173\u4E00\u5173\u505A\u4E0B\u53BB\uFF0C\u5C0F\u5E97\u4F1A\u6162\u6162\u6536\u62FE\u50CF\u6837\u3002";
var CATALOG_SUBTITLE = "\u8857\u8FB9\u6A71\u7A97 \xB7 \u540C\u4E00\u6696\u8272";

// ../assets/scripts/app/resources.ts
var TEXTURE = {
  candy: {
    rose: "textures/game/candy-rose.png",
    ochre: "textures/game/candy-ochre.png",
    cyan: "textures/game/candy-cyan.png"
  },
  candyGhost: {
    rose: "textures/game/candy-rose-ghost.png",
    ochre: "textures/game/candy-ochre-ghost.png",
    cyan: "textures/game/candy-cyan-ghost.png"
  },
  jar: (color, state) => `textures/game/jar-${color}-${state}.png`,
  ui: {
    luckyCandy: "textures/ui/lucky-candy.png",
    awning: "textures/ui/awning.png",
    shelf: "textures/ui/delivery-shelf.png",
    lamp: "textures/ui/lamp.png",
    storefront: "textures/ui/storefront.png",
    cellEmpty: "textures/ui/cell-empty.png",
    cellSelected: "textures/ui/cell-selected.png",
    ghostValid: "textures/ui/ghost-valid.png",
    ghostInvalid: "textures/ui/ghost-invalid.png",
    btnWell: "textures/ui/btn-well.png",
    btnBack: "textures/ui/btn-back.png",
    btnMusic: "textures/ui/btn-music.png",
    chipConfirmOpen: "textures/ui/chip-confirm-open.png",
    iconUndo: "textures/ui/icon-undo.png",
    iconSeal: "textures/ui/icon-seal.png",
    iconUnseal: "textures/ui/icon-unseal.png",
    iconRestart: "textures/ui/icon-restart.png",
    iconCheck: "textures/ui/icon-check.png",
    orderCardFrame: "textures/ui/order-card-frame.png",
    orderCardC1Pink: "textures/ui/order-card-c1-pink.png",
    orderCardChecked: "textures/ui/order-card-checked.png",
    shelfStand1: "textures/ui/shelf-stand-1slot.png",
    shelfStand2: "textures/ui/shelf-stand-2slot.png",
    shelfSlotEmpty: "textures/ui/shelf-slot-empty.png",
    /** 奶油搪瓷底栏托盘（不含图标和文字） */
    enamelTray: "textures/ui/toolbar-enamel-tray.png",
    /** 搪瓷底栏合成参考（含撤销 / 封装 / 重开标签） */
    enamelLabeled: "textures/ui/toolbar-enamel-labeled.png"
  },
  /**
   * 方案 C（果酱 / 柠檬 / 抹茶）只入包备用，不写入现行关卡规则或正式图鉴编号。
   */
  reserved: {
    candy: {
      jam: "textures/game/candy-jam.png",
      lemon: "textures/game/candy-lemon.png",
      matcha: "textures/game/candy-matcha.png"
    },
    candyGhost: {
      jam: "textures/game/candy-jam-ghost.png",
      lemon: "textures/game/candy-lemon-ghost.png",
      matcha: "textures/game/candy-matcha-ghost.png"
    },
    jar: (color, state) => `textures/game/jar-${color}-${state}.png`
  }
};
function assetUrl(logicalPath, root = "../assets/") {
  return `${root.replace(/\/$/, "")}/${logicalPath.replace(/^\//, "")}`;
}

// ../assets/scripts/persist/LocalSavePort.ts
var MemoryStore = class {
  constructor() {
    this.data = /* @__PURE__ */ new Map();
  }
  getItem(key) {
    return this.data.has(key) ? this.data.get(key) : null;
  }
  setItem(key, value) {
    this.data.set(key, value);
  }
};
function browserStore() {
  try {
    if (typeof globalThis !== "undefined" && "localStorage" in globalThis && globalThis.localStorage) {
      return globalThis.localStorage;
    }
  } catch {
    return null;
  }
  return null;
}
function isPlainObject(v) {
  return Boolean(v) && typeof v === "object" && !Array.isArray(v);
}
var LocalSavePort = class _LocalSavePort {
  constructor(store, key = SAVE_STORAGE_KEY, backupKey = SAVE_BACKUP_KEY) {
    this.store = store;
    this.key = key;
    this.backupKey = backupKey;
  }
  static create(store) {
    return new _LocalSavePort(store ?? browserStore() ?? new MemoryStore());
  }
  load() {
    try {
      const raw = this.store.getItem(this.key);
      if (!raw || raw.trim() === "") return { ok: true, empty: true };
      let parsed;
      try {
        parsed = JSON.parse(raw);
      } catch {
        return { ok: false, code: "SAVE_VERSION_UNSUPPORTED" };
      }
      if (!isPlainObject(parsed)) return { ok: false, code: "SAVE_VERSION_UNSUPPORTED" };
      const version = typeof parsed.schemaVersion === "number" ? parsed.schemaVersion : 0;
      if (version > SAVE_SCHEMA_VERSION) return { ok: false, code: "SAVE_VERSION_UNSUPPORTED" };
      const migrated = this.migrate(parsed);
      return { ok: true, value: alignLoadedSave(migrated) };
    } catch {
      return { ok: false, code: "SAVE_VERSION_UNSUPPORTED" };
    }
  }
  save(blob) {
    try {
      const previous = this.readPrevious();
      const merged = safeWriteCandidate(previous, blob);
      if (previous?.localId) merged.localId = previous.localId;
      merged.updatedAt = nowIso();
      const invalid = validateForWrite(merged);
      if (invalid === "balance_negative") throw new Error(invalid);
      if (invalid === "equipped_locked" || invalid === "missing_default_cosmetic") {
        merged.cosmetics.unlockedIds = Array.from(
          /* @__PURE__ */ new Set(["WB-0", "JAR-0", ...merged.cosmetics.unlockedIds])
        );
        if (!merged.cosmetics.unlockedIds.includes(merged.cosmetics.equipped.workbench)) {
          merged.cosmetics.equipped.workbench = "WB-0";
        }
        if (!merged.cosmetics.unlockedIds.includes(merged.cosmetics.equipped.jar)) {
          merged.cosmetics.equipped.jar = "JAR-0";
        }
      }
      const text = JSON.stringify(merged);
      const current = this.store.getItem(this.key);
      if (current && current.trim() !== "") this.store.setItem(this.backupKey, current);
      this.store.setItem(this.key, text);
      return { ok: true };
    } catch {
      return { ok: false, code: "SAVE_WRITE_FAILED" };
    }
  }
  migrate(old) {
    const src2 = old ?? {};
    const ticketsSrc = src2.tickets ?? {};
    const flagsSrc = src2.flags ?? {};
    const policySrc = src2.policy ?? {};
    const progress = src2.progress ?? { clearedLevelIds: [], unlockedThrough: "C1" };
    let cleared = [...progress.clearedLevelIds ?? []];
    if (Array.isArray(ticketsSrc.firstClearedLevelIds)) {
      cleared = Array.from(/* @__PURE__ */ new Set([...cleared, ...ticketsSrc.firstClearedLevelIds]));
    }
    const blob = {
      schemaVersion: SAVE_SCHEMA_VERSION,
      updatedAt: typeof src2.updatedAt === "string" ? src2.updatedAt : nowIso(),
      localId: typeof src2.localId === "string" && src2.localId ? src2.localId : `local-migrated`,
      progress: {
        clearedLevelIds: cleared,
        unlockedThrough: progress.unlockedThrough || "C1",
        bestSteps: progress.bestSteps
      },
      tickets: {
        id: "TKT-1",
        balance: Math.max(0, Number(ticketsSrc.balance) || 0),
        doubledLevelIds: ticketsSrc.doubledLevelIds ?? [],
        doubleClosedLevelIds: ticketsSrc.doubleClosedLevelIds ?? []
      },
      decorations: { installedIds: src2.decorations?.installedIds ?? [] },
      collection: {
        seenIds: src2.collection?.seenIds ?? [],
        unlockedIds: src2.collection?.unlockedIds ?? [],
        counts: src2.collection?.counts ?? {},
        lastCountedAt: src2.collection?.lastCountedAt ?? {}
      },
      cosmetics: src2.cosmetics ?? {
        unlockedIds: ["WB-0", "JAR-0"],
        equipped: { workbench: "WB-0", jar: "JAR-0" }
      },
      flags: { storySeen: Boolean(flagsSrc.storySeen || policySrc.storySeen) },
      settings: {
        sfx: src2.settings?.sfx ?? true,
        music: src2.settings?.music ?? true,
        vibrate: src2.settings?.vibrate ?? true,
        adsEnabled: src2.settings?.adsEnabled ?? false
      },
      policy: {
        userAgreementVersion: policySrc.userAgreementVersion,
        privacyVersion: policySrc.privacyVersion,
        acceptedAt: policySrc.acceptedAt
      }
    };
    if (src2.account) blob.account = src2.account;
    if (src2.inProgress) blob.inProgress = src2.inProgress;
    if (src2.metaProgress) blob.metaProgress = src2.metaProgress;
    return blob;
  }
  readPrevious() {
    const raw = this.store.getItem(this.key);
    if (!raw || raw.trim() === "") return null;
    try {
      const parsed = JSON.parse(raw);
      if (!isPlainObject(parsed)) return null;
      const version = typeof parsed.schemaVersion === "number" ? parsed.schemaVersion : 0;
      if (version > SAVE_SCHEMA_VERSION) return null;
      return this.migrate(parsed);
    } catch {
      return null;
    }
  }
};

// ../assets/scripts/platform/web/WebAccountPort.ts
var WebAccountPort = class {
  constructor(onClearAccount) {
    this.onClearAccount = onClearAccount;
  }
  login() {
    return "unsupported";
  }
  logout() {
    this.onClearAccount?.((blob) => {
      delete blob.account;
    });
  }
  isLoggedIn() {
    return false;
  }
};

// ../assets/scripts/platform/web/WebCloudSavePort.ts
var WebCloudSavePort = class {
  pull() {
    return { status: "none" };
  }
  push(_blob) {
    return "unsupported";
  }
};

// web-preview-src/main.ts
var ASSET_ROOT = new URL("./assets/", import.meta.url).href;
function src(path) {
  return assetUrl(path, ASSET_ROOT);
}
var account = new WebAccountPort();
var cloud = new WebCloudSavePort();
var app = new GameApp(LocalSavePort.create(), new WebAdsPort());
var phone = document.getElementById("phone");
function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== void 0) node.textContent = text;
  return node;
}
function img(path, alt = "") {
  const node = el("img");
  node.src = src(path);
  node.alt = alt;
  return node;
}
function ticketChip() {
  const n = el("div", "ticket");
  n.append(img(TEXTURE.ui.luckyCandy, LUCKY_CANDY_NAME), document.createTextNode(`${app.ticketBalance()}`));
  return n;
}
function render() {
  phone.replaceChildren();
  if (app.screen === "loading") phone.append(viewLoading());
  else if (app.screen === "story") phone.append(viewStory());
  else if (app.screen === "catalog") phone.append(viewCatalog());
  else if (app.screen === "level" || app.screen === "settlement" || app.screen === "fail") phone.append(viewLevel());
  else if (app.screen === "shop") phone.append(viewShop());
}
function viewLoading() {
  const root = el("section", "screen loading");
  root.append(img(TEXTURE.ui.storefront, "\u6A71\u7A97"), Object.assign(el("div", "brand-card"), {}));
  const card = el("div", "brand-card");
  card.append(el("h1", "", GAME_TITLE), el("p", "", GAME_TAGLINE));
  root.append(card);
  if (app.loadError) {
    const box = el("div", "retry-box");
    box.append(el("p", "warn", app.loadError));
    const btn = el("button", "primary", "\u91CD\u8BD5\u8BFB\u53D6\u5B58\u6863");
    btn.addEventListener("click", () => app.retryLoad() && render());
    box.append(btn);
    root.append(box);
    return root;
  }
  const wrap = el("div", "progress-wrap");
  const bar = el("div", "progress-bar");
  wrap.append(bar);
  root.append(wrap, el("p", "muted", "\u6B63\u5728\u5F00\u5E97\u2026"));
  requestAnimationFrame(() => {
    bar.style.width = "100%";
  });
  window.setTimeout(() => {
    app.finishLoading();
    render();
  }, 700);
  return root;
}
function viewStory() {
  const root = el("section", "screen story");
  const panel = el("div", "panel");
  const body = el("p", "story-body", STORY_TEXT);
  body.setAttribute("data-role", "story-text");
  panel.append(el("h2", "", "\u6765\u5386"), body);
  const skip = el("button", "secondary", "\u8DF3\u8FC7");
  const start = el("button", "primary", "\u5F00\u59CB");
  skip.addEventListener("click", () => {
    app.dismissStory(true);
    render();
  });
  start.addEventListener("click", () => {
    app.dismissStory(true);
    render();
  });
  const actions = el("div", "actions");
  actions.append(start, skip);
  panel.append(actions);
  root.append(panel);
  return root;
}
function viewCatalog() {
  const root = el("section", "screen catalog");
  const top = el("div", "top-bar");
  const left = el("div");
  const reread = el("button", "ghost", "\u518D\u8BFB\u6765\u5386");
  reread.addEventListener("click", () => {
    app.rereadStory();
    render();
  });
  left.append(reread);
  top.append(left, ticketChip());
  const header = el("header");
  const subtitle = el("p", "tag", CATALOG_SUBTITLE);
  subtitle.setAttribute("data-role", "catalog-subtitle");
  header.append(el("h1", "", GAME_TITLE), subtitle);
  const awning = img(TEXTURE.ui.awning, "");
  awning.className = "awning";
  const card = el("div", "board-card");
  card.append(el("h2", "", "\u9009\u5173"), el("p", "hint", "\u6309\u5173\u5361\u987A\u5E8F\u89E3\u9501 \xB7 \u88C5\u4FEE\u4E0D\u662F\u95E8\u69DB"));
  const grid = el("div", "levels");
  for (const id of CATALOG_LEVEL_IDS) {
    const n = levelNumber(id);
    const btn = el("button", "level-btn");
    const playable = app.isPlayable(id);
    const unlocked = app.isUnlocked(id);
    const cleared = app.isCleared(id);
    if (!playable) btn.classList.add("unavailable");
    else if (cleared) btn.classList.add("cleared");
    else if (unlocked) btn.classList.add("next");
    else btn.classList.add("locked");
    const label = !playable ? "\u5C1A\u65E0\u5B8C\u6574\u5173\u5361" : !unlocked ? "\u672A\u89E3\u9501" : cleared ? "\u5DF2\u9996\u901A" : "\u53EF\u8FDB\u5165";
    btn.append(el("strong", "", String(n)), el("span", "", `\u7B2C${n}\u5173`), el("span", "", label));
    btn.addEventListener("click", () => {
      if (app.enterLevel(id)) render();
      else render();
    });
    grid.append(btn);
  }
  card.append(grid, el("p", "hint catalog-scroll-hint", "1\u201312 \u5173\u90FD\u5728\u8FD9\u5757\u677F\u91CC\u3002\u82E5\u7B2C\u56DB\u5217\u6216\u4E0B\u6392\u770B\u4E0D\u5168\uFF0C\u8BF7\u5728\u672C\u677F\u5185\u5DE6\u53F3\u6216\u4E0A\u4E0B\u6ED1\u52A8\u3002"));
  const entry = el("div", "shop-entry");
  const shopBtn = el("button", "primary", "\u8FDB\u5165\u5C0F\u5E97");
  shopBtn.addEventListener("click", () => {
    app.openShop("main");
    render();
  });
  entry.append(shopBtn, el("p", "fineprint", "\u6CA1\u6709\u91D1\u5E01\uFF0C\u4E5F\u6CA1\u6709\u5BB6\u5177\u5546\u5E97"));
  root.append(top, header, awning, card, entry);
  if (app.notice) root.append(el("p", "fineprint", app.notice.text));
  if (app.saveWarning) root.append(el("p", "warn", app.saveWarning));
  return root;
}
function jarTexture(color, status) {
  const state = status === "open" ? "open" : status === "packed" || status === "delivered" ? "packed" : "sealed";
  return TEXTURE.jar(color, state);
}
function viewLevel() {
  const root = el("section", "screen level");
  root.style.setProperty("--cell-empty", `url("${src(TEXTURE.ui.cellEmpty)}")`);
  root.style.setProperty("--cell-selected", `url("${src(TEXTURE.ui.cellSelected)}")`);
  const snap = app.snapshot;
  const level = app.level;
  if (!snap || !level) {
    root.append(el("p", "", "\u6CA1\u6709\u5BF9\u5C40\u3002"));
    return root;
  }
  const top = el("div", "top-bar");
  const back = el("button", "icon-btn back-btn");
  back.append(img(TEXTURE.ui.btnBack, "\u8FD4\u56DE"));
  back.addEventListener("click", () => {
    app.quitToCatalog();
    render();
  });
  const title = el("div", "title");
  title.append(el("h2", "", `\u7B2C${levelNumber(level.id)}\u5173 \xB7 \u5F00\u5408\u817E\u4F4D`));
  const music = el("button", "icon-btn music-btn" + (app.save.settings.music ? "" : " muted"));
  music.append(img(TEXTURE.ui.btnMusic, app.save.settings.music ? "\u97F3\u4E50\u5F00" : "\u97F3\u4E50\u5173"));
  music.addEventListener("click", () => {
    app.save.settings.music = !app.save.settings.music;
    app.persist();
    render();
  });
  top.append(back, title, music);
  const teaching = el("p", "teaching-line", level.teaching);
  const row = el("div", "orders-row");
  const order = el("div", "order-card");
  order.style.backgroundImage = `url("${src(TEXTURE.ui.orderCardFrame)}")`;
  const jars = el("div", "order-well");
  for (const o of snap.orders) {
    for (let i = 0; i < o.count; i++) {
      const delivered = i < o.delivered;
      const wrap = el("span", "order-jar" + (delivered ? " is-delivered" : ""));
      const pic = img(jarTexture(o.color, delivered ? "packed" : "sealed"), jarName(o.color));
      wrap.append(pic);
      if (delivered) {
        const mark = el("span", "order-check");
        mark.append(img(TEXTURE.ui.orderCardChecked, "\u5DF2\u4EA4"));
        wrap.append(mark);
      }
      jars.append(wrap);
    }
  }
  order.append(jars, el("p", "order-caption", formatOrderLine(level.orders)));
  const shelf = el("div", "shelf-card");
  const stand = snap.shelf.length >= 2 ? TEXTURE.ui.shelfStand2 : TEXTURE.ui.shelfStand1;
  shelf.style.backgroundImage = `url("${src(stand)}")`;
  const slots = el("div", "shelf-slots");
  snap.shelf.forEach((jarId, i) => {
    const slot = el("button", "shelf-slot" + (jarId ? "" : " empty"));
    if (snap.selection.kind === "shelf" && snap.selection.slotIndex === i) slot.classList.add("selected");
    if (jarId) {
      const jar = snap.jars.find((j) => j.id === jarId);
      if (jar) slot.append(img(jarTexture(jar.color, "packed"), jarName(jar.color)));
    }
    slot.addEventListener("click", () => {
      app.selectShelf(i);
      render();
    });
    slots.append(slot);
  });
  const emptySlots = snap.shelf.filter((id) => !id).length;
  const shelfCaption = emptySlots === 0 ? "\u8D27\u67B6\u5DF2\u6EE1\uFF0C\u6CA1\u6709\u7A7A\u4F4D" : `\u7A7A\u4F4D\u5F85\u4EA4 \xB7 \u8FD8\u5269 ${emptySlots} \u683C`;
  shelf.append(slots, el("p", "order-caption", shelfCaption));
  row.append(order, shelf);
  const board = el("div", "board");
  board.style.gridTemplateColumns = `repeat(${snap.width}, 1fr)`;
  board.dataset.step = String(snap.step);
  board.dataset.status = snap.status;
  const previewMap = /* @__PURE__ */ new Map();
  const showPreview = Boolean(snap.preview) && snap.status !== "failed" && app.screen !== "fail";
  if (showPreview && snap.preview) {
    for (const c of snap.preview.cells) {
      if (c.cell) previewMap.set(`${c.cell.col},${c.cell.row}`, { ok: c.ok, color: c.color });
    }
  }
  const selectedCell = selectedBoardCell(snap);
  for (let rowI = 1; rowI <= snap.height; rowI++) {
    for (let col = 1; col <= snap.width; col++) {
      const cell = { col, row: rowI };
      const key = `${col},${rowI}`;
      const node = el("button", "cell");
      node.dataset.col = String(col);
      node.dataset.row = String(rowI);
      if (selectedCell && selectedCell.col === col && selectedCell.row === rowI) node.classList.add("selected");
      const pv = previewMap.get(key);
      if (pv) {
        node.classList.add(pv.ok ? "preview-ok" : "preview-bad");
        node.dataset.preview = pv.ok ? "ok" : "bad";
      }
      const jar = snap.jars.find((j) => j.cell && j.cell.col === col && j.cell.row === rowI);
      const candy = snap.candies.find((c) => c.cell.col === col && c.cell.row === rowI);
      if (jar) {
        node.dataset.jarStatus = jar.status;
        node.dataset.jarId = jar.id;
        node.append(img(jarTexture(jar.color, jar.status), jarName(jar.color)));
      } else if (candy) {
        node.append(img(TEXTURE.candy[candy.color], candyName(candy.color)));
      }
      if (pv) {
        if (!pv.ok) {
          const mark = img(TEXTURE.ui.ghostInvalid, "\u4E0D\u53EF\u5360");
          mark.className = "ghost-mark";
          node.append(mark);
        }
        const ghost = img(TEXTURE.candyGhost[pv.color], "\u9884\u89C8\u6D45\u5F71");
        ghost.className = "ghost";
        node.append(ghost);
      }
      node.addEventListener("click", () => {
        app.selectBoard(cell);
        render();
      });
      board.append(node);
    }
  }
  const confirmWrap = el("div", "confirm-wrap");
  const canOpen = snap.status === "playing" && Boolean(snap.preview) && snap.selection.kind === "jar" && (() => {
    const jar = snap.jars.find((j) => j.id === snap.selection.jarId);
    return jar && (jar.status === "sealed" || jar.status === "packed") && jar.cell;
  })();
  if (canOpen) {
    const btn = el("button", "confirm-open", "\u6253\u5F00");
    btn.setAttribute("data-role", "confirm-open");
    btn.addEventListener("click", () => {
      app.confirmOpen();
      render();
    });
    confirmWrap.append(btn);
    const cancel = el("button", "confirm-cancel", "\u53D6\u6D88");
    cancel.setAttribute("data-role", "cancel-preview");
    cancel.addEventListener("click", (ev) => {
      ev.stopPropagation();
      app.cancel();
      render();
    });
    confirmWrap.append(cancel);
  }
  const readyToSeal = canSealSelected(snap);
  const mixed = readyToSeal ? null : unloadPicker(snap);
  if (mixed) confirmWrap.append(mixed);
  const status = el("p", "status-line");
  if (app.notice) {
    status.classList.add(app.notice.tone);
    status.textContent = app.notice.text;
  } else if (readyToSeal) {
    status.classList.add("ok");
    status.textContent = "\u914D\u65B9\u5DF2\u88C5\u6EE1\uFF0C\u4E0B\u4E00\u6B65\u8BF7\u70B9\u300C\u5C01\u88C5\u300D\u3002";
  } else if (canOpen && snap.preview) {
    const bad = snap.preview.cells.filter((c) => !c.ok).length;
    status.textContent = bad ? "\u6307\u5B9A\u683C\u4E0D\u591F\u3002\u53D6\u6D88\u9884\u89C8\u4E0D\u4F1A\u5931\u8D25\uFF1B\u82E5\u4ECD\u786E\u8BA4\u6253\u5F00\uFF0C\u672C\u5173\u4F1A\u5931\u8D25\u3002" : "\u9884\u89C8\uFF1A\u6307\u5B9A\u683C\u90FD\u7A7A\u7740\u3002\u518D\u6309\u300C\u6253\u5F00\u300D\u624D\u4F1A\u771F\u6B63\u5C55\u5F00\u3002";
  } else {
    status.textContent = "\u70B9\u4E00\u4E0B\u9009\u4E2D\uFF0C\u518D\u70B9\u76EE\u6807\u3002\u4E0D\u9700\u8981\u62D6\u62FD\u3002";
  }
  const tray = el("div", "enamel-bar");
  tray.setAttribute("data-role", "enamel-toolbar");
  tray.setAttribute("aria-label", "\u642A\u74F7\u9053\u5177\u680F");
  const enamelTray = el("div", "enamel-tray");
  enamelTray.style.backgroundImage = `url("${src(TEXTURE.ui.enamelTray)}")`;
  const undo = el("button", "enamel-btn");
  undo.append(img(TEXTURE.ui.iconUndo, ""), el("span", "enamel-label", "\u64A4\u9500"));
  undo.disabled = !app.engine?.canUndo();
  undo.addEventListener("click", () => {
    app.undo();
    render();
  });
  const seal = el("button", "enamel-btn" + (readyToSeal ? " seal-ready" : ""));
  const sealLabel = sealButtonLabel(snap);
  const sealIcon = sealLabel === "\u62C6\u5C01" ? TEXTURE.ui.iconUnseal : TEXTURE.ui.iconSeal;
  seal.append(img(sealIcon, ""), el("span", "enamel-label", sealLabel));
  seal.addEventListener("click", () => {
    app.sealOrUnseal();
    render();
  });
  const restart = el("button", "enamel-btn");
  restart.append(img(TEXTURE.ui.iconRestart, ""), el("span", "enamel-label", "\u91CD\u5F00"));
  restart.addEventListener("click", () => {
    app.restart();
    render();
  });
  enamelTray.append(undo, seal, restart);
  tray.append(enamelTray);
  status.setAttribute("data-role", "status-line");
  root.append(top, teaching, row, board, confirmWrap, status, tray);
  if (app.saveWarning) root.append(el("p", "warn", app.saveWarning));
  if (app.screen === "fail") root.append(failOverlay());
  if (app.screen === "settlement" && app.award) root.append(settleOverlay());
  root.addEventListener("click", (ev) => {
    const t = ev.target;
    if (!(t instanceof HTMLElement)) return;
    if (t.closest("button, a, input, .cell, .shelf-slot, .color-pick, .overlay, .tray, .enamel-bar, .top-bar")) return;
    if (!app.snapshot?.preview) return;
    app.clickBlank();
    render();
  });
  return root;
}
function selectedBoardCell(snap) {
  if (snap.selection.kind === "jar") {
    return snap.jars.find((j) => j.id === snap.selection.jarId)?.cell ?? null;
  }
  if (snap.selection.kind === "candy") {
    return snap.candies.find((c) => c.id === snap.selection.candyId)?.cell ?? null;
  }
  return null;
}
function canSealSelected(snap) {
  if (snap.selection.kind !== "jar") return false;
  const jar = snap.jars.find((j) => j.id === snap.selection.jarId);
  if (!jar || jar.status !== "open") return false;
  const { missing, extra } = recipeDiff(jar.loaded, jar.def.recipe);
  return missing.length === 0 && extra.length === 0;
}
function sealButtonLabel(snap) {
  if (snap.selection.kind === "jar") {
    const jar = snap.jars.find((j) => j.id === snap.selection.jarId);
    if (jar?.status === "packed") return "\u62C6\u5C01";
  }
  return "\u5C01\u88C5";
}
function unloadPicker(snap) {
  if (snap.selection.kind !== "jar") return null;
  const jar = snap.jars.find((j) => j.id === snap.selection.jarId);
  if (!jar || jar.status !== "open") return null;
  const colors = Array.from(new Set(jar.loaded));
  if (colors.length <= 1) return null;
  const row = el("div", "color-pick");
  row.append(el("span", "", "\u5148\u9009\u8981\u53D6\u51FA\u7684\u7CD6\u679C\uFF1A"));
  for (const color of colors) {
    const btn = el("button", snap.pendingUnloadColor === color ? "on" : "", candyName(color));
    btn.addEventListener("click", () => {
      app.pickUnloadColor(color);
      render();
    });
    row.append(btn);
  }
  return row;
}
function failOverlay() {
  const overlay = el("div", "overlay");
  const sheet = el("div", "sheet");
  sheet.append(el("h2", "", "\u672C\u5173\u5931\u8D25"), el("p", "", app.notice?.text ?? "\u6307\u5B9A\u90BB\u683C\u4E0D\u591F\u3002"));
  const again = el("button", "primary", "\u91CD\u5F00");
  again.addEventListener("click", () => {
    app.restart();
    render();
  });
  const back = el("button", "secondary", "\u56DE\u76EE\u5F55");
  back.addEventListener("click", () => {
    app.quitToCatalog();
    render();
  });
  const actions = el("div", "actions");
  actions.append(again, back);
  sheet.append(el("p", "hint", "\u5931\u8D25\u540E\u4E0D\u80FD\u64A4\u9500\uFF0C\u53EA\u80FD\u91CD\u5F00\u3002"), actions);
  overlay.append(sheet);
  return overlay;
}
function settleOverlay() {
  const award = app.award;
  const overlay = el("div", "overlay");
  const sheet = el("div", "sheet");
  sheet.append(el("h2", "", "\u672C\u5173\u901A\u8FC7"));
  if (award.firstClear) sheet.append(el("div", "badge", "\u9996\u6B21\u901A\u5173"));
  const box = el("div", "award-box");
  if (award.ticketsGranted > 0) {
    box.append(img(TEXTURE.ui.luckyCandy, LUCKY_CANDY_NAME));
    box.append(el("h3", "", award.doubled ? `${LUCKY_CANDY_NAME} +2` : `${LUCKY_CANDY_NAME} +1`));
    if (award.doubled) box.append(el("p", "hint", "\u672C\u6B21\u6240\u5F97\u5DF2\u53D8\u4E3A 2 \u679A"));
  } else {
    box.append(el("p", "", "\u672C\u5C40\u6CA1\u6709\u83B7\u5F97\u5E78\u8FD0\u7CD6\u3002"));
  }
  sheet.append(box);
  const bits = [];
  if (award.collectionHits.length) {
    bits.push(`\u672C\u5C40\u5165\u5178\uFF1A${award.collectionHits.map(collectionDisplayName).join("\u3001")}`);
  }
  if (award.newCollectionIds.length) {
    bits.push(`\u65B0\u70B9\u4EAE\uFF1A${award.newCollectionIds.map(collectionDisplayName).join("\u3001")}`);
  }
  if (award.newDecorations.length) bits.push(`\u65B0\u88C5\u4FEE / \u5916\u89C2\uFF1A${award.newDecorations.map((d) => d.name).join("\u3001")}`);
  else if (award.firstClear) bits.push("\u672C\u5C40\u6CA1\u6709\u65B0\u7684\u88C5\u4FEE\u6216\u5916\u89C2");
  if (bits.length) sheet.append(el("p", "hint", bits.join("  ")));
  if (award.canOfferDouble) {
    if (!app.doubleAdAttempted) {
      const ad = el("button", "secondary", "\u770B\u5E7F\u544A\uFF0C\u6240\u5F97\u5E78\u8FD0\u7CD6 \xD72");
      ad.setAttribute("data-role", "watch-double");
      ad.addEventListener("click", () => {
        app.tryWatchDouble();
        render();
      });
      sheet.append(ad);
    }
    sheet.append(el("p", "hint", "\u4EC5\u7B2C\u4E00\u6B21\u901A\u5173\u53EF\u52A0\u500D\uFF0C\u91CD\u6253\u4E0D\u51FA\u73B0\u3002\u7F51\u9875\u8BD5\u73A9\u5E7F\u544A\u662F\u5173\u95ED\u7684\u7A7A\u5B9E\u73B0\uFF0C\u4E0D\u770B\u4E5F\u80FD\u79BB\u5F00\u3002"));
  }
  const next = el("button", "primary", "\u4E0B\u4E00\u5173");
  next.addEventListener("click", () => {
    app.goNextFromSettlement();
    render();
  });
  const row = el("div", "actions row");
  const cat = el("button", "secondary", "\u56DE\u76EE\u5F55");
  cat.addEventListener("click", () => {
    app.goCatalogFromSettlement();
    render();
  });
  const shop = el("button", "secondary", "\u53BB\u5C0F\u5E97");
  shop.addEventListener("click", () => {
    app.goShopFromSettlement();
    render();
  });
  row.append(cat, shop);
  const actions = el("div", "actions");
  actions.append(next, row);
  sheet.append(actions, el("p", "hint", "\u4E0D\u770B\u5E7F\u544A\u4E5F\u53EF\u4EE5\u79BB\u5F00\u8FD9\u4E00\u9875"));
  if (app.notice) sheet.append(el("p", "hint", app.notice.text));
  overlay.append(sheet);
  return overlay;
}
function viewShop() {
  const root = el("section", "screen shop");
  const top = el("div", "top-bar");
  const back = el("button", "ghost", "\u3008 \u76EE\u5F55");
  back.addEventListener("click", () => {
    app.closeShop();
    render();
  });
  const mid = el("div", "title");
  mid.append(el("h2", "", "\u5C0F\u5E97"), el("p", "", decoSubtitle()));
  top.append(back, mid, ticketChip());
  const scene = el("div", "shop-scene");
  const hero = img(TEXTURE.ui.storefront, "\u5C0F\u5E97");
  hero.className = "hero";
  scene.append(hero);
  const installed = app.save.decorations.installedIds;
  if (installed.includes("DEC-003")) {
    const lamp = img(TEXTURE.ui.lamp, "\u6696\u5149\u6302\u706F");
    lamp.className = "deco-lamp";
    scene.append(lamp);
  }
  if (!installed.length) {
    scene.append(el("div", "empty-note", "\u5E97\u91CC\u8FD8\u7A7A\u7740\uFF0C\u8D27\u67B6\u4E5F\u8FD8\u6CA1\u652F\u4E0A\u3002\u8FC7\u5173\u540E\u4F1A\u6162\u6162\u6536\u62FE\u50CF\u6837\u3002"));
  } else {
    const notes = [];
    if (installed.includes("DEC-001")) notes.push("\u5DF2\u652F\u8D77\u57FA\u7840\u8D27\u67B6");
    if (installed.includes("DEC-002")) notes.push("\u53F0\u9762\u5E03\u5DF2\u94FA\u4E0A");
    if (installed.includes("DEC-003")) notes.push("\u6696\u5149\u6302\u706F\u5DF2\u4EAE");
    if (installed.includes("DEC-004")) notes.push("\u95E8\u53E3\u6709\u95E8\u5E18\u4E0E\u62DB\u724C");
    scene.append(el("div", "empty-note", notes.join(" \xB7 ")));
  }
  const cap = shelfCapacity(installed);
  const display = el("div", "display");
  display.append(el("h3", "", `\u9648\u5217\u8D27\u67B6 \xB7 \u6309\u7F50\u79CD \xB7 \u5BB9\u91CF ${cap}`));
  display.append(el("p", "hint", cap === 0 ? "\u8FD8\u6CA1\u6709\u8D27\u67B6\uFF0C\u5DF2\u5165\u5178\u7684\u7F50\u53EA\u5728\u56FE\u9274\u91CC\u3002" : "\u5DF2\u5165\u5178\u7684\u7F50\u6446\u5728\u8FD9\u91CC\uFF0C\u4E0D\u80FD\u62FF\u56DE\u5173\u5361\u3002"));
  const row = el("div", "display-row");
  const shown = displayJars(cap);
  for (let i = 0; i < Math.max(cap, 4); i++) {
    if (cap === 0) break;
    const slot = el("div", "slot");
    const item = shown[i];
    if (item) {
      const entry = COLLECTION_DEFINED.find((e) => e.id === item);
      slot.append(img(TEXTURE.jar(entry.jarColor, "packed"), entry.name), document.createTextNode(entry.name));
    } else slot.append(document.createTextNode("\u7A7A\u4F4D"));
    row.append(slot);
  }
  if (cap > 0) display.append(row);
  const tabs = el("div", "tabs");
  for (const [id, label] of [
    ["book", "\u56FE\u9274"],
    ["skins", "\u6362\u80A4"],
    ["slot", "\u8001\u864E\u673A"]
  ]) {
    const btn = el("button", "shop-tab" + (app.shopTab === id ? " on" : ""), label);
    btn.addEventListener("click", () => {
      app.openShop(id);
      render();
    });
    tabs.append(btn);
  }
  const body = el("div", "shop-body");
  if (app.shopTab === "book") body.append(viewBook());
  else if (app.shopTab === "skins") body.append(viewSkins());
  else if (app.shopTab === "slot") body.append(viewSlot());
  else body.append(el("p", "hint", "\u6CA1\u6709\u91D1\u5E01\uFF0C\u4E5F\u4E0D\u80FD\u4E70\u88C5\u4FEE\u3002\u8FC7\u5173\u8FBE\u5230\u95E8\u69DB\u540E\u4F1A\u81EA\u52A8\u5B89\u88C5\u73AF\u5883\u88C5\u4FEE\u3002"));
  root.append(top, scene, display, tabs, body);
  if (app.notice) root.append(el("p", "fineprint", app.notice.text));
  return root;
}
function decoSubtitle() {
  const names = {
    "DEC-001": "\u57FA\u7840\u8D27\u67B6",
    "DEC-002": "\u53F0\u9762\u5E03",
    "DEC-003": "\u6696\u5149\u6302\u706F",
    "DEC-004": "\u95E8\u5E18\u4E0E\u62DB\u724C"
  };
  const have = app.save.decorations.installedIds.map((id) => names[id] ?? id);
  return have.length ? have.join(" \xB7 ") : "\u8FD8\u6CA1\u6709\u88C5\u4FEE";
}
function displayJars(cap) {
  if (cap <= 0) return [];
  const col = app.save.collection;
  if (!col) return [];
  const dated = col.unlockedIds.map((id) => ({ id, at: col.lastCountedAt?.[id] ?? "" }));
  dated.sort((a, b) => a.at < b.at ? 1 : a.at > b.at ? -1 : 0);
  return dated.slice(0, cap).map((d) => d.id);
}
function viewBook() {
  const wrap = el("div");
  const col = app.save.collection ?? { unlockedIds: [], counts: {}, seenIds: [], lastCountedAt: {} };
  const owned = col.unlockedIds.filter((id) => COLLECTION_DEFINED.some((e) => e.id === id)).length;
  wrap.append(el("h3", "", `\u56FE\u9274 ${owned}/${COLLECTION_DEFINED.length} \xB7 ${displayPercent(owned, COLLECTION_DEFINED.length)}%`));
  wrap.append(el("p", "hint", "\u5B8C\u6210\u5EA6\u53EA\u5C55\u793A\uFF0C\u4E0D\u4F1A\u7528\u6765\u53D1\u653E\u88C5\u4FEE\u6216\u5E78\u8FD0\u7CD6\u3002"));
  for (const entry of COLLECTION_DEFINED) {
    const item = el("div", "list-item");
    const left = el("div");
    const lit = col.unlockedIds.includes(entry.id);
    left.append(el("strong", "", lit ? entry.name : "\uFF1F\uFF1F\uFF1F"), el("div", "hint", lit ? `${entry.id} \xB7 ${col.counts[entry.id] ?? 0} \u6B21` : "\u5C1A\u672A\u70B9\u4EAE"));
    item.append(left);
    wrap.append(item);
  }
  return wrap;
}
function viewSkins() {
  const wrap = el("div");
  wrap.append(el("p", "hint", "\u53EA\u6362\u76AE\uFF0C\u4E0D\u6539\u53D8\u600E\u4E48\u8FC7\u5173\u3002\u5BF9\u5C40\u4E2D\u9014\u4E0D\u80FD\u6362\u3002"));
  const eq = app.save.cosmetics.equipped;
  const unlocked = app.save.cosmetics.unlockedIds;
  const slots = [
    { slot: "workbench", ids: ["WB-0", "WB-1"], title: "\u5DE5\u4F5C\u53F0" },
    { slot: "jar", ids: ["JAR-0", "JAR-1"], title: "\u7F50\u5B50" }
  ];
  const names = {
    "WB-0": "\u9ED8\u8BA4\u5DE5\u4F5C\u53F0",
    "WB-1": "\u5DE5\u4F5C\u53F0\u6574\u7406",
    "JAR-0": "\u9ED8\u8BA4\u7F50\u5B50",
    "JAR-1": "\u7F50\u5B50\u9970\u9762\u4E00"
  };
  for (const group of slots) {
    wrap.append(el("h3", "", group.title));
    for (const id of group.ids) {
      const item = el("div", "list-item");
      const have = unlocked.includes(id);
      const on = eq[group.slot] === id;
      item.append(el("span", "", `${names[id] ?? id}${on ? "\uFF08\u7A7F\u7740\u4E2D\uFF09" : have ? "" : "\uFF08\u672A\u89E3\u9501\uFF09"}`));
      if (have && !on) {
        const btn = el("button", "ghost", "\u6362\u4E0A");
        btn.addEventListener("click", () => {
          app.equip(group.slot, id);
          render();
        });
        item.append(btn);
      }
      wrap.append(item);
    }
  }
  return wrap;
}
function viewSlot() {
  const wrap = el("div");
  wrap.append(el("h3", "", "\u8001\u864E\u673A"));
  wrap.append(el("p", "hint", `\u5956\u6C60\u5F85\u5B9A\uFF0C\u76EE\u524D\u53EF\u62BD\u9879 ${PRIZE_POOL.length} \u4E2A\u3002\u6C60\u672A\u5F00\u653E\u5219\u4E0D\u6263${LUCKY_CANDY_NAME}\u3002`));
  const btn = el("button", "primary", `\u62BD\u53D6\uFF08\u6D88\u8017 1 \u679A${LUCKY_CANDY_NAME}\uFF09`);
  btn.addEventListener("click", () => {
    app.drawSlot();
    render();
  });
  wrap.append(btn);
  if (app.notice && app.shopTab === "slot") wrap.append(el("p", "warn", app.notice.text));
  return wrap;
}
render();
