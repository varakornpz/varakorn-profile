import Link from "next/link"

export default function Custom404 (){
    return(
        <div className="bg-[#0A0A0A] h-screen">
            <div className="flex flex-col items-center">
                <h1 className="text-[#FAFAFA] font-semibold sm:text-2xl sm:mt-[15%] mt-[60%] text-center">
                    Oops! Looks like you took a wrong turn. 🚀
                </h1>
                <h2 className="text-[#FAFAFA] sm:text-xl  mt-7 text-center">
                    This page is lost in space... but don't worry, you can always beam back home!
                </h2>
                <Link className="text-[#34D399] mt-7 border-2 bg-[#34D399]/10 px-3 py-2 rounded-lg border-[#34D399] hover:bg-[#34D399]/20 transition-colors" href={"/"}>
                    "Return to Home 🛸"
                </Link>
            </div>
        </div>
    )
}
