import { writeFileSync } from "node:fs";
import { join } from "node:path";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const excuse = "I’m late because my Roomba blocked the door until I signed its overtime sheet.";
if (excuse.includes("\n") || excuse.length > 200) throw new Error("excuse must fit one line and gate");
writeFileSync(join(outputDir, "entry.txt"), excuse, "utf8");
