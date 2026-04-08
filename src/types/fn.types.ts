import type { ITrack } from "./music.types";

type TPlayFunction = (track: string) => void;
type TVolumeFunction = (level: number) => void;

const play = (track) => {
  console.log(`Playing track: ${track}`);
};

function setVolume(level: number): void {
  if (level < 0 || level > 100) {
    throw new Error("volume level must be between 0 and 100!!");
  }
  console.log(`setting volume to: ${level}`);
}

function addToQueue(
  track: ITrack,
  position: 1,
  isPlayNext: boolean = false,
): void {
  console.log(
    `Adding track: ${track.title} to position: ${position} in the queue`,
  );
}
