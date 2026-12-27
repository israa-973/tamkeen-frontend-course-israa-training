import { Link } from "react-router";

const styles = {
  primary:
    "bg-gray-900 text-white hover:bg-gray-700 dark:bg-white dark:text-gray-900 dark:hover:bg-gray-200",
  secondary:
    "border border-stone-200 bg-white text-gray-900 hover:bg-gray-100 dark:border-gray-600 dark:bg-gray-900 dark:text-white dark:hover:bg-gray-800",
};

const ButtonLink = ({
  to,
  variant = "primary",
  children,
  className = "",
}) => {
  return (
    <Link
      to={to}
      className={`inline-flex items-center justify-center rounded-lg px-5 py-3 font-semibold transition-colors ${styles[variant]} ${className}`}
    >
      {children}
    </Link>
  );
};

export default ButtonLink;