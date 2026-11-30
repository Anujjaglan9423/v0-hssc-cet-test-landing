// "use client";
// import { useState } from "react";
// import Image from "next/image";

// const sources: Record<string, string> = {
//   hssc: "https://media.9curry.com/uploads/organization/image/946/hssc-logo.png",
//   uksssc: "https://express.ukstories.in/compressed/images/jobs/2734.png",
//   ssc: "https://cf-images.assettype.com/edexlive/2025-07-04/70pxu587/SSCLogo.webp",
//   railway:
//     "https://slam.indianrail.gov.in/SLAM/App_Themes/CSS/assets/img/railwaylogo.png",
// };

// export default function AgencyLogo({ fallback }: { fallback: string }) {
//   const key = fallback.split("/").pop()?.replace(".svg", "") ?? "";
//   const [stage, setStage] = useState(0);
//   const source = !sources[key]
//     ? fallback
//     : stage === 0
//       ? `/exam-logos/${key}-original.${key === "ssc" ? "webp" : "png"}`
//       : stage === 1
//         ? sources[key] || fallback
//         : fallback;
//   return (
//     <Image
//       unoptimized
//       src={source}
//       width={48}
//       height={48}
//       alt=""
//       className="h-full w-full object-contain"
//       onError={() => setStage((value) => Math.min(value + 1, 2))}
//     />
//   );
// }

import Image from "next/image"

const logos: Record<string, string> = {
  hssc: "/exam-logos/hssc.png",
  uksssc: "/exam-logos/uksssc.jpeg",
  ssc: "/exam-logos/ssc.jpeg",
  railway: "/exam-logos/railway.jpeg",
  bank: "/exam-logos/bank.svg",
}

export default function AgencyLogo({
  fallback,
}: {
  fallback: string
}) {
  const key =
    fallback.split("/").pop()?.replace(/\.[^.]+$/, "") ?? ""

  const source = logos[key] || fallback

  return (
    <Image
      src={source}
      width={64}
      height={64}
      alt=""
      className="h-full w-full object-contain"
    />
  )
}