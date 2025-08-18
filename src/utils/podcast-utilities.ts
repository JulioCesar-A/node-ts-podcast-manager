import * as utils from 'node:util';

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
    const videoIdFormatted : string = link.split("?v=")[1];

    return videoIdFormatted;
}

export const getCover = async (videoId : string) : Promise<string> => {
    const coverBase : string = "https://i.ytimg.com/vi/%s/maxresdefault.jpg";

    const coverFormat = utils.format(coverBase, videoId);

    return coverFormat;
}