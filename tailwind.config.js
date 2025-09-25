/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {colors: {
      "ikusi-text": "#001c33",
      "ikusi-green": "#00bc70",
      "ikusi-green-dark": "#009b77",
      "ikusi-gray-dark": "#949494",
      "ikusi-gray-light": "#f5f5f5",
      "ikusi-danger": "#c02b0a",
      },},
  },
  plugins: [],
}
