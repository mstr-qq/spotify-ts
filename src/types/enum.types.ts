export const AudioQuality = {
  LOW: "96",
  MEDIUM: "160",
  HIGH: "320",
  LOSSLES: "FLAC",
} as const;

export type AudioQuality = (typeof AudioQuality)[keyof typeof AudioQuality];
