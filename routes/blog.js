const express = require('express');
const router = express.Router();
const Post = require('../models/Post');

// Middleware to check if user is logged in
const isAuthenticated = (req, res, next) => {
    if (req.session.user) {
        return next();
    }
    res.redirect('/auth/login');
};

// GET Home Page (List all posts)
router.get('/', async (req, res) => {
    try {
        const posts = await Post.find().populate('author', 'username').sort({ createdAt: -1 });
        res.render('index', { posts: posts });
    } catch (err) {
        console.error(err);
        res.render('index', { posts: [] });
    }
});

// GET New Post Page
router.get('/new', isAuthenticated, (req, res) => {
    res.render('new', { error: null });
});

// POST Create New Post
router.post('/new', isAuthenticated, async (req, res) => {
    const { title, content } = req.body;
    try {
        const newPost = new Post({
            title,
            content,
            author: req.session.user._id
        });
        await newPost.save();
        res.redirect(`/post/${newPost._id}`);
    } catch (err) {
        console.error(err);
        res.render('new', { error: 'Error creating post' });
    }
});

// GET Single Post
router.get('/post/:id', async (req, res) => {
    try {
        const post = await Post.findById(req.params.id).populate('author', 'username');
        if (!post) {
            return res.redirect('/');
        }
        res.render('post', { post: post });
    } catch (err) {
        console.error(err);
        res.redirect('/');
    }
});

// GET Edit Post Page
router.get('/edit/:id', isAuthenticated, async (req, res) => {
    try {
        const post = await Post.findById(req.params.id);
        if (!post) {
            return res.redirect('/');
        }
        // Check ownership
        if (post.author.toString() !== req.session.user._id) {
            return res.redirect('/');
        }
        res.render('edit', { post: post, error: null });
    } catch (err) {
        console.error(err);
        res.redirect('/');
    }
});

// POST Update Post
router.post('/edit/:id', isAuthenticated, async (req, res) => {
    const { title, content } = req.body;
    try {
        let post = await Post.findById(req.params.id);
        if (!post) {
            return res.redirect('/');
        }
        if (post.author.toString() !== req.session.user._id) {
            return res.redirect('/');
        }

        post.title = title;
        post.content = content;
        post.updatedAt = Date.now();
        await post.save();

        res.redirect(`/post/${post._id}`);
    } catch (err) {
        console.error(err);
        res.render('edit', { post: req.body, error: 'Error updating post' });
    }
});

// POST Delete Post
router.post('/delete/:id', isAuthenticated, async (req, res) => {
    try {
        const post = await Post.findById(req.params.id);
        if (!post) {
            return res.redirect('/');
        }
        if (post.author.toString() !== req.session.user._id) {
            return res.redirect('/');
        }

        await Post.findByIdAndDelete(req.params.id);
        res.redirect('/');
    } catch (err) {
        console.error(err);
        res.redirect('/');
    }
});

module.exports = router;
