/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Bricolage Grotesque"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      colors: {
        ink: '#1c1917', paper: '#faf6f0', card: '#ffffff', line: '#ece3d8', mute: '#8c8175',
        ember: { DEFAULT:'#ea580c', light:'#fb923c', dark:'#c2410c' },
        moss: { 50:'#f0fdf4',100:'#dcfce7',300:'#86efac',500:'#22c55e',600:'#16a34a',700:'#15803d',900:'#14532d' },
      },
      boxShadow: { soft: '0 1px 2px rgba(28,25,23,.04), 0 10px 34px -14px rgba(28,25,23,.18)', lift: '0 14px 44px -14px rgba(28,25,23,.26)' },
      borderRadius: { '4xl': '2rem', '5xl': '2.75rem' },
      keyframes: { fadeUp: { '0%':{opacity:0,transform:'translateY(14px)'},'100%':{opacity:1,transform:'none'} }, pop: { '0%':{transform:'scale(.8)',opacity:0},'100%':{transform:'scale(1)',opacity:1} } },
      animation: { fadeUp:'fadeUp .6s cubic-bezier(.2,.7,.2,1) both', pop:'pop .3s cubic-bezier(.2,.9,.3,1.3) both' },
    },
  },
  plugins: [],
}
