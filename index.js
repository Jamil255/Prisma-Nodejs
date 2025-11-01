import express, { json } from 'express'
import { prisma, testDatabaseConnection } from './config/prismaClient.js'
import dotenv from 'dotenv'
import helmet from 'helmet'

dotenv.config()
const app = express()
app.use(json())
app.use(helmet())  //use for security cross site scripting

// Create a new user
app.post('/users', async (req, res) => {
  const { name, email } = req.body
  try {
    const user = await prisma.user.create({
      data: { name, email },
    })
    res.json(user)
  } catch (error) {
    res.status(400).json({ error: error.message })
  }
})

// Get all users
app.get('/users', async (req, res) => {
  const users = await prisma.user.findMany()
  res.json(users)
})

// Get a single user by ID
app.get('/users/:id', async (req, res) => {
  const { id } = req.params
  try {
    const user = await prisma.user.findUnique({
      where: { id },
    })
    if (user) {
      res.json(user)
    } else {
      res.status(404).json({ error: 'User not found' })
    }
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// Update a user by ID
app.put('/users/:id', async (req, res) => {
  const { id } = req.params
  const { name, email } = req.body
  try {
    const user = await prisma.user.update({
      where: { id },
      data: { name, email },
    })
    res.json(user)
  } catch (error) {
    res.status(400).json({ error: error.message })
  }
})

// Delete a user by ID
app.delete('/users/:id', async (req, res) => {
  const { id } = req.params
  try {
    await prisma.user.delete({
      where: { id },
    })
    res.json({ message: 'User deleted successfully' })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

const PORT = process.env.PORT || 3000
app.listen(PORT, async () => {
  console.log(`Server is running on http://localhost:${PORT}`)
  await testDatabaseConnection()
})
