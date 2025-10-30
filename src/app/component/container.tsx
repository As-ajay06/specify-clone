
import React from "react"

export default function Container ({children, className } : { children: React.ReactNode, className? : string }) {
    return (
        <div className={`${className} max-w-5xl font-inter mx-auto`}>
            {children}
        </div>
    )
} 