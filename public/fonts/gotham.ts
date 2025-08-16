import localFont from "next/font/local";

export const gotham = localFont({
  src: [
    {
      path: "./gotham/Gotham-Thin.woff2",
      weight: "100",
      style: "normal",
    },
    {
      path: "./gotham/Gotham-ExtraLight.woff2",
      weight: "200",
      style: "normal",
    },
    {
      path: "./gotham/Gotham-Light.woff2",
      weight: "300",
      style: "normal",
    },
    {
      path: "./gotham/Gotham-Book.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "./gotham/Gotham-Medium.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "./gotham/Gotham-Ultra.woff2",
      weight: "950",
      style: "normal",
    },
  ],
  variable: "--font-gotham",
  display: "swap",
  preload: true,
});
