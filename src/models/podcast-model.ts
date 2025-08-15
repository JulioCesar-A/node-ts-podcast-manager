import { Categories } from "../utils/categories";

export interface PodcastModel {
    podcastName : string,
    episode : string,
    link : string,
    stoppedAt? : string,
    categories : Categories[]
}

export interface PodcastModelResponse extends PodcastModel {
    videoId : string,
    cover : string,
}