'use client';


export default function Footer() {
  return (
    <footer className="w-full py-6 text-center border-t border-[var(--border-color)] mt-8">
      <p className="text-xs font-medium text-[var(--text-muted)]">
        © {new Date().getFullYear()} Abdulaziz. Built with passion, code, and secure architecture.
      </p>
    </footer>
  );
}