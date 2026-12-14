// One Line to Your Boss You'd Never Send — make.fun one-liner entry.
// Final line: tournament winner (14 candidates, see DOSSIER.md) — renamed
// file + stolen credit, receipts folder as the punchline.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "You renamed my deck final_v7_REAL, presented slide 4 as your overnight breakthrough, so I keep my receipts in a folder called final_v7_REAL_receipts.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n");
