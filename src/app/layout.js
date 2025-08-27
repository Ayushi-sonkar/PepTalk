import './globals.css'

export const metadata = {
  title: 'PepTalk - Your Mental Health Companion',
  description: 'Compassionate AI mental health support with crisis detection, personalized coping strategies, and emotional validation.',
  keywords: 'mental health, emotional support, crisis help, coping strategies, AI companion',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>💙</text></svg>" />
      </head>
      <body className="antialiased bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-100 min-h-screen">
        {children}
      </body>
    </html>
  )
}