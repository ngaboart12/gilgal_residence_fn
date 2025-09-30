import '../globals.css'

export const metadata = {
  title: 'Gilgal Residence - Luxury Accommodation',
  description: 'Experience premium living at Gilgal Residence with our luxury rooms and apartments',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
