"use client"

import {Bars2Icon} from "@heroicons/react/24/solid";
import {useState} from "react";

export const HeaderComponent = () => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className="fixed right-0 left-0 p-3 z-10">
            <header className="flex items-center justify-between">
                <h1 className="text-2xl font-bold">Avengers Assemble</h1>
                <Bars2Icon className={`size-9 `} data-is-open={isOpen} />
            </header>
        </div>
    )
}