export default function Button({ as: Comp = "button", href, onClick, children, variant = "primary", className = "", ...rest }) {
  const base = "inline-flex items-center justify-center rounded-2xl px-5 py-3 text-sm font-semibold transition shadow-soft focus:outline-none focus:ring-2 focus:ring-emerald-500/40"
  const styles = {
    primary: "bg-emerald-600 text-white hover:bg-emerald-700",
    secondary: "bg-slate-900 text-white hover:bg-slate-800",
    ghost: "bg-white text-slate-900 ring-1 ring-slate-200 hover:bg-slate-50",
  }

  return (
    <Comp
      href={href}
      onClick={onClick}
      className={`${base} ${styles[variant] || styles.primary} ${className}`}
      {...rest}
    >
      {children}
    </Comp>
  )
}
