import { useEffect } from "react";

export default function BrochureModal({ open, onClose }) {
  useEffect(() => {
    if (!open) return;

    function handleKeyDown(event) {
      if (event.key === "Escape") {
        onClose();
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [open, onClose]);

  return (
    <section
      id="brochure-modal"
      className={open ? undefined : "hidden"}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <button
        id="close-brochure"
        type="button"
        aria-label="Close brochure"
        onClick={onClose}
      >
        ×
      </button>

      <div className="brochure-container">
        <img
          src="assets/brochure_new.jpeg"
          id="brochure-image"
          alt="Official IMPULZI Brochure"
          onError={(e) => console.error("Brochure image not found", e.currentTarget.src)}
        />
      </div>
    </section>
  );
}
