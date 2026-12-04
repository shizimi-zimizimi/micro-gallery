<script setup>
import photos from "./image.generated.json";
</script>

<template>
    <main>
        <div class="gallery">
            <div v-for="photo in photos" :key="photo.id" class="gallery-item">
                <img
                    :src="photo.image.url"
                    :alt="photo.alt ?? photo.image.alt ?? ''"
                />
            </div>
        </div>
    </main>
</template>

<style scoped>
.gallery {
    column-count: 2;
    column-gap: 8px;
    padding: 8px;
}

.gallery-item {
    break-inside: avoid;
    margin-bottom: 8px;
}

.gallery-item img {
    display: block;
    width: 100%;
    height: auto;
}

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
