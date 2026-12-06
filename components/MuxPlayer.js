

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
        // Find the Mux player element
        const muxPlayer = muxPlayerRef.current;

        // Check if the Mux player element exists
        if (muxPlayer) {
            // Set the playback ID attribute
            muxPlayer.setAttribute('playback-id', playbackId);

            // Disable controls using CSS custom properties
            muxPlayer.style.setProperty('--controls', 'none');

            // Mute the video
            muxPlayer.setAttribute('muted', '');

            // Enable autoplay
            muxPlayer.setAttribute('autoplay', '');

            // Enable looping
            muxPlayer.setAttribute('loop', '');

            // Start at the highest rendition and never fall below 1080p, so clips
            // don't open (or re-open on each loop) blurry while adaptive streaming ramps up.
            muxPlayer.setAttribute('rendition-order', 'desc');
            muxPlayer.setAttribute('min-resolution', '1080p');
            muxPlayer.setAttribute('preload', 'auto');

            // Set border radius for the inner mux-player element
            // muxPlayer.style.borderRadius = '8px';
        }
    }, [playbackId]);

    return (
        <div className="" >
            <mux-player
                ref={muxPlayerRef}
                className="mux-player "
                style={aspectRatio ? { width: '100%', aspectRatio, ...style } : style}
                {...props}
            ></mux-player>
        </div>
    );
};

export default MuxPlayerComponent;
