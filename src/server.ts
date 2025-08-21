import * as http from 'node:http';
import { Routes, queryParams } from './routes/routes';
import { getPodcasts, getFilterEpisodes, insertPodcastEpisode, deletePodcastEpisode, patchPodcastEpisode } from './controllers/podcast-controller';
import { httpMethods } from './utils/http-methods';

const port = process.env.PORT;

// Cria o servidor
const server = http.createServer();

// Coloca o servidor para executar ouvindo uma porta, procurando uma conexão nela
server.listen(port, () => {
    console.log(`Server running on port: ${port}`);
});