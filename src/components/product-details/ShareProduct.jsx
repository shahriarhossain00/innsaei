"use client";

import Image from "next/image";
import { useRef, useState } from "react";

const shareOptions = [
  { name: "Copy Link", icon: "share-copy.svg" },
  { name: "WhatsApp", icon: "share-whatsapp.png" },
  { name: "Facebook", icon: "share-facebook.png" },
  { name: "Messenger", icon: "share-messenger.png" },
  { name: "Instagram", icon: "share-instagram.png" },
  { name: "Telegram", icon: "share-telegram.png" },
  { name: "Imo", icon: "share-imo.png" },
];

export default function ShareProduct() {
  const dialogRef = useRef(null);
  const [message, setMessage] = useState("");

  function openDialog() {
    setMessage("");
    dialogRef.current?.showModal();
  }

  function closeDialog() {
    dialogRef.current?.close();
  }

  async function copyLink(url) {
    try {
      await navigator.clipboard.writeText(url);
      setMessage("Link copied successfully!");
    } catch {
      setMessage("Unable to copy link.");
    }
  }

  async function handleShare(platform) {
    const url = window.location.href;
    const encodedUrl = encodeURIComponent(url);
    const title = "Innsaei Salicylic Acid Acne Cleansing Foam";

    const links = {
      WhatsApp: `https://wa.me/?text=${encodeURIComponent(`${title} ${url}`)}`,
      Facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
      Telegram: `https://t.me/share/url?url=${encodedUrl}&text=${encodeURIComponent(title)}`,
    };

    setMessage("");

    if (platform === "Copy Link") {
      await copyLink(url);
      return;
    }

    if (links[platform]) {
      window.open(
        links[platform],
        "_blank",
        "noopener,noreferrer,width=650,height=550",
      );
      return;
    }

    if (navigator.share) {
      try {
        await navigator.share({ title, url });
      } catch (error) {
        if (error.name !== "AbortError") {
          await copyLink(url);
        }
      }

      return;
    }

    await copyLink(url);
  }

  return (
    <>
      <button
        type="button"
        aria-label="Share this product"
        aria-haspopup="dialog"
        onClick={openDialog}
        className="product-share-trigger absolute inset-0 z-10 cursor-pointer rounded-[1.25cqw]"
      >
        <span className="product-share-circle absolute top-[-1.125cqw] right-[-1cqw] flex size-[3cqw] items-center justify-center rounded-full">
          <span
            aria-hidden="true"
            className="product-share-icon size-[1.625cqw]"
          />
        </span>
      </button>

      <dialog
        ref={dialogRef}
        aria-labelledby="share-title"
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            closeDialog();
          }
        }}
        className="product-share-dialog m-auto w-[568px] max-w-[95vw] rounded-xl border-0 bg-white p-0 text-[#14153D]"
      >
        <div className="relative px-4 pt-5 pb-8">
          <h2
            id="share-title"
            className="text-center text-lg leading-6 font-medium tracking-[-0.02em]"
          >
            Share this product with Friends!
          </h2>

          <button
            type="button"
            aria-label="Close share popup"
            onClick={closeDialog}
            className="share-close absolute top-3 right-4 flex size-8 cursor-pointer items-center justify-center rounded-md bg-[#F0F1F3] text-[#475263]"
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M5 5L19 19M19 5L5 19"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
          </button>

          <div className="mt-8 flex items-start justify-center gap-6">
            {shareOptions.map(({ name, icon }) => (
              <button
                key={name}
                type="button"
                onClick={() => handleShare(name)}
                className="share-option flex w-14 shrink-0 cursor-pointer flex-col items-center gap-1"
              >
                <Image
                  src={`/icons/${icon}`}
                  alt=""
                  width={48}
                  height={48}
                  className="size-12 object-contain"
                />

                <span className="text-xs leading-4 font-normal tracking-[-0.02em] whitespace-nowrap text-[#2A313A]">
                  {name}
                </span>
              </button>
            ))}
          </div>

          {message && (
            <p
              role="status"
              className="mt-4 text-center text-sm font-medium text-[#009344]"
            >
              {message}
            </p>
          )}
        </div>
      </dialog>
    </>
  );
}
