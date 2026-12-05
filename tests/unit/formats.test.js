const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");
const load = require("./load-classic");

const app = load("domain/calendar.js", "domain/recurrence.js", "io/calendar-format.js", "io/backlog-format.js", "io/holidays-format.js", "io/config-format.js");
/** @param {string} name */
const golden = name => fs.readFileSync(path.join(__dirname, "../../data/parsing", name), "utf8");

/** @param {unknown} value */
function plain(value) {
  return JSON.parse(JSON.stringify(value));
}

test("a backlog entry keeps its sync ID; one used twice is reported", () => {
  const source = "# Backlog\n\n- [ ] Call the landlord {sync=ab12cd34}\n\n## Home\n- [ ] Again #Home {sync=ab12cd34}\n";
  const { backlog, warnings } = app.backlogFormat.parse(source);
  assert.deepEqual([backlog.ungrouped[0].sync, backlog.groups[0].entries[0].tag], ["ab12cd34", "Home"]);
  assert.deepEqual(plain(warnings).map((/** @type {any} */ warning) => [warning.lineNumber, warning.kind]), [[6, "duplicate-sync"]]);
  assert.equal(app.backlogFormat.serialize(backlog), source);
});

test("the backlog golden file round-trips and keeps groups in order", () => {
  const { backlog, warnings } = app.backlogFormat.parse(golden("Backlog.md"));
  assert.deepEqual(plain(warnings), []);
  assert.equal(app.backlogFormat.serialize(backlog), golden("Backlog.md"));
  assert.deepEqual(plain(backlog.groups.map((/** @type {any} */ group) => [group.name, group.entries.map((/** @type {any} */ entry) => entry.title)])), [
    ["Car", ["Change the tires"]],
    ["Work", ["Write the report"]]
  ]);
  assert.deepEqual(plain(backlog.ungrouped.map((/** @type {any} */ entry) => entry.title)), ["Cancel the phone contract", "Sort the photos"]);
  assert.deepEqual(plain(backlog.groups[0].entries[0]), {
    done: false, start: "", end: "", title: "Change the tires", tag: "Car", location: "Garage", note: ["- Call the garage first"], extra: []
  });
});

test("a former Inbox group is read as ungrouped entries, and unknown lines stay", () => {
  const { backlog, warnings } = app.backlogFormat.parse("# Backlog\n\n- [ ] Loose\n\n## Work\n- [ ] A #Work\nloose\n\n## Inbox\nkept\n- [ ] Captured\n");
  assert.deepEqual(plain(warnings).map((/** @type {any} */ warning) => warning.lineNumber), [7, 10]);
  assert.equal(app.backlogFormat.serialize(backlog), "# Backlog\nkept\n\n- [ ] Loose\n- [ ] Captured\n\n## Work\n- [ ] A #Work\nloose\n");
  // A file without groups needs none.
  assert.equal(app.backlogFormat.serialize(app.backlogFormat.parse("# Backlog\n").backlog), "# Backlog\n");
});

test("a backlog group without entries is dropped unless it keeps unknown lines", () => {
  const { backlog, warnings } = app.backlogFormat.parse("# Backlog\n\n## Empty\n\n## Home\n- [ ] A #Home\n\n## Notes\nloose\n");
  assert.deepEqual(plain(backlog.groups.map((/** @type {any} */ group) => group.name)), ["Home", "Notes"]);
  assert.deepEqual(plain(warnings).map((/** @type {any} */ warning) => warning.lineNumber), [9]);
  assert.equal(app.backlogFormat.serialize(backlog), "# Backlog\n\n## Home\n- [ ] A #Home\n\n## Notes\nloose\n");
});

test("entries before the first backlog group are ungrouped and are written back there", () => {
  const source = "# Backlog\n\n- [ ] Loose A\n- [x] Loose B\n  - Note\n\n## Home\n- [ ] At home #Home\n- [ ] 09:30 - 10:00 Call the plumber #Home\n";
  const { backlog, warnings } = app.backlogFormat.parse(source);
  assert.deepEqual(plain(warnings), []);
  assert.deepEqual(plain(backlog.ungrouped.map((/** @type {any} */ entry) => [entry.title, entry.done, entry.note])), [["Loose A", false, []], ["Loose B", true, ["- Note"]]]);
  assert.deepEqual(plain(backlog.groups.map((/** @type {any} */ group) => group.name)), ["Home"]);
  // The backlog has no times: a time at the start of a line stays part of the title, and the line is written as it was.
  assert.deepEqual(plain([backlog.groups[0].entries[1].title, backlog.groups[0].entries[1].start]), ["09:30 - 10:00 Call the plumber", ""]);
  assert.equal(app.backlogFormat.serialize(backlog), source);
});

test("holidays and school vacations are read from their golden file", () => {
  const { holidays, warnings } = app.holidaysFormat.parse(golden("Holidays.md"));
  assert.deepEqual(plain(warnings), []);
  assert.deepEqual(plain(holidays), {
    holidays: [{ date: "2026-12-25", name: "Christmas Day" }, { date: "2026-12-26", name: "Boxing Day" }],
    vacations: [{ start: "2026-12-23", end: "2027-01-06", name: "Christmas vacation" }]
  });
});

test("tags with color and icon are read from the configuration", () => {
  const { config, warnings } = app.configFormat.parse(golden("Config.md"));
  assert.deepEqual(plain(warnings), []);
  assert.deepEqual(plain(config.tags), [
    { name: "Private", color: "#458588", icon: "home" },
    { name: "Work", color: "#d79921", icon: "briefcase" },
    { name: "Car", color: "#689d6a", icon: "car" }
  ]);
  assert.equal(app.configFormat.hue("#458588"), 183);
  assert.equal(app.configFormat.hue("#ff0000"), 0);
  assert.equal(app.configFormat.hue("#0000ff"), 240);
});
