function Button({
  children,
  type = "button",
  bgcolor = "bg-gradient-to-r from-indigo-600 to-violet-600",
  textColor = "text-white",
  className = "",
  ...props
}) {
  return (
    <button
      type={type}
      className={`px-5 py-2.5 rounded-xl font-medium shadow-md shadow-indigo-500/20 transition duration-200 hover:-translate-y-0.5 hover:shadow-lg active:translate-y-0 disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:translate-y-0 ${bgcolor} ${textColor} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}

export default Button;
