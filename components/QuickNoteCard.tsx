'use client'

import { useState } from 'react'

export default function QuickNoteCard() {
  const [notes, setNotes] = useState([
    { id: '1', title: 'GitHub 仓库', url: 'https://github.com' },
    { id: '2', title: 'AWS 控制台', url: 'https://aws.amazon.com/console/' }
  ])

  return (
    <div className="card quick-note-card">
      <div className="card-header">
        <h3 className="card-title">快速链接</h3>
      </div>
      <div className="card-content">
        <div className="space-y-3">
          {notes.map(note => (
            <a
              key={note.id}
              href={note.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 p-3 rounded-lg hover:bg-secondary transition-colors"
            >
              <svg className="w-4 h-4 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
              <span>{note.title}</span>
            </a>
          ))}
        </div>
      </div>
    </div>
  )
}