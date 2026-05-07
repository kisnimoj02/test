import express from 'express'
import cors from 'cors'

const app = express()
const PORT = 4000

app.use(cors({ origin: 'http://localhost:5173' }))
app.use(express.json())

interface Todo {
  id: string
  text: string
  completed: boolean
}

const todos: Todo[] = []

app.get('/todos', (req, res) => {
  res.json(todos)
})

app.post('/todos', (req, res) => {
  const { text } = req.body
  if (!text || typeof text !== 'string') {
    return res.status(400).json({ message: '텍스트가 필요합니다.' })
  }

  const newTodo: Todo = {
    id: crypto.randomUUID?.() ?? `${Date.now()}-${Math.random()}`,
    text: text.trim(),
    completed: false
  }

  todos.unshift(newTodo)
  res.status(201).json(newTodo)
})

app.patch('/todos/:id', (req, res) => {
  const { id } = req.params
  const todo = todos.find((item) => item.id === id)
  if (!todo) {
    return res.status(404).json({ message: '할 일을 찾을 수 없습니다.' })
  }

  todo.completed = !todo.completed
  res.json(todo)
})

app.delete('/todos/:id', (req, res) => {
  const { id } = req.params
  const index = todos.findIndex((item) => item.id === id)
  if (index === -1) {
    return res.status(404).json({ message: '할 일을 찾을 수 없습니다.' })
  }

  todos.splice(index, 1)
  res.status(204).send()
})

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`)
})
