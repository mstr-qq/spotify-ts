import type { IBase, ID, ITrack, ImageUrl } from "./music.types";

export interface IPlayList extends IBase {
  name: string;
  description?: string;
  tracks: ITrack[];
  coverImage: ImageUrl;
  owner: {
    id: ID;
    displayName: string;
    isPremium: boolean;
  };
  isPublic: boolean;
  followers: number;
}
