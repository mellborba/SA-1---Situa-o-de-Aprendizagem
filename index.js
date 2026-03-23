const express = require('express')
const { stat } = require('node:fs')
const app  = express()

app.use(express.json())

const task = [
    {
        id: 1,
        title: "Gráfico",
        description: "Gráfico de vendas do ano",
        status: "CONCLUÍDO"
    }
]

// POST /task -> Criar tarefa
    app.post("/task", function(req, res){
        const title = req.body.title
        const description = req.body.description
        const status = req.body.status

        if(!title || !description || !status){
            return res.status(400).json({erro: "todas as informações são obrigatórias!"})
        }

        const novaTask = {
            id: task.length + 1,
            title: title,
            description: description,
            status: status
        }

        if (title.trim().length === 0) { // vai proibir adicionar uma nova task sem titulo 
            return res.status(400).json({ erro: "O título está vazio."})
        }

        task.push(novaTask)
        res.status(201).json(novaTask)
    })

        // GET /task - Buscar por id & Listar
        app.get("/task", function(req, res){
            res.json(task) // se não usar esse codigo, ele considera que so pode 1 id
        })

        app.get("/task/:id", function(req, res) {
        const id = parseInt(req.params.id)

        const taskEncontrada = task.find(a => a.id === id)

        if (taskEncontrada) {
            return res.json(taskEncontrada)
        } else {
            return res.status(404).json("Task não encontrada")
        }
    })

    // PUT /task - Atualizar tarefa
    app.put("/task/:id", function(req, res){
        const id = parseInt(req.params.id)
        const {description, status} = req.body

        const taskExistente = task.find(t => t.id === id)

        if(!taskExistente){
            return res.status(404).json({erro: "Task não encontrada"})
        }

        if (taskExistente.status.toUpperCase() === "CONCLUÍDO") {
            return res.status(404).json({erro: "Tarefas já concluídas não podem ser alteradas!"})
        }

         if (status) {
        taskExistente.status = status;
    }

    res.json({ mensagem: "Tarefa atualizada com sucesso", task: taskExistente })
        
    })

    // DELETE /task - Remover tarefa
    app.delete("/task/:id", function(req, res){
        const id = parseInt(req.params.id)
        const index = task.findIndex(a => a.id === id)

        const taskRemovida = task.splice(index, 1)
        return res.status(204).json("Task deletada com sucesso!")
    })

    // Rodando
    app.listen(3000, () => {
        console.log("Servidor rodando em http://localhost:3000")
    })

