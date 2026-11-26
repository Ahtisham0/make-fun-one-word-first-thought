// One Word, First Thought — the first word that comes to mind.
// tsundoku: the quiet pile of books bought and not yet read,
// a small tower of good intentions on the bedside table.
import { mkdirSync, writeFileSync } from "node:fs";

mkdirSync("/output", { recursive: true });

writeFileSync("/output/entry.txt", "tsundoku");
console.log("tsundoku");
