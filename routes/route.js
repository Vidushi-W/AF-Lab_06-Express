const express = require('express');
const router = express.Router();

// Fake database
let posts = [];
let idCounter = 1;

// Middleware
const authMiddleware = (req, res, next) => {
    const token = req.headers['authorization'];

    if (token === 'mysecrettoken') {
        next();
    } else {
        res.status(401).json({ message: 'Unauthorized' });
    }
};

// CREATE
router.post('/posts', authMiddleware, (req, res) => {
    const { title, content } = req.body;

    const newPost = {
        id: idCounter++,
        title,
        content
    };

    posts.push(newPost);

    res.status(201).json(newPost);
});

// READ ALL
router.get('/posts', (req, res) => {
    res.json(posts);
});

// READ ONE
router.get('/posts/:id', (req, res) => {
    const post = posts.find(p => p.id == req.params.id);

    if (!post) {
        return res.status(404).json({ message: 'Post not found' });
    }

    res.json(post);
});

// UPDATE
router.put('/posts/:id', authMiddleware, (req, res) => {
    const post = posts.find(p => p.id == req.params.id);

    if (!post) {
        return res.status(404).json({ message: 'Post not found' });
    }

    const { title, content } = req.body;

    post.title = title || post.title;
    post.content = content || post.content;

    res.json(post);
});

// DELETE
router.delete('/posts/:id', authMiddleware, (req, res) => {
    posts = posts.filter(p => p.id != req.params.id);

    res.json({ message: 'Post deleted' });
});

module.exports = router;