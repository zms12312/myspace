'use client'

import { signIn } from 'next-auth/react'
import { useState } from 'react'

export default function AuthForm() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    const result = await signIn('credentials', {
      email,
      password,
      redirect: false
    })

    if (result?.error) {
      setError('Invalid credentials')
    } else if (result?.ok) {
      // Redirect to home page on successful login
      window.location.href = '/'
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-zinc-50">
      <div className="w-full max-w-md">
        <div className="bg-white border border-zinc-200 shadow-sm rounded-xl p-8">
          <h2 className="text-2xl font-bold mb-6 text-center text-zinc-900">MySpace 登录</h2>
          {error && (
            <div className="bg-red-50 text-red-600 p-3 rounded mb-4">
              {error}
            </div>
          )}
          <form onSubmit={handleSubmit}>
            <div className="mb-4">
              <label className="block text-sm font-medium mb-2 text-zinc-700">邮箱</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="input w-full"
                required
              />
            </div>
            <div className="mb-6">
              <label className="block text-sm font-medium mb-2 text-zinc-700">密码</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="input w-full"
                required
              />
            </div>
            <button type="submit" className="btn btn-primary w-full">
              登录
            </button>
            <div className="mt-4 text-center">
              <p className="text-sm text-zinc-600">
                没有账号？ <a href="/register" className="text-primary hover:underline">注册</a>
              </p>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}