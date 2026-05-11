const { where } = require('sequelize')
const Entrega = require('../models/entrega')

const cadastrar = async (req, res) => {
    let { carga, descricao, peso, distancia, prioridade } = req.body

    let custo = 0

    if (prioridade === 'normal') {
        custo = peso * distancia * 0.05 + 50
    } else if (prioridade === 'rapido') {
        custo = peso * distancia * 0.07 + 100
    } else if (prioridade === 'imediata') {
        custo = peso * distancia * 0.12 + 200
    }

    const valores = {
        carga,
        descricao,
        peso,
        distancia,
        prioridade,
        custo
    }

    try {
        await Entrega.create(valores)

        res.status(200).json({
            message: 'Encomenda cadastrada com sucesso!',
            custo: custo
        })
    } catch (err) {
        res.status(500).json({ message: 'Erro ao cadastrar encomenda!' })
    }
}

const listar = async (req, res) => {
    try {
        const entregas = await Entrega.findAll()
        res.status(200).json(entregas)
    } catch (err) {
        res.status(500).json({ message: 'Erro ao listar encomendas!' })
    }
}

const consultar = async (req, res) => {
    const id = req.params.id

    try {
        const dados = await Entrega.findOne({ where: { codEntrega: id } })

        if (!dados) {
            res.status(404).json({ message: 'Encomenda não encontrada' })
        } else {
            res.status(201).json(dados)
        }
    } catch (err) {
        res.status(500).json({ message: 'Erro ao consultar encomendas!' })
    }
}

const apagar = async (req, res) => {
    const id = req.params.id

    try {
        const dados = await Entrega.findOne({ where: { codEntrega: id } })

        if (!dados) {
            res.status(404).json({ message: 'Encomenda não encontrada!' })
        } else {
            await Entrega.destroy({ where: { codEntrega: id } })
            res.status(201).json({ message: 'Encomenda excluída com sucesso!' })
        }
    } catch (err) {
        res.status(500).json({ message: 'Erro ao excluir encomendas!' })
    }
}

module.exports = { cadastrar, listar, consultar, apagar }