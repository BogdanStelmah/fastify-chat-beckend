
import dotenv from "dotenv";
import {buildApp} from "./app.ts";

dotenv.config();

async function start() {
    const app = await buildApp();

    try {
        const PORT = process.env.PORT ? Number(process.env.PORT) : 3000;
        await app.listen({ port: PORT, host: "0.0.0.0" });
        app.log.info(`Server listening on http://0.0.0.0:${PORT}/api`);
    } catch (err) {
        app.log.error(err);
        process.exit(1);
    }
}

start();