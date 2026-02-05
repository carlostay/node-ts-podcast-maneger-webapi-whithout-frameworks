import * as http from "http";
import { DateTime } from "luxon";
import { app } from "./app.js";

const server = http.createServer(app);

const port = process.env.PORT;

server.listen(port, () => {
    console.log(`servidor iniciado na porta ${port} às ${DateTime.now().toFormat("HH:mm:ss")}`);
});