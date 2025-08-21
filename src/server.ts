import * as http from 'node:http';
import { Routes, queryParams } from './routes/routes';
import { getPodcasts, getFilterEpisodes, insertPodcastEpisode, deletePodcastEpisode, patchPodcastEpisode } from './controllers/podcast-controller';
import { httpMethods } from './utils/http-methods';

const port = process.env.PORT;

// Cria o servidor
const server = http.createServer(async (request : http.IncomingMessage, response : http.ServerResponse) => {


    const myUrl = new URL(`http://localhost:${port}${request.url}`);
    const params = new URLSearchParams(myUrl.searchParams);
    console.log(myUrl.pathname);
    
    // Fazer verificações de acordo com o tipo de método e pela url
    if (request.method === httpMethods.GET && myUrl.pathname === Routes.PodcastV1) {
        if (params.size !== 0 && params.get(queryParams.podcastName) !== ''){
            await getFilterEpisodes(request, response, params);            
        } else {
            await getPodcasts(request, response);
        }
    }

    if (request.method === httpMethods.POST && myUrl.pathname === Routes.PodcastV1) {
        await insertPodcastEpisode(request, response);
    }

    if (request.method === httpMethods.PATCH && myUrl.pathname === Routes.PodcastV1+"/:videoId") {
        await patchPodcastEpisode(request, response);
    }

    if (request.method === httpMethods.DELETE && myUrl.pathname === Routes.PodcastV1+"/:videoId") {
        await deletePodcastEpisode(request, response);
    }
});

// Coloca o servidor para executar ouvindo uma porta, procurando uma conexão nela
server.listen(port, () => {
    console.log(`Server running on port: ${port}`);
});