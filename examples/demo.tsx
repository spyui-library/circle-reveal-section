import CircleRevealSection from "@/components/circle-reveal-section";

function Scene({src,title,description}: {src:string;title:string;description:string}) {
  return <div className="relative grid h-full w-full place-items-center overflow-hidden text-center text-white">
    <img src={src} alt="" className="absolute inset-0 h-full w-full object-cover" />
    <div className="absolute inset-0 bg-black/30" />
    <div className="relative max-w-3xl px-8"><h2 className="mb-5 text-5xl font-bold md:text-7xl">{title}</h2><p className="text-lg md:text-xl">{description}</p></div>
  </div>;
}

export default function Example() {
  return <CircleRevealSection backgroundContent={<Scene src="/demo/circle-reveal-section/before.svg" title="Discover a new horizon" description="Scroll to reveal a new perspective." />} revealContent={<Scene src="/demo/circle-reveal-section/after.svg" title="A new perspective" description="An immersive landscape appears through the circular mask." />} />;
}
