import ProjectCaseStudy from "../../components/ProjectCaseStudy";

// Full write-up still to come (the homepage card says so); for now the page shows the
// images and videos with the short copy below.
export const tamberProject = {
    name: "TAMBER",
    headline: "Playful price gating and a thematic user profile.",
    period: "",
    role: "CONTRACT PRODUCT DESIGNER",
    tools: ["FIGMA"],
    heroPlaybackId: "q01vwp00btYbCQ00huDhd982olWMw00wbm02300IqkQrPS00Zc", // Tamber_1
    sections: [
        {
            type: "paragraph",
            header: "PROBLEM",
            body1: "How might we imbue the playfulness of Tamby in restrictive price gating?",
        },
        { type: "video", playbackId: "200unL02QANRknFeMVBEZYtqaE7Y6ZJxIX51a3vWd72qk", aspect: "2068 / 1080" }, // Tamber_2
        { type: "video", playbackId: "jwQmynZmEs3HaXi02HFllGqGDzRemF0200gO9T6sBWvAmE", aspect: "2068 / 1080" }, // Tamber_3
    ],
};

export default function Tamber() {
    return <ProjectCaseStudy {...tamberProject} />;
}
