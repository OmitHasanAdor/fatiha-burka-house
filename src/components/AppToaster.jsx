"use client";

import { Toaster } from "react-hot-toast";

export default function AppToaster() {
  return (
    <Toaster
      position="top-center"
      toastOptions={{
        duration: 2500,
        style: {
          background: "#0B1A2E",
          color: "#F5F0E6",
          border: "1px solid #1E2A44",
          borderRadius: "12px",
          fontSize: "14px",
        },
        success: {
          iconTheme: {
            primary: "#C9B896",
            secondary: "#0A1628",
          },
        },
        error: {
          iconTheme: {
            primary: "#e57373",
            secondary: "#0A1628",
          },
        },
      }}
    />
  );
}