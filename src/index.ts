import express, { type Request, type Response } from "express"; 
import swaggerRouter from "./routes/swagger.router.js";
import cors from "cors"
import dotenv from "dotenv";
import clientesRouter from './routes/cliente.routes.js';
import orden_detallesRouter from "./routes/orden_detalles.routes.js";
import ordenRouter from "./routes/orden.routes.js";
import platillosRouter from "./routes/platillo.routes.js";

const app = express();

app.use(cors());
app.use(express.json());
app.use('/api/clientes', clientesRouter);
app.use('/api/orden_detalles',orden_detallesRouter);
app.use("/api/orden", ordenRouter);
app.use("/api/menu", platillosRouter); 
app.use("/api/docs", swaggerRouter);


const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
dotenv.config();
// Middlewares 
app.use(express.json());
app.use(cors());

app.get("/", (req: Request, res: Response) => {
    /*#swagger.tags = ['Tests']*/
    res.json({
        status: "Server online",
        version: "1.0.0"
    });
});
