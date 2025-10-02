import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Jadwal Kuliah SI-5A',
  description: 'Jadwal Kuliah dan To-Do List',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="id">
      <body style={{ margin: 0, fontFamily: 'Arial, sans-serif' }}>
        {children}
      </body>
    </html>
  )
}
