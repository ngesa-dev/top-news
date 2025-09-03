/** @type {import('tailwindcss').Config} */
export default {
  content: [

        "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
      screens: {
      xxs: "280px",  // ultra-small devices (rare, but your UI won’t break)
      xs:  "360px",  // small phones
      sm:  "480px",  // large phones / small portrait devices
      md:  "768px",  // tablets
      lg:  "1024px", // small laptops
      xl:  "1280px", // desktops
      "2xl":"1536px" // large/hi-res desktops
    },
    extend: {
     colors: {
        // Backgrounds
        "blueish-bg": "#0e083e",        // Main dark background
        "greenishbutton-bg": "#a2eb1c", // CTA / primary button
        "blueishbutton-bg": "#4da6c3",  // Secondary button
        "whitish-bg": "#f2f5f6",        // Light background (sections/cards)

        // Text
        "greenish-text": "#69a51c",     // Highlight / accent
        "whitish-header-text": "#d3d5dc", // Headings on dark background
        "blueish-text": "#5691cb",      // Links / sub-accents
      },

    },
  },
  plugins: [],
}

