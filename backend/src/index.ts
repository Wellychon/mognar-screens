import express from 'express'
import cors from 'cors'
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()
const app = express()

app.use(cors())
app.use(express.json())

app.post('/api/login', async (req, res) => {
  const { email, password } = req.body
  const user = await prisma.user.findUnique({ where: { email } })
  if (!user) {
    return res.status(404).json({ error: 'E-mail não encontrado' })
  }
  // Simplified for POC
  return res.json({ token: 'fake-jwt-token', user: { id: user.id, name: user.name, persona: user.persona } })
})

app.get('/api/projects', async (req, res) => {
  const projects = await prisma.project.findMany({
    include: {
      users: { include: { user: true } },
      stages: true
    }
  })
  res.json(projects)
})

app.get('/api/projects/:id', async (req, res) => {
  const project = await prisma.project.findUnique({
    where: { id: Number(req.params.id) },
    include: {
      stages: true,
      categories: { include: { tasks: true } },
      checklists: { include: { items: { include: { photos: true } } } },
      documents: true,
      meetings: true,
      reports: true,
      purchases: true
    }
  })
  res.json(project)
})

app.get('/api/users', async (req, res) => {
  const users = await prisma.user.findMany()
  res.json(users)
})

const PORT = 3001
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})
