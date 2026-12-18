"use client";

import { useEffect } from "react";

export function PortfolioAnchor() {
  useEffect(() => {
    const { hash, search } = window.location;
    if (["#about", "#projects", "#contact", "#home"].includes(hash)) {
      window.location.replace(`/portfolio${search}${hash}`);
    }
  }, []);

  return null;
}
