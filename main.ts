import { mkdirSync, writeFileSync } from "node:fs";

// One line, one whole story: a keeper, a forty-year wait, and the night
// the light finally finds the face it was always lit for.
const line =
  "Every night for forty years, Mara lit the lighthouse for ships that never came, until tonight, when the beam found her own son's face at the window — and she finally knew whom she had been lighting it for all along.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
