export type SilhouetteType = "male" | "female" | "neutral";

export interface ReleaseRoomSession {
  silhouette: SilhouetteType;
  name: string;
}

export interface FloatingWord {
  id: string;
  text: string;
  x: number;
  y: number;
}

export interface FrustrationNote {
  id: string;
  text: string;
  x: number;
  y: number;
  rotation: number;
}

export interface StressBubble {
  id: string;
  x: number;
  y: number;
  size: number;
}

export interface TapRipple {
  id: string;
  x: number;
  y: number;
}
