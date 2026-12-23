const styles = {
  primary:
    'bg-gray-900 text-white hover:bg-gray-700 dark:bg-white dark:text-gray-900 dark:hover:bg-gray-200',
  secondary:
    'border border-stone-200 bg-white text-gray-900 hover:bg-gray-100 dark:border-gray-600 dark:bg-gray-900 dark:text-white dark:hover:bg-gray-800',
}

const Button = ({ href, variant = 'primary', children }) => {
  return (
    <a
      href={href}
      className={`rounded-lg px-5 py-3 flex-nowrap md:w-auto w-full font-semibold ${styles[variant]}`}
    >
      {children}
    </a>
  )
}

export default Button