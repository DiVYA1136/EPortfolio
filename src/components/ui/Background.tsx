/** Slow-drifting gradient blobs and a fading grid behind the whole page. */
export function Background() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="grid-bg absolute inset-0" />
      <div className="blob-a absolute -left-[10vw] -top-[10vh] h-[60vh] w-[60vh] rounded-full bg-ember/20 blur-[120px]" />
      <div className="blob-b absolute -right-[10vw] top-[30vh] h-[55vh] w-[55vh] rounded-full bg-sky/15 blur-[130px]" />
      <div className="blob-a absolute bottom-[-20vh] left-[30vw] h-[50vh] w-[50vh] rounded-full bg-[#ff5c8a]/10 blur-[140px]" />
    </div>
  )
}
