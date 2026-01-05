export const metadata = {
  title: 'Rick and Morty App',
  description: 'Aplicación para explorar personajes de Rick and Morty',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  )
}
