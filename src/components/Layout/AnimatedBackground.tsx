export default function AnimatedBackground() {
  return (
    <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
      {/* Gradient blob 1 */}
      <div
        className="absolute -top-40 -right-40 w-80 h-80 md:w-[500px] md:h-[500px] bg-accent/[0.07] rounded-full blur-[100px] animate-blob"
      />
      {/* Gradient blob 2 */}
      <div
        className="absolute top-1/2 -left-40 w-72 h-72 md:w-[400px] md:h-[400px] bg-indigo-500/[0.05] rounded-full blur-[100px] animate-blob-delayed"
      />
      {/* Gradient blob 3 */}
      <div
        className="absolute -bottom-40 right-1/3 w-64 h-64 md:w-[350px] md:h-[350px] bg-blue-500/[0.05] rounded-full blur-[100px] animate-blob"
        style={{ animationDelay: '4s' }}
      />
      {/* Grid pattern overlay */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)
          `,
          backgroundSize: '60px 60px',
        }}
      />
    </div>
  );
}
