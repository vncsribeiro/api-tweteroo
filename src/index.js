import express, { json } from 'express';
import cors from 'cors';

const server = express();
server.use(cors());
server.use(json());

const users = [];
const tweets = [];


function isSendCorrect(param1, param2) {
    if (!param1 || !param2) {
        return false;
    }
    return true;
}

function isValidPage(page) {
    if (isNaN(page) || page < 1) {
        return false;
    }
    return true;
}

server.post('/sign-up', (req, res) => {
    const { username, avatar } = req.body;

    if (!isSendCorrect(username, avatar)) {
        res.status(400).send('Todos os campos são obrigatórios!');
        return;
    }

    users.push({
        username,
        avatar
    });

    res.status(201).send('OK');
})


server.post('/tweets', (req, res) => {
    const { tweet } = req.body;
    const username = req.headers.user;

    if (!isSendCorrect(username, tweet)) {
        res.status(400).send('Todos os campos são obrigatórios!');
        return;
    }

    const { avatar } = users.find(user => user.username === username);

    tweets.push({ username, avatar, tweet });

    res.status(201).send('OK');
});



server.get('/tweets', (req, res) => {
    const pageLimit = 10;
    const page = parseInt(req.query.page) || 1;

    if (!isValidPage(page)) {
        res.status(400).send('Informe uma página válida!');
        return;
    }

    const startIndex = (page - 1) * pageLimit;
    const endIndex = page * pageLimit;

    const paginatedTweets = [...tweets].reverse().slice(startIndex, endIndex);

    res.send(paginatedTweets);
})


server.get('/tweets/:username', (req, res) => {
    const { username } = req.params;
    const userTweets = tweets.filter(user => user.username === username);

    res.send(userTweets);
})


server.listen(5000, () => console.log('Listen on localhost:5000'));