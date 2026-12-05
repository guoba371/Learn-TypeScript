export interface Stats {
  name: string;
  hp: number;
  maxHp: number;
  attack: number;
  defense: number;
}

export type Action =
  | { kind: "attack" }
  | { kind: "defend" }
  | { kind: "heal"; amount: number };
