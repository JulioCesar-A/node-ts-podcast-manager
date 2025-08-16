import * as fs from 'node:fs/promises';
import * as path from 'node:path';
import { PodcastModelResponse, PodcastModel } from '../models/podcast-model';

// Caminho para o banco de dados .json
const JSONPath : string = path.join(__dirname, 'podcasts.json');


console.log('Caminho para banco de dados JSON: ', JSONPath);

// Função para listar os dados do banco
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

