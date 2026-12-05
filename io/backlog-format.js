import { markdown } from "@zang3th/md-libs/core";

window.MDCalendar = window.MDCalendar || /** @type {MDCalendarNamespace} */ ({});

// Parser and serializer for Backlog.md (see docs/DataFormat.md#backlog).
(function (app) {
  /** Former required group; files that still have it get its entries as ungrouped ones (docs/DataFormat.md#backlog). */
  const formerInbox = "Inbox";

  /**
   * @param {string} source
   * @returns {{backlog: MDCBacklog, warnings: MDCFormatWarning[]}}
   */
  function parse(source) {
    const { entry: format } = app.calendarFormat;
    const { lines, newline } = markdown.split(source);

    /** @type {MDCBacklog} */
    const backlog = { newline, head: [], ungrouped: [], groups: [] };
    /** @type {MDCFormatWarning[]} */
    const warnings = [];
    let hasHeader = false;
    /** @type {MDCBacklogGroup | null} */
    let group = null;
    /** @type {MDCEntry | null} */
    let entry = null;
    /** @type {string[]} */
    let extraTarget = backlog.head;
    /** Line index of each entry, for reports. @type {Map<object, number>} */
    const entryLines = new Map();

    lines.forEach((line, index) => {
      if (line.trim() === "") {
        if (entry) format.subLine(entry, line);
        return;
      }
      if (line === "# Backlog" && !hasHeader && !backlog.groups.length && !backlog.ungrouped.length) {
        hasHeader = true;
        return;
      }
      if (line.startsWith("## ")) {
        group = { name: line.slice(3).trim(), entries: [], extra: [] };
        backlog.groups.push(group);
        entry = null;
        extraTarget = group.extra;
        return;
      }
      const item = format.pattern.exec(line);
      // Entries before the first group are ungrouped.
      if (item && item[2].trim() && (group || hasHeader)) {
        // The backlog has no times: a time at the start of the line stays part of the title, so the line is kept as written.
        const text = format.text(item[2]);
        const title = text.start ? `${text.start}${text.end ? ` - ${text.end}` : ""} ${text.title}` : text.title;
        entry = { done: item[1] !== " ", ...text, start: "", end: "", title, location: "", note: [], extra: [] };
        (group ? group.entries : backlog.ungrouped).push(entry);
        entryLines.set(entry, index);
        extraTarget = entry.extra;
        return;
      }
      if (entry && format.subLine(entry, line)) return;
      warnings.push({ lineNumber: index + 1, kind: group ? "unknown-line" : "outside-day", text: line });
      extraTarget.push(line);
    });

    format.reportDuplicateSyncIds([...backlog.ungrouped, ...backlog.groups.flatMap(each => each.entries)], entryLines, warnings);
    warnings.sort((left, right) => left.lineNumber - right.lineNumber);
    if (!hasHeader) warnings.unshift({ lineNumber: 1, kind: "missing-header", text: lines[0] || "" });
    // The ungrouped entries replace the former Inbox group; its unknown lines stay after the file heading.
    const inbox = backlog.groups.findIndex(candidate => candidate.name === formerInbox);
    if (inbox >= 0) {
      const [former] = backlog.groups.splice(inbox, 1);
      backlog.ungrouped.push(...former.entries);
      backlog.head.push(...former.extra);
    }
    // A group lasts only while it holds entries or unknown lines (docs/DataFormat.md#backlog).
    backlog.groups.splice(0, Infinity, ...backlog.groups.filter(each => each.entries.length || each.extra.length));
    return { backlog, warnings };
  }

  /** @param {MDCBacklog} backlog */
  function serialize(backlog) {
    const lines = ["# Backlog", ...backlog.head];
    if (backlog.ungrouped.length) lines.push("");
    for (const entry of backlog.ungrouped) lines.push(...app.calendarFormat.entry.lines(entry));
    for (const group of backlog.groups) {
      lines.push("", `## ${group.name}`, ...group.extra);
      for (const entry of group.entries) lines.push(...app.calendarFormat.entry.lines(entry));
    }
    return lines.join(backlog.newline) + backlog.newline;
  }

  app.backlogFormat = { parse, serialize };
})(window.MDCalendar);
