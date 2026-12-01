import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "One kilo, zero cheat-day guilt: the pizza built for lifters. Mix 200g Greek yogurt with 180g self-raising flour, knead, roll thin — that is your base. Top with 100g passata, 220g low-fat mozzarella, 180g shredded chicken breast, 100g lean turkey ham and 20g parmesan: exactly 1,000g, about 150g protein, roughly 37g per quarter. The crust blisters crisp, the cheese pulls in long strings, and every bite tastes like real pizza, not a compromise. Home oven at 220C, supermarket ingredients, ready in 35 minutes. Bake it tonight and hit your protein target without giving up pizza.";

const outputDir =
  process.env.MAKEFUN_OUTPUT_DIR ?? process.argv[2] ?? "/output";

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY, "utf-8");
