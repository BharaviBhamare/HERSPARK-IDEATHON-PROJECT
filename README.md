# HERSPARK-IDEATHON-PROJECT
# Reflectra 🌿
*Understand the subtle currents behind how you feel.*

Reflectra is a personal emotional and behavioral awareness web app that tracks daily check-ins, analyzes reflections offline, and highlights meaningful patterns over time.

## ✨ Features
- ✅ Daily mood, energy, and sleep check-ins
- 📓 Offline journal sentiment & emotion analysis (EN / HI / MR)
- 🗣️ Emotion vocabulary & vague-word suggestions
- 🗺️ Interactive 2D Emotion Map
- ⚠️ Multi-day drift detection with clear evidence
- 🪜 Guided Why-Ladder reflection tool
- 📊 Dashboard & behavioral pattern insights
- 🛡️ Distress safety screening with helpline resources
- 🔒 Local-first privacy with JSON export & reset

## 🔄 How It Works
1. Log in to the Reflectra workspace.
2. Record a daily check-in (mood, energy, sleep, and tags).
3. Write a journal entry for instant offline emotion analysis.
4. Explore feelings on the 2D Emotion Map and refine them with Vocabulary hints.
5. Reflectra detects multi-day drift against your baseline routine.
6. Use the Why-Ladder to uncover root causes and core values.
7. View trends, correlations, and weekly summaries on the dashboard.

## 🛠️ Technology Stack
- **Frontend:** HTML5, CSS3, Vanilla JavaScript, Custom SVG Charts
- **Backend:** Python, Flask (`3.1.3`), Jinja2 (`3.1.6`), Gunicorn
- **AI / NLP:** Rule-based offline sentiment & emotion engine (`ai/`)
- **Storage:** In-memory cache (`DATA_CACHE`), `localStorage`, JSON export
- **Deployment:** Vercel / Gunicorn

## 📁 Project Structure
```text
HERSPARK-IDEATHON-PROJECT/
├── app.py
├── requirements.txt
├── database.db
├── README.md
├── ai/
│   ├── emotion.py
│   ├── insights.py
│   ├── patterns.py
│   └── vocabulary.py
├── static/
│   ├── assets/
│   ├── css/
│   └── js/
└── templates/
```

## 🚀 Run Locally
```bash
git clone https://github.com/<your-username>/HERSPARK-IDEATHON-PROJECT.git
cd HERSPARK-IDEATHON-PROJECT
pip install -r requirements.txt
python app.py
```
Open `http://127.0.0.1:5000` in your browser.

## 🔒 Disclaimer
Reflectra is a non-diagnostic self-reflection tool, not a medical or clinical device.
