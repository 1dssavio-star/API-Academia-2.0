import conn from "../database/conf.BD.js";

// CADASTRAR O PLANO
export async function cadastrarPlano(req, res) {
    try {
        const { nome, descricao, preco, duracao_meses } = req.body;

        if (!nome || preco === undefined || !duracao_meses) {
            return res.status(400).json({
                mensagem: "Nome, preço e duração são obrigatórios."
            });
        }

        if (Number(preco) < 0 || Number(duracao_meses) <= 0) {
            return res.status(400).json({
                mensagem: "Preço ou duração inválidos."
            });
        }

        const [resultado] = await conn.execute(
            `INSERT INTO planos
            (nome, descricao, preco, duracao_meses)
            VALUES (?, ?, ?, ?)`,
            [nome, descricao || null, preco, duracao_meses]
        );

        return res.status(201).json({
            mensagem: "Plano cadastrado com sucesso!",
            id: resultado.insertId
        });

    } catch (erro) {
        console.error(erro);

        return res.status(500).json({
            mensagem: "Erro ao cadastrar plano."
        });
    }
}

// LISTAR OS PLANOS
export async function listarPlanos(req, res) {
    try {
        const [planos] = await conn.execute(
            "SELECT * FROM planos"
        );

        return res.status(200).json(planos);

    } catch (erro) {
        console.error(erro);

        return res.status(500).json({
            mensagem: "Erro ao listar planos."
        });
    }
}

// BUSCAR O PLANO
export async function buscarPlano(req, res) {
    try {
        const { id } = req.params;

        const [planos] = await conn.execute(
            "SELECT * FROM planos WHERE id = ?",
            [id]
        );

        if (planos.length === 0) {
            return res.status(404).json({
                mensagem: "Plano não encontrado."
            });
        }

        return res.status(200).json(planos[0]);

    } catch (erro) {
        console.error(erro);

        return res.status(500).json({
            mensagem: "Erro ao buscar plano."
        });
    }
}

// ATUALIZAR O  PLANO
export async function atualizarPlano(req, res) {
    try {
        const { id } = req.params;
        const { nome, descricao, preco, duracao_meses } = req.body;

        if (!nome || preco === undefined || !duracao_meses) {
            return res.status(400).json({
                mensagem: "Nome, preço e duração são obrigatórios."
            });
        }

        if (Number(preco) < 0 || Number(duracao_meses) <= 0) {
            return res.status(400).json({
                mensagem: "Preço ou duração inválidos."
            });
        }

        const [resultado] = await conn.execute(
            `UPDATE planos
            SET nome = ?, descricao = ?, preco = ?,
                duracao_meses = ?
            WHERE id = ?`,
            [nome, descricao || null, preco, duracao_meses, id]
        );

        if (resultado.affectedRows === 0) {
            return res.status(404).json({
                mensagem: "Plano não encontrado."
            });
        }

        return res.status(200).json({
            mensagem: "Plano atualizado com sucesso!"
        });

    } catch (erro) {
        console.error(erro);

        return res.status(500).json({
            mensagem: "Erro ao atualizar plano."
        });
    }
}

// EXCLUIR O PLANO
export async function excluirPlano(req, res) {
    try {
        const { id } = req.params;

        const [resultado] = await conn.execute(
            "DELETE FROM planos WHERE id = ?",
            [id]
        );

        if (resultado.affectedRows === 0) {
            return res.status(404).json({
                mensagem: "Plano não encontrado."
            });
        }

        return res.status(200).json({
            mensagem: "Plano excluído com sucesso!"
        });

    } catch (erro) {
        console.error(erro);

        return res.status(500).json({
            mensagem: "Erro ao excluir plano."
        });
    }
}
