import express, { json } from 'express';
import cors from 'cors';

const server = express();
server.use(cors());
server.use(json());

const serverUsers = [];


server.post('/sign-up', (req, res) => {
    const {username, avatar} = req.body;
    
    if(!username || !avatar) {
        res.status(400).send("Todos os campos são obrigatórios!");
    }

    serverUsers.push({
        ...req.body,
        id: serverUsers.length + 1 
    });

    res.send('OK');
})

server.get('/sign-up', (req, res) => {
    res.send(serverUsers);
})

server.listen(5000, () => console.log('Listen on localhost:5000'));