import fs from "fs";
import path from "node:path";
import type { PodcastModel } from "../models/podcast-model.js";
import { getDirname } from "../utils/paths.js";

// criando o __dirname para utilizar ele com ESModules
const __dirname = getDirname(import.meta.url);

const pathData = path.join(__dirname, "../repositories/podcasts.json");

export const repositoryPodcast = async (podcastName?: String): Promise<PodcastModel[]> => {
    const language = "utf-8";

    const rawData = fs.readFileSync(pathData, language);
    let jsonFile = JSON.parse(rawData);

    if (podcastName) {
        jsonFile = jsonFile.filter((podcast: PodcastModel) => podcast.podcastName === podcastName)
    }

    return jsonFile;
}