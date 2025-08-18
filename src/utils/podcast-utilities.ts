import * as utils from 'node:util';

// Objetivos: 
// 2 - Criar função que retire o videoId do link informado no objeto PodcastModel
// 3 - Criar função que pegue o videoId retirado e o coloque no link de cover 

export const formatLink = async (link : string) : Promise<string> => {
    const baseUrlPath = "https://www.youtube.com/watch?v=";
    let linkFormatted : string = '';
    
    console.log("Link entry:", link);

    // Esse if lida com links de domínios alternativos do youtube (Ex: https://youtu.be/)
    if (!link.startsWith(baseUrlPath)){
        console.log("Formatting YouTube share link...");
        let linkProcess = link.split("e/")[1];
        linkProcess = linkProcess.split("?")[0];
        linkFormatted = utils.format(baseUrlPath+"%s", linkProcess);
        console.log("Formatting process finished");
        console.log("Formatted link:", linkFormatted);
        
        return linkFormatted;
    }

    if (link.search("&") !== -1) {
        console.log("Cleansing link's query parameters...");
        linkFormatted = link.split("&")[0];
        console.log("Formatted link:", linkFormatted);
        return linkFormatted
    }

    linkFormatted = link;
    console.log("Formatted link:", linkFormatted);
    return linkFormatted;
}

export const getVideoId = async (link: string) : Promise<string> => {
    let linkFormatted = await formatLink(link);
    const videoIdFormatted : string = linkFormatted.split("?v=")[1];

    return videoIdFormatted;
}