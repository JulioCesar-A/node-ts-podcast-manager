import * as fs from 'node:fs/promises';
import * as path from 'node:path';
import { METHODS } from 'node:http';
import { PodcastModelResponse, PodcastModel } from '../models/podcast-model';

// Caminho para o banco de dados .json
const JSONPath : string = path.join(__dirname, 'podcasts.json');


console.log('Caminho para banco de dados JSON: ', JSONPath);

// Função para buscar o banco de dados
async function getDatabase () : Promise<PodcastModelResponse[]> {
    let dataAsArray : PodcastModelResponse[] = [];
    try {
        console.log("Getting podcast database...")
        const data : string = await fs.readFile(JSONPath, 'utf8');
        if (data) {
            console.log("Database found! Getting data...");
            dataAsArray = JSON.parse(data);
        } else {
            console.log("Data not found! Returning empty database...")
        }
    } catch (error) {
        console.error('Error reading file: ', error);
        console.log("Returning empty database...")
    }
    return dataAsArray;
}

// Função para inserir podcasts
export const insertPodcastViaWriting = async (
    podcast : PodcastModel,
    videoId : string,
    cover : string
) : Promise<PodcastModelResponse> => {
    let podcastDB : PodcastModelResponse[] = await getAllPodcasts();
    const newPodcast : PodcastModelResponse = {
        videoId: videoId,
        cover: cover,
        podcastName: podcast.podcastName,
        episode: podcast.episode,
        link: podcast.link,
        categories: podcast.categories,
        stoppedAt: podcast.stoppedAt
    }

    podcastDB.push(newPodcast);

    try {
        // Sobrescreve o arquivo podcasts.json
        await fs.writeFile(JSONPath, JSON.stringify(podcastDB, null, 2), 'utf8');
        console.log('Successful File Overwriting: POST');        
    } catch (error) {
        console.error('Error overwriting file:' , error);
    }
    return podcastDB[podcastDB.length-1];
};

export const getAllPodcasts = async () : Promise<PodcastModelResponse[]> => {
    return await getDatabase();
};

export const getPodcastsByPodcastName = async (
    podcastName : string
) : Promise<PodcastModelResponse[] | string> => {
    let podcastDB = await getAllPodcasts();

    console.log(`Searching for podcast: ${podcastName}`);
    const foundPodcast : PodcastModelResponse[] = podcastDB.filter((podcast : PodcastModelResponse) => podcast.podcastName === podcastName);

    if (foundPodcast.length === 0) {
        return "Error: Podcasts not found";
    }

    console.log(`Returning ${foundPodcast.length} entries...`);
    return foundPodcast;
}

export const deletePodcastByVideoId = async (
    videoId : string
) : Promise<string> => {
    let podcastDB = await getAllPodcasts();

    // Encontra o índice do podcast pelo identificador do vídeo (videoId)
    const indexToDelete : number = podcastDB.findIndex((value : PodcastModelResponse) => value.videoId === videoId);

    if (indexToDelete == -1) {
        return "Error: Podcast not found";
    }

    // Deleta o podcast pelo índice
    podcastDB.splice(indexToDelete, 1);

    try {
        // Sobrescreve o arquivo podcasts.json
        await fs.writeFile(JSONPath, JSON.stringify(podcastDB, null, 2), 'utf8');
        console.log('Successful File Overwriting: DELETE');        
    } catch (error) {
        console.error('Error overwriting file:' , error);
        return String(error);
    }
    
    return "Podcast has been successfully deleted";
} 

export const patchStoppedAtByVideoId = async (
    videoId : string,
    stoppedAt : string
) : Promise<PodcastModelResponse | string> => {
    let podcastDB = await getAllPodcasts();

    
    console.log("Searching for podcast videoId:", videoId);
    
    const indexToPatch = podcastDB.findIndex((podcast : PodcastModelResponse) => podcast.videoId == videoId);

    if (indexToPatch === -1) {
        return "Error: Podcast not found";
    };

    console.log("Podcast found successfully!");

    podcastDB[indexToPatch].stoppedAt = stoppedAt;

    try {
        
        await fs.writeFile(JSONPath, JSON.stringify(podcastDB, null, 2), 'utf8');
        console.log('Successful File Overwriting: PATCH');
    } catch (error) {
        console.error('Error overwriting file:' , error);        
    }

    return podcastDB[indexToPatch];
};