import {fileURLToPath} from "node:url";
import path from "node:path";

export function getDirname(importMetaUrl: string) {
    const filename = fileURLToPath(importMetaUrl);
    const dirname = path.dirname(filename);

    return dirname;
}