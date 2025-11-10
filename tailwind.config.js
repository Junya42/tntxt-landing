/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ["[data-theme='dark']"],
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",

    // Or if using `src` directory:
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      transitionDuration: {
        DEFAULT: "300ms",
      },
      animation: {
        fadeIn: "fadeIn 0.3s ease-out",
        scaleIn: "scaleIn 0.3s ease-out",
        scaleInText: "scaleInText 3s",
        scaleLoop: "scaleLoop 2.5s ease-in-out infinite",
        slideUpFade: 'slideUpFade 0.3s ease-out',
        slideToCenter: 'slideToCenter 0.5s ease-in-out',
        slideToLeft: 'slideToLeft 0.5s ease-in-out',
        slideToRight: 'slideToRight 0.5s ease-in-out',
        shake: 'shake 0.87s cubic-bezier(.36,.07,.19,.97) both',
      },
      keyframes: {
        fadeIn: { '0%': { opacity: 0 }, '100%': { opacity: 1 } },
        scaleIn: {
          '0%': { transform: 'scale(0.95)', opacity: 0 },
          '100%': { transform: 'scale(1)', opacity: 1 }
        },
        scaleInText: {
          '0%': { transform: 'scale(0.3)', opacity: 0 },
          '100%': { transform: 'scale(1)', opacity: 1 }
        },
        scaleLoop: {
          '0%': { transform: 'scale(1)' },
          '25%': { transform: 'scale(1.25)' },
          '50%': { transform: 'scale(1)' },
          '100%': { transform: 'scale(1)' }
        },
        slideUpFade: {
          '0%': {
            opacity: '0',
            transform: 'translateY(20px)',
          },
          '100%': {
            opacity: '1',
            transform: 'translateY(0)',
          },
        },
        slideToCenter: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(0)' }
        },
        slideToLeft: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(0)' }
        },
        slideToRight: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(0)' }
        },
        shake: {
          '10%, 90%': {
            transform: 'translate3d(-1px, 0, 0)'
          },
          '20%, 80%': {
            transform: 'translate3d(2px, 0, 0)'
          },
          '30%, 50%, 70%': {
            transform: 'translate3d(-4px, 0, 0)'
          },
          '40%, 60%': {
            transform: 'translate3d(4px, 0, 0)'
          }
        },
      },
      colors: {
        primary: {
          DEFAULT: 'hsl(var(--primary))',
          foreground: 'hsl(var(--primary-foreground))'
        },
        secondary: {
          DEFAULT: 'hsl(var(--secondary))',
          foreground: 'hsl(var(--secondary-foreground))'
        },
        accent: {
          DEFAULT: 'hsl(var(--accent))',
          foreground: 'hsl(var(--accent-foreground))'
        },
        main: {
          DEFAULT: 'hsl(var(--main))',
          foreground: 'hsl(var(--main-foreground))'
        },
        alt: {
          DEFAULT: 'hsl(var(--alt))',
          foreground: 'hsl(var(--alt-foreground))'
        },
        highlight: {
          DEFAULT: 'hsl(var(--highlight))',
          foreground: 'hsl(var(--highlight-foreground))'
        },
        neutralgray: '#8B9CA9',
        darkgray: '#41505D',
        positive: {
          DEFAULT: 'hsl(var(--positive))',
          foreground: 'hsl(var(--positive-foreground))'
        },
        negative: {
          DEFAULT: 'hsl(var(--negative))',
          foreground: 'hsl(var(--negative-foreground))'
        },
        mod: '#21F70D',
        admin: '#3A8FFF',
        verified: '#42D6E2',
        background: 'hsl(var(--background))',
        scene: 'hsl(var(--scene))',
        foreground: 'hsl(var(--foreground))',
        card: {
          DEFAULT: 'hsl(var(--card))',
          foreground: 'hsl(var(--card-foreground))'
        },
        popover: {
          DEFAULT: 'hsl(var(--popover))',
          foreground: 'hsl(var(--popover-foreground))'
        },
        muted: {
          DEFAULT: 'hsl(var(--muted))',
          foreground: 'hsl(var(--muted-foreground))'
        },
        destructive: {
          DEFAULT: 'hsl(var(--destructive))',
          foreground: 'hsl(var(--destructive-foreground))'
        },
        border: 'hsl(var(--border))',
        input: 'hsl(var(--input))',
        ring: 'hsl(var(--ring))',
        chart: {
          '1': 'hsl(var(--chart-1))',
          '2': 'hsl(var(--chart-2))',
          '3': 'hsl(var(--chart-3))',
          '4': 'hsl(var(--chart-4))',
          '5': 'hsl(var(--chart-5))'
        },
        telegram: '#0088cc',
        twitter: '#000000',
      },
      fontFamily: {
        poppins: ["Poppins", "var(--font-poppins)", "sans-serif"],
        bungee: ["Bungee", "var(--font-bungee)", "cursive"],
        sans: ["Poppins", "var(--font-poppins)", "sans-serif"],
      },
      screens: {
        "sm": '640px',
        "md": '768px',
        "lg": '1020px',
        "xl": '1280px',
        "tabletpro": "1300px",
        '2xl': '1500px',
        '3xl': '1800px',
        '4xl': '2100px',
        '5xl': '3000px',
        '6xl': '3800px',
      }
    }
  },
  plugins: [require("tailwindcss-animate")],
} 