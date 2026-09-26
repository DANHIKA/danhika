import localFont from "next/font/local";

export const sfProDisplay = localFont({
  src: [
    { path: "./fonts/SF/SF-Pro-Display-Ultralight.otf", weight: "100", style: "normal" },
    { path: "./fonts/SF/SF-Pro-Display-UltralightItalic.otf", weight: "100", style: "italic" },
    { path: "./fonts/SF/SF-Pro-Display-Thin.otf", weight: "200", style: "normal" },
    { path: "./fonts/SF/SF-Pro-Display-ThinItalic.otf", weight: "200", style: "italic" },
    { path: "./fonts/SF/SF-Pro-Display-Light.otf", weight: "300", style: "normal" },
    { path: "./fonts/SF/SF-Pro-Display-LightItalic.otf", weight: "300", style: "italic" },
    { path: "./fonts/SF/SF-Pro-Display-Regular.otf", weight: "400", style: "normal" },
    { path: "./fonts/SF/SF-Pro-Display-RegularItalic.otf", weight: "400", style: "italic" },
    { path: "./fonts/SF/SF-Pro-Display-Medium.otf", weight: "500", style: "normal" },
    { path: "./fonts/SF/SF-Pro-Display-MediumItalic.otf", weight: "500", style: "italic" },
    { path: "./fonts/SF/SF-Pro-Display-Semibold.otf", weight: "600", style: "normal" },
    { path: "./fonts/SF/SF-Pro-Display-SemiboldItalic.otf", weight: "600", style: "italic" },
    { path: "./fonts/SF/SF-Pro-Display-Bold.otf", weight: "700", style: "normal" },
    { path: "./fonts/SF/SF-Pro-Display-BoldItalic.otf", weight: "700", style: "italic" },
    { path: "./fonts/SF/SF-Pro-Display-Heavy.otf", weight: "800", style: "normal" },
    { path: "./fonts/SF/SF-Pro-Display-HeavyItalic.otf", weight: "800", style: "italic" },
    { path: "./fonts/SF/SF-Pro-Display-Black.otf", weight: "900", style: "normal" },
    { path: "./fonts/SF/SF-Pro-Display-BlackItalic.otf", weight: "900", style: "italic" },
  ],
  variable: "--font-sf-display",
  display: "swap",
});

export const sfProText = localFont({
  src: [
    { path: "./fonts/SF/SF-Pro-Text-Light.otf", weight: "300", style: "normal" },
    { path: "./fonts/SF/SF-Pro-Text-LightItalic.otf", weight: "300", style: "italic" },
    { path: "./fonts/SF/SF-Pro-Text-Regular.otf", weight: "400", style: "normal" },
    { path: "./fonts/SF/SF-Pro-Text-Medium.otf", weight: "500", style: "normal" },
    { path: "./fonts/SF/SF-Pro-Text-MediumItalic.otf", weight: "500", style: "italic" },
    { path: "./fonts/SF/SF-Pro-Text-Bold.otf", weight: "700", style: "normal" },
    { path: "./fonts/SF/SF-Pro-Text-BoldItalic.otf", weight: "700", style: "italic" },
    { path: "./fonts/SF/SF-Pro-Text-Heavy.otf", weight: "800", style: "normal" },
    { path: "./fonts/SF/SF-Pro-Text-HeavyItalic.otf", weight: "800", style: "italic" },
  ],
  variable: "--font-sf-text",
  display: "swap",
});
