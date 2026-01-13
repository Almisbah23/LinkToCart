# LinkToCart 🛒

LinkToCart is a **prototype project** that converts a YouTube recipe link into an automatically prepared grocery cart.
The idea was built from a real problem faced while cooking — repeatedly pausing recipe videos and manually adding ingredients to grocery apps.

---

## 🚩 Problem Statement

While following YouTube recipe videos:

* The video needs to be paused frequently
* Ingredients must be searched one by one
* Items must be manually added to grocery apps

This process is repetitive, time-consuming, and breaks the cooking flow.

---

## 💡 Solution

LinkToCart automates this process:

1. Paste a YouTube recipe link
2. Extract the recipe transcript/text
3. Identify required ingredients using AI
4. Automatically add items **one by one** to grocery platforms such as Blinkit, Zepto, and Instamart

The result is a ready-to-use grocery cart generated directly from a recipe video.

---

## ⚙️ Tech Stack

* **Python**
* **Google AI Studio (Gemini)** – used entirely for ingredient understanding and extraction
* YouTube transcript / text parsing
* Browser / app automation

> Google AI Studio (Gemini) interprets unstructured recipe text and converts it into structured ingredient data used for automation.

---

## 🧠 How It Works (High Level)

* The YouTube recipe link is processed to extract textual content
* The extracted text is passed to **Google AI Studio (Gemini)**
* Gemini identifies and structures the ingredient list
* The automation layer searches and adds items sequentially to the cart

---

## ⚠️ Current Limitations

* Supports **English recipe videos only**
* Items are added **sequentially**, not in bulk
* Automation depends on platform UI behavior

These limitations are expected in early-stage prototypes and highlight real-world automation challenges.

---

## 🧪 Project Status

* Prototype / Learning-based project
* Built for experimentation and real-world problem understanding
* Not a production or commercial system

---

## 🚀 Future Improvements

* Support for regional languages
* Smarter ingredient normalization
* Improved cart batching logic
* Voice-based recipe input

---

## 📌 Key Learnings

* Practical use of generative AI for NLP tasks
* Real-world automation constraints
* Building solutions around personal pain points

---

## 📎 Demo

A demo video of the working prototype is included / linked in this repository.


