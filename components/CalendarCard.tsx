'use client'

import { useState } from 'react'

export default function CalendarCard() {
  const [currentMonth, setCurrentMonth] = useState(new Date().getMonth())
  const [currentYear, setCurrentYear] = useState(new Date().getFullYear())
  const today = new Date()

  const monthNames = [
    '一月', '二月', '三月', '四月', '五月', '六月',
    '七月', '八月', '九月', '十月', '十一月', '十二月'
  ]

  const getDaysInMonth = (month: number, year: number) => {
    return new Date(year, month + 1, 0).getDate()
  }

  const getFirstDayOfMonth = (month: number, year: number) => {
    return new Date(year, month, 1).getDay()
  }

  const daysInMonth = getDaysInMonth(currentMonth, currentYear)
  const firstDayOfMonth = getFirstDayOfMonth(currentMonth, currentYear)
  const daysArray = []

  for (let i = 0; i < firstDayOfMonth; i++) {
    daysArray.push(null)
  }

  for (let i = 1; i <= daysInMonth; i++) {
    daysArray.push(i)
  }

  const handlePrevMonth = () => {
    if (currentMonth === 0) {
      setCurrentMonth(11)
      setCurrentYear(currentYear - 1)
    } else {
      setCurrentMonth(currentMonth - 1)
    }
  }

  const handleNextMonth = () => {
    if (currentMonth === 11) {
      setCurrentMonth(0)
      setCurrentYear(currentYear + 1)
    } else {
      setCurrentMonth(currentMonth + 1)
    }
  }

  const isToday = (day: number) => {
    return day === today.getDate() && 
           currentMonth === today.getMonth() && 
           currentYear === today.getFullYear()
  }

  return (
    <div className="card calendar-card">
      <div className="card-header">
        <h3 className="card-title">日历</h3>
        <div className="flex items-center gap-2">
          <button 
            onClick={handlePrevMonth}
            className="btn btn-ghost h-8 w-8 p-0"
            aria-label="上个月"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <button 
            onClick={handleNextMonth}
            className="btn btn-ghost h-8 w-8 p-0"
            aria-label="下个月"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>
      <div className="card-content">
        <div className="text-center mb-4">
          <h4 className="font-semibold">{monthNames[currentMonth]} {currentYear}</h4>
        </div>
        <div className="grid grid-cols-7 gap-1 mb-2">
          {['日', '一', '二', '三', '四', '五', '六'].map(day => (
            <div key={day} className="text-center text-sm text-muted-foreground">
              {day}
            </div>
          ))}
        </div>
        <div className="grid grid-cols-7 gap-1">
          {daysArray.map((day, index) => {
            if (!day) {
              return <div key={index} className="h-10"></div>
            }
            return (
              <div 
                key={day} 
                className={`h-10 flex items-center justify-center rounded-full ${isToday(day) ? 'bg-indigo-100 text-indigo-800 font-medium' : ''}`}
              >
                {day}
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}