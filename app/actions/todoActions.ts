'use server'

import { PrismaClient } from '@prisma/client'
import { getServerSession } from 'next-auth/next'
import { authOptions } from '../api/auth/authOptions'

const prisma = new PrismaClient()

export async function addTodo(content: string, time?: string, location?: string, purpose?: string) {
  const session = await getServerSession(authOptions)
  
  if (!session?.user?.id) {
    throw new Error('User not authenticated')
  }

  const newTodo = await prisma.todo.create({
    data: {
      content,
      completed: false,
      userId: session.user.id,
      time,
      location,
      purpose
    }
  })

  return newTodo
}

export async function toggleTodo(id: string, completed: boolean) {
  const session = await getServerSession(authOptions)
  
  if (!session?.user?.id) {
    throw new Error('User not authenticated')
  }

  const todo = await prisma.todo.update({
    where: {
      id,
      userId: session.user.id
    },
    data: {
      completed: !completed
    }
  })

  return todo
}

export async function deleteTodo(id: string) {
  const session = await getServerSession(authOptions)
  
  if (!session?.user?.id) {
    throw new Error('User not authenticated')
  }

  await prisma.todo.delete({
    where: {
      id,
      userId: session.user.id
    }
  })

  return true
}

export async function updateTodo(id: string, updates: {
  content?: string
  time?: string
  location?: string
  purpose?: string
}) {
  const session = await getServerSession(authOptions)
  
  if (!session?.user?.id) {
    throw new Error('User not authenticated')
  }

  const todo = await prisma.todo.update({
    where: {
      id,
      userId: session.user.id
    },
    data: updates
  })

  return todo
}

export async function getTodos() {
  const session = await getServerSession(authOptions)
  
  if (!session?.user?.id) {
    throw new Error('User not authenticated')
  }

  const todos = await prisma.todo.findMany({
    where: {
      userId: session.user.id
    },
    orderBy: {
      createdAt: 'desc'
    }
  })

  return todos
}