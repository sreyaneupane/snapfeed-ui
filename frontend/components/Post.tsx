"use client";
import { useState } from "react";
import { Heart, MessageCircle, Repeat2, Send, Bookmark, VolumeX, Volume2, Ellipsis } from "lucide-react";
import type { posts } from "@/lib/data";
import Avatar from "./Avatar";
import Image from "next/image";

export default function Post({ post }: { post: (typeof posts)[number] }) {
    const [liked, setLiked] = useState(false);
    const [saved, setSaved] = useState(false);
    const [muted, setMuted] = useState(true);
    const likes = new Intl.NumberFormat("en", { notation: "compact" }).format(post.likes + (liked ? 1 : 0));

    return (
        <article className="mx-auto mb-10 w-full max-w-146.5">
            <div className={`relative aspect-4/5 rounded-md border border-white/15 bg-red-900 ${post.art}`}>
                <Image src={post.image} alt={post.caption} fill sizes="586px" className="rounded-md object-cover" />
                <header className="relative flex items-center gap-3 p-4">
                    <Avatar name={post.user} />
                    <div className="flex-1 text-sm">
                        <p className="font-semibold">{post.user} <span className="font-normal">• {post.time}</span></p>
                        <p>Original audio</p>
                    </div>
                    <button aria-label="Post options"><Ellipsis /></button>
                </header>
                <button onClick={() => setMuted(!muted)} aria-label={muted ? "Unmute" : "Mute"} className="absolute right-4 bottom-4 rounded-full bg-black/60 p-2">
                    {muted ? <VolumeX className="size-5" /> : <Volume2 className="size-5" />}
                </button>
            </div>
            <div className="flex items-center gap-4 p-3 font-semibold">
                <button onClick={() => setLiked(!liked)} aria-pressed={liked} aria-label="Like" className="flex gap-2">
                    <Heart className={liked ? "fill-red-500 text-red-500" : ""} /> {likes}
                </button>
                <button aria-label="Comments" className="flex gap-2"><MessageCircle /> {post.comments}</button>
                <button aria-label="Repost" className="flex gap-2"><Repeat2 /> {post.reposts}</button>
                <button aria-label="Share"><Send /></button>
                <button onClick={() => setSaved(!saved)} aria-pressed={saved} aria-label="Save" className="ml-auto">
                    <Bookmark className={saved ? "fill-white" : ""} />
                </button>
            </div>
            <p className="px-3"><b>{post.user}</b> {post.caption}</p>
        </article>
    );
}