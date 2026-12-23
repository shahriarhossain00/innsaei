import Image from "next/image";

const reviews = [
  {
    id: 1,
    name: "Akash",
    message: "Imaging product Loved It 😍",
    position: "ml-6",
  },
  {
    id: 2,
    name: "Helen",
    message: "My Acne is Fading🙌",
    position: "ml-14",
  },
  {
    id: 3,
    name: "Tina",
    message: "Love this serum💕",
    position: "ml-0",
  },
  {
    id: 4,
    name: "Tina",
    message: "This Cream is magic!💝",
    position: "ml-[42px] mt-[5px]",
  },
];

export default function HeroReviews() {
  return (
    <ul
      aria-label="Customer reviews"
      className="absolute right-[7%] bottom-[12.45%] z-10 flex w-[348px] flex-col items-start gap-[26px] text-white"
    >
      {reviews.map(({ id, name, message, position }) => (
        <li
          key={id}
          className={`hero-review-card flex h-[76px] w-fit items-center gap-3 px-6 ${position}`}
        >
          <Image
            src="/images/homepage/review-product.png"
            alt=""
            width={36}
            height={36}
            className="shrink-0 object-contain"
          />

          <div className="tracking-[-0.02em]">
            <p className="text-base leading-[26px] font-light">{name}</p>

            <p className="text-lg leading-7 font-normal whitespace-nowrap">
              {message}
            </p>
          </div>
        </li>
      ))}
    </ul>
  );
}
