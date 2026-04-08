export type ID = string;
export type ImageUrl = string;

// type Duration = number;
// type IsPublished = boolean;
// type artist = string | null;
// type album = undefined | string;

export type TStatus = "idle" | "loading" | "succeeded" | "failed";

type TBase = {
  id: ID;
  createdAt: string;
  updatedAt: string;
};

export type TArtist = {
  name: string;
  image: ImageUrl;
  isVerified: boolean;
} & TBase;

export interface IBase {
  id: ID;
  createdAt: string;
  updatedAt: string;
}

export interface IArtist extends IBase {
  name: string;
  image: ImageUrl;
  isVerified: boolean;
}

export interface ITrack extends IBase {
  artist: IArtist;
  title: string;
  duration: number;
  isPublishied: boolean;
  audioUrl: string;
}
