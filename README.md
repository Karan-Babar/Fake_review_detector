# 🕵️ Fake Review Detector (IRTM Mini Project)

## 📌 Overview

Fake Review Detector is a simple web-based application that identifies whether a product or service review is **Fake**, **Suspicious**, or **Genuine**.
It uses rule-based techniques from Information Retrieval and Text Mining (IRTM) to analyze text patterns.

---

🌐 Live Demo

The project is deployed and can be accessed online:

🔗 Live Link: https://fake-review-detector-jet.vercel.app/

## 🎯 Features

* Analyze any user review input
* Detect fake reviews using text patterns
* Classify reviews into:

  * Genuine
  * Suspicious
  * Fake
* Display:

  * Confidence score
  * Reason for result
  * Feature-wise analysis
* Includes sample reviews for testing

---

## 🧠 How It Works

1. User enters a review
2. Text is processed (cleaned and split into words)
3. System analyzes:

   * Sentiment extremity
   * Word repetition
   * Punctuation usage
   * Vagueness
   * Generic phrases
4. A fake score (0–100) is calculated
5. Final result is displayed with explanation

---

## 🛠️ Technologies Used

* HTML
* CSS
* JavaScript

---

## 💻 Project Structure

```
FakeReviewDetector/
│── index.html
│── style.css
│── script.js
```

---

## ▶️ How to Run

1. Download or copy the project files
2. Open `index.html` in any web browser
3. Enter a review or select a sample
4. Click **Analyze Review**
5. View the result

---

## 📊 Output

The system provides:

* Final verdict (Fake / Suspicious / Genuine)
* Confidence percentage
* Reason for classification
* Feature scores and metrics

---

## ⚠️ Limitations

* Uses rule-based logic (no machine learning)
* May not detect advanced or highly realistic fake reviews
* Works only for English text

---

## 🚀 Future Improvements

* Add machine learning models
* Improve accuracy with datasets
* Support multiple languages
* Save user history

---

## 📚 Concepts Used

* Information Retrieval
* Text Mining
* Basic Sentiment Analysis

---

## 👤 Author

* Karan Babar

---

## 📌 Note

This project is developed for educational purposes as part of an IRTM mini project.
