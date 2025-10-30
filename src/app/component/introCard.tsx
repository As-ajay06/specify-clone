
export default function IntroCard() {
    return (
        <div className="w-96 h-72 rounded-xl px-10 py-6 bg-cyan-400">
            <p className="text-xl">Title</p>
            <p className="text-lg font-medium text-zinc-100">Description</p>
            <p><ProfileCard /></p>
        </div>
    )
}


const ProfileCard = () => {
    return (
        <div className="flex flex-row">
            <p>image</p>
            <div className="flex flex-col">
                <p>name</p>
                <p>position</p>
            </div>

        </div>
    )
}