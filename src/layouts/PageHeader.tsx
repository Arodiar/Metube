import { CiMenuBurger, CiSearch } from "react-icons/ci"
import youtube from "../assets/youtube.png"
import Button from "../components/Button"

import { IoMdMic } from "react-icons/io"
import { FaRegBell, FaRegUser } from "react-icons/fa"
import { useState } from "react"
import { FaArrowLeftLong } from "react-icons/fa6"
import { useSidebarContext } from "../contexts/SidebarContext"
import { GoUpload } from "react-icons/go"

const PageHeader = () => {
    const [full, setFull] = useState(false)
    return (
        <div className="flex gap-10 lg:gap-20 justify-between pt-2 mb-6 mx-4">
            <PageHead hidden={full} />
            <form className={`gap-4 grow justify-center ${full ? "flex" : "hidden md:flex"}`}>
                {full && <Button onClick={() => setFull(false)}
                    type="button"
                    variant="ghost"
                    size="icon"
                    className="shrink-0">
                    <FaArrowLeftLong />
                </Button>}
                <div className="flex grow max-w-150">
                    <input
                        type="search"
                        placeholder="search"
                        className="rounded-l-full border border-secondary-border 
                    shadow-inner shadow-secondary py-1 px-4 text-lg w-full
                    focus:border-blue-600 outline-none" />
                    <Button className="py-2 px-4 border rounded-r-full 
                    border-secondary-border border-l-0 shrink-0">
                        <CiSearch />
                    </Button>
                </div>
                <Button
                    type="button"
                    size="icon"
                    className="shrink-0">
                    <IoMdMic />
                </Button>
            </form>
            <div className={`shrink-0 md:gap-2 ${full ? "hidden" : "flex"}`}>
                <Button onClick={() => setFull(true)}
                    variant="ghost"
                    size="icon" className="md:hidden">
                    <CiSearch />
                </Button>
                <Button variant="ghost"
                    size="icon" className="md:hidden">
                    <IoMdMic />
                </Button>
                <Button variant="ghost"
                    size="icon">
                    <GoUpload  />
                </Button>
                <Button variant="ghost"
                    size="icon">
                    <FaRegBell  />
                </Button>
                <Button variant="ghost"
                    size="icon">
                    <FaRegUser  />
                </Button>
            </div>
        </div>
    )
}
interface pop {
    hidden?: boolean
}
export const PageHead = ({ hidden=false }: pop) => {
    const { toggle } = useSidebarContext()
    return (
        <div className={`flex gap-4 items-center shrink-0 ${hidden ? "hidden" : "flex"}`}>
            <Button onClick={toggle} variant="ghost"
                size="icon">
                <CiMenuBurger />
            </Button>

            <a href="">
                <img src={youtube} className="h-6" />
            </a>
        </div>
    )
}

export default PageHeader