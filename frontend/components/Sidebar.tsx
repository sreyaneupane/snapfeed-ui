import { Aperture, House, Clapperboard, Send, Search, Heart, CircleUser, Images, Menu } from "lucide-react";

const items = [
    [House, "Home"], [Clapperboard, "Clips"], [Send, "Messages"], [Search, "Search"],
    [Heart, "Notifications"], [CircleUser, "Profile"],
] as const;

export default function Sidebar() {
    return (
        <nav className="fixed inset-x-0 bottom-0 z-20 flex justify-around bg-[#0d1015] py-2 md:inset-y-0 md:right-auto md:w-22.5 md:flex-col md:items-center md:justify-between md:py-10">
            <Aperture className="hidden size-8 md:block" aria-label="Snapfeed" />
            <div className="contents md:flex md:flex-col md:gap-10">
                {items.map(([Icon, label]) => (
                    <button key={label} aria-label={label} title={label} className="rounded-lg p-1 hover:bg-white/10">
                        <Icon className="size-7" />
                    </button>
                ))}
                <button aria-label="More apps" className="hidden p-1 md:mt-24 md:block"><Images className="size-7" /></button>
            </div>
            <button aria-label="Menu" className="hidden md:block"><Menu className="size-8" /></button>
        </nav>
    );
}