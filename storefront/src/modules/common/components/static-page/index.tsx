import React from "react"

export default function StaticPage({
  eyebrow,
  title,
  introduction,
  children,
}: {
  eyebrow: string
  title: string
  introduction: string
  children: React.ReactNode
}) {
  return (
    <div className="content-container py-12 small:py-20">
      <div className="mx-auto max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#b6202e]">
          {eyebrow}
        </p>
        <h1 className="mt-4 font-display text-4xl font-semibold tracking-[-0.035em] text-[#292321] xsmall:text-5xl">
          {title}
        </h1>
        <p className="mt-6 text-base leading-8 text-[#6f625a]">{introduction}</p>
        <div className="mt-10 flex flex-col gap-8 rounded-[2rem] border border-[#eee5dc] bg-white p-6 text-sm leading-7 text-[#6f625a] xsmall:p-10 [&_h2]:font-display [&_h2]:text-2xl [&_h2]:font-semibold [&_h2]:text-[#332a25] [&_li]:ml-5 [&_li]:list-disc [&_p]:mt-3 [&_ul]:mt-3">
          {children}
        </div>
      </div>
    </div>
  )
}
