"use strict";
const assert = require("assert");
const { join } = require("path");
const fs = require("fs");
const { promisify } = require("util");
const timeout = promisify(setTimeout);
const project = join(__dirname, "project");
try {
  fs.rmdirSync(project, { recursive: true });
} catch (err) {
  console.error(err);
}
fs.mkdirSync(project);

let answer = "";

async function writer() {
  const { open, chmod, mkdir } = fs.promises;
  const pre = join(project, Math.random().toString(36).slice(2));
  const handle = await open(pre, "w");
  await handle.close();
  await timeout(500);
  exercise(project);
  const file = join(project, Math.random().toString(36).slice(2));
  const dir = join(project, Math.random().toString(36).slice(2));
  const add = await open(file, "w");
  await add.close();
  await mkdir(dir);
  await chmod(pre, 0o444);
  await timeout(500);
  assert.strictEqual(
    answer,
    file,
    "answer should be the file (not folder) which was added"
  );
  console.log("passed!");
  process.exit();
}

writer().catch((err) => {
  console.error(err);
  process.exit(1);
});

// TODO - only set the answer variable if the filepath
// is both newly created AND does not point to a directory
function exercise(project) {
  // Merke dir den aktuellen Zustand
  const files = new Set(fs.readdirSync(project));

  fs.watch(project, (evt, filename) => {
    try {
      // Nur reagieren, wenn es um Erstellen/Löschen geht und filename vorhanden ist
      if (evt !== "rename" || !filename) return;

      const filepath = join(project, filename);

      // Wenn der Pfad (noch) nicht existiert (z. B. Delete), abbrechen
      let stat;
      try {
        stat = fs.statSync(filepath);
      } catch {
        return;
      }

      const isNew = !files.has(filename);

      // Neu dazugekommene Pfade in unser Set aufnehmen
      if (isNew) {
        files.add(filename);

        // Nur setzen, wenn es KEIN Verzeichnis ist (also eine Datei)
        if (!stat.isDirectory()) {
          answer = filepath;
        }
      }
    } catch (err) {
      // still no-op
    }
  });
}
