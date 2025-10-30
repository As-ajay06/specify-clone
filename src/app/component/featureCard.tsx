import { Button } from "@/components/ui/button"

import { cn } from "@/lib/utils"
import { Marquee } from "@/components/magicui/marquee";

import { FaArrowCircleRight } from "react-icons/fa"

const reviews = [
    {
        name: 'to-tailwind'
    },
    {
        name: 'convert-font'
    },
    {
        name: 'kebabcasify'
    },
    {
        name: 'to-css-text-style'
    },
    {
        name: 'filter'
    },
    {
        name: 'prefix-by'
    },
]


const review1 = [
    {
        name: 'sort-by'
    },
    {
        name: 'svg-to-jsx'
    },
    {
        name: 'svgo'
    },
    {
        name: 'to-css-font-import'
    },
    {
        name: 'to-typescript-defination'
    }
]


const firstRow = reviews.slice(0, reviews.length / 2);
const secondRow = reviews.slice(reviews.length / 2);

const Card1 = ({
    name,
}: {
    name: string;
}) => {
    return (
        <figure
            className={cn(
                "relative h-full w-fit cursor-pointer overflow-hidden rounded-lg ring-1 ring-zinc-600 px-4 py-1 ",
                // light styles
                "border-gray-950/[.1] bg-gray-950/[.01] hover:bg-gray-950/[.05]",
                // dark styles
                "dark:border-gray-50/[.1] dark:bg-gray-50/[.10] dark:hover:bg-gray-50/[.15]",
            )}
        >
            <div className="flex flex-row items-center gap-1 ">
                <div className="flex flex-col">
                    <figcaption className="text-sm font-medium dark:text-white ">
                        {name}
                    </figcaption>
                </div>
            </div>
        </figure>
    );
};

function FeatureCardMarquee() {

    return (
        <div className="relative flex w-full flex-col items-center justify-center overflow-hidden text-zinc-100 rounded-b-2xl">
            <Marquee pauseOnHover className="[--duration:20s]">
                {firstRow.map((review) => (
                    <Card1 key={review.name} {...review} />
                ))}
            </Marquee>
            <Marquee reverse pauseOnHover className="[--duration:20s]">
                {secondRow.map((review) => (
                    <Card1 key={review.name} {...review} />
                ))}
            </Marquee>
            <div className="pointer-events-none absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r from-background to-transparent"></div>
            <div className="pointer-events-none absolute inset-y-0 right-0 w-1/4 bg-gradient-to-l from-background to-transparent"></div>
        </div>
    );
}


export default function FeatureCard() {
    return (
        <div className="grid grid-rows-1 md:grid-cols-2 gap-4 min-h-96">
            <div className="row-span-1 md:col-span-1 border rounded-2xl overflow-hidden">
                <div className="flex flex-col justify-center items-center pt-10 bg-[#232627] overflow-hidden">
                    <p className="text-zinc-100 text-4xl font-bold mb-8 text-center traking-tight leading-tight h-full" >Sync your token</p>
                    <p className="text-zinc-300 text-lg font-normal text-center mb-8 mx-10">Specify is natively compatible with Figma, GitHub, Notion, Raycast, and many more to come. Our REST API and CLI help you to connect even more. </p>
                    <Button className="text-zinc-950 ring-1 rounded-full bg-white hover:text-zinc-100 duration-300 ">
                        Discover All available apps<FaArrowCircleRight />
                    </Button>
                </div>
            </div>
            <div className="row-span-1 md:col-span-1 border rounded-2xl bg-[#232627] overflow-hidden">
                <div className="flex flex-col justify-center items-center pt-10 ">
                    <p className="text-zinc-100 text-4xl font-bold mb-8 text-center traking-tight leading-tight" >Customize Outputs
                    </p>
                    <p className="text-zinc-300 text-lg font-normal text-center mb-8 mx-10">Specify is natively compatible with Figma, GitHub, Notion, Raycast, and many more to come. Our REST API and CLI help you to connect even more. </p>
                    <Button className="text-zinc-950 ring-1 rounded-full bg-white hover:text-zinc-100 duration-300 ">
                        Discover All parser <FaArrowCircleRight />
                    </Button>
                    <FeatureCardMarquee />
                </div>
            </div>
        </div >
    )
}