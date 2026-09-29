from flask import Flask, render_template, request, jsonify

app = Flask(__name__)


# ─────────────────────────────────────────────
# PAGE ROUTES
# ─────────────────────────────────────────────

@app.route("/")
def login():
    return render_template("login.html")


@app.route("/dashboard")
def dashboard():
    return render_template("dashboard.html")


@app.route("/checkin")
def checkin():
    return render_template("checkin.html")


@app.route("/journal")
def journal():
    return render_template("journal.html")


@app.route("/explore")
def explore():
    return render_template("explore.html")


@app.route("/emotion-map")
def emotion_map():
    return render_template("emotion-map.html")


@app.route("/why-ladder")
def why_ladder():
    return render_template("why-ladder.html")


@app.route("/patterns")
def patterns():
    return render_template("patterns.html")


@app.route("/vocabulary")
def vocabulary():
    return render_template("vocabulary.html")


@app.route("/profile")
def profile():
    return render_template("profile.html")


# ─────────────────────────────────────────────
# LOGIN API
# ─────────────────────────────────────────────

@app.route("/api/login", methods=["POST"])
def api_login():

    data = request.get_json(silent=True) or {}

    email = data.get("email", "").strip()
    password = data.get("password", "").strip()

    if not email or not password:
        return jsonify({
            "success": False,
            "message": "Please enter your email and password."
        }), 400

    # Prototype authentication
    # Real authentication/database can be connected later.
    return jsonify({
        "success": True,
        "message": "Login successful.",
        "redirect": "/dashboard"
    })


# ─────────────────────────────────────────────
# RUN APPLICATION
# ─────────────────────────────────────────────

if __name__ == "__main__":
    app.run(debug=True)