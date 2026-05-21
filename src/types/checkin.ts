export type CheckInWeight = 1 | 2 | 3 | 4 | 5;

export interface CheckInEntry {
  date: string;
  weight: CheckInWeight;
  createdAt: string;
}

export interface CheckInTrendPoint {
  date: string;
  label: string;
  weight?: CheckInWeight;
}
