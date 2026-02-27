'use client'

import { useState, useEffect } from 'react'
import { signOut } from 'next-auth/react'

interface HeaderProps {
  session: any
}

export default function Header({ session }: HeaderProps) {
  const [currentTime, setCurrentTime] = useState(new Date())
  const [editMode, setEditMode] = useState(false)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date())
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  const [showDropdown, setShowDropdown] = useState(false)
  const formattedTime = currentTime.toLocaleTimeString('zh-CN', {
    hour: '2-digit',
    minute: '2-digit'
  })

  const userInitial = session.user?.email?.charAt(0) || '用'

  const handleSignOut = async () => {
    await signOut({ redirect: true, callbackUrl: '/' })
  }

  return (
    <header className="header">
      <div className="header-content">
        <div className="header-left">
          <h1 className="logo">我的工作台</h1>
        </div>
        <div className="header-right">
          <span className="time-display">{formattedTime}</span>
          <div className="flex items-center gap-2">
            <span className="text-sm text-muted-foreground">编辑</span>
            <label className="switch">
              <input 
                type="checkbox" 
                checked={editMode}
                onChange={() => setEditMode(!editMode)}
              />
              <span className="slider"></span>
            </label>
          </div>
          <div className="relative" onClick={() => setShowDropdown(!showDropdown)}>
            <div className="avatar">
              {userInitial}
            </div>
            {showDropdown && (
              <div className="absolute right-0 top-full mt-2 w-48 bg-white border border-zinc-200 rounded-lg shadow-md py-2">
                <button 
                  className="w-full text-left px-4 py-2 hover:bg-zinc-50" 
                  onClick={handleSignOut}
                >
                  退出登录
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  )
}