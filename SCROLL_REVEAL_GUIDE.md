# Scroll Reveal Animations - Implementation Guide

## 📁 Files Created

1. **src/hooks/useScrollReveal.js** - Custom hook for scroll detection
2. **src/components/ScrollRevealWrapper.jsx** - Reusable wrapper component
3. **src/animations.css** - Animation styles (updated)

## 🚀 Usage Methods

### Method 1: Using the Custom Hook Directly

```jsx
import React from "react";
import { useScrollReveal } from "../hooks/useScrollReveal";

const MyComponent = () => {
  const [ref, isVisible] = useScrollReveal();

  return (
    <div 
      ref={ref} 
      className={`fade-up-${isVisible ? 'visible' : 'hidden'}`}
    >
      <h1>This content animates on scroll!</h1>
    </div>
  );
};

export default MyComponent;
```

### Method 2: Using ScrollRevealWrapper Component (Recommended)

```jsx
import React from "react";
import ScrollRevealWrapper from "../components/ScrollRevealWrapper";

const MyComponent = () => {
  return (
    <ScrollRevealWrapper animation="fade-up">
      <h1>This content animates on scroll!</h1>
      <p>No manual state management needed!</p>
    </ScrollRevealWrapper>
  );
};

export default MyComponent;
```

## 🎨 Available Animations

- `fade-up` - Fades in from bottom
- `fade-down` - Fades in from top
- `fade-left` - Slides in from left
- `fade-right` - Slides in from right
- `zoom-in` - Zooms in from small
- `zoom-out` - Zooms in from large
- `rotate-in` - Rotates and fades in

## 📝 Example: Update Your Components

### Home Component Example

```jsx
import React from "react";
import { useScrollReveal } from "../hooks/useScrollReveal";
import "../styles/home.css";

const Home = () => {
  const [ref, isVisible] = useScrollReveal(0.2);

  return (
    <div 
      ref={ref} 
      className={`home-container fade-up-${isVisible ? 'visible' : 'hidden'}`}
    >
      <div className="home-left">
        <h1>Hi, I'm <span className="highlight">Your Name</span></h1>
        <p>A passionate Frontend Developer</p>
      </div>
      <div className="home-right">
        <img src="/assets/profile.png" alt="Profile" />
      </div>
    </div>
  );
};

export default Home;
```

### Projects Component Example

```jsx
import React from "react";
import ScrollRevealWrapper from "../components/ScrollRevealWrapper";
import "../styles/projects.css";

const Projects = () => {
  return (
    <ScrollRevealWrapper animation="fade-up">
      <div className="projects-section">
        <h2>My Projects</h2>
        <div className="projects-container">
          {/* Your project cards */}
        </div>
      </div>
    </ScrollRevealWrapper>
  );
};

export default Projects;
```

## ⚙️ Customization Options

### Adjust Threshold (Visibility Percentage)

```jsx
// Trigger when 30% of element is visible
const [ref, isVisible] = useScrollReveal(0.3);
```

### Adjust Root Margin (Trigger Earlier/Later)

```jsx
// Trigger 100px before element enters viewport
const [ref, isVisible] = useScrollReveal(0.1, "-100px");
```

### Custom Animation Duration

In your CSS file:

```css
.fade-up-hidden {
  transition: opacity 1.2s ease-out, transform 1.2s ease-out; /* Slower */
}
```

## 🎯 Best Practices

1. **Use wrapper for simple cases**: `<ScrollRevealWrapper>` is easiest
2. **Use hook for complex logic**: When you need more control
3. **One animation per section**: Don't nest multiple scroll reveals
4. **Test on mobile**: Adjust threshold for smaller screens
5. **Performance**: Animations trigger once, no re-renders

## 🐛 Troubleshooting

**Animation not triggering?**
- Check if `animations.css` is imported in `index.js`
- Verify element has enough height to be detected
- Try lowering threshold: `useScrollReveal(0.05)`

**Animation too fast/slow?**
- Adjust `transition` duration in CSS
- Default is 0.8s, try 1s or 1.2s

**Multiple triggers?**
- Hook is designed to trigger once
- Check if component is re-mounting

## 📦 Complete App.js Example

```jsx
import React, { useRef } from "react";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Contact from "./components/Contact";
import "./App.css";
import "./animations.css"; // ← Make sure this is imported!

function App() {
  return (
    <div className="App">
      <Navbar />
      <section><Home /></section>
      <section><Projects /></section>
      <section><Skills /></section>
      <section><Contact /></section>
    </div>
  );
}

export default App;
```

## ✅ Checklist

- [ ] Created `useScrollReveal.js` in `src/hooks/`
- [ ] Created `ScrollRevealWrapper.jsx` in `src/components/`
- [ ] Updated `animations.css` with new classes
- [ ] Imported `animations.css` in `index.js` or `App.js`
- [ ] Wrapped components with animation classes
- [ ] Tested on different screen sizes

---

**Need help?** Check the examples above or refer to the component files!
