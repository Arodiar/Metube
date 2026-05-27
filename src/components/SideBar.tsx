import type { ElementType, ReactNode } from "react"
import Button, { buttonStyles } from "./Button"
import { twMerge } from "tailwind-merge"
import { MdOutlineHome, MdOutlineLocalFireDepartment, MdOutlineShoppingBag, MdOutlineSportsGymnastics, MdOutlineSubscriptions } from "react-icons/md"
import { GiBookshelf } from "react-icons/gi"
import { Children, useState } from "react"
import { FaAngleDown } from "react-icons/fa6"
import { FaAngleUp, FaFilm, FaRegClock, FaRegLightbulb, FaRegNewspaper } from "react-icons/fa"
import { LuClapperboard, LuHistory, LuListVideo } from "react-icons/lu"
import { AiOutlinePlaySquare } from "react-icons/ai"
import { playlists, subscriptions } from "../data/sidebar"
import { IoIosRadio, IoMdMusicalNote } from "react-icons/io"
import { TbMovie } from "react-icons/tb"
import { IoGameControllerOutline, IoShirtOutline } from "react-icons/io5"
import { useSidebarContext } from "../contexts/SidebarContext"
import { PageHead } from "../layouts/PageHeader"
import { PiApplePodcastsLogoLight } from "react-icons/pi"


