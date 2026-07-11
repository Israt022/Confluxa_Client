import { Cinzel } from "next/font/google";

const cinzel = Cinzel({
  subsets: ["latin"],
  weight: ["700"],
});
const Logo = () => {
  return (
    <div>
      <div className="relative flex h-14 w-14 items-center justify-center overflow-hidden rounded-2xl bg-white shadow-xl transition-all duration-500 group-hover:rotate-6 group-hover:scale-110">
            {/* Glow */}
            <div
                className={`${cinzel.className} relative -skew-x-6 text-3xl`}
                >
                <p className="font-bold text-orange-500">C</p>
                <p className="absolute left-1 top-1.5 font-semibold text-orange-600">
                    L
                </p>
            </div>
            {/* Decorative Circle */}
            <div className="absolute -right-2 -top-2 h-5 w-5 rounded-full bg-white/30 blur-sm" />
        </div>
    </div>
  )
}

export default Logo
