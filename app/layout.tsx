import './globals.css'
import { Outfit } from 'next/font/google'

const outfit = Outfit({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
})

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={outfit.className}>
        <div className="min-h-screen bg-gray-50 overflow-x-hidden">
          <div className="flex-1 p-6 overflow-x-hidden">
            {children}
          </div>
        </div>
      </body>
    </html>
  )
}
