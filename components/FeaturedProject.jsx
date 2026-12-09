import Link from "next/link";
import VideoZoom from "./videoZoom.jsx";
import MyModal from "./Modal";
import MuxPlayerComponent from "./MuxPlayer.js";

const linkUnderline =
    "relative after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:w-full after:translate-y-1 after:bg-blue-600 after:opacity-0 after:transition after:duration-150 after:ease-in-out hover:after:translate-y-0 hover:after:opacity-100";

function Placeholder() {
    return (
        <div className="rounder aspect-video w-full bg-stone-100 flex items-center justify-center hover:shadow-2xl transition-shadow duration-500">
            <span className="font-SFpro text-xxs tracking-wide text-stone-400">VIDEO COMING SOON</span>
        </div>
    );
}

// Big video card + caption row on the homepage, matching the In Search Of / Moment / Aria features.
// Desktop opens the case study in the modal; mobile links to the page.
// first: the top card on the page; on phones it sits closer to the [FEATURED PROJECTS] label.
// note: optional small grey line under the role (e.g. "WRITE-UP COMING SOON").
export default function FeaturedProject({ project, href, playbackId, mobilePlaybackId, mobileAspect, mobileCrop, title, label, context, note, first }) {
    const mobileId = mobilePlaybackId || playbackId;
    return (
        <>
            <div className="hidden md:block col-span-3 pt-10">
                {playbackId ? (
                    <VideoZoom project={project} playbackId={playbackId} />
                ) : (
                    <div className="cursor-pointer">
                        <MyModal Component={project} className="px-0">
                            <Placeholder />
                        </MyModal>
                    </div>
                )}
            </div>

            <div className={`contents md:hidden col-span-3 ${first ? "pt-4" : "pt-10"}`}>
                {/* mobileCrop centre-crops a landscape video to the portrait .cropToPortrait box */}
                <div className={mobileCrop ? "rounderFlat cropToPortrait" : "rounderFlat"}>
                    <Link href={href}>
                        {mobileId ? <MuxPlayerComponent playbackId={mobileId} aspectRatio={mobileCrop ? undefined : mobileAspect} /> : <Placeholder />}
                    </Link>
                </div>
            </div>

            <div className="grid grid-cols-2 w-full">
                <div className="text-stone-500">
                    <div className="font-SFpro text-stone-800 tracking-wide text-xxs pt-2">
                        <Link href={href} className={linkUnderline}>{title}</Link>
                    </div>
                    <div className="tracking-wide font-SFpro text-stone-400 text-xxs">
                        <div>{label}</div>
                        {note && <div className="pt-1 text-stone-300">{note}</div>}
                    </div>
                </div>
                <div className="pl-2 text-stone-500">
                    <div className="font-SFpro text-stone-800 tracking-wide text-xxs pt-2">
                        <span className={linkUnderline}>CONTEXT</span>
                    </div>
                    <div className="tracking-wide font-SFpro text-stone-400 text-xxs">{context}</div>
                </div>
            </div>
        </>
    );
}
