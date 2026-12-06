import ProjectCaseStudy from "../../components/ProjectCaseStudy";

// Full write-up still to come (the homepage card says so); for now the page shows the
// images and videos with the short copy below.
export const creatorProject = {
    name: "CREATOR.CO",
    headline: "An end to end AI intervention for campaign creation, influencer matching, and outreach.",
    period: "MAY 2025 — SEP 2026",
    role: "PRODUCT DESIGNER",
    tools: ["FIGMA"],
    heroPlaybackId: "El8cFbNySMyid1ggIlyd029cI5Zi2f8E02B9GFns6300028",
    sections: [
        {
            type: "paragraph",
            header: "CONTEXT",
            body1: "I joined the team as a junior designer, before taking on the role as Product Designer.",
            body2: "The team was comprised of the head of product and I. We were heads down together drawing on insights from customers including Nike, Pokemon, and Lyft, to understand how we could use AI to dramatically cut down on the time it takes to launch an influencer campaign, while seeing that campaign smash their ROI goals.",
        },
        { type: "video", playbackId: "v00qXpafpHjN2iIAJM66F501PC4glslINZLtPApBsKaWc" }, // Creator_2
        {
            type: "paragraph",
            header: "VISUAL LANGUAGE",
            body1: "Reimagining the creator visual language for the modern age.",
        },
        { type: "video", playbackId: "nAFUXFjauoS3xVReJ3NODTcoCKiHtWS2sGfNMX01c1S4" }, // Creator_3
        {
            type: "paragraph",
            header: "WEB",
            body1: "A new web experience.",
        },
        { type: "video", playbackId: "600MizPn6mOhG1ify73paMjOayZejYv600kofVi00JodMg" }, // Creator_4
    ],
};

export default function Creator() {
    return <ProjectCaseStudy {...creatorProject} />;
}
