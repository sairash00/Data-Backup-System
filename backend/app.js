import express from 'express';
import cookieParser from 'cookie-parser';
import cors from 'cors';


// import routes here




// initialize express app

const app = express();


app.use(cors({
    origin: process.env.CLIENT_URL || "*",
    credentials: true
}))

// middlewares 
app.use(express.json());
app.use(express.static("public"));
app.use(cookieParser());
app.use(express.urlencoded({extended: true}));


// routes setup


export default app;
