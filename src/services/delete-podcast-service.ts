import { PodcastTransferModel } from "../models/podcast-transfer-model";
import { StatusCode } from "../utils/status-code";
import { deletePodcastByVideoId } from "../repositories/podcast-repository";

export const deletePodcastService = async (
    videoId? : string
) : Promise<PodcastTransferModel> => {
    let response : PodcastTransferModel = {
        statusCode : 0,
        body : []
    };

    if (!videoId) {
        response = {
            statusCode : StatusCode.BadRequest,
            body: "Error: Bad Request - Video ID was not informed"
        }
        return response;
    }

    const queryString = videoId.split("?p=")[1] || '';
    const data = await deletePodcastByVideoId(queryString);

    response = {
        statusCode : data.endsWith("not found") ? StatusCode.NotFound : StatusCode.NoContent,
        body : data 
    };

    return response;
}