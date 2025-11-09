import './globals.css'

export const metadata = {
  title: 'Bungo Stray Dogs - Literary Legacy',
  description: 'Authors behind the characters',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
