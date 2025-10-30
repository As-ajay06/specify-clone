

export default function Footer() {


    const products = [
        "Documentation",
        "Changelog",
        "Pricing",
        "Parsers",
        "SDTF",
        "Use Cases",
        "Launch Week",
    ]

    const resources = [
        "Guide",
        "Blog",
        "Customer",
        "Help center"
    ]

    const company = [
        "Press kit",
        "Climate",
        "Jobs",
        "Contact us"
    ]

    const community = [
        "Discord",
        "Twitter",
        "GitHub",
        "Dribbble"
    ]



    return <>
        <footer>
            <div className="text-zinc-300 text-sm py-16 border-t border-b border-zinc-800 grid grid-cols-12">
                <div className="col-span-4">
                    hi there
                </div>
                <div className="col-span-2">
                    <div className="mb-6 font-semibold text-zinc-50">Product</div>
                    {products.map((value) => (<div key={value}><div className="my-2 tracking-tight hover:text-zinc-100 cursor-pointer duration-75  ">{value}</div></div>))}
                </div>

                <div className="col-span-2">
                    <div className="mb-6 font-semibold text-zinc-50">Resources</div>
                    {resources.map((value) => (<div key={value}><div className="my-2 tracking-tight hover:text-zinc-100 cursor-pointer duration-75  ">{value}</div></div>))}
                </div>
                <div className="col-span-2">
                    <div className="mb-6 font-semibold text-zinc-50">Company</div>
                    {company.map((value) => (<div key={value}><div className="my-2 tracking-tight hover:text-zinc-100 cursor-pointer duration-75  ">{value}</div></div>))}
                </div>
                <div className="col-span-2">
                    <div className="mb-6 font-semibold text-zinc-50">Community</div>
                    {community.map((value) => (<div key={value}><div className="my-2 tracking-tight hover:text-zinc-100 cursor-pointer duration-75  ">{value}</div></div>))}
                </div>
            </div>
            <div className="flex flex-row justify-between text-zinc-300 text-sm mt-4">
                <div className="flex">
                    <p className="ml-4">Privacy policy</p>
                    <p className="ml-4">Terms of Use</p>
                    <p className="ml-4">Security</p>
                </div>
                <p className="text-zinc-500 text-sm">2024 Specify - All rights reserved</p>
            </div>
        </footer>
    </>
}