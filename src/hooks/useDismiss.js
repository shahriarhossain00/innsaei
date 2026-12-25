import { useEffect } from "react";

export default function useDismiss(ref, isOpen, onClose) {
  useEffect(() => {
    if (!isOpen) return;

    function handlePointer(event) {
      if (!ref.current?.contains(event.target)) onClose();
    }

    function handleKey(event) {
      if (event.key === "Escape") onClose();
    }

    document.addEventListener("pointerdown", handlePointer);
    document.addEventListener("keydown", handleKey);

    return () => {
      document.removeEventListener("pointerdown", handlePointer);
      document.removeEventListener("keydown", handleKey);
    };
  }, [ref, isOpen, onClose]);
}
