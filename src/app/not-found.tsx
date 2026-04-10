import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] text-center px-6">
      <h2 className="text-6xl md:text-8xl font-serif text-ink mb-4">404</h2>
      <p className="text-xl text-ink-secondary mb-10 max-w-sm">This page doesn&apos;t exist or has been moved.</p>
      
      <Link 
        href="/"
        className="inline-flex items-center justify-center gap-2 px-8 py-3.5 text-base font-medium text-surface bg-ink rounded-full hover:bg-accent transition-colors"
      >
        <ArrowLeft className="w-4 h-4" /> Go home
      </Link>
    </div>
  )
}
