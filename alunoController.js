import conn  from  "../database/conf.BD.js";

//CADASTRAR O ALUNO
export async function cadastrarAluno(req, res) {
    try {
        const { nome, email, telefone, data_nascimento, plano_id } = req.body;

        if (!nome || !email || !telefone) {
            return res.status(400).json({
                mensagem: "Nome, email e telefone são obrigatórios."
            });
        }

        const [resultado] = await conn.execute(
            `INSERT INTO alunos
            (nome, email, telefone, data_nascimento, plano_id)
            VALUES (?, ?, ?, ?, ?)`,
            [
                nome,
                email,
                telefone,
                data_nascimento || null,
                plano_id || null
            ]
        );

        return res.status(201).json({
            mensagem: "Aluno cadastrado com sucesso!",
            id: resultado.insertId
        });

    } catch (erro) {
        console.error(erro);

        return res.status(500).json({
            mensagem: "Erro ao cadastrar aluno."
        });
    }
}

// LISTAR TODOS OS ALUNOS
export async function listarAlunos(req, res) {
    try {
        const [alunos] = await conn.execute(
            "SELECT * FROM alunos"
        );

        return res.status(200).json(alunos);

    } catch (erro) {
        console.error(erro);

        return res.status(500).json({
            mensagem: "Erro ao listar alunos."
        });
    }
}

// BUSCAR ALUNO PELO ID
export async function buscarAluno(req, res) {
    try {
        const { id } = req.params;

        const [alunos] = await conn.execute(
            "SELECT * FROM alunos WHERE id = ?",
            [id]
        );

        if (alunos.length === 0) {
            return res.status(404).json({
                mensagem: "Aluno não encontrado."
            });
        }

        return res.status(200).json(alunos[0]);

    } catch (erro) {
        console.error(erro);

        return res.status(500).json({
            mensagem: "Erro ao buscar aluno."
        });
    }
}

// ATUALIZAR ALUNO
export async function atualizarAluno(req, res) {
    try {
        const { id } = req.params;

        const {
            nome,
            email,
            telefone,
            data_nascimento,
            plano_id
        } = req.body;

        if (!nome || !email || !telefone) {
            return res.status(400).json({
                mensagem: "Nome, email e telefone são obrigatórios."
            });
        }

        const [resultado] = await conn.execute(
            `UPDATE alunos
            SET nome = ?, email = ?, telefone = ?,
                data_nascimento = ?, plano_id = ?
            WHERE id = ?`,
            [
                nome,
                email,
                telefone,
                data_nascimento || null,
                plano_id || null,
                id
            ]
        );

        if (resultado.affectedRows === 0) {
            return res.status(404).json({
                mensagem: "Aluno não encontrado."
            });
        }

        return res.status(200).json({
            mensagem: "Aluno atualizado com sucesso!"
        });

    } catch (erro) {
        console.error(erro);

        return res.status(500).json({
            mensagem: "Erro ao atualizar aluno."
        });
    }
}

// EXCLUIR ALUNO
export async function excluirAluno(req, res) {
    try {
        const { id } = req.params;

        const [resultado] = await conn.execute(
            "DELETE FROM alunos WHERE id = ?",
            [id]
        );

        if (resultado.affectedRows === 0) {
            return res.status(404).json({
                mensagem: "Aluno não encontrado."
            });
        }

        return res.status(200).json({
            mensagem: "Aluno excluído com sucesso!"
        });

    } catch (erro) {
        console.error(erro);

        return res.status(500).json({
            mensagem: "Erro ao excluir aluno."
        });
    }
}