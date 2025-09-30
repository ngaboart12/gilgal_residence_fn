

export const metadata = {
  title: 'Admin Dashboard - Gilgal Residence',
  description: 'Hotel management system for Gilgal Residence',
}

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="">
      <body>{children}</body>
    </html>
  )
}
