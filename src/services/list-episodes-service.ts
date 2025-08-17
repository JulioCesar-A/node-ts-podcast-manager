import { getAllPodcasts } from "../repositories/podcast-repository";
import { PodcastTransferModel } from "../models/podcast-transfer-model";
import { StatusCode } from "../utils/status-code";

export const listEpisodesService = async () : Promise<PodcastTransferModel> => {
    let response : PodcastTransferModel = {
        statusCode : 0,
        body : []
    };

    const data = await getAllPodcasts();

    response = {
        statusCode : data.length !== 0 ? StatusCode.OK : StatusCode.NoContent,
        body :data
    };

    return response;
}