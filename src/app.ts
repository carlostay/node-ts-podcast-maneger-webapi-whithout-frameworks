import * as http from "http";
import { getListEpisodes, getFilterEpisodes } from "./controllers/podcasts-controller.js"
import { Routes } from "./routes/routes.js";
import { HttpMethod } from "./utils/http-methods.js";

export const app = async (request: http.IncomingMessage, response: http.ServerResponse) => {
    const [baseUrl, queryString] = request.url?.split("?") || ["", ""];

    if (request.method === HttpMethod.GET && baseUrl === Routes.list) {
        await getListEpisodes(request, response);
    }

    if (request.method === HttpMethod.GET && baseUrl === Routes.filterPodcast) {
        await getFilterEpisodes(request, response);
    }
}