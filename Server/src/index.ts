import 'dotenv/config'
import express, { type Express, type Request, type Response } from 'express';
import cors from 'cors'
import cookieParser from 'cookie-parser'
import { requireAuth } from './middleware/authMiddleware.ts';
import { handleGoogleLogin } from './controllers/authController.ts'
import chatBotRouter from './routes/chatbot/chatbotRoutes.ts';
import { llamaService } from './services/llamaProcessService.ts';
import keysRoutes from './routes/keys/keysRoutes.ts';



const app: Express = express();
app.use(cookieParser())
app.use(cors({ origin: 'http://localhost:5173', credentials: true }))
app.use(express.json({limit: "50mb"}));
app.use("/api/chat",chatBotRouter)
app.use("/api/keys",keysRoutes)
app.post('/login', handleGoogleLogin)


app.listen(3000, async () => {
    console.log('Middleware Node.js działa na porcie 3000');
    if(process.env.USE_EXTERNAL_LLAMA == "0")
    {
        await llamaService.startModel(2)
    }
    
});