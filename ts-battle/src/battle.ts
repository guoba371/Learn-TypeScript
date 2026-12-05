import type { Action, Stats } from "./types.js";

export class Fighter {
  defending = false;
  constructor(public stats: Stats) {}

  get alive(): boolean {
    return this.stats.hp > 0;
  }

  takeDamage(raw: number): number {
    const reduced = Math.max(1, raw - this.stats.defense);
    const dmg = this.defending ? Math.ceil(reduced / 2) : reduced;
    this.stats.hp = Math.max(0, this.stats.hp - dmg);
    return dmg;
  }

  act(action: Action, target: Fighter): string {
    this.defending = false;
    const n = this.stats.name;
    switch (action.kind) {
      case "attack": {
        const roll = this.stats.attack + Math.floor(Math.random() * 5);
        return `${n} 攻击 ${target.stats.name},造成 ${target.takeDamage(roll)} 点伤害`;
      }
      case "defend":
        this.defending = true;
        return `${n} 进入防御姿态`;
      case "heal": {
        const before = this.stats.hp;
        this.stats.hp = Math.min(this.stats.maxHp, before + action.amount);
        return `${n} 回复了 ${this.stats.hp - before} 点生命`;
      }
    }
  }
}

export function enemyAI(self: Fighter): Action {
  if (self.stats.hp < self.stats.maxHp * 0.3 && Math.random() < 0.5) {
    return { kind: "heal", amount: 15 };
  }
  return Math.random() < 0.8 ? { kind: "attack" } : { kind: "defend" };
}
