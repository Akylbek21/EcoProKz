export function Toast({ message }: { message: string }) {
  if (!message) return null

  return (
    <div className="fixed bottom-6 right-6 z-50 rounded-3xl bg-slate-950 px-5 py-4 text-sm text-white shadow-xl shadow-slate-950/30">
      {message}
    </div>
  )
}
