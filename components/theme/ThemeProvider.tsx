"use client";

import React, { useEffect } from 'react';

/**
 * ThemeProvider applies brand CSS variables to the document root.
 * It reads optional data attributes for dark mode.
 * For now it simply ensures the variables defined in globals.css are active.
 */
export default function ThemeProvider({ children }: { children: React.ReactNode }) {
  // Example: you could compute colors from an image here.
  // For now we rely on CSS variables defined in globals.css.
  useEffect(() => {
    // Ensure the html element has the class for dark mode if prefers-color-scheme is dark.
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    if (prefersDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, []);

  return <>{children}</>;
}
