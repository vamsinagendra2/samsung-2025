import './globals.css'

export const metadata = {
  title: 'Samsung',
  description: 'Modern call interface with smooth animations',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  )
}