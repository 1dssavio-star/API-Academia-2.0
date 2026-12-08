import bcrypt from "bcrypt";
import  conn  from "../database/conf.BD.js";

// CADASTRAR USUÁRIO
export async function cadastrarUsuario(req, res) {
    try {
        const { nome, email, senha } = req.body;

        if (!nome || !email || !senha) {
            return res.status(400).json({
                mensagem: "Nome, email e senha são obrigatórios."
            });
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            return res.status(400).json({
                mensagem: "Informe um email válido."
            });
        }

        if (senha.length < 6) {
            return res.status(400).json({
                mensagem: "A senha deve ter pelo menos 6 caracteres."
            });
        }

        // Verificar se o email já existe
        const [usuarios] = await conn.execute(
            "SELECT id FROM usuarios WHERE email = ?",
            [email]
        );

        if (usuarios.length > 0) {
            return res.status(409).json({
                mensagem: "Este email já está cadastrado."
            });
        }

        // Gerar hash da senha
        const senhaHash = await bcrypt.hash(senha, 10);

        // Salvar usuário no banco
        const [resultado] = await conn.execute(
            `INSERT INTO usuarios (nome, email, senha)
            VALUES (?, ?, ?)`,
            [nome, email, senhaHash]
        );

        return res.status(201).json({
            mensagem: "Usuário cadastrado com sucesso!",
            id: resultado.insertId
        });

    } catch (erro) {
        console.error(erro);

        return res.status(500).json({
            mensagem: "Erro ao cadastrar usuário."
        });
    }
}

// FAZER LOGIN
export async function fazerLogin(req, res) {
    try {
        const { email, senha } = req.body;

        if (!email || !senha) {
            return res.status(400).json({
                mensagem: "Email e senha são obrigatórios."
            });
        }

        // Buscar usuário pelo email
        const [usuarios] = await conn.execute(
            "SELECT * FROM usuarios WHERE email = ?",
            [email]
        );

        if (usuarios.length === 0) {
            return res.status(401).json({
                mensagem: "Email ou senha incorretos."
            });
        }

        const usuario = usuarios[0];

        // Comparar senha com o hash armazenado
        const senhaCorreta = await bcrypt.compare(
            senha,
            usuario.senha
        );

        if (!senhaCorreta) {
            return res.status(401).json({
                mensagem: "Email ou senha incorretos."
            });
        }

        return res.status(200).json({
            mensagem: "Login realizado com sucesso!",
            usuario: {
                id: usuario.id,
                nome: usuario.nome,
                email: usuario.email
            }
        });

    } catch (erro) {
        console.error(erro);

        return res.status(500).json({
            mensagem: "Erro ao realizar login."
        });
    }
}
