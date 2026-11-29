import React, { useEffect, useRef, useState } from "react";

const BOOKING_EMBED_URL =
  "https://sync-crm.vercel.app/embed/book/book-ath-demo-jygl?transparent=1";

const DemoModal = ({ isOpen, onClose }) => {
  const dialogRef = useRef(null);
  const [isLoaded, setIsLoaded] = useState(false);

  // Sync React open state with native <dialog> top-layer modal
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen) {
      setIsLoaded(false);
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  // Light-dismiss fallback for browsers without native <dialog closedby="any"> support (e.g., Safari)
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || "closedBy" in HTMLDialogElement.prototype) return;

    const isOutsideDialog = (e) => {
      const rect = dialog.getBoundingClientRect();
      return (
        e.clientX < rect.left ||
        e.clientX > rect.right ||
        e.clientY < rect.top ||
        e.clientY > rect.bottom
      );
    };

    let pressedOutside = false;

    const handlePointerDown = (e) => {
      pressedOutside = isOutsideDialog(e);
    };

    const handlePointerUp = (e) => {
      if (pressedOutside && isOutsideDialog(e)) {
        dialog.close();
      }
      pressedOutside = false;
    };

    dialog.addEventListener("pointerdown", handlePointerDown);
    dialog.addEventListener("pointerup", handlePointerUp);

    return () => {
      dialog.removeEventListener("pointerdown", handlePointerDown);
      dialog.removeEventListener("pointerup", handlePointerUp);
    };
  }, []);

  const handleDialogClose = () => {
    const dialog = dialogRef.current;
    if (dialog) {
      dialog.returnValue = "";
    }
    if (isOpen) {
      onClose();
    }
  };

  return (
    <dialog
      ref={dialogRef}
      className="ath-modal-dialog"
      closedby="any"
      aria-labelledby="ath-modal-title"
      onClose={handleDialogClose}
    >
      {/* Modal Header */}
      <div className="ath-modal-topbar">
        <div className="ath-modal-brand-group">
          <div className="ath-modal-icon-badge" aria-hidden="true">
            <i className="bi bi-calendar2-check-fill" />
          </div>
          <div>
            <h1 id="ath-modal-title" className="ath-modal-title">
              Book ATH APPS Demo Session
            </h1>
            <p className="ath-modal-subtitle">
              Select a convenient time to explore tailored workflows and platform capabilities.
            </p>
          </div>
        </div>

        <button
          type="button"
          className="ath-modal-close-btn"
          onClick={() => dialogRef.current?.close()}
          aria-label="Close booking modal"
          autoFocus
        >
          <i className="bi bi-x-lg" />
        </button>
      </div>

      {/* Embedded Booking Scheduler */}
      <div className="ath-modal-embed-body">
        {isOpen && (
          <div
            className="ath-modal-embed-frame-wrap"
            style={{ width: "100%", maxWidth: "960px", margin: "0 auto" }}
          >
            {!isLoaded && (
              <div className="ath-modal-embed-loader" role="status" aria-live="polite">
                <div className="ath-modal-spinner" aria-hidden="true" />
                <span>Loading booking calendar…</span>
              </div>
            )}
            <iframe
              id="sync-collab-booking-book-ath-demo-jygl"
              title="Book ATH APPS Demo Session"
              src={BOOKING_EMBED_URL}
              width="100%"
              height="740"
              style={{
                width: "100%",
                border: "none",
                overflow: "hidden",
                borderRadius: "16px",
                boxShadow: "0 10px 25px -5px rgba(0,0,0,0.05)",
              }}
              className={`ath-modal-embed-iframe ${isLoaded ? "is-loaded" : ""}`}
              loading="lazy"
              allowTransparency="true"
              onLoad={() => setIsLoaded(true)}
            />
          </div>
        )}
      </div>
    </dialog>
  );
};

export default DemoModal;
