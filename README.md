# Carewell Dental Clinic 🦷

A modern, premium dental clinic website built with React and Vite. Features a beautiful dark/light mode, smooth animations, and a fully responsive design.

![Carewell Dental Clinic](https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=1200&h=400)

## ✨ Features

- **🎨 Modern UI/UX**: Premium design with smooth animations using Framer Motion
- **🌓 Dark/Light Mode**: Seamless theme switching with persistent user preference
- **📱 Fully Responsive**: Optimized for all devices (mobile, tablet, desktop)
- **📅 Booking System**: Interactive appointment booking with service selection and time slots
- **🔍 Scroll Spy Navigation**: Active section highlighting and smooth scrolling
- **⚡ Fast Performance**: Built with Vite for lightning-fast development and production builds
- **♿ Accessible**: WCAG AA compliant design with semantic HTML

## 🚀 Quick Start

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/nabil24024004/Carewell-Dental-clinic-template-01.git

# Navigate to project directory
cd Carewell-Dental-clinic-template-01

# Install dependencies
npm install

# Run development server
npm run dev
```

The application will open at `http://localhost:5173`

## 📂 Project Structure

```
Carewell-Dental-Clinic/
├── docs/                    # Documentation files
├── public/                  # Static assets
├── src/
│   ├── components/          # React components
│   │   ├── Booking/        # Booking system
│   │   ├── Contact/        # Contact section
│   │   ├── Hero/           # Hero section
│   │   ├── Location/       # Location with map
│   │   ├── Reviews/        # Testimonials
│   │   ├── Services/       # Services showcase
│   │   └── Header/         # Navigation
│   ├── App.jsx             # Main app component
│   ├── App.css             # Global styles
│   └── main.jsx            # Entry point
├── index.html
└── package.json
```

## 🎨 Design System

### Color Palette

- **Primary**: Purple gradient (#8B5CF6 → #A855F7)
- **Accent**: Pink (#F472B6)
- **Backgrounds**: Dynamic light/dark modes
- **Text**: High-contrast for readability

### Typography

- **Headings**: Sora (800 weight)
- **Body**: Inter (400-600 weight)

### Key Design Principles

- **Premium Aesthetics**: Bold, intentional design choices
- **Motion Design**: Purposeful animations that enhance UX
- **Accessibility First**: WCAG AA compliance
- **Mobile-First**: Responsive from 320px to 4K

## 🛠️ Technologies

- **React 18** - UI framework
- **Vite** - Build tool
- **Framer Motion** - Animation library
- **Lucide React** - Icon system
- **Vanilla CSS** - Styling with CSS variables

## 📋 Available Scripts

```bash
# Development server
npm run dev

# Production build
npm run build

# Preview production build
npm run preview

# Lint code
npm run lint
```

## 🌐 Sections

1. **Hero** - Eye-catching introduction with CTAs
2. **Services** - Dental services showcase
3. **About** - Clinic information and values
4. **Reviews** - Patient testimonials
5. **Booking** - Interactive appointment system
6. **Location** - Contact information and map
7. **Contact** - Contact form and details

## 🎯 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 📱 Responsive Breakpoints

- **Mobile**: 320px - 480px
- **Tablet**: 481px - 768px
- **Desktop**: 769px - 1024px
- **Large Desktop**: 1025px+

## 🔧 Configuration

### Theme Customization

Edit CSS variables in `src/App.css`:

```css
:root {
  --color-accent-purple: #8B5CF6;
  --color-accent-pink: #F472B6;
  --spacing-unit: 8px;
  --font-heading: 'Sora', sans-serif;
  --font-body: 'Inter', sans-serif;
}
```

### Booking Time Slots

Modify time slots in `src/components/Booking/Booking.jsx`:

```javascript
const timeSlots = {
  morning: ['08:00 AM', '09:30 AM', '11:00 AM'],
  day: ['12:30 PM', '02:00 PM', '03:30 PM'],
  night: ['05:00 PM', '06:30 PM', '08:00 PM']
};
```

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 👨‍💻 Author

**Nabil**
- GitHub: [@nabil24024004](https://github.com/nabil24024004)

## 🙏 Acknowledgments

- Images from [Unsplash](https://unsplash.com)
- Icons from [Lucide](https://lucide.dev)
- Fonts from [Google Fonts](https://fonts.google.com)

## 📞 Support

For support, email support@carewelldental.com or open an issue in the repository.

---

**Built with ❤️ by Nabil**
