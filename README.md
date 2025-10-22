# Real-Time Code Formatter

A lightweight web-based code formatting tool designed for educational use, featuring real-time formatting and collaborative editing capabilities.

## Features

- **Multi-Language Support**: Format code in JavaScript, Python, and Java
- **Real-Time Formatting**: See your code formatted instantly as you type
- **Collaborative Editing**: Multiple users can view changes in real-time using localStorage
- **Mobile-Friendly**: Responsive design that works on all devices
- **Copy to Clipboard**: Easily copy formatted code with one click
- **No Login Required**: Access the tool directly from your browser

## How to Use

1. Open `index.html` in your web browser
2. Select your programming language from the dropdown menu
3. Paste or type your code in the input area
4. The formatted code will appear automatically in the output section
5. Click "Copy Formatted Code" to copy the result to your clipboard

## Collaboration Feature

The tool uses localStorage to simulate real-time collaboration:
- Changes are stored locally and checked every 2 seconds
- Multiple browser tabs can act as different "users"
- Open the tool in multiple tabs to see the collaboration in action

## Files Structure

├── index.html # Main HTML interface
├── styles.css # Styling and responsive design
├── script.js # Formatting logic and collaboration
└── README.md # Documentation



## Installation

No installation required! Simply:
1. Clone or download this repository
2. Open `index.html` in any modern web browser
3. Start formatting code immediately

## Browser Compatibility

Works on all modern browsers including:
- Chrome
- Firefox
- Safari
- Edge

## Technologies Used

- HTML5
- CSS3
- Vanilla JavaScript
- LocalStorage API


