const db = require('../config/db');

async function cadastrarUser(dados) {

    const [rows] = await db.query('INSERT INTO desenvolvedor (id_desenvolvedor, nome, email, login, senha_hash, token_github, data_cadastro') VALUES ('?,?,?,?,?,?', []);
}
