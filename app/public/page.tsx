import LinkCard from '@/components/LinkCard'
import CalendarCard from '@/components/CalendarCard'
import QuickNoteCard from '@/components/QuickNoteCard'

export default function PublicPage() {
  return (
    <div className="min-h-screen">
      <header className="header">
        <div className="header-content">
          <div className="header-left">
            <h1 className="logo">我的工作台</h1>
          </div>
          <div className="header-right">
            <a 
              href="/" 
              className="btn btn-primary"
            >
              登录
            </a>
          </div>
        </div>
      </header>
      <main>
        <div className="dashboard-grid">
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
