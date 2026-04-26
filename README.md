# Advanced Quiz App

A beautiful, interactive quiz application built with HTML, CSS, and JavaScript.

## Features

- **Responsive Design**: Works on all screen sizes
- **Timer**: 15-second countdown for each question
- **Interactive UI**: Beautiful glassmorphism design with floating animations
- **Score Tracking**: Real-time score calculation and feedback
- **Navigation**: Previous/Next buttons to navigate between questions
- **Detailed Reports**: View your answers, correct answers, and explanations
- **Visual Feedback**: Color-coded responses (green for correct, red for wrong)
- **Smooth Animations**: Floating symbols and hover effects

## File Structure

```
├── index.html      # Main HTML file with structure
├── styles.css      # All CSS styles and animations
├── script.js       # JavaScript functionality and logic
└── README.md       # This documentation file
```

## How to Use

1. Open `index.html` in your web browser
2. Click "Start Quiz" to begin
3. Answer each question before the timer runs out
4. Use Previous/Next buttons to navigate
5. View your score and detailed report at the end
6. Click "Restart" to play again

## Quiz Content

The quiz contains 5 questions about web development:
- HTML fundamentals
- CSS usage
- JavaScript characteristics
- Browser storage
- DOM concepts

## Technologies Used

- **HTML5**: Semantic structure
- **CSS3**: Modern styling with animations and glassmorphism
- **JavaScript**: Interactive functionality and timer logic
- **Google Fonts**: Poppins font family (loaded via CSS)

## Customization

### Adding New Questions
Edit the `quizData` array in `script.js`:

```javascript
{
  q:"Your question here?",
  options:["Option 1","Option 2","Option 3","Option 4"],
  answer:0, // Index of correct option
  exp:"Explanation for this question."
}
```

### Styling Changes
Modify `styles.css` to customize:
- Colors and gradients
- Animations and transitions
- Layout and spacing
- Typography

### Timer Duration
Change the timer duration in `script.js`:
```javascript
timeLeft = 15; // Change this value
```

## Live Demo

https://alfidotech-task-2.vercel.app/ - Click here to see the quiz app in action

## Documentation

https://docs.google.com/document/d/1I3re26Hu2LNIJ-2RO4ncVBI6yR2H36kmnD4M_bQXI4U/edit?usp=sharing

## Browser Compatibility

- Chrome (recommended)
- Firefox
- Safari
- Edge

## License

This project is open source and available under the MIT License.
