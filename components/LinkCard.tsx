'use client'

import React, { useState, useEffect } from 'react'

interface LinkCardProps {
  title: string
  description: string
  url: string
  icon?: string
}

export default function LinkCard({ title: initialTitle, description: initialDescription, url: initialUrl, icon }: LinkCardProps) {
  const [isEditing, setIsEditing] = useState(false)
  const [title, setTitle] = useState(initialTitle)
  const [description, setDescription] = useState(initialDescription)
  const [url, setUrl] = useState(initialUrl)
  
  // 从localStorage读取保存的数据
  useEffect(() => {
    const getSavedLink = () => {
      try {
        const savedLinks = JSON.parse(localStorage.getItem('linkCards') || '[]')
        const savedLink = savedLinks.find((link: any) => link.initialUrl === initialUrl)
        return savedLink || { title: initialTitle, description: initialDescription, url: initialUrl }
      } catch (error) {
        console.error('Error reading from localStorage:', error)
        return { title: initialTitle, description: initialDescription, url: initialUrl }
      }
    }
    
    const savedLink = getSavedLink()
    setTitle(savedLink.title)
    setDescription(savedLink.description)
    setUrl(savedLink.url)
  }, [initialTitle, initialDescription, initialUrl])

  const handleSave = () => {
    setIsEditing(false)
    // 保存到localStorage实现持久化
    try {
      const savedLinks = JSON.parse(localStorage.getItem('linkCards') || '[]')
      const existingIndex = savedLinks.findIndex((link: any) => link.initialUrl === initialUrl)
      
      if (existingIndex >= 0) {
        savedLinks[existingIndex] = {
          initialTitle,
          initialDescription,
          initialUrl,
          title,
          description,
          url,
          icon
        }
      } else {
        savedLinks.push({
          initialTitle,
          initialDescription,
          initialUrl,
          title,
          description,
          url,
          icon
        })
      }
      
      localStorage.setItem('linkCards', JSON.stringify(savedLinks))
    } catch (error) {
      console.error('Error saving to localStorage:', error)
    }
  }

  if (isEditing) {
    return (
      <div className="card link-card">
        <div className="flex justify-between items-start">
          <div className="link-card-icon">
            {icon}
          </div>
          <div className="flex gap-2">
            <button 
              className="btn btn-secondary" 
              onClick={() => setIsEditing(false)}
            >
              取消
            </button>
            <button 
              className="btn btn-primary" 
              onClick={handleSave}
            >
              保存
            </button>
          </div>
        </div>
        <div className="mt-4 space-y-2">
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="input"
            placeholder="名称"
          />
          <input
            type="text"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="input"
            placeholder="描述"
          />
          <input
            type="url"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            className="input"
            placeholder="网址"
          />
        </div>
      </div>
    )
  }

  return (
    <div className="card link-card">
      <div onClick={() => setIsEditing(true)} style={{ cursor: 'pointer' }}>
        <div className="link-card-icon">
          <button 
            className="w-full h-full flex items-center justify-center" 
            onClick={(e) => {
              e.stopPropagation()
              window.open(url, '_blank', 'noopener noreferrer')
            }}
            title="跳转"
          >
            {icon}
          </button>
        </div>
        <h3 className="link-card-title">{title}</h3>
        <p className="text-sm text-muted-foreground mt-1">{description}</p>
      </div>
      <div className="absolute bottom-4 right-4">
        <button 
          className="btn btn-ghost h-8 w-8 p-0" 
          onClick={(e) => {
            e.stopPropagation()
            setIsEditing(true)
          }}
          title="编辑"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
          </svg>
        </button>
      </div>
    </div>
  )
}