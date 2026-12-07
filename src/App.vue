<script setup>
import photos from "./image.generated.json";

// 画像クリックで花吹雪を散らす
import confetti from "canvas-confetti";
function celebrate(event) {
    const { clientWidth, clientHeight } = document.documentElement;
    confetti({
        particleCount: 45,
        spread: 100,
        startVelocity: 24,
        origin: {
            x: event.clientX / clientWidth,
            y: event.clientY / clientHeight,
        },
        colors: ["#dcff62", "#9b64ff", "#40c6fa", "#ec54be"],
        shapes: ["star", "square"],
        disableForReducedMotion: true,
    });
}

// カーソルを光らせる
function moveGlow(event) {
    if (event.pointerType !== "mouse") return;
    const panel = event.currentTarget;
    const rect = panel.getBoundingClientRect();
    panel.style.setProperty("--glow-x", `${event.clientX - rect.left}px`);
    panel.style.setProperty("--glow-y", `${event.clientY - rect.top}px`);
    panel.style.setProperty("--glow-opacity", "1");
}
function hideGlow(event) {
    event.currentTarget.style.setProperty("--glow-opacity", "0");
}

// マウスホバーでドット絵にする
import { ref } from "vue";
import DitherShader from "./components/DitherShader.vue";

const hoveredPhotoId = ref(null);

function showDither(event, photoId) {
    if (event.pointerType === "mouse") {
        hoveredPhotoId.value = photoId;
    }
}
</script>

<template>
    <main class="neon-frame">
        <div
            class="neon-panel"
            @pointermove="moveGlow"
            @pointerleave="hideGlow"
        >
            <div class="gallery">
                <figure
                    v-for="photo in photos"
                    :key="photo.id"
                    class="gallery-item"
                >
                    <figcaption class="photo-title">
                        {{ photo.title?.trim() || "NoName.jpg" }}
                    </figcaption>
                    <div
                        class="photo-media"
                        @pointerenter="showDither($event, photo.id)"
                        @pointerleave="hoveredPhotoId = null"
                    >
                        <img
                            :src="`${photo.image.url}?fit=max&w=900&h=900`"
                            :alt="photo.alt ?? photo.image.alt ?? ''"
                            draggable="false"
                            @dragstart.prevent
                            @click="celebrate"
                        />
                        <div
                            v-if="hoveredPhotoId === photo.id"
                            class="photo-dither"
                            aria-hidden="true"
                        >
                            <DitherShader
                                :src="`${photo.image.url}?fit=max&w=900&h=900`"
                                dither-mode="noise"
                                color-mode="duotone"
                                primary-color="#3c985a"
                                secondary-color="#420000"
                                :grid-size="3"
                                :animated="true"
                            />
                        </div>
                    </div>
                </figure>
            </div>
        </div>
    </main>
</template>

<style scoped>
.neon-frame {
    padding: 6px;
    background: linear-gradient(
        115deg,
        #dcff62,
        #9b64ff,
        #40c6fa,
        #ec54be,
        #dcff62
    );
    background-size: 220% 220%;
    background-position: 0% 50%;
}
h1 {
    margin: 0;
    padding: 24px 16px 12px;
    color: #dcff62;
    font-size: clamp(28px, 8vw, 72px);
    font-weight: 900;
    line-height: 1;
    text-align: left;
}
.neon-panel {
    background: #1b1428;
    position: relative;
    overflow: clip;
}
.gallery {
    column-count: 2;
    column-gap: 8px;
    padding: 8px;
}

.gallery-item {
    break-inside: avoid;
    margin: 0 0 8px;
    border: outset 4px #aaa;
}

.photo-title {
    padding: 2px 8px;
    background: linear-gradient(to right, #010280 0%, #1084d0 100%);
    color: #fff;
    font-size: 0.875rem;
    overflow-wrap: anywhere;
    text-align: left;
    font-size: 12px;
    display: flex;
    align-items: center;
    justify-content: space-between;
}
.photo-title::after {
    content: "×";
    background-color: #adadad;
    border: outset 2px #adadad;
    font-size: 22px;
    color: #777;
    width: 16px;
    height: 16px;
    display: flex;
    align-items: center;
    justify-content: center;
}

.photo-media {
    position: relative;
}

.gallery-item img {
    display: block;
    width: 100%;
    height: auto;
}

.photo-dither {
    position: absolute;
    inset: 0;
    overflow: hidden;
    pointer-events: none;
}

@keyframes neon-sweep {
    0%,
    100% {
        background-position: 0% 50%;
    }

    50% {
        background-position: 100% 50%;
    }
}

@media (prefers-reduced-motion: no-preference) {
    .neon-frame {
        animation: neon-sweep 12s ease-in-out infinite;
    }
}
/* カーソルを光らせるスタイル */
@media (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference) {
    .neon-panel::after {
        content: "";
        position: absolute;
        top: 0;
        left: 0;
        width: 50px;
        height: 50px;
        z-index: 1;
        pointer-events: none;
        background: rgb(220 255 98 / 100%);
        border-radius: 50%;
        /* opacity: var(--glow-opacity, 0); */
        transform: translate(var(--glow-x, 0px), var(--glow-y, 0px))
            translate(-50%, -50%);
        transition:
            transform 180ms ease-out,
            opacity 180ms ease-in;
    }
}

/* 以下レスポンシブ */
@media (min-width: 600px) {
    .gallery {
        column-count: 2;
        column-gap: 16px;
        padding: 16px;
    }
    .gallery-item {
        margin-bottom: 16px;
    }
}

@media (min-width: 900px) {
    .gallery {
        column-count: 3;
    }
}
</style>
