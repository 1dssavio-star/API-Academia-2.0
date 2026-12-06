
import conn from "../database/conf.BD.js";

// CADASTRAR TREINO
export async function cadastrarTreino(req, res) {
    try {
        const { aluno_id, nome, descricao, dia_semana } = req.body;

        if (!aluno_id || !nome || !dia_semana) {
            return res.status(400).json({
                mensagem: "Aluno, nome e dia da semana são obrigatórios."
            });
        }

        const [resultado] = await conn.execute(
            `INSERT INTO treinos
            (aluno_id, nome, descricao, dia_semana)
            VALUES (?, ?, ?, ?)`,
            [aluno_id, nome, descricao || null, dia_semana]
        );

        return res.status(201).json({
            mensagem: "Treino cadastrado com sucesso!",
            id: resultado.insertId
        });

    } catch (erro) {
        console.error(erro);

        if (erro.code === "ER_NO_REFERENCED_ROW_2") {
            return res.status(400).json({
                mensagem: "O aluno informado não existe."
            });
        }

        return res.status(500).json({
            mensagem: "Erro ao cadastrar treino."
        });
    }
}

// LISTAR TREINOS
export async function listarTreinos(req, res) {
    try {
        const [treinos] = await conn.execute(
            `SELECT treinos.*, alunos.nome AS nome_aluno
            FROM treinos
            INNER JOIN alunos ON treinos.aluno_id = alunos.id`
        );

        return res.status(200).json(treinos);

    } catch (erro) {
        console.error(erro);

        return res.status(500).json({
            mensagem: "Erro ao listar treinos."
        });
    }
}

// BUSCAR TREINO
export async function buscarTreino(req, res) {
    try {
        const { id } = req.params;

        const [treinos] = await conn.execute(
            "SELECT * FROM treinos WHERE id = ?",
            [id]
        );

        if (treinos.length === 0) {
            return res.status(404).json({
                mensagem: "Treino não encontrado."
            });
        }

        return res.status(200).json(treinos[0]);

    } catch (erro) {
        console.error(erro);

        return res.status(500).json({
            mensagem: "Erro ao buscar treino."
        });
    }
}

// ATUALIZAR TREINO
export async function atualizarTreino(req, res) {
    try {
        const { id } = req.params;
        const { aluno_id, nome, descricao, dia_semana } = req.body;

        if (!aluno_id || !nome || !dia_semana) {
            return res.status(400).json({
                mensagem: "Aluno, nome e dia da semana são obrigatórios."
            });
        }

        const [resultado] = await conn.execute(
            `UPDATE treinos
            SET aluno_id = ?, nome = ?, descricao = ?,
                dia_semana = ?
            WHERE id = ?`,
            [aluno_id, nome, descricao || null, dia_semana, id]
        );

        if (resultado.affectedRows === 0) {
            return res.status(404).json({
                mensagem: "Treino não encontrado."
            });
        }

        return res.status(200).json({
            mensagem: "Treino atualizado com sucesso!"
        });

    } catch (erro) {
        console.error(erro);

        if (erro.code === "ER_NO_REFERENCED_ROW_2") {
            return res.status(400).json({
                mensagem: "O aluno informado não existe."
            });
        }

        return res.status(500).json({
            mensagem: "Erro ao atualizar treino."
        });
    }
}

// EXCLUIR TREINO
export async function excluirTreino(req, res) {
    try {
        const { id } = req.params;

        const [resultado] = await conn.execute(
            "DELETE FROM treinos WHERE id = ?",
            [id]
        );

        if (resultado.affectedRows === 0) {
            return res.status(404).json({
                mensagem: "Treino não encontrado."
            });
        }

        return res.status(200).json({
            mensagem: "Treino excluído com sucesso!"
        });

    } catch (erro) {
        console.error(erro);

        return res.status(500).json({
            mensagem: "Erro ao excluir treino."
        });
    }
}
