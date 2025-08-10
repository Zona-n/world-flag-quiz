# 🌍 World Flag Quiz

A responsive web application that tests your knowledge of world flags through an interactive quiz game. Built with HTML, CSS, and JavaScript, this app works entirely in the browser with no sign-in required.

## 🎯 Features

### Game Mechanics
- **20 Random Questions**: Each round consists of 20 randomly selected world flags
- **Multiple Choice**: 4 answer options per question (1 correct, 3 incorrect)
- **Immediate Feedback**: Visual feedback after each answer with correct/incorrect highlighting
- **Score Tracking**: Keeps track of correct answers out of 20
- **Timer**: Tracks total time taken to complete the quiz

### User Interface
- **Start Screen**: Clean welcome screen with game features overview
- **Quiz Screen**: Centered flag display with answer buttons and progress indicator
- **End Screen**: Comprehensive results showing score, time, and accuracy percentage
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile devices

### Data & Performance
- **Live API Integration**: Fetches flag data from [REST Countries API](https://restcountries.com/)
- **Fallback System**: Comprehensive fallback dataset if API is unavailable
- **Image Optimization**: Efficient flag loading with proper caching
- **No Backend Required**: Everything runs client-side

## 🚀 How to Use

1. **Open the App**: Simply open `index.html` in any modern web browser
2. **Start Quiz**: Click the "Start Quiz" button to begin
3. **Answer Questions**: Click on the country name that matches the displayed flag
4. **View Results**: After 20 questions, see your final score and performance
5. **Play Again**: Click "Play Again" to start a new round with different flags

## 📁 Project Structure

```
FlagWebApp/
├── index.html          # Main HTML structure
├── style.css           # Responsive CSS styling
├── script.js           # Game logic and functionality
└── README.md           # Project documentation
```

## 🛠️ Technical Details

### Technologies Used
- **HTML5**: Semantic markup and structure
- **CSS3**: Modern styling with gradients, animations, and responsive design
- **JavaScript (ES6+)**: Object-oriented game logic with async/await
- **REST Countries API**: For flag data and country information

### Key Features
- **Object-Oriented Design**: Clean, maintainable code structure
- **Async Data Loading**: Efficient API integration with error handling
- **Responsive Grid Layout**: CSS Grid for flexible answer button arrangement
- **Smooth Animations**: CSS transitions and keyframe animations
- **Progressive Enhancement**: Works even if JavaScript fails to load

### Browser Compatibility
- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

## 🎨 Design Features

### Visual Design
- **Modern Gradient Background**: Beautiful purple-blue gradient
- **Card-based Layout**: Clean, modern card design with shadows
- **Typography**: Inter font family for excellent readability
- **Color-coded Feedback**: Green for correct, red for incorrect answers

### Responsive Breakpoints
- **Desktop**: Full layout with side-by-side elements
- **Tablet**: Adjusted spacing and button sizes
- **Mobile**: Single-column layout with optimized touch targets

## 🔧 Customization

### Adding More Countries
The app automatically fetches all available countries from the REST Countries API. If you want to add custom countries, modify the `loadFallbackData()` method in `script.js`.

### Styling Changes
All styling is contained in `style.css` with clear comments. Key customization areas:
- Color scheme: Modify CSS custom properties
- Layout: Adjust grid and flexbox properties
- Animations: Modify transition durations and easing

### Game Settings
Easy to modify game parameters in `script.js`:
- Number of questions: Change `slice(0, 20)` in `generateQuestions()`
- Answer delay: Modify the timeout in `handleAnswer()`
- Timer format: Adjust the timer display logic

## 🌐 API Integration

The app uses the [REST Countries API](https://restcountries.com/) to fetch:
- Country names
- Flag image URLs
- Geographic regions

### API Endpoints Used
- `https://restcountries.com/v3.1/all` - Fetches all country data

### Fallback System
If the API is unavailable, the app uses a comprehensive fallback dataset with 100+ popular countries, ensuring the game always works.

## 📱 Mobile Optimization

- **Touch-friendly**: Large touch targets for mobile devices
- **Responsive images**: Flag images scale appropriately
- **Optimized layout**: Single-column layout on small screens
- **Fast loading**: Efficient image loading and caching

## 🎯 Performance Features

- **Image Preloading**: Flags load efficiently with proper caching
- **Minimal Dependencies**: No external libraries required
- **Optimized Animations**: Hardware-accelerated CSS transitions
- **Memory Management**: Proper cleanup of timers and event listeners

## 🚀 Getting Started

1. Clone or download the project files
2. Open `index.html` in a web browser
3. No installation or setup required!

## 📄 License

This project is open source and available under the MIT License.

## 🤝 Contributing

Feel free to contribute improvements, bug fixes, or new features by:
1. Forking the repository
2. Creating a feature branch
3. Making your changes
4. Submitting a pull request

## 📞 Support

If you encounter any issues or have questions, please open an issue in the repository.

---

**Enjoy testing your world flag knowledge! 🌍🏁** 