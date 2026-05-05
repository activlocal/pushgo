export default function NotFound() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center text-center px-5"
      style={{ background: 'linear-gradient(160deg,#1db954,#43e97b)' }}>
      <div className="text-7xl mb-4">🌴</div>
      <h1 className="font-display text-white text-3xl mb-2">Page introuvable</h1>
      <p className="text-white/70 text-sm">
        Ce lien n'est pas valide ou la campagne a expiré.
      </p>
    </main>
  )
}
