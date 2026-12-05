import { createInterface } from "node:readline/promises";
import { Fighter, enemyAI } from "./battle.js";
import type { Action } from "./types.js";

const hero = new Fighter({ name: "勇者", hp: 60, maxHp: 60, attack: 12, defense: 3 });
const slime = new Fighter({ name: "史莱姆王", hp: 70, maxHp: 70, attack: 10, defense: 2 });

const rl = createInterface({ input: process.stdin, output: process.stdout });

function parse(input: string): Action | null {
  switch (input.trim()) {
    case "1": return { kind: "attack" };
    case "2": return { kind: "defend" };
    case "3": return { kind: "heal", amount: 12 };
    default: return null;
  }
}

async function main() {
  let round = 1;
  while (hero.alive && slime.alive) {
    console.log(`\n--- 第 ${round++} 回合 --- ${hero.stats.name} HP ${hero.stats.hp}/${hero.stats.maxHp} | ${slime.stats.name} HP ${slime.stats.hp}/${slime.stats.maxHp}`);
    let action: Action | null = null;
    while (!action) action = parse(await rl.question("选择行动 1.攻击 2.防御 3.治疗: "));
    console.log(hero.act(action, slime));
    if (!slime.alive) break;
    console.log(slime.act(enemyAI(slime), hero));
  }
  console.log(hero.alive ? "\n你赢了!" : "\n你败了……");
  rl.close();
}

main();
