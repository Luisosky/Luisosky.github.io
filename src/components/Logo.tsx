export const Logo = () => {
  return (
    <svg
      className="w-8 h-8 text-gray-900 dark:text-white transition-colors"
      viewBox="0 0 64 64"
      fill="none"
      aria-label="Luis Carlos Calderón"
    >
      <rect
        x="3"
        y="3"
        width="58"
        height="58"
        rx="15"
        className="fill-gray-100 dark:fill-neutral-900 stroke-gray-300 dark:stroke-neutral-700"
        strokeWidth="2.2"
      />
      <path
        d="M17 20V44H29M47 26.5C45.3 22.8 41.8 20.5 37.8 20.5C31.8 20.5 27.5 25.3 27.5 32C27.5 38.7 31.8 43.5 37.8 43.5C41.8 43.5 45.3 41.2 47 37.5"
        stroke="currentColor"
        strokeWidth="4.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};
