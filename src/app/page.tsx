'use client'

export default function Home() {
  return (
    <iframe
      src="/desktop-os.html"
      title="NebulaOS"
      style={{
        position: 'fixed',
        inset: 0,
        width: '100%',
        height: '100%',
        border: 'none',
        display: 'block',
      }}
      allow="autoplay; clipboard-read; clipboard-write"
    />
  )
}
