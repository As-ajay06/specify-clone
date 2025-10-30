"use client";
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion"

import { Button } from "@/components/ui/button"


import { BiCaretRight } from "react-icons/bi";

import {
    HoverCard,
    HoverCardContent,
    HoverCardTrigger,
} from "@/components/ui/hover-card"
import { IconMenu2 } from "@tabler/icons-react";

import MenuButton from "@/components/ui/menuBotton";
import { useState } from "react";




export default function Navbar() {
    const [hidden, setHidden] = useState<boolean>(false);


    const resources = [
        "Blog",
        "Customer stories",
        "Guide",
        "Documentation",
        "Help center",
    ];

    const solutions = [
        "Blog",
        "Customer stories",
        "Guide",
        "Documentation",
        "Help center",
    ];

    const toogelHandler = () => {
        setHidden((prev) => (!prev))
        console.log(hidden)
    }

    // todo : use navigation menu component in this not usehover card

    return (
        <nav>
            <div className="relative flex justify-between items-center p-2 mt-2 border-b border-zinc-800 mx-auto text-zinc-100 ">
                <p className="text-zinc-50">Specify</p>
                <div className="hidden xl:block">
                    <HoverCard>
                        <HoverCardTrigger asChild>
                            <Button variant="ghost" className="text-shadow-zinc-200">Resource</Button>
                        </HoverCardTrigger>
                        <HoverCardContent>
                            <HoverCardContent className="flex flex-col text-zinc-400">
                                {/* TODO: place icon in front of the button */}
                                {resources.map((value, index) => (<MenuButton key={index} label={value} />))}
                            </HoverCardContent>
                        </HoverCardContent>
                    </HoverCard>
                    <HoverCard>
                        <HoverCardTrigger asChild>
                            <Button variant="ghost">Solution</Button>
                        </HoverCardTrigger>
                        <HoverCardContent>
                            <HoverCardContent className="flex flex-col">
                                {/* TODO: place icon in front of the button */}
                                {solutions.map((value, index) => (<MenuButton key={index} label={value} />))}
                            </HoverCardContent>
                        </HoverCardContent>
                    </HoverCard>
                    <Button variant="ghost">Pricing</Button>
                </div>
                <div>
                    <Button size="sm" className="ring-1 hidden xl:block  ring-zinc-800 shadow-inner hover:bg-zinc-800">Sign up</Button>
                    <div onClick={toogelHandler} className="block xl:hidden">
                        <IconMenu2 />
                    </div>
                    {hidden && <div className="absolute inset-x-0 p-2 mt-2 text-zinc-100  flex-col bg-black block xl:hidden ">
                        <HoverCard>
                            <HoverCardTrigger asChild>
                                <Button variant="ghost" className="text-shadow-zinc-200 flex justify-start w-full">Resource</Button>
                            </HoverCardTrigger>
                            <HoverCardContent>
                                <HoverCardContent className="flex flex-col justify-start text-zinc-400">
                                    {/* TODO: place icon in front of the button */}
                                    {resources.map((value, index) => (<MenuButton key={index} label={value} />))}
                                </HoverCardContent>
                            </HoverCardContent>
                        </HoverCard>
                        <HoverCard>
                            <HoverCardTrigger asChild>
                                <Button variant="ghost" className="flex justify-start w-full">Solution</Button>
                            </HoverCardTrigger>
                            <HoverCardContent>
                                <HoverCardContent className="flex flex-col">
                                    {/* TODO: place icon in front of the button */}
                                    {solutions.map((value, index) => (<MenuButton key={index} label={value} />))}
                                </HoverCardContent>
                            </HoverCardContent>
                        </HoverCard>
                        <Button variant="ghost" className="flex justify-start w-full">Pricing</Button>
                    </div>}

                </div>
            </div>
        </nav >
    )

}


