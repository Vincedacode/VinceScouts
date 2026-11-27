export function Button({ children, icon: Icon, variant = 'primary', className = '', ...props }) {
  const variants = {
    primary: 'bg-blue-600 text-white shadow-lg shadow-blue-950/30 hover:bg-blue-500',
    secondary: 'surface text-soft hover-surface hover:text-main',
    ghost: 'text-muted hover-surface hover:text-main',
  }
  return <button className={`inline-flex items-center justify-center gap-2 rounded-lg px-3.5 py-2.5 text-sm font-semibold transition duration-200 disabled:cursor-not-allowed disabled:opacity-50 ${variants[variant]} ${className}`} {...props}>{Icon && <Icon size={16} strokeWidth={2} />}{children}</button>
}
