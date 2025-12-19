'use client'

export default function OfflineReloadButton({
  className,
  children,
}: {
  className?: string
  children: string
}) {
  return (
    <button
      type="button"
      onClick={() => window.location.reload()}
      className={className}
    >
      {children}
    </button>
  )
}
