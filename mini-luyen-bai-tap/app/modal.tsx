// modal.tsx
"use client";

import React, { useEffect } from "react";
import { createPortal } from "react-dom";

type ModalProps = {
  open: boolean;
  onClose: () => void;
  children?: React.ReactNode;
};

export function Modal({ open, onClose, children }: ModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    // khóa cuộn nền khi modal mở
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [open, onClose]);

  if (!open) return null;

  // Tạo portal để modal luôn nổi trên cùng
  return createPortal(
    <div
      className="fixed inset-0 z-50 flex items-center justify-center"
      aria-modal="true"
      role="dialog"
      onClick={onClose} // click nền đóng
    >
      {/* overlay */}
      <div
        className="absolute inset-0"
        // dùng inline style để chắc chắn màu và opacity đúng
        style={{ backgroundColor: "rgba(50,50,50,0.5)" }}
      />

      {/* nội dung modal */}
      <div
        className="relative rounded-2xl -ml-5 p-6 w-[520px] max-w-[95%]"
        onClick={(e) => e.stopPropagation()} // tránh click trong modal làm đóng
      >
        <button
          aria-label="Close"
          onClick={onClose}
          className="absolute right-3 top-7 text-gray-500 hover:text-gray-700"
          style={{background:"none", color:"black"}}
        >
          ✕
        </button>

        {/* Nếu bạn muốn dùng nội dung mặc định */}
        {children ?? (
          <div className="m-2">
            <h1 className="text-lg font-semibold">Hiện ra rồi</h1>
            <p className="mt-2 text-sm text-gray-600">
              Đây là modal đơn giản — thay nội dung trong <code>children</code> nếu muốn.
            </p>
          </div>
        )}
      </div>
    </div>,
    // NOTE: đảm bảo đang chạy client, document có sẵn
    document.body
  );
}
