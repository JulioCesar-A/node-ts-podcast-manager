import { StatusCode } from "../utils/status-code";
import { PodcastTransferModel } from "../models/podcast-transfer-model";
import { patchStoppedAtByVideoId } from "../repositories/podcast-repository";
import { PodcastModelResponse } from "../models/podcast-model";

export const patchEpisodesService = async (
    videoId? : string,
    stoppedAt?: string
) : Promise<PodcastTransferModel> => {
    let response : PodcastTransferModel = {
        statusCode : 0,
        body : []
    };

    if (!videoId) {
        response = {
            statusCode : StatusCode.BadRequest,
            body : "Error: Bad Request - Video Id was not informed"
        }
        return response;
    }
    if (!stoppedAt) {
        console.log("stoppedAt timestamp was not informed!\n Using default value...");
        stoppedAt = "00:00";
    }

    const data : string | PodcastModelResponse = await patchStoppedAtByVideoId(videoId, stoppedAt);

    if (typeof data === 'string'){
        response = {
            statusCode : StatusCode.NotFound,
            body : data
        }
        return response;
    }


    response = {
        statusCode : StatusCode.OK,
        body : data
    }
    return response;
}