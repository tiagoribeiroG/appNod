module.exports = {
  content: ["./index.html", "./src/**/*.{ts,tsx,js,jsx}"],
  theme: {
    extend: {
      colors: {
        dark: {
          bg: '#1E1E1E',
          surface: '#252526',
          elevated: '#2D2D30',
          border: '#3F3F46',
          accent: '#0078D4',
          'accent-hover': '#1984D8',
          success: '#107C10',
          warning: '#FFA500',
          danger: '#E81123',
          text: {
            primary: '#FFFFFF',
            secondary: '#CCCCCC',
            muted: '#858585'
          }
        }
      },
      fontFamily: {
        sans: ['Segoe UI Variable', 'system-ui', 'sans-serif']
      }
    }
  },
  plugins: []
};
