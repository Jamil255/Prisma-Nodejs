import { PrismaClient } from '@prisma/client'
import dotenv from 'dotenv'

dotenv.config()
const prisma = new PrismaClient()

// Test database connection
async function testDatabaseConnection() {
  try {
    await prisma.$connect()
    console.log('✅ Database connected successfully!')
    return true
  } catch (error) {
    console.error('❌ Database connection failed:', error.message)
    return false
  }
}

export { prisma, testDatabaseConnection }
