const express = require('express');
const cors = require('cors');
const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();
const app = express();

app.use(cors());
app.use(express.json());

prisma.$connect()
  .then(() => console.log("Conectado ao Neon"))
  .catch(err => console.error("Erro:", err));


app.get('/ativos', async (req, res) => {
  const ativos = await prisma.ativo.findMany();
  res.json(ativos);
});

app.post('/ativos', async (req, res) => {
  const { codigoPatrimonio, nome, valor, descricao } = req.body;
  
  try {
    const novoAtivo = await prisma.ativo.create({
      data: {
        codigoPatrimonio,
        nome,
        valor: valor ? parseFloat(valor) : null,
        descricao: descricao || null
      }
    });
    res.status(201).json(novoAtivo);
  } catch (error) {
    res.status(400).json({ erro: "Erro ao salvar", detalhe: error.message });
  }
});

app.put('/ativos/:id', async (req, res) => {
  const { id } = req.params;
  const { nome, valor, descricao } = req.body;

  try {
    const ativoAtualizado = await prisma.ativo.update({
      where: { id: id },
      data: {
        nome,
        valor: valor ? parseFloat(valor) : undefined,
        descricao: descricao || undefined
      }
    });
    res.json(ativoAtualizado);
  } catch (error) {
    res.status(400).json({ erro: "Erro ao atualizar", detalhe: error.message });
  }
});

app.delete('/ativos/:id', async (req, res) => {
  const { id } = req.params;

  try {
    await prisma.ativo.delete({
      where: { id: id }
    });
    res.status(204).send();
  } catch (error) {
    res.status(400).json({ erro: "Erro ao deletar", detalhe: error.message });
  }
});


app.listen(3000, () => {
  console.log('Servidor rodando em http://localhost:3000');
});