import { writeFile } from "node:fs/promises";
import { loadEnv } from "vite";

const env = loadEnv("production", process.cwd(), "MICROCMS_");
const domain = env.MICROCMS_SERVICE_DOMAIN;
const apiKey = env.MICROCMS_API_KEY;

if (!domain || !apiKey) {
    throw new Error("サービスIDとAPIキーを設定してください。");
}

const url = new URL(`https://${domain}.microcms.io/api/v1/image`);
url.searchParams.set("fields", "id,title,alt,image");
url.searchParams.set("orders", "system:default");
url.searchParams.set("limit", "100");

const photos = [];

while (true) {
    url.searchParams.set("offset", String(photos.length));

    const response = await fetch(url, {
        headers: { "X-MICROCMS-API-KEY": apiKey },
    });

    if (!response.ok) {
        throw new Error(
            `作品を取得できませんでした（HTTP ${response.status}）。`,
        );
    }

    const { contents, totalCount } = await response.json();
    photos.push(...contents);

    if (photos.length >= totalCount || contents.length === 0) break;
}

const output = new URL("../src/image.generated.json", import.meta.url);
await writeFile(output, JSON.stringify(photos, null, 2) + "\n");

console.log(`${photos.length}件の作品を取得しました。`);
