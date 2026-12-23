import Image from "next/image";
import Link from "next/link";
import { libreBaskerville } from "@/app/fonts";

export default function BrandFeatureCard({
  title,
  subtitle,
  description,
  icon,
  image,
  decoration,
  href,
  alignRight = false,
}) {
  return (
    <article
      className={`@container relative isolate overflow-hidden rounded-3xl ${
        alignRight ? "bg-[#81CAE4]" : "bg-[#31A65B]"
      }`}
    >
      {alignRight && (
        <>
          <div className="absolute inset-0 bg-[#429DB8]" />

          <div className="absolute inset-0 bg-[linear-gradient(120deg,#75BDD4_0%,#429DB8_42%,#429DB8_75%,#54ABC2_100%)]" />

          <div className="absolute -top-[4.267%] left-[4.082%] size-[23.724cqw] rounded-full bg-[#FFD3D4] opacity-70 blur-[11.435cqw]" />

          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_20%_30%,rgba(255,255,255,0.14),transparent_45%)]" />
        </>
      )}

      {decoration && (
        <Image
          src={decoration}
          alt=""
          width={alignRight ? 464 : 535}
          height={alignRight ? 318 : 692}
          sizes={
            alignRight
              ? "(min-width: 1920px) 232px, 13vw"
              : "(min-width: 1920px) 535px, 28vw"
          }
          className={`pointer-events-none absolute h-auto mix-blend-luminosity ${
            alignRight
              ? "right-0 bottom-0 w-[29.592%] opacity-50"
              : "-top-[35.467%] -left-[21.429%] w-[68.24%] rotate-180 opacity-[0.12]"
          }`}
        />
      )}

      <Image
        src={image}
        alt=""
        width={alignRight ? 455 : 375}
        height={alignRight ? 455 : 375}
        sizes={
          alignRight
            ? "(min-width: 1920px) 385px, 21vw"
            : "(min-width: 1920px) 375px, 20vw"
        }
        className={`pointer-events-none absolute ${
          alignRight
            ? "top-0 left-0 h-auto w-[49%] object-contain"
            : "top-0 left-[53.699%] h-full w-auto object-cover [mask-image:linear-gradient(to_right,transparent_0%,black_32%)]"
        }`}
      />

      <div
        className={`absolute top-[10.133%] flex flex-col gap-[3.061cqw] text-white ${
          alignRight
            ? "right-[5.102%] w-[55.357%] items-end text-right"
            : "left-[5.102%] w-[55.995%] items-start text-left"
        }`}
      >
        <Image
          src={icon}
          alt=""
          width={48}
          height={48}
          className="size-[6.122cqw]"
        />

        <div className="flex w-full flex-col gap-[1.531cqw]">
          <h3>
            <span className="block text-[3.061cqw] leading-[1.3] font-semibold tracking-[-0.02em]">
              {title}
            </span>

            <span
              className={`${libreBaskerville.className} mt-[0.51cqw] block text-[4.082cqw] leading-[1.3] font-normal ${
                alignRight ? "tracking-normal" : "tracking-[-0.02em]"
              }`}
            >
              {subtitle}
            </span>
          </h3>

          <p className="text-[2.296cqw] leading-[1.444] font-normal tracking-[-0.02em] text-[#F0F1F3]">
            {description}
          </p>
        </div>

        <Link
          href={href}
          className="group mt-[1.02cqw] inline-flex items-center gap-[1.531cqw] text-[2.551cqw] leading-[1.4] font-medium tracking-[-0.02em]"
        >
          <span className="underline underline-offset-[0.2em]">
            Explore Ingredients
          </span>

          <Image
            src="/icons/arrow-right.svg"
            alt=""
            width={24}
            height={24}
            className="size-[3.061cqw] brightness-0 invert transition-transform duration-300 group-hover:translate-x-1"
          />
        </Link>
      </div>
    </article>
  );
}
