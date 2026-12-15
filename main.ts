import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const recipe = `Belle in a Teacup: original inspired-by La Vie Est Belle recipe (public notes only, not the proprietary formula): 25.00g batch, 20% concentration.
Tare a dark glass bottle on a kitchen scale (zero it), then weigh oils in, base first: praline 1.20g, vanilla 0.90g, tonka bean 0.50g, patchouli 0.40g (base 3.00g); heart: iris 0.60g, jasmine 0.35g, orange blossom 0.30g (heart 1.25g); top notes last: blackcurrant 0.40g, pear 0.35g (top 0.75g). Concentrate: 3.00+1.25+0.75=5.00g. Add perfumer's alcohol 20.00g (5.00+20.00=25.00g), cap, swirl until clear. Macerate 14 days cool and dark, shaking daily the first week, then every few days; rest 24h, filter only if cloudy. Patch-test on inner elbow and wait 24h before wearing; stop if irritation occurs.`;

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), recipe, "utf8");
