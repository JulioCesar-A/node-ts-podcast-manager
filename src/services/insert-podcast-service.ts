import { insertPodcastViaWriting } from "../repositories/podcast-repository";
import { PodcastTransferModel } from "../models/podcast-transfer-model";
import { StatusCode } from "../utils/status-code";
import { PodcastModel } from "../models/podcast-model";
import { getCover, getVideoIdFromLink } from "../utils/podcast-utilities";

export const insertPodcastService = async (
    podcast? : PodcastModel
) : Promise<PodcastTransferModel> => {
    let response : PodcastTransferModel = {
        statusCode : 0,
        body : []
    };

    if (!podcast) {
        response = {
            statusCode : StatusCode.BadRequest,
            body: "Error: Bad Request - Podcast data was not informed"
        }
        return response;
    };

    const videoId = await getVideoIdFromLink(podcast.link);
    const cover = await getCover(videoId);

    const data = await insertPodcastViaWriting(podcast, videoId, cover);

    response = {
        statusCode : StatusCode.Created,
        body : data
    };

    return response;    
}