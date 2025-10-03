"use client"

import {moviesData} from "@/constant/data";
import Image from "next/image";
import {useEffect, useState} from "react";

export const ScrollerComponent = () => {
    const [hoveredImage, setHoveredImage] = useState<string | null>(null);
    const [isSelected, setIsSelected] = useState<boolean>(false);

    useEffect(() => {
        if(hoveredImage != null) setIsSelected(true);
    }, [hoveredImage]);

    return (
        <div className="h-dvh w-96">
            {moviesData.map((item, index) => (
                <div key={index}
                     className="relative h-full"
                     data-isactive={isSelected && item.movieTitle === hoveredImage}
                     onMouseLeave={() => setHoveredImage(null)}
                     onMouseEnter={() => setHoveredImage(item.movieTitle)}
                >
                    <Image
                        alt={item.movieTitle}
                        src={item.poster}
                        fill
                        // className="object-cover"
                        quality={100}
                    />
                    <div className={`absolute inset-0 bg-black/60 ${isSelected && item.movieTitle === hoveredImage ? `visible` : `invisible`}`}></div>
                </div>
            ))}
        </div>
    )
}