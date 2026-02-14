import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
dotenv.config();

const app = express();

app.get('/health', (req, res) => {
    res.send({
        status: "ok",
        message: "server is healthy",
        message: "server is ready to accept requests"
    });
})

const connectDB = async () => { 
    const conn = await mongoose.connect(process.env.MONGO_URI);

    if(conn){
        console.log("mongoDB connected to database");
    }

};

const PORT = process.env.PORT;

app.use(cors());
app.use(express.json());
app.get('/', (req, res) => {
    res.send({
        message: "welcome to bucketlist api"
    })
})

app.listen(PORT, () => {
    console.log(`server is running on port ${PORT}`);
    connectDB();

})

