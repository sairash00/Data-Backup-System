import dotenv from 'dotenv';
dotenv.config()


import http from 'http';
import {Server} from 'socket.io';
import app from './app.js';
// import connectDB from "./src/database/index.js"
import socketHandler from "./socket.js"



const server = http.createServer(app)
const io = new Server(server, {
    cors: {
        origin: process.env.CLIENT_URL || "*",
        methods: ["GET", "POST"],
        credentials: true
    }
})

socketHandler(io)


server.listen(process.env.PORT || 3000, () => {
    console.log(`Server is running on port ${process.env.PORT || 3000}`);
})