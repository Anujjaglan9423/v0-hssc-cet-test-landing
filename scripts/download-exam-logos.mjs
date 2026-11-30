// import { mkdir, writeFile } from "node:fs/promises";
// const sources = {
//   "hssc": "https://media.9curry.com/uploads/organization/image/946/hssc-logo.png",
//   "uksssc": "https://express.ukstories.in/compressed/images/jobs/2734.png",
//   "ssc": "https://cf-images.assettype.com/edexlive/2025-07-04/70pxu587/SSCLogo.webp",
//   "railway": "https://slam.indianrail.gov.in/SLAM/App_Themes/CSS/assets/img/railwaylogo.png"
// };
// await mkdir("public/exam-logos", { recursive: true });
// for (const [key, url] of Object.entries(sources)) {
//  try {
//   const r = await fetch(url, { signal: AbortSignal.timeout(20000) });
//   if (!r.ok || !r.headers.get("content-type")?.startsWith("image/")) throw new Error(`Unexpected response: ${r.status}`);
//   const ext = key === "ssc" ? "webp" : "png";
//   const b = Buffer.from(await r.arrayBuffer());
//   if (ext === "png" ? !b.subarray(0,8).equals(Buffer.from([137,80,78,71,13,10,26,10])) : b.toString("ascii",8,12) !== "WEBP") throw new Error("Unexpected image format");
//   await writeFile(`public/exam-logos/${key}-original.${ext}`, b);
//   console.log(`Saved ${key}`);
//  } catch (e) { console.error(`${key}: ${e.message}`); process.exitCode = 1; }
// }

import { mkdir, writeFile } from "node:fs/promises";
const sources = {
  "hssc": "https://media.9curry.com/uploads/organization/image/946/hssc-logo.png",
  "uksssc": "https://express.ukstories.in/compressed/images/jobs/2734.png",
  "ssc": "https://cf-images.assettype.com/edexlive/2025-07-04/70pxu587/SSCLogo.webp",
  "railway": "https://slam.indianrail.gov.in/SLAM/App_Themes/CSS/assets/img/railwaylogo.png"
};
await mkdir("public/exam-logos", { recursive: true });
for (const [key, url] of Object.entries(sources)) {
 try {
  const r = await fetch(url, { signal: AbortSignal.timeout(20000) });
  if (!r.ok || !r.headers.get("content-type")?.startsWith("image/")) throw new Error(`Unexpected response: ${r.status}`);
  const ext = key === "ssc" ? "webp" : "png";
  const b = Buffer.from(await r.arrayBuffer());
  if (ext === "png" ? !b.subarray(0,8).equals(Buffer.from([137,80,78,71,13,10,26,10])) : b.toString("ascii",8,12) !== "WEBP") throw new Error("Unexpected image format");
  await writeFile(`public/exam-logos/${key}-original.${ext}`, b);
  console.log(`Saved ${key}`);
 } catch (e) { console.error(`${key}: ${e.message}`); process.exitCode = 1; }
}