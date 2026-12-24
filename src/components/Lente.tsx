/** Faixa azul e verde, como as lentes espelhadas do duo. */
export default function Lente({ className = '' }: { className?: string }) {
  return (
    <div aria-hidden className={`flex h-2 ${className}`}>
      <div className="flex-1 bg-azul" />
      <div className="flex-1 bg-verde" />
    </div>
  )
}
