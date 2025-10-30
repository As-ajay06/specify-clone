import Image from "next/image";
import { Button } from "@/components/ui/button"

import { cn } from "@/lib/utils"
import { Marquee } from "@/components/magicui/marquee";
import mn1 from '../../../public/mn1.jpg'
import mn2 from '../../../public/mn2.jpg'


import { FaArrowCircleRight } from "react-icons/fa"

function MiniCard() {
    return (
        <div className="w-40 h-40 rounded-xl overflow-hidden">
            <Image src={mn1} alt="monkeyOne" className="" />
        </div>
    )
}

function MiniCard1() {
    return <div className="w-40 h-40 ring-4 ring-zinc-900 rounded-xl overflow-hidden ">
        <div className="flex flex-col">
            <Image src={mn2} alt="monkeyTwo"/>
        </div>
    </div>
}



function FeatureCardMarquee() {

    return (
        <div className="relative flex w-full flex-col items-center justify-center overflow-hidden text-zinc-100 rounded-2xl">
            <Marquee className="[--duration:10s]">
                {/* here will come mini cards */}
                <MiniCard />
                <MiniCard1 />
            </Marquee>
            <div className="pointer-events-none absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r from-background"></div>
            <div className="pointer-events-none absolute inset-y-0 right-0 w-1/4 bg-gradient-to-l from-background"></div>
        </div>
    );
}


export default function LastFooterCard() {
    return (
        <div className="grid grid-rows-2 p-2 xl:grid-cols-2 gap-4 min-h-96 py-40">
            <div className="row-span-1 xl:bg-transparent xl:col-span-1 ring-1 ring-zinc-400 rounded-2xl overflow-hidden">
                <div className="flex flex-col justify-center items-center mt-10">
                    <p className="text-zinc-100 text-3xl font-semibold mb-8 text-center traking-tight leading-tight" >Design tokens and assets</p>
                    <p className="text-zinc-300 text-lg font-normal text-center mb-8 mx-10">Specify supports colors, text styles, shadows, dimensions, bitmaps, vectors, font files, and many more. All of them are automatically synced and updated. </p>
                    <Button className="text-zinc-950 ring-1 rounded-full bg-white hover:text-zinc-100 duration-300 ">
                        View documentation<FaArrowCircleRight />
                    </Button>
                    <div className="my-10">
                        <FeatureCardMarquee />
                    </div>
                </div>
            </div>
            <div className="row-span-1 xl:col-span-1 ring-1 ring-zinc-400 rounded-2xl overflow-hidden">
                <div className="flex flex-col justify-center items-center mt-10">
                    <p className="text-zinc-100 text-3xl font-semibold mb-8 text-center traking-tight leading-tight" >Export production-ready code
                    </p>
                    <p className="text-zinc-300 text-lg font-normal text-center mb-8 mx-10">Use our templates to generate design tokens for any platform, ranging from CSS, Tailwind, React to React Native, Flutter, Style Dictionary and more.   </p>
                    <Button className="text-zinc-950 ring-1 rounded-full bg-white hover:text-zinc-100 duration-300 ">
                        Discover our templates <FaArrowCircleRight />
                    </Button>
                </div>
                <div className=" relative z-10">
                    <div className="absolute inset-x-0 ml-20 mt-10 rounded-lg translate-x-2 overflow-hidden">
                        <div className="tracking-tight flex gap-x-0.5 bg-[#212526] text-zinc-100 text-sm pb-0.5">
                            <button className=" px-2 py-2 flex justify-center items-center bg-[#292d2e]">Output</button>
                            <button className=" px-2 py-2 flex justify-center items-center bg-violet-600">CSS</button>
                            <button className=" px-2 py-2 flex justify-center items-center bg-[#292d2e]">React</button>
                            <button className=" px-2 py-2 flex justify-center items-center bg-[#292d2e]">Tailwind</button>
                            <button className=" px-2 py-2 flex justify-center items-center bg-[#292d2e]">SCSS</button>
                        </div>
                        <div id="arvo-regular" className="text-zinc-300 font-arvo bg-[#2b2f30] pl-4">
                            <p><span className="text-zinc-500 pr-4 font-abel">01</span>:root  </p>
                            <p><span className="text-zinc-500 pr-6 font-abel">02</span>  /* COLOR */ </p>
                            <p><span className="text-zinc-500 pr-4 font-abel">03</span> --black: rgb(30, 33, 43);</p>
                            <p><span className="text-zinc-500 pr-4 font-abel">04</span> --blue: rgb(87, 124, 254); </p>
                            <p><span className="text-zinc-500 pr-4 font-abel">05</span>  --green: rgb(88, 205, 82);</p>
                            <p><span className="text-zinc-500 pr-4 font-abel">06</span>  --grey: rgb(204, 213, 225);</p>
                            <p><span className="text-zinc-500 pr-4 font-abel">07</span>  --orange: rgb(255, 142, 5);</p>
                            <p><span className="text-zinc-500 pr-4 font-abel">08</span>  --red: rgb(245, 72, 63);</p>
                            <p><span className="text-zinc-500 pr-4 font-abel">09</span>  --white: rgb(255, 255, 255)</p>       
                        </div>
                    </div>
                </div>
            </div>
        </div >
    )
}