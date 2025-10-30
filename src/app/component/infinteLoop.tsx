
export default function InfinteLoop() {
    return (
        <>
            <div className="flex animate-infinte-scroll bg-black  overflow-hidden " >
                <ul className="flex justify-between w-full text-zinc-200 ">
                    <li >facbooke</li>
                    <li >microsoft</li>
                    <li >google</li>
                    <li >linkedin</li>
                    <li >meta</li>
                    <li >openAI</li>
                </ul>
                <ul className="flex justify-between w-full text-zinc-200" aria-hidden="true">
                    <li >facbooke</li>
                    <li >microsoft</li>
                    <li >google</li>
                    <li >linkedin</li>
                    <li >meta</li>
                    <li >openAI</li>
                </ul>
            </div>
        </>
    )
}