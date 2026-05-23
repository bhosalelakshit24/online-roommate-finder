from flask import Flask, request, jsonify
from flask_cors import CORS
import sqlite3

app = Flask(__name__)
CORS(app)

# ---------------- DB ----------------
def get_db():
    conn = sqlite3.connect("database.db")
    conn.row_factory = sqlite3.Row
    return conn

# ---------------- INIT DB ----------------
def init_db():
    conn = get_db()
    cursor = conn.cursor()

    # USERS
    cursor.execute("""
    CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT,
        email TEXT UNIQUE,
        password TEXT
    )
    """)

    # PROFILES
    cursor.execute("""
    CREATE TABLE IF NOT EXISTS profiles (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        user_id INTEGER,
        name TEXT,
        age TEXT,
        gender TEXT,
        city TEXT,
        budget TEXT,
        room TEXT,
        smoking TEXT,
        pets TEXT,
        bio TEXT,
        image TEXT
    )
    """)

    # LIKES
    cursor.execute("""
    CREATE TABLE IF NOT EXISTS likes (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        from_user INTEGER,
        to_user INTEGER
    )
    """)

    conn.commit()
    conn.close()

init_db()

# ---------------- SIGNUP ----------------
@app.route("/api/signup", methods=["POST"])
def signup():
    data = request.json
    conn = get_db()
    cursor = conn.cursor()

    try:
        cursor.execute(
            "INSERT INTO users (name, email, password) VALUES (?, ?, ?)",
            (data["name"], data["email"], data["password"])
        )
        conn.commit()
        return jsonify({"message": "User created"}), 201
    except:
        return jsonify({"error": "User exists"}), 400
    finally:
        conn.close()

# ---------------- LOGIN ----------------
@app.route("/api/login", methods=["POST"])
def login():
    data = request.json
    conn = get_db()
    cursor = conn.cursor()

    cursor.execute(
        "SELECT * FROM users WHERE email=? AND password=?",
        (data["email"], data["password"])
    )

    user = cursor.fetchone()
    conn.close()

    if user:
        return jsonify({
            "user": dict(user)
        })
    return jsonify({"error": "Invalid"}), 401

# ---------------- SAVE PROFILE ----------------
@app.route("/api/profile", methods=["POST"])
def save_profile():
    data = request.json
    conn = get_db()
    cursor = conn.cursor()

    cursor.execute("""
    INSERT INTO profiles (user_id, name, age, gender, city, budget, room, smoking, pets, bio, image)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    """, (
        data["user_id"],
        data["name"],
        data["age"],
        data["gender"],
        data["city"],
        data["budget"],
        data["room"],
        data["smoking"],
        data["pets"],
        data["bio"],
        data.get("image", "")
    ))

    conn.commit()
    conn.close()

    return jsonify({"message": "Profile saved"})

# ---------------- GET PROFILES ----------------
@app.route("/api/profile", methods=["GET"])
def get_profiles():
    city = request.args.get("city")
    budget = request.args.get("budget")

    conn = get_db()
    cursor = conn.cursor()

    query = "SELECT * FROM profiles WHERE 1=1"
    params = []

    if city:
        query += " AND city LIKE ?"
        params.append(f"%{city}%")

    if budget:
        query += " AND budget=?"
        params.append(budget)

    cursor.execute(query, params)
    profiles = [dict(row) for row in cursor.fetchall()]
    conn.close()

    return jsonify(profiles)

# ---------------- LIKE SYSTEM ----------------
@app.route("/api/like", methods=["POST"])
def like_user():
    data = request.json
    conn = get_db()
    cursor = conn.cursor()

    cursor.execute(
        "INSERT INTO likes (from_user, to_user) VALUES (?, ?)",
        (data["from_user"], data["to_user"])
    )

    # Check match
    cursor.execute(
        "SELECT * FROM likes WHERE from_user=? AND to_user=?",
        (data["to_user"], data["from_user"])
    )

    match = cursor.fetchone()

    conn.commit()
    conn.close()

    return jsonify({"match": bool(match)})

# ---------------- RUN ----------------
if __name__ == "__main__":
    app.run(debug=True)