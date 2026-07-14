document.addEventListener("DOMContentLoaded", () => {
    
    // Set up standard players
    setupMediaPlayer("mafiaAudio", "audioPlayBtn", "audioProgressContainer", "audioProgressBar");
    setupMediaPlayer("saulVideo", "videoPlayBtn", "videoProgressContainer", "videoProgressBar");
    setupMediaPlayer("pieVideo", "piePlayBtn", "pieProgressContainer", "pieProgressBar");
    setupMediaPlayer("magicVideo", "magicPlayBtn", "magicProgressContainer", "magicProgressBar");
    // Connect new video in Position 1
    setupMediaPlayer("horseVideo", "horsePlayBtn", "horseProgressContainer", "horseProgressBar");

    function setupMediaPlayer(mediaId, playBtnId, progressContainerId, progressBarId) {
        const media = document.getElementById(mediaId);
        const playBtn = document.getElementById(playBtnId);
        const progressContainer = document.getElementById(progressContainerId);
        const progressBar = document.getElementById(progressBarId);

        if (!media || !playBtn) return;

        playBtn.addEventListener("click", () => {
            if (media.paused) {
                media.play();
                playBtn.innerText = "⏸ Pause";
            } else {
                media.pause();
                playBtn.innerText = "▶ Play";
            }
        });

        media.addEventListener("timeupdate", () => {
            if (media.duration) {
                const percentage = (media.currentTime / media.duration) * 100;
                progressBar.style.width = percentage + "%";
            }
        });

        progressContainer.addEventListener("click", (e) => {
            const rect = progressContainer.getBoundingClientRect();
            const clickX = e.clientX - rect.left;
            const width = rect.width;
            const clickPercent = clickX / width;
            media.currentTime = clickPercent * media.duration;
        });
    }

    // Modal Overlays
    const saulBtn = document.getElementById("saulBtn");
    const saulOverlay = document.getElementById("saulOverlay");

    if (saulBtn && saulOverlay) {
        saulBtn.addEventListener("click", () => saulOverlay.classList.add("show-overlay"));
        saulOverlay.addEventListener("click", () => saulOverlay.classList.remove("show-overlay"));
    }

    // Interactive Notepad Window
    const notepadWindow = document.getElementById("notepadWindow");
    const notepadMinBtn = document.getElementById("notepadMinBtn");
    const notepadMaxBtn = document.getElementById("notepadMaxBtn");
    const notepadCloseBtn = document.querySelector(".close-btn-mock");
    const notepadShortcut = document.getElementById("notepadShortcut");

    if (notepadWindow) {
        if (notepadMinBtn) {
            notepadMinBtn.addEventListener("click", () => {
                notepadWindow.classList.add("minimized");
                if (notepadShortcut) notepadShortcut.style.display = "flex";
            });
        }
        if (notepadShortcut) {
            notepadShortcut.addEventListener("click", () => {
                notepadWindow.classList.remove("minimized");
                notepadShortcut.style.display = "none";
            });
        }
        if (notepadMaxBtn) {
            notepadMaxBtn.addEventListener("click", () => {
                notepadWindow.classList.toggle("maximized");
                notepadMaxBtn.innerText = notepadWindow.classList.contains("maximized") ? "🗗" : "🔳";
            });
        }
        if (notepadCloseBtn) {
            notepadCloseBtn.addEventListener("click", () => {
                notepadWindow.classList.add("minimized");
                if (notepadShortcut) notepadShortcut.style.display = "flex";
            });
        }
    }

    // Sound FX engine
    const fidgetPopSound = document.getElementById("fidgetPopSound");
    function playPopSound() {
        if (fidgetPopSound) {
            fidgetPopSound.currentTime = 0;
            fidgetPopSound.volume = 0.4;
            fidgetPopSound.play().catch(() => {});
        }
    }

    // Mash Button Action
    const popBtn = document.getElementById("popBtn");
    if (popBtn) {
        popBtn.addEventListener("click", () => {
            playPopSound();
            popBtn.style.transform = `scale(0.9) rotate(${(Math.random() - 0.5) * 15}deg)`;
            setTimeout(() => { popBtn.style.transform = ""; }, 80);
        });
    }

    // === NEW: DRAG TO TOGGLE MECHANICS ("Don't Touch") ===
    const dragTrack = document.getElementById("dragTrack");
    const dragHandle = document.getElementById("dragHandle");
    const volumeARow = document.getElementById("volumeARow");
    let isDragging = false;

    if (dragTrack && dragHandle) {
        dragHandle.addEventListener("mousedown", (e) => {
            isDragging = true;
            e.preventDefault();
        });

        window.addEventListener("mousemove", (e) => {
            if (!isDragging) return;
            const trackRect = dragTrack.getBoundingClientRect();
            let newLeft = e.clientX - trackRect.left - 10; // offset center point
            const maxRight = trackRect.width - dragHandle.offsetWidth;

            if (newLeft < 0) newLeft = 0;
            if (newLeft > maxRight) newLeft = maxRight;

            dragHandle.style.left = newLeft + "px";

            // If dragged past 70% threshold, fire trigger behavior
            if (newLeft >= maxRight * 0.7) {
                if (!dragTrack.classList.contains("triggered")) {
                    dragTrack.classList.add("triggered");
                    playPopSound();
                    
                    // Trigger shake/twitch on Volume A
                    if (volumeARow) {
                        volumeARow.classList.add("twitch-shake");
                    }
                }
            } else {
                if (dragTrack.classList.contains("triggered")) {
                    dragTrack.classList.remove("triggered");
                    if (volumeARow) volumeARow.classList.remove("twitch-shake");
                }
            }
        });

        window.addEventListener("mouseup", () => {
            if (!isDragging) return;
            isDragging = false;
            // Snap back mechanism
            dragHandle.style.transition = "left 0.2s ease";
            dragHandle.style.left = "0px";
            dragTrack.classList.remove("triggered");
            if (volumeARow) volumeARow.classList.remove("twitch-shake");
            setTimeout(() => { dragHandle.style.transition = ""; }, 200);
        });
    }

    // === NEW: INTERACTIVE DIAL ROTATION MECHANICS ===
    function setupKnob(knobId) {
        const knob = document.getElementById(knobId);
        if (!knob) return;
        let angle = 0;
        
        knob.addEventListener("click", () => {
            angle = (angle + 45) % 360;
            knob.style.transform = `rotate(${angle}deg)`;
            playPopSound();
        });
    }
    setupKnob("knob1");
    setupKnob("knob2");

    // All 8 LEDs Activation Mapping Loop
    for (let i = 1; i <= 8; i++) {
        const led = document.getElementById(`led${i}`);
        if (led) {
            led.addEventListener("click", () => {
                playPopSound();
                led.classList.toggle("active");
            });
        }
    }

    // Sliders Random Snap Noise
    document.querySelectorAll(".fidget-slider").forEach(slider => {
        slider.addEventListener("input", () => {
            if (Math.random() < 0.15) playPopSound();
        });
    });
});