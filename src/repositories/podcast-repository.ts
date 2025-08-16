import * as fs from 'node:fs/promises';
import * as path from 'node:path';
import { PodcastModelResponse, PodcastModel } from '../models/podcast-model';

// Caminho para o banco de dados .json
const JSONPath : string = path.join(__dirname, 'podcasts.json');


console.log('Caminho para banco de dados JSON: ', JSONPath);

// Função para buscar o banco de dados
async function getDatabase () : Promise<PodcastModelResponse[]> {
    let dataAsArray : PodcastModelResponse[] = [];
    try {
        const data : string = await fs.readFile(JSONPath, 'utf8');
        dataAsArray = JSON.parse(data);
    } catch (error) {
        console.error('Error reading file: ', error);
    }
    return dataAsArray;
}

// Função para inserir podcasts
export const insertPodcastViaWriting = async (
    podcast : PodcastModel,
    videoId : string,
    cover : string
) : Promise<PodcastModelResponse> => {
    let podcastDB : PodcastModelResponse[] = await getDatabase();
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
        console.log('Successful File Overwriting');        
    } catch (error) {
        console.error('Error overwriting file:' , error);
    }
    return podcastDB[podcastDB.length-1];
};

export const getAllPodcasts = async () : Promise<PodcastModelResponse[]> => {
    return await getDatabase();
};