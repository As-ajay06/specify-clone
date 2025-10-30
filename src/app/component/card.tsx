import { Button } from "@/components/ui/button";
import { FaArrowCircleRight } from "react-icons/fa";

export default function Card() {
    return <div className="w-3xl h-96 ring-1 ring-zinc-700 rounded-xl overflow-hidden">
        <div className="grid grid-cols-3">
            <div className="col-span-1 h-96 border-r relative bg-black border-zinc-700">
                <div className="w-full absolute h-60 bg-radial-[at_0%_0%] from-green-400 to-black to-85%"></div>
                <div className="w-full h-60"></div>
                <div className="flex justify-center mt-10">
                    <Button className="text-zinc-950 ring-1 rounded-full bg-white hover:text-zinc-100 duration-300" >Case study <FaArrowCircleRight /></Button>
                </div>

            </div>
            <div className="col-span-2 ">
                <div className="flex flex-col pl-10 pt-10">
                    <p className="text-lg font-medium text-zinc-100">Name</p>
                    <p className="text-lg font-normal text-zinc-500">sub heading</p>
                    <div className="text-lg font-normal text-zinc-100 mt-4">
                        description
                    </div>
                </div>
            </div>
        </div>
    </div>
}