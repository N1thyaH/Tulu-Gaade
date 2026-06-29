# 🎭 Tulu Gaadegalu - Traditional Tulu Riddles

A modern, interactive web application showcasing traditional Tulu riddles (**Gaadegalu**) with their literal meanings, inner spiritual/philosophical meanings, and audio pronunciations.

## 📋 Project Overview

**Tulu Gaadegalu** is a collection of traditional Tulu riddles that carry deep cultural and philosophical significance. This project presents them in an interactive, accessible format with:

- **Interactive Table**: Display riddles with all details
- **Audio Pronunciation**: Click speaker icon to hear how each riddle is pronounced
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Modern UI**: Beautiful gradient design with smooth animations
- **Easy to Extend**: JSON-based data structure for easy addition of new riddles

## 🏗️ Project Structure

```
Tulu-Gaade/
├── index.html          # Main HTML file with table structure
├── styles.css          # Complete styling with animations
├── script.js           # JavaScript for data loading and audio functionality
├── data.json           # JSON file containing riddle data
├── README.md           # Project documentation (this file)
└── audio/              # Directory for audio files (optional)
    ├── angara.mp3
    ├── belagu.mp3
    ├── neeru.mp3
    ├── bhoomi.mp3
    └── gaali.mp3
```

## 📄 File Descriptions

### **index.html**
- Main HTML document with proper semantic structure
- Contains a container with heading, subtitle, and table
- Responsive meta viewport tag for mobile compatibility
- Links to external CSS and JavaScript files
- Footer with copyright information

### **styles.css**
- Complete styling for the entire application
- Features:
  - Gradient background (purple to violet)
  - Smooth hover effects and animations
  - Responsive grid layout for mobile devices
  - Print-friendly styles
  - Speaker icon with pulse animation during playback
  - Professional typography and color scheme

### **script.js**
- Handles dynamic data loading from JSON
- Audio playback functionality with visual feedback
- Features:
  - Fetches data from `data.json`
  - Dynamically populates table rows
  - Plays audio when speaker icon is clicked
  - Shows visual feedback (animation) during audio playback
  - Stops previous audio when starting new one
  - Error handling for missing audio files

### **data.json**
- Contains structured data for all riddles
- Each entry includes:
  - `sl_no`: Serial number
  - `gaade`: The Tulu riddle (in Kannada script)
  - `literal_meaning`: Direct translation of the riddle
  - `inner_meaning`: Deep philosophical or cultural meaning
  - `voice`: Path to audio file

## ✨ Features

### 1. **Interactive Table Display**
   - Five columns: Serial No., Gaade, Literal Meaning, Inner Meaning, Voice
   - Clean, professional appearance
   - Hover effects for better user experience
   - Sortable rows (can be extended with JavaScript)

### 2. **Audio Playback System**
   - Speaker icon in each row
   - Click to play pronunciation
   - Visual feedback with pulse animation
   - Only one audio plays at a time
   - Error handling for missing audio files

### 3. **Responsive Design**
   - Mobile-first approach
   - Adapts to all screen sizes
   - Touch-friendly buttons
   - Optimized for print

### 4. **Accessibility**
   - Semantic HTML structure
   - Proper heading hierarchy
   - Color contrast compliant
   - Keyboard navigation support (ESC to stop audio)

## 🚀 How to Use

### Basic Setup
1. Clone or download this project
2. Ensure all files are in the same directory
3. Open `index.html` in a web browser

### Adding Audio Files
1. Create an `audio` folder in the project directory
2. Add MP3 files matching the `voice` paths in `data.json`
3. Audio files should be named exactly as referenced (e.g., `angara.mp3`)

### Adding New Riddles
Edit `data.json` and add entries following this format:

```json
{
  "sl_no": 6,
  "gaade": "ಸೂರ್ಯ",
  "literal_meaning": "Sun",
  "inner_meaning": "Source of energy and life force",
  "voice": "audio/surya.mp3"
}
```

## 💻 Technical Stack

- **HTML5**: Semantic structure
- **CSS3**: Modern styling with gradients and animations
- **Vanilla JavaScript**: No dependencies required
- **JSON**: Data storage format

## 🎨 Design Features

- **Color Scheme**: Purple gradient (667eea to 764ba2)
- **Typography**: Segoe UI with fallbacks
- **Animations**: 
  - Pulse animation for speaker buttons
  - Smooth transitions on hover
  - Transform effects on click
- **Icons**: Unicode emoji (🎭 🔊)

## ⚙️ JavaScript Functions

### `loadTableData()`
- Fetches data from `data.json`
- Creates table rows dynamically
- Handles errors gracefully

### `createTableRow(item)`
- Creates a single table row element
- Populates all columns with data
- Attaches audio path to speaker button

### `setupAudioControls()`
- Sets up event listeners for speaker buttons
- Handles click events

### `playAudio(audioPath, buttonElement)`
- Plays audio file at specified path
- Adds visual animation to button
- Handles playback errors

### `stopCurrentAudio()`
- Stops currently playing audio
- Removes animation class from button
- Resets audio position

## 📱 Browser Compatibility

- Chrome/Edge: ✅ Full support
- Firefox: ✅ Full support
- Safari: ✅ Full support
- IE 11: ⚠️ Partial support (no fetch API, requires polyfill)

## 🔊 Audio Support

Supported formats:
- MP3 (recommended)
- WAV
- OGG
- FLAC

**Note**: Ensure audio files are correctly placed and paths in `data.json` match actual file locations.

## 📚 Cultural Context

**Tulu Gaadegalu** (ತುಳು ಗಾಡೆಗಳು) are traditional riddles from the Tulu-speaking region of Karnataka and Andhra Pradesh. They combine wordplay with deeper philosophical meanings, often reflecting nature, spirituality, and ancient wisdom.

## 🛠️ Customization

### Change Colors
Edit the gradient in `styles.css`:
```css
background: linear-gradient(135deg, #YOUR_COLOR_1 0%, #YOUR_COLOR_2 100%);
```

### Change Table Styles
Modify `table`, `th`, `td` selectors in `styles.css`

### Add Sorting/Filtering
Extend `script.js` with additional JavaScript functions

### Change Font
Modify the `font-family` in `styles.css` body selector

## 📝 License

This project is created to preserve and promote Tulu cultural heritage.

## 👥 Contributors

- Created as part of Tulu Gaade documentation project

## 📧 Support

For questions or to add more riddles, please feel free to contribute to this project.

---

**Last Updated**: 2024  
**Version**: 1.0