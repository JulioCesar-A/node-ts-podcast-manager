import { IncomingMessage, ServerResponse } from "node:http";
import { ContentType } from "../utils/content-type";
import { PodcastTransferModel } from "../models/podcast-transfer-model";
import { listEpisodesService } from "../services/list-episodes-service";
import { deletePodcastService } from "../services/delete-podcast-service";
import { insertPodcastService } from "../services/insert-podcast-service";
import { patchEpisodesService } from "../services/patch-episodes-service";
import { filterEpisodesService } from "../services/filter-episodes-service";

// 1- Importando as classes de Request e Response
// 2- Importando os modelos e serviços necessários

const defaultHeaders = { 
    "Content-Type" : ContentType.JSON,
    "X-Powered-By" : "Node.js"
};
// Objeto contendo os cabeçalhos padrão para as respostas

export const getPodcasts = async (
    req : IncomingMessage,
    res : ServerResponse
) => {
    const content = await listEpisodesService();

    res.writeHead(content.statusCode, defaultHeaders);
    res.write(JSON.stringify(content.body));

    res.end();
};

export const getFilterEpisodes = async (
  req: IncomingMessage,
  res: ServerResponse
) => {

  // Chama a função usando a url da requisição como parâmetro
  const content: PodcastTransferModel = await filterEpisodesService(req.url);

  res.writeHead(content.statusCode, defaultHeaders);
  res.write(JSON.stringify(content.body));

  res.end();
};

export const deletePodcastEpisode = async (
    req: IncomingMessage,
    res: ServerResponse
) => {
    // adicionar evento que leia entrada de dados no corpo da requisição
    let body = '';
    req.on('data', (chunk) => {
        body += chunk;
    });

    req.on('end', async () => {
        const content: PodcastTransferModel = await deletePodcastService(JSON.parse(body));

    res.writeHead(content.statusCode, defaultHeaders);
    res.write(JSON.stringify(content.body));

    res.end();
    });
};

export const insertPodcastEpisode = async (
    req: IncomingMessage,
    res: ServerResponse
) => {
    // adicionar ouvinte 'data' e envolver o restante no ouvinte 'end'
    let body = '';
    req.on('data', (chunk) => {
        // Processar os dados recebidos
        console.log("Received data chunk:", chunk.toString());
        body += chunk;
    });

    req.on('end', async () => {
        const content: PodcastTransferModel = await insertPodcastService(JSON.parse(body));

        res.writeHead(content.statusCode, defaultHeaders);
        res.write(JSON.stringify(content.body));

        res.end();
    });
};

export const patchPodcastEpisode = async (
    req: IncomingMessage,
    res: ServerResponse
) => {
    // adicionar evento que leia entrada de dados no corpo da requisição
    let body = '';
    req.on('data', (chunk) => {
        body += chunk;
    });

    req.on('end', async () => {
        const content: PodcastTransferModel = await patchEpisodesService(JSON.parse(body));

        res.writeHead(content.statusCode, defaultHeaders);
        res.write(JSON.stringify(content.body));

        res.end();
    });
};