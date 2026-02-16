/**
 * GridOverlay Component
 * Displays a fixed 12-column Swiss grid system across the entire viewport
 * Provides visual mathematical structure for the Dark Swiss Modernism aesthetic
 */
export function GridOverlay() {
  return (
    <div
      className="fixed inset-0 z-0 pointer-events-none"
      aria-label="Decorative grid overlay"
    >
      <div className="h-full max-w-screen-2xl mx-auto grid grid-cols-6 md:grid-cols-12 gap-4 px-4">
        {Array.from({ length: 12 }).map((_, i) => (
          <div
            key={i}
            className="border-l border-off-white hidden md:block"
            style={{ opacity: 0.05 }}
          />
        ))}
        {Array.from({ length: 6 }).map((_, i) => (
          <div
            key={`mobile-${i}`}
            className="border-l border-off-white md:hidden"
            style={{ opacity: 0.05 }}
          />
        ))}
      </div>
    </div>
  )
}
