import { motion as m } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import Paragraph from "./paragraph";
import MuxPlayerComponent from "./MuxPlayer";

// Shows the Mux video when a playback ID is set, otherwise a same-shaped placeholder
// so the page still looks intentional before the video is uploaded.
// aspect (e.g. "2068 / 1080") is for videos that aren't 16:9, so they show whole
// instead of being boxed into 16:9 with black bars.
export function ProjectVideo({ playbackId, aspect, className = "rounder" }) {
    if (playbackId) {
        return (
            <div className={className} style={aspect ? { aspectRatio: aspect } : undefined}>
                <MuxPlayerComponent playbackId={playbackId} aspectRatio={aspect} />
            </div>
        );
    }
    return (
        <div className={`${className} aspect-video w-full bg-stone-100 flex items-center justify-center`}>
            <span className="font-SFpro text-xxs tracking-wide text-stone-400">VIDEO COMING SOON</span>
        </div>
    );
}

// Data-driven case study page, laid out like the Aria page.
// `sections` is a list of blocks: { type: "paragraph", header, body1, body2 },
// { type: "video", playbackId }, or { type: "images", images: [importedPng, ...] }.
export default function ProjectCaseStudy({ name, headline, period, role, tools = [], heroPlaybackId, sections = [] }) {
    return (
        <m.main className="w-full h-full">
            <div className="bg-white rounded-md">
                <div className="px-4">
                    <div className="block md:hidden px-4">
                        <Link href="/">
                            <div className="text-xxs font-AvenirHeavy text-stone-600 py-2">
                                BRENDAN MCKAY <br></br>PRODUCT DESIGNER
                            </div>
                        </Link>
                    </div>

                    <div className="max-w-2xl">
                        <div className="text-[0.6rem] text-stone-400 font-AvenirHeavy pt-64">{name}</div>
                        <m.h1 className="text-[1.2rem] md:text-3xl text-left tracking-loose font-Avenir text-stone-700 leading-relaxed md:leading-tight mt-5 pb-5">
                            {headline}
                        </m.h1>
                    </div>
                </div>

                <div className="px-4">
                    <ProjectVideo playbackId={heroPlaybackId} />
                </div>

                <div className="px-4">
                    <div className="md:grid lg:grid-cols-5 grid-cols-1 gap-6">
                        <div className="col-start-1 col-span-2">
                            <h2 className="text-stone-800 text-xxs font-SFpro pt-2">{period}</h2>
                            <h2 className="text-stone-400 font-SFpro text-xxs pb-20 md:pb-0">{role}</h2>
                        </div>

                        {tools.length > 0 && (
                            <div className="hidden md:block">
                                <div className="font-SFpro text-stone-800 tracking-wide text-xxs pt-2">TOOLS</div>
                                <div className="font-SFpro text-stone-400 text-xxs">
                                    {tools.map((tool) => (
                                        <div key={tool}>{tool}</div>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                </div>

                {sections.map((section, i) => {
                    if (section.type === "video") {
                        return (
                            <div key={i} className="px-4 pt-4">
                                <ProjectVideo playbackId={section.playbackId} aspect={section.aspect} />
                            </div>
                        );
                    }
                    if (section.type === "images") {
                        return (
                            <div key={i} className="grid md:grid-cols-2 gap-4 py-4 px-4">
                                {section.images.map((img, j) => (
                                    <Image key={j} className="w-full" src={img} alt="" />
                                ))}
                            </div>
                        );
                    }
                    return <Paragraph key={i} header={section.header} body1={section.body1} body2={section.body2} />;
                })}
                {/* Space between the last block and the bottom of the white panel */}
                <div className="pb-4" />
            </div>

            {/* Joined to the sheet above (overlapping its rounded corners) so the blurred page
                doesn't show through a gap; a hairline marks the start of the addendum. */}
            <div className="relative -mt-2 pt-2 bg-white w-full rounded-md pb-10">
                <div className="mx-4 mb-10 border-t border-stone-200" />
                <div className="bg-hero-pattern2 bg-cover">
                    <Paragraph
                        header="ADDENDUM"
                        body1="Thanks for stopping by — I have so much more to share about my process and approach to this project. Send me a message and let's make impactful design together."
                    />
                </div>
            </div>
        </m.main>
    );
}
