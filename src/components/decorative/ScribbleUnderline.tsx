/* ===============================
   Decorative Scribble Underline
================================ */

export default function ScribbleUnderline() {
    return (
        <svg 
            viewBox="0 0 400 36"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-5 left-[8%] w-[82%] text-hot-gossip"
        >
            <path 
                d="
                    M 5 14
                    C 65 4, 270 2, 370 5
                    C 415 7, 350 10, 295 12
                    C 225 15, 145 17, 120 21
                    C 102 24, 147 24, 167 27
                    C 183 30, 160 32, 151 33
                "
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
            />

        </svg>
    );
}