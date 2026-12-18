# Simon Says Game

A browser-based memory game built using HTML, CSS and JavaScript. Watch the sequence of flashing colours and repeat it in the correct order. Each successful round adds another colour to the sequence.

## 🎮 Live Demo

[Play Simon Says Game](https://satkaran-singh.github.io/Simon_Says_Game/)

## ✨ Features

- **Interactive Gameplay:** Repeat randomly generated colour sequences.
- **Increasing Difficulty:** Each level adds another step to the sequence.
- **Score Tracking:** Displays current level and highest score.
- **Persistent High Score:** Saves the highest score using Local Storage.
- **Sound Effects:** Audio feedback for button interactions with an option to toggle sound.
- **Game Over Popup:** Displays final score and high score with a Play Again option.
- **Multiple Pages:** Home, How to Play, About and Play Game.
- **Reusable Components:** Shared navbar and footer loaded dynamically using JavaScript.
- **Responsive Design:** Layout adapts to different screen sizes.

## 🛠️ Technologies Used

- HTML5
- CSS3
- JavaScript
- Web Audio API
- Local Storage

## 🕹️ How to Play

1. Click the **Start Game** button.
2. Watch the colour sequence carefully.
3. Repeat the sequence by clicking the coloured buttons in the same order.
4. Every successful round increases your level.
5. One incorrect move ends the game.
6. Try again and beat your highest score!

## 📁 Project Structure

```text
Simon_Says_Game/
│
├── components/
│   ├── navbar.html
│   └── footer.html
│
├── CSS/
│   ├── common.css
│   ├── style.css
│   ├── instructions.css
│   ├── about.css
│   └── game.css
│
├── JS/
│   ├── navbar.js
│   ├── footer.js
│   └── game.js
│
├── index.html
├── instructions.html
├── about.html
└── game.html
```

## 💡 What I Learned

While building this project, I practised:

- DOM manipulation using JavaScript.
- Event handling and game logic.
- Arrays, random sequence generation and conditional logic.
- Managing game states and user interactions.
- Using Local Storage to save data.
- Working with the Web Audio API.
- Organising CSS into shared and page-specific styles.
- Creating reusable HTML components using JavaScript Fetch API.
- Building a multi-page website with a consistent design.

## 🚀 Run Locally

1. Clone the repository:

```bash
git clone https://github.com/Satkaran-Singh/Simon_Says_Game.git
```

2. Open the project folder in VS Code.

3. Run `index.html` using the **Live Server** extension.

A local development server is required because the navbar and footer components are loaded using JavaScript Fetch API.

## 👨‍💻 Author

**Satkaran Singh**

- GitHub: [Satkaran-Singh](https://github.com/Satkaran-Singh)
- LinkedIn: [Satkaran Singh](https://www.linkedin.com/in/satkaran-singh/)

---

This project was built as part of my learning journey in web development, with a focus on practising JavaScript and improving frontend development skills.