
import express from "express";
import conn from "./database/conf.BD.js";
import alunoRoutes from "./Routers/alunoRoutes.js";
import exercicioRoutes from "./Routers/exercicioRouter.js";
import planosRouter from "./Routers/planosRouter.js"
import treinosRouter from "./Routers/treinosRouter.js"
import authRouter from "./Routers/authRouter.js" 

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
    res.json({
        mensagem: "API Academia funcionando!"
    });
});

app.use("/alunos", alunoRoutes);

app.use("/planos", planosRouter);

app.use("/exercicios", exercicioRoutes);

app.use("/treinos", treinosRouter)

app.use("/auth", authRouter)

async function iniciarServidor() {
    try {
        await conn.query("SELECT 1");

        console.log("Banco conectado com sucesso!");

        app.listen(3000, () => {
            console.log("Servidor rodando na porta 3000");
        });

    } catch (erro) {
        console.log("Erro ao conectar ao banco:", erro.message);
    }
}

iniciarServidor();
