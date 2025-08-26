import * as http from 'node:http';
import { app } from './app';
const port = process.env.PORT;

// Cria o servidor
const server = http.createServer(app);

// Coloca o servidor para executar ouvindo uma porta, procurando uma conexão nela
server.listen(port, () => {
    console.log(`Server running on port: ${port}`);
});