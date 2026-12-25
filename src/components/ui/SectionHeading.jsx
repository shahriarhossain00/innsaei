import { libreBaskerville } from "@/app/fonts";

export default function SectionHeading({
  title,
  accent,
  relaxed = false,
  className = "",
}) {
  return (
    <h2 className={`text-[#14153D] ${className}`}>
      <span
        className={`block text-2xl leading-[1.3] font-semibold tracking-[-0.02em] md:text-[32px] md:leading-[1.3] xl:text-[3.75cqw] ${
          relaxed ? "xl:leading-[1.3333]" : "xl:leading-[1.3]"
        }`}
      >
        {title}
      </span>

      <span
        className={`${libreBaskerville.className} block text-[28px] leading-[1.3] font-normal md:text-4xl md:leading-[1.3] xl:text-[4.5cqw] ${
          relaxed ? "xl:leading-[1.4444]" : "xl:leading-[1.3]"
        }`}
      >
        {accent}
      </span>
    </h2>
  );
}
