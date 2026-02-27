'use client'

import { useState, useEffect } from 'react'
import { addTodo, toggleTodo, deleteTodo, getTodos } from '@/app/actions/todoActions'

interface Todo {
  id: string
  content: string
  completed: boolean
  createdAt: Date
  time?: string
  location?: string
  purpose?: string
}

export default function TodoCard() {
  const [todos, setTodos] = useState<Todo[]>([])
  const [inputValue, setInputValue] = useState('')
  const [inputTime, setInputTime] = useState('')
  const [inputLocation, setInputLocation] = useState('')
  const [inputPurpose, setInputPurpose] = useState('')
  const [isLoading, setIsLoading] = useState(true)
  const [showAddForm, setShowAddForm] = useState(false)

  useEffect(() => {
    loadTodos()
  }, [])

  const loadTodos = async () => {
    try {
      setIsLoading(true)
      // 从localStorage读取任务数据
      const savedTodos = localStorage.getItem('todos')
      if (savedTodos) {
        const parsedTodos = JSON.parse(savedTodos)
        setTodos(parsedTodos)
      } else {
        // 如果localStorage中没有数据，从mock数据加载
        const data = await getTodos()
        setTodos(data)
        // 保存到localStorage
        localStorage.setItem('todos', JSON.stringify(data))
      }
    } catch (error) {
      console.error('Error loading todos:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const handleAddTodo = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!inputValue.trim()) return

    try {
      const newTodo = await addTodo(inputValue)
      // 添加新字段
      const todoWithDetails = {
        ...newTodo,
        time: inputTime,
        location: inputLocation,
        purpose: inputPurpose
      }
      const updatedTodos = [todoWithDetails, ...todos]
      setTodos(updatedTodos)
      // 保存到localStorage
      localStorage.setItem('todos', JSON.stringify(updatedTodos))
      // 重置表单
      setInputValue('')
      setInputTime('')
      setInputLocation('')
      setInputPurpose('')
      setShowAddForm(false)
    } catch (error) {
      console.error('Error adding todo:', error)
    }
  }

  const handleToggleTodo = async (id: string, completed: boolean) => {
    try {
      await toggleTodo(id, !completed)
      const updatedTodos = todos.map(todo => 
        todo.id === id ? { ...todo, completed: !completed } : todo
      )
      setTodos(updatedTodos)
      // 保存到localStorage
      localStorage.setItem('todos', JSON.stringify(updatedTodos))
    } catch (error) {
      console.error('Error toggling todo:', error)
    }
  }

  const handleDeleteTodo = async (id: string) => {
    try {
      await deleteTodo(id)
      const updatedTodos = todos.filter(todo => todo.id !== id)
      setTodos(updatedTodos)
      // 保存到localStorage
      localStorage.setItem('todos', JSON.stringify(updatedTodos))
    } catch (error) {
      console.error('Error deleting todo:', error)
    }
  }

  if (isLoading) {
    return (
      <div className="card todo-card">
        <div className="card-header">
          <h3 className="card-title">任务</h3>
          <button className="btn btn-ghost" aria-label="添加任务">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
            </svg>
          </button>
        </div>
        <div className="space-y-2">
          {[1, 2, 3].map(i => (
            <div key={i} className="h-10 bg-muted rounded animate-pulse"></div>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="card todo-card">
      <div className="card-header">
        <h3 className="card-title">任务</h3>
        <button 
          className="btn btn-ghost" 
          aria-label="添加任务"
          onClick={() => setShowAddForm(!showAddForm)}
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
          </svg>
        </button>
      </div>
      {showAddForm && (
        <form onSubmit={handleAddTodo} className="mb-4 space-y-3">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="任务名称"
            className="input"
            required
          />
          <input
            type="datetime-local"
            value={inputTime}
            onChange={(e) => setInputTime(e.target.value)}
            className="input"
          />
          <input
            type="text"
            value={inputLocation}
            onChange={(e) => setInputLocation(e.target.value)}
            placeholder="地点"
            className="input"
          />
          <input
            type="text"
            value={inputPurpose}
            onChange={(e) => setInputPurpose(e.target.value)}
            placeholder="目的"
            className="input"
          />
          <div className="flex gap-2">
            <button 
              type="button" 
              className="btn btn-secondary flex-1"
              onClick={() => {
                setShowAddForm(false)
                setInputValue('')
                setInputTime('')
                setInputLocation('')
                setInputPurpose('')
              }}
            >
              取消
            </button>
            <button type="submit" className="btn btn-primary flex-1">
              添加
            </button>
          </div>
        </form>
      )}
      <div className="space-y-3">
        {todos.length === 0 ? (
          <p className="text-muted-foreground text-center py-4">
            全部完成
          </p>
        ) : (
          todos.map(todo => (
            <div key={todo.id} className={`todo-item ${todo.completed ? 'completed' : ''}`}>
              <input
                type="checkbox"
                checked={todo.completed}
                onChange={() => handleToggleTodo(todo.id, todo.completed)}
                className="checkbox"
              />
              <div className="flex-1">
                <span className="todo-content">{todo.content}</span>
                {todo.time && (
                  <div className="text-xs text-muted-foreground mt-1">
                    时间: {todo.time}
                  </div>
                )}
                {todo.location && (
                  <div className="text-xs text-muted-foreground">
                    地点: {todo.location}
                  </div>
                )}
                {todo.purpose && (
                  <div className="text-xs text-muted-foreground">
                    目的: {todo.purpose}
                  </div>
                )}
              </div>
              <button
                onClick={() => handleDeleteTodo(todo.id)}
                className="text-red-400 hover:text-red-300"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  )
}