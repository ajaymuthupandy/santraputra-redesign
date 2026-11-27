"use client";

import Image from "next/image";
import dynamic from "next/dynamic";

const HeroDepthPhoto = dynamic(() => import("./HeroDepthPhoto"), {
  ssr: false,
  loading: () => (
    <div className="scene-loading">
      <Image src="/images/home-06.webp" alt="A private balcony overlooking the tropical garden at Santra Putra" fill unoptimized sizes="(max-width: 767px) 100vw, 54vw" />
    </div>
  ),
});

export default function HeroScene() {
  return <HeroDepthPhoto />;
}
