/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        // അറബിക് ഫോണ്ടിനായി 'arabic' എന്ന പേര് നൽകുന്നു
        arabic: ['"Amiri"', "serif"], 
        // അല്ലെങ്കിൽ മോഡേൺ ലുക്കിന്: arabic: ['"Reem Kufi"', "sans-serif"],
      },
    },
  },
  plugins: [],
};