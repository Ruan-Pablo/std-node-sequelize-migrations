require('dotenv').config();
const { Sequelize } = require('sequelize');

const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASS,
  {
    host: process.env.DB_HOST,
    dialect: 'postgres',
    logging: false, // deixe true se quiser ver os SQLs no console
  }
);

module.exports = sequelize;




























// async function connect() {
//     // Formas de fazer a conexao
//     // conectionpull - estrategia q o db abre algumas conexoes, a gente usa elas, e sempre que precisar de alguma ele usa as ociosas ou cria, se tiver que fechar ele fecha, ele controla isso. bom pra performance
//     if (global.connection){
//         return global.connection.connect()
//         // reaproveita a conexao 
//     }
//     const { Pool } = require("pg")
//     const pool = new Pool({
//         connectionString: process.env.CONNECTION_STRING
//     }) // configurado mas não conectado

//     const client = await pool.connect();
//     console.log("Pool criado de conexao")

//     // so pra pegar a hora do bd
//     const res = await client.query("select now()")
//     console.log(res.rows[0])
//     client.release() //libera conexao

//     global.connection = pool
//     return pool.connect()

// }

// connect()

// async function selectCustomers(){
//     const client = await connect()
//     const res = await client.query("SELECT * FROM clientes")
//     return res.rows
// }

// async function selecionarUm(id) {
//     const client = await connect()
//     const res = await client.query("SELECT * FROM clientes WHERE id=$1", [id])
//     return res.rows
// }


// // cadastra
// async function insertCustumer(customer) {
//     const client = await connect()
    
//     const sql = "INSERT INTO clientes(nome, email, data_nascimento) VALUES ($1, $2, $3)"
//     const values = [customer.nome, customer.email, customer.data_nascimento]

//     const req = await client.query(sql, values)
    
//     console.log(customer.nome + " adicionado")
// }

// // atualizar
// async function updateCustumer(id, customer) {
//     const client = await connect()

//     const sql = `
//         UPDATE clientes
//         SET 
//             nome = COALESCE($1, nome),
//             email = COALESCE($2, email),
//             data_nascimento = COALESCE($3, data_nascimento)
//         WHERE id = $4
//         RETURNING *;
//         `;
//     const values = [customer.nome, customer.email, customer.data_nascimento, id]

//     const req = await client.query(sql, values)
    
//     console.log(customer.nome + " alterado")
// }

// module.exports = {
//     selectCustomers,
//     selecionarUm,
//     insertCustumer,
//     updateCustumer
// }