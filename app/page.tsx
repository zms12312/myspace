import { getServerSession } from 'next-auth/next'
import AuthForm from '@/components/AuthForm'
import LinkCard from '@/components/LinkCard'
import TodoCard from '@/components/TodoCard'
import CalendarCard from '@/components/CalendarCard'
import QuickNoteCard from '@/components/QuickNoteCard'
import Header from '@/components/Header'
import { authOptions } from './api/auth/[...nextauth]/route'

export default async function Home() {
  const session = await getServerSession(authOptions)

  if (!session) {
    return <AuthForm />
  }

  return (
    <div className="min-h-screen">
      <Header session={session} />
      <main>
        <div className="dashboard-grid">
          <TodoCard />
          <CalendarCard />
          <LinkCard
            title="n8n Workflow"
            description="Automation workflow tool"
            url="https://n8n.io"
            icon="⚡"
          />
          <LinkCard
            title="Whiteboard"
            description="Collaborative drawing tool"
            url="https://excalidraw.com"
            icon="✏️"
          />
          <LinkCard
            title="Server Status"
            description="Monitor your servers"
            url="https://status.example.com"
            icon="📊"
          />
          <LinkCard
            title="ChatGPT"
            description="AI assistant"
            url="https://chat.openai.com"
            icon="🤖"
          />
          <QuickNoteCard />
        </div>
      </main>
    </div>
  )
}