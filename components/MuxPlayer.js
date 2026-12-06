

// IT WORKS

import React, { useEffect, useRef } from 'react';
// Registers the <mux-player> custom element. Without this, the player only worked on
// pages that happened to import @mux/mux-player-react somewhere else.
import '@mux/mux-player';

// aspectRatio (e.g. "1080 / 1920") reserves the video's height before it loads, so the
// box doesn't start small and then jump to full size once the video's dimensions arrive.
const MuxPlayerComponent = ({ playbackId, aspectRatio, style, ...props }) => {
    const muxPlayerRef = useRef(null);

    useEffect(() => {
        const muxPlayer = muxPlayerRef.current;
        if (!muxPlayer) return;

        // Hide controls
        muxPlayer.style.setProperty('--controls', 'none');

        // Start at the highest rendition and never fall below 1080p, so clips
        // don't open (or re-open on each loop) blurry while adaptive streaming ramps up.
        muxPlayer.setAttribute('rendition-order', 'desc');
        muxPlayer.setAttribute('min-resolution', '1080p');
        muxPlayer.setAttribute('preload', 'auto');

        // Set the video source last. iPhone Safari only autoplays a video that is already
        // muted and inline when it loads, so muted/playsinline/autoplay (rendered on the
        // element below) must be in place before the playback ID arrives.
        muxPlayer.muted = true;
        muxPlayer.setAttribute('playback-id', playbackId);
    }, [playbackId]);

    return (
        <div className="" >
            <mux-player
                ref={muxPlayerRef}
                className="mux-player "
                muted=""
                playsinline=""
                loop=""
                autoplay="muted"
                style={aspectRatio ? { width: '100%', aspectRatio, ...style } : style}
                {...props}
            ></mux-player>
        </div>
    );
};

export default MuxPlayerComponent;
