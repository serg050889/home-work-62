const express = require('express');
const path = require('path');
const app = express();

app.use(express.static(path.join(__dirname, 'public')));

const users = [
    { id: 1, name: 'Іван Петренко', age: 28 },
    { id: 2, name: 'Марія Коваленко', age: 34 },
    { id: 3, name: 'Олег Іванов', age: 22 }
];

const articles = [
    { id: 1, title: 'Node.js для початківців', content: 'Вступ до Node.js...' },
    { id: 2, title: 'Express.js: основи', content: 'Express — це фреймворк...' }
];

app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'pug');

app.get('/users', (req, res) => {
    res.render('users/index', { users });
});

app.get('/users/:userId', (req, res) => {
    const user = users.find(u => u.id == req.params.userId);
    if (!user) return res.status(404).send('Користувача не знайдено');
    res.render('users/user', { user });
});

app.engine('ejs', require('ejs').__express);

app.get('/articles', (req, res) => {
    res.render('articles/index.ejs', { articles });
});

app.get('/articles/:articleId', (req, res) => {
    const article = articles.find(a => a.id == req.params.articleId);
    if (!article) return res.status(404).send('Статтю не знайдено');
    res.render('articles/article.ejs', { article });
});

app.get('/about', (req, res) => {
    res.sendFile(path.join(__dirname, 'views/html/about.html'));
});

app.get('/contact', (req, res) => {
    res.sendFile(path.join(__dirname, 'views/html/contact.html'));
});

app.listen(3000, () => console.log('✅ Сервер запущено на http://localhost:3000'));