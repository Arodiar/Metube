import { FaChevronLeft, FaChevronRight } from "react-icons/fa"
import Button from "./Button"
import { useEffect, useRef, useState } from "react"

interface CategoryPillProps {
    categories: string[]
    selectedCategory: string
    onSelect: (category: string) => void
}

const TRANSLATE_AMOUNT = 200

const CategoryPills = ({ categories, selectedCategory, onSelect }: CategoryPillProps) => {
    const [isLeftVisible, setIsLeftVisible] = useState(false)
    const [isRightVisible, setIsRightVisible] = useState(false)
    const [translate, setTranslate] = useState(0)
    const containerRef = useRef<HTMLDivElement>(null)
    useEffect(() => {
        if (containerRef.current == null) return
        const observer = new ResizeObserver(entries => {
            const container = entries[0]?.target
            if (container == null) return
            setIsLeftVisible(translate > 0)
            setIsRightVisible(translate + container.clientWidth < container.scrollWidth)
        })
        observer.observe(containerRef.current)
        return () => {
            observer.disconnect()
        }
    }, [categories, translate])
    return (
        <div ref={containerRef} className="overflow-x-hidden relative">
            <div
                
                className="flex whitespace-nowrap gap-3 transition-transform w-max"
                style={{ transform: `translateX(-${translate}px)` }}>
                {categories.map(category => (
                    <Button
                        onClick={() => onSelect(category)}
                        variant={selectedCategory === category ? "dark" : "default"}
                        className="py-1 px-3 rounded-lg whitespace-nowrap">
                        {category}
                    </Button>
                ))}
                
            </div>
            {isLeftVisible && (<div className="absolute left-0 top-1/2 -translate-y-1/2
            bg-linear-to-r from-white from-50% to-transparent w-24 h-full">
                <Button
                    variant="ghost"
                    size="icon"
                    className="h-full w-auto aspect-square p-1.5 "
                    onClick={() => {
                        setTranslate(translate => {
                            const newTranslate = translate - TRANSLATE_AMOUNT
                            if (newTranslate <= 0) return 0
                            return newTranslate
                        })
                    }}
                >
                    <FaChevronLeft />
                </Button>
            </div>
            )}
            {isRightVisible && (<div className="absolute right-0 top-1/2 -translate-y-1/2
            bg-linear-to-l from-white from-50% to-transparent w-24 h-full flex justify-end">
                <Button
                    variant="ghost"
                    size="icon"
                    className="h-full w-auto aspect-square p-1.5 "
                    onClick={() => {
                        setTranslate(translate => {

                            if (containerRef.current == null) { return translate }
                            const newTranslate = translate + TRANSLATE_AMOUNT
                            const edge = containerRef.current.scrollWidth
                            const width = containerRef.current.clientWidth
                            if (newTranslate + width >= edge) {
                                return edge - width
                            }
                            return newTranslate
                        })
                    }}>
                    <FaChevronRight />
                </Button>
            </div>
            )}
        </div>
    )
}

export default CategoryPills