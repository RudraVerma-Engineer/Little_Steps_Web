export default function Footer() {
  return (
    <footer className="mt-16 border-t border-ink/10 bg-white">
      <div className="mx-auto max-w-6xl px-5 py-10 text-sm text-ink/60">
        <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
          <p className="font-display text-lg font-semibold text-moss-dark">🌱 Little Steps</p>
          <p>Trusted daycare booking for busy families.</p>
          <p>© {new Date().getFullYear()} Little Steps. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
