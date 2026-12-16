import './globals.css'

export const metadata = {
  title: 'Banner Editor',
  description: 'Click-to-edit banner designer',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
