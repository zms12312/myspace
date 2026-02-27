'use server'

// Mock implementation for todo actions without Prisma

interface Todo {
  id: string
  content: string
  completed: boolean
  createdAt: Date
}

let todos: Todo[] = [
  {
    id: '1',
    content: 'Deploy V1',
    completed: false,
    createdAt: new Date()
  },
  {
    id: '2',
    content: 'Fix CSS',
    completed: true,
    createdAt: new Date()
  },
  {
    id: '3',
    content: 'Buy Domain',
    completed: false,
    createdAt: new Date()
  }
]

export async function addTodo(content: string) {
  const newTodo: Todo = {
    id: Date.now().toString(),
    content,
    completed: false,
    createdAt: new Date()
  }
  todos.unshift(newTodo)
  return newTodo
}

export async function toggleTodo(id: string, completed: boolean) {
  const todo = todos.find(t => t.id === id)
  if (todo) {
    todo.completed = !completed
  }
  return todo
}

export async function deleteTodo(id: string) {
  todos = todos.filter(t => t.id !== id)
  return true
}

export async function getTodos() {
  return todos
}