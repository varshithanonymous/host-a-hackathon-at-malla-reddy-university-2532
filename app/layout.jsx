import './globals.css'

export const metadata = {
  title: 'Host A Hackathon At Malla Reddy University - Complete Guide',
  description: 'Comprehensive guide and insights about host a hackathon at malla reddy university',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-gray-50">
        {children}
      </body>
    </html>
  )
}