import { getPodcastsByPodcastName } from "../repositories/podcast-repository";
import { PodcastTransferModel } from "../models/podcast-transfer-model";
import { StatusCode } from "../utils/status-code";

export const filterEpisodesService = async (
    podcastName? : string
) : Promise<PodcastTransferModel> => {
    let response : PodcastTransferModel = {
        statusCode : 0,
        body : []
    };

    if (!podcastName) {
        response = {
            statusCode : StatusCode.BadRequest,
            body: "Error: Bad Request - Podcast Name was not informed"
        }
        return response;
    }

    const queryString = podcastName.split("?p=")[1]
    const data = await getPodcastsByPodcastName(queryString);
    
    response = {
        statusCode: data.length !== 0? StatusCode.OK : StatusCode.NoContent,
        body : data
    };

    return response;
};