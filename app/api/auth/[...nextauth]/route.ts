import NextAuth from 'next-auth'
import CredentialsProvider from 'next-auth/providers/credentials'

export const authOptions = {
  providers: [
    CredentialsProvider({
      name: 'Credentials',
      credentials: {
        email: { label: 'Email', type: 'email' },
        password: { label: 'Password', type: 'password' }
      },
      async authorize(credentials) {
        const users = [
          {
            id: '1',
            email: process.env.ADMIN_EMAIL || 'admin@example.com',
            password: process.env.ADMIN_PASSWORD || 'password123',
            name: 'Admin'
          },
          {
            id: '2',
            email: '17303652387@qq.com',
            password: '17303652387',
            name: 'User'
          },
          {
            id: '3',
            email: 'user1@example.com',
            password: 'password123',
            name: 'User 1'
          },
          {
            id: '4',
            email: 'user2@example.com',
            password: 'password123',
            name: 'User 2'
          }
        ]

        const user = users.find(u => u.email === credentials?.email && u.password === credentials?.password)
        
        if (user) {
          return {
            id: user.id,
            email: user.email,
            name: user.name
          }
        }

        return null
      }
    })
  ],
  session: {
    strategy: 'jwt',
    maxAge: 30 * 24 * 60 * 60 // 30 days
  },
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id
        token.email = user.email
      }
      return token
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.id as string
        session.user.email = token.email as string
      }
      return session
    }
  }
}

export const handler = NextAuth(authOptions)
export { handler as GET, handler as POST }