
import { buscarExercicios } from "../services/exercicioService.js";

// LISTAR EXERCÍCIOS DA API EXTERNA
export async function listarExercicios(req, res) {
    try {
        const exercicios = await buscarExercicios();

        return res.status(200).json({
            mensagem: "Exercícios encontrados com sucesso!",
            exercicios
        });

    } catch (erro) {
        console.error(erro);

        return res.status(502).json({
            mensagem: "Não foi possível consultar a API externa."
        });
    }
}
