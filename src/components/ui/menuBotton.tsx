import { Button } from "@/components/ui/button"
import { BiCaretRight } from "react-icons/bi"


export default function MenuButton ({ label }: { label: string }) {
        return (
            <>
                <Button variant="ghost" size="sm" className="group flex justify-start text-(--my-text-color)">
                    {label}
                    <span className="opacity-0 translate-x-[-4px] transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0"><BiCaretRight /></span>
                </Button>
            </>
        )
    }