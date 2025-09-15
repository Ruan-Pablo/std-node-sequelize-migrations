const express = require('express');
const { sequelize } = require('./db/models');

const app = express();
app.use(express.json());

// Testa conexão ao iniciar
(async () => {
  try {
    await sequelize.authenticate();
    console.log('✅ Conexão com banco estabelecida!');
  } catch (err) {
    console.error('❌ Erro ao conectar no banco:', err);
  }
})();

// Rotas simples só para testar
app.get('/', (req, res) => {
  res.send('API funcionando!');
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`🚀 Servidor rodando na porta ${PORT}`));







































// require("dotenv").config()

// const database = require("./db.js")

// const port = process.env.PORT

// const express = require("express")

// const app = express()
// // para usar json (receber)
// app.use(express.json())

// app.get("/cliente/:id", async (req, res)=>{
//     const id = req.params.id
//     const cliente = await database.selecionarUm(id)
//     res.json(cliente)
// })

// app.get("/clientes", async (req, res)=>{
//     const clientes = await database.selectCustomers()
//     res.json(clientes)
// })

// app.get("/", (req, res)=>{
//     res.json({
//         message: "Funcionando"
//     })
// })


// // criando
// app.post("/clientes", async (req, res)=>{
//     await database.insertCustumer(req.body)
//     res.sendStatus(201)
// })
// // atualizando
// app.patch("/clientes/:id", async (req, res)=>{
    
//     await database.updateCustumer(req.params.id, req.body)
//     res.sendStatus(200)
// })

// app.listen(port)

// console.log("Backend rodando")