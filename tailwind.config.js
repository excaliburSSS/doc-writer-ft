/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}", // ✅ 让Tailwind扫描你的组件
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}
