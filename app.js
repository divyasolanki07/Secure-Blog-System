require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const session = require('express-session');
const MongoStore = require('connect-mongo').default;
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

const { MongoMemoryServer } = require('mongodb-memory-server');

// Database Connection Function
const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('MongoDB Connected (Local)');
    } catch (err) {
        console.log('Local MongoDB failed to connect. Starting In-Memory MongoDB...');
        const mongod = await MongoMemoryServer.create();
        const uri = mongod.getUri();
        await mongoose.connect(uri);
        console.log(`MongoDB Connected (In-Memory) at ${uri}`);
    }
};

// Initialize App
const startServer = async () => {
    await connectDB();

    // Middleware
    app.use(express.urlencoded({ extended: true }));
    app.use(express.json());
    app.use(express.static(path.join(__dirname, 'public')));

    // Session Config
    app.use(session({
        secret: process.env.SESSION_SECRET,
        resave: false,
        saveUninitialized: false,
        store: MongoStore.create({
            client: mongoose.connection.getClient(),
            collectionName: 'sessions'
        }),
        cookie: { maxAge: 1000 * 60 * 60 * 24 } // 1 day
    }));

    // View Engine Setup
    app.set('view engine', 'ejs');
    app.set('views', path.join(__dirname, 'views'));

    // Global Variable for User Session
    app.use((req, res, next) => {
        res.locals.user = req.session.user || null;
        next();
    });

    // Routes
    app.use('/', require('./routes/blog'));
    app.use('/auth', require('./routes/auth'));

    app.listen(PORT, () => {
        console.log(`Server running on http://localhost:${PORT}`);
    });
};

startServer();