const SideBar = () => {
    const { isLargeOpen, isSmallOpen, close } = useSidebarContext()
    return (
        <>
            <aside className={`sticky top-0 overflow-y-auto scrollbar-hidden pb-4 flex flex-col ml-1
                ${isLargeOpen ? "lg:hidden" : "lg:flex"} `}>
                <SmallSidebarItem Icon={MdOutlineHome } title="Home" url="/" />
                <SmallSidebarItem Icon={FaFilm } title="Shorts" url="/shorts" />
                <SmallSidebarItem Icon={MdOutlineSubscriptions } title="Subscriptions" url="/subscriptions" />
                <SmallSidebarItem Icon={GiBookshelf} title="Library" url="/library" />
            </aside>
            {isSmallOpen && (
                <div onClick={close}
                    className="lg:hidden fixed inset-0 z-999 bg-secondary-dark opacity-50" />
            )}
            <aside className={`w-56 lg:sticky absolute top-0 overflow-y-auto
            scrollbar-hidden pb-4 flex-col gap-2 px-2 
            ${isLargeOpen ? "lg:flex" : "lg:hidden"} ${isSmallOpen ? "flex z-999 bg-white max-h-screen " : "hidden"}`}>
                <div className="lg:hidden pt-2 pb-4 px-2 ticky top-0 bg-white">
                    <PageHead />
                </div>
                <LargeSidebarSection >
                    <LargeSidebarItem isActive Icon_URL={MdOutlineHome } title="Home" url="/" />
                    <LargeSidebarItem Icon_URL={LuClapperboard} title="Subscriptions" url="/subscriptions" />
                </LargeSidebarSection>
                <hr />
                <LargeSidebarSection visibleItemCount={5}>
                    <LargeSidebarItem Icon_URL={GiBookshelf} title="Library" url="/library" />
                    <LargeSidebarItem Icon_URL={LuHistory} title="History" url="/history" />
                    <LargeSidebarItem Icon_URL={AiOutlinePlaySquare} title="Play" url="/play" />
                    <LargeSidebarItem Icon_URL={FaRegClock} title="Watch later" url="/playlist?list=WL" />
                    {playlists.map(playlist => (
                        <LargeSidebarItem key={playlist.id} Icon_URL={LuListVideo} title={playlist.name} url={`/playlist?list=${playlist.id}`} />
                    ))}
                </LargeSidebarSection>
                <hr />
                <LargeSidebarSection title="Subscriptions">
                    {subscriptions.map(subscription => (

                        <LargeSidebarItem key={subscription.id} Icon_URL={subscription.imgUrl} title={subscription.channelName} url={`/@${subscription.id}`} />
                    ))}
                </LargeSidebarSection>
                <hr />
                <LargeSidebarSection title="Explore">
                    <LargeSidebarItem Icon_URL={MdOutlineLocalFireDepartment } title="Trends" url="/trends" />
                    <LargeSidebarItem Icon_URL={MdOutlineShoppingBag } title="Shopping" url="/shopping" />
                    <LargeSidebarItem Icon_URL={IoMdMusicalNote} title="Music" url="/music" />
                    <LargeSidebarItem Icon_URL={TbMovie} title="Movies" url="/movies" />
                    <LargeSidebarItem Icon_URL={IoIosRadio} title="Live" url="/live" />
                    <LargeSidebarItem Icon_URL={IoGameControllerOutline} title="Games" url="/games" />
                    <LargeSidebarItem Icon_URL={FaRegNewspaper} title="News" url="/news" />
                    <LargeSidebarItem Icon_URL={MdOutlineSportsGymnastics} title="Sports" url="/sports" />
                    <LargeSidebarItem Icon_URL={FaRegLightbulb } title="Learning" url="/learning" />
                    <LargeSidebarItem Icon_URL={IoShirtOutline } title="Fashion" url="/fashion" />
                    <LargeSidebarItem Icon_URL={PiApplePodcastsLogoLight } title="Podcasts" url="/podcasts" />
                </LargeSidebarSection>
            </aside>
        </>
    )
}
interface SmallSidebarItemProps {
    Icon: ElementType
    title: string
    url: string
}
const SmallSidebarItem = ({ Icon, title, url }: SmallSidebarItemProps) => {
    return <>
        <a href={url}
            className={twMerge(
                buttonStyles({ variant: "ghost" }),
                "py-3 px-1 flex flex-col items-center rounded-lg gap-1")}>
            <Icon className="w-6 h-6" />
            <div className="text-sm">{title}</div>
        </a>
    </>
}
interface LargeSidebarSectionProps {
    children: ReactNode
    title?: string
    visibleItemCount?: number
}
const LargeSidebarSection = ({ children, title, visibleItemCount = Number.POSITIVE_INFINITY }: LargeSidebarSectionProps) => {
    const [isExpanded, setIsExpanded] = useState(false)
    const childrenArray = Children.toArray(children).flat()
    const showExpandButton = childrenArray.length > visibleItemCount
    const ButtonIcon = isExpanded ? FaAngleUp : FaAngleDown
    const visibleChildren = isExpanded ? childrenArray : childrenArray.slice(0, visibleItemCount)
    return (
        <div>
            {title && <div className="ml-4 mt-2 text-lg mb-1">{title}</div>}
            {visibleChildren}
            {showExpandButton && (
                <Button
                    onClick={() => setIsExpanded(e => !e)}
                    variant="ghost"
                    className="w-full flex items-center rounded-lg gap-4 p-3"
                >
                    <ButtonIcon className="w-6 h-6" />
                    <div>{isExpanded ? "Show Less" : "Show More"}</div>
                </Button>
            )}
        </div>
    )
}
interface LargeSidebarItemProps {
    Icon_URL: ElementType | string
    title: string
    url: string
    isActive?: boolean
}

const LargeSidebarItem = ({ Icon_URL, title, url, isActive = false }: LargeSidebarItemProps) => {
    return <a href={url} className={twMerge(buttonStyles
        ({ variant: "ghost" }), `w-full flex items-center rounded-lg gap-4 p-3 text-black
        ${isActive ? "font-bold bg-neutral-100 hover:bg-secondary" : undefined}`
    )} >
        {typeof Icon_URL === 'string' ? (<img src={Icon_URL} className="w-6 h-6 rounded-full" />) : (
            <Icon_URL className="w-6 h-6" />
        )}
        <div className="whitespace-nowrap overflow-hidden text-ellipsis">{title}</div>
    </a>
}
export default SideBar