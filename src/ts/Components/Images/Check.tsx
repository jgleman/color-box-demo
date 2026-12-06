// This is adapted from: https://heroicons.com (MIT, full license in Duplicate.tsx)

interface SVGProps {
  className: string;
}

const Check = ({ className = "h-4 w-4" }: SVGProps) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
    strokeWidth={2}
    stroke="currentColor"
    className={className}
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M4.5 12.75l6 6 9-13.5"
    />
  </svg>
);

export default Check;
