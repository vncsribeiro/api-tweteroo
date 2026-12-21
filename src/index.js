import express, { json } from 'express';
import cors from 'cors';

const server = express();
server.use(cors());
server.use(json());

server.post('/sign-up', (req, res) => {
    const {username, avatar} = req.body;
    
})


server.listen(5000, () => console.log('Listen on localhost:5000'));