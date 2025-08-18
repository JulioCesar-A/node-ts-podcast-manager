import { PodcastModel, PodcastModelResponse } from "./podcast-model";

export interface PodcastTransferModel {
    statusCode : number,
    body : PodcastModel[] | PodcastModelResponse[] | string | PodcastModel | PodcastModelResponse
}