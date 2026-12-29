import { stories } from "@/lib/data";
import Avatar from "./Avatar";

export default function Stories() {
    return (
        <ul className="flex gap-6 overflow-x-auto py-6">
            {stories.map((name) => (
                <li key={name} className="flex w-26.5 shrink-0 flex-col items-center gap-2">
                    <div className="rounded-full bg-linear-to-tr from-amber-400 via-rose-500 to-fuchsia-600 p-0.75">
                        <div className="rounded-full bg-[#0d1015] p-0.75">
                            <Avatar name={name} size="size-[92px] text-3xl" />
                        </div>
                    </div>
                    <span className="w-full truncate text-center text-sm">{name}</span>
                </li>
            ))}
        </ul>
    );
}