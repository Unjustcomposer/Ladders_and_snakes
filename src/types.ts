export interface Player {
  id: number;
  name: string;
  color: string;
  position: number;
}

export interface SpecialTile {
  start: number;
  end: number;
  type: 'snake' | 'ladder';
}
