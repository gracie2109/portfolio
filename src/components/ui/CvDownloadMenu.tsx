"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { useTranslation } from "react-i18next";
import type { CvOption } from "@/utils/resumeDownload";

interface CvDownloadMenuProps {
  options: CvOption[];
  triggerClassName: string;
  children: ReactNode;
  align?: "center" | "end";
}

export default function CvDownloadMenu({
  options,
  triggerClassName,
  children,
  align = "center",
}: CvDownloadMenuProps) {
  const { t } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    const onPointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setIsOpen(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };

    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen]);

  if (!options.length) return null;

  // Nothing to choose from: keep it a one-click download.
  if (options.length === 1) {
    return (
      <a className={triggerClassName} href={options[0].url}>
        {children}
      </a>
    );
  }

  return (
    <div className="cv-menu" ref={rootRef}>
      <button
        type="button"
        className={triggerClassName}
        aria-expanded={isOpen}
        onClick={() => setIsOpen((prev) => !prev)}
      >
        {children}
        <span aria-hidden="true"> ▾</span>
      </button>

      {isOpen && (
        <ul className={`cv-menu-list cv-menu-list--${align}`}>
          {options.map((option) => (
            <li key={option.lang}>
              <a
                className="cv-menu-item"
                href={option.url}
                onClick={() => setIsOpen(false)}
              >
                {t(option.labelKey)}
              </a>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
