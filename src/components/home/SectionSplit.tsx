import React from "react";

interface SectionSplitProps {
  title: string;
  children: React.ReactNode;
  imageSrc?: string;
  imageAlt?: string;
  imageNode?: React.ReactNode;
  titleAccent?: string;
}

export default function SectionSplit({
  title,
  children,
  imageSrc,
  imageNode,
  imageAlt = "",
  titleAccent = "◆◆",
}: SectionSplitProps) {
  return (
    <section className="flex flex-col w-full max-w-6xl mx-auto my-16 overflow-hidden rounded-3xl shadow-2xl bg-white">
      <div className="flex flex-col md:flex-row h-[450px]">
        <div className="w-full md:w-1/2 overflow-hidden">
          {imageNode ? (
            imageNode
          ) : (
            <img
              src={imageSrc}
              alt={imageAlt}
              className="w-full h-full object-cover"
            />
          )}
        </div>

        <div className="w-full md:w-1/2 bg-[#1E2A62] p-12 text-white flex flex-col justify-center">
          <div className="flex items-center gap-4 mb-8">
            <span className="text-[#C5A059] text-xl leading-none">{titleAccent}</span>
            <h2 className="text-3xl font-serif font-bold text-[#C5A059]">{title}</h2>
            <span className="text-[#C5A059] text-xl leading-none">{titleAccent}</span>
          </div>
          <div className="space-y-6">{children}</div>
        </div>
      </div>
    </section>
  );
}
