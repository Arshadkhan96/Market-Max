import { Link } from "react-router-dom";

export default function ShopButton({ to = "/", children = "Shop Now" }) {
  return (
    <Link
      to={to}
      className="group relative inline-flex items-center gap-2.5 overflow-hidden rounded-full bg-white py-1.5 pl-1.5 pr-6 text-[15px] font-medium text-neutral-900 transition duration-500 hover:text-white active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff3b14]"
    >
      {/* red circle that grows on hover */}
      <span
        aria-hidden="true"
        className="absolute left-1.5 top-1.5 h-11 w-11 rounded-full bg-[#ff3b14] transition-transform duration-500 group-hover:scale-[8]"
      />

      {/* arrow circle */}
      <span className="relative z-10 flex h-11 w-11 items-center justify-center rounded-full text-white transition-all duration-500 group-hover:-rotate-45 group-hover:bg-white group-hover:text-[#ff3b14]">
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <line x1="5" y1="12" x2="19" y2="12" />
          <polyline points="12 5 19 12 12 19" />
        </svg>
      </span>

      <span className="relative z-10">{children}</span>
    </Link>
  );
}