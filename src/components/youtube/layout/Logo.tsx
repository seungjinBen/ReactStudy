import { Link } from "react-router-dom";

export default function Logo() {
  return (
    <Link
      to="/"
      className="flex items-center shrink-0 px-3 py-1.5 rounded-md select-none
                 "
    >
      <span
        className="font-logo text-2xl font-black italic leading-none tracking-tight
                   text-[#1e6fe0] text-outline-white [font-stretch:115%]"
      >
        Penta
      </span>
      <span
        className="font-logo ml-1.5 text-lg font-medium italic uppercase leading-none
                   tracking-tight text-gray-500 [font-stretch:125%]"
      >
        Music
      </span>
    </Link>
  );
}
