# 🎮 Simon Says Game

An interactive memory-based game built using **HTML, CSS, and JavaScript**, where players must repeat an increasingly complex sequence of colors.

---

## 🚀 Features

* 🎲 Random color sequence generation
* 📈 Level-based difficulty increase
* 🎯 Real-time user input validation
* ❌ Game over detection with restart option
* 🏆 Highest score tracking (in-session)
* ✨ Visual feedback using button animations

---

## 🛠️ Technologies Used

* **HTML** – Structure of the game
* **CSS** – Styling, layout, and animations
* **JavaScript** – Game logic, DOM manipulation, and event handling

---

## 🎮 How to Play

1. Press any key to start the game
2. Watch the flashing color sequence carefully
3. Repeat the same sequence by clicking the buttons
4. Each correct round increases the level and adds a new color
5. The game ends when a wrong button is pressed

---

## 📁 Project Structure

```
simon-says-game/
│── index.html      # Game layout
│── style.css       # Styling and animations
│── app.js          # Game logic
│── README.md
```

---

## ⚙️ How It Works

* A random color is selected using JavaScript
* The sequence is stored in an array (`gameSeq`)
* User clicks are stored in another array (`userSeq`)
* Both arrays are compared to validate the answer
* If correct → next level
* If wrong → game over

---

## 🧠 Key Concepts Used

* DOM Manipulation
* Event Handling (`keypress`, `click`)
* Arrays for sequence tracking
* Random number generation
* Basic game logic implementation

---

## 📸 Screenshot

👉 ![alt text](<Screenshot 2026-08-04 113154.png>)

---

## 🌐 Live Demo

👉 https://satkaran-singh.github.io/Simon_Says_Game/
---

## 🔮 Future Improvements

* 🔊 Add sound effects for each button
* 💾 Store high score using localStorage
* 📱 Improve mobile responsiveness
* 🎨 Enhance UI/UX design

---

## 👨‍💻 Author

**Satkaran Singh**

---

## ⭐ Note

This project was created as a mini project to practice JavaScript concepts and improve problem-solving skills.

// add new feature - button