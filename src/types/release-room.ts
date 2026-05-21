export type SilhouetteType = "male" | "female" | "neutral";

export type EmotionalMood = "sad" | "frustrated" | "angry" | "numb";

export interface ReleaseRoomSession {
  silhouette: SilhouetteType;
  name: string;
  mood: EmotionalMood;
}

export interface FloatingWord {
  id: string;
  text: string;
  x: number;
  y: number;
  hardThrow?: boolean;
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
  strong?: boolean;
}

export interface ScribbleStroke {
  id: string;
  points: string;
}
