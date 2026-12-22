import express, { json } from 'express';
import cors from 'cors';

const server = express();
server.use(cors());
server.use(json());

const serverUsers = [];
const serverTweets = [];



server.post('/sign-up', (req, res) => {
    const { username, avatar } = req.body;

    if (!username || !avatar) {
        res.status(400).send("Todos os campos são obrigatórios!");
    }

    serverUsers.push({
        username,
        avatar
    });
   
    res.send('OK');
})


server.post('/tweets', (req, res) => {
    const { username, tweet } = req.body;

    serverTweets.push({
        username,
        tweet
    });

    res.send('OK');
});



server.get('/tweets', (req, res) => {
   const users = serverUsers.map((value) => {
        const tweetsOfUsers = serverTweets.find(element => element.username === value.username);
        return {
            ...value,
            tweet: tweetsOfUsers?.tweet
        } 
   })

   res.send(users)
    
})


server.listen(5000, () => console.log('Listen on localhost:5000'));