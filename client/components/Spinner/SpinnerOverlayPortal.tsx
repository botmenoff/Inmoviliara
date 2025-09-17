"use client";
import { useEffect, useState } from "react";
import { useSpinner } from "@/context/SpinnerContext";
import { createPortal } from "react-dom";
import SpinnerOverlay from "./SpinnerOverlay";

export default function SpinnerOverlayPortal() {
  const { isLoading } = useSpinner();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // Solo se activa en el cliente
    setMounted(true);
  }, []);

  if (!mounted || !isLoading) return null;

  return createPortal(<SpinnerOverlay />, document.body);
}
