from flask import Blueprint, request, jsonify
import sqlite3

profile_bp = Blueprint("profile", __name__)

def get_db():
    conn = sqlite3.connect("database.db")
    conn.row_factory = sqlite3.Row
    return conn

# ✅ SAVE / UPDATE PROFILE
@profile_bp.route("/profile", methods=["POST"])
def save_profile():
    data = request.json

    conn = get_db()
    cursor = conn.cursor()

    cursor.execute("SELECT * FROM profiles WHERE user_id=?", (data.get("user_id"),))
    existing = cursor.fetchone()

    if existing:
        cursor.execute("""
        UPDATE profiles
        SET name=?, age=?, gender=?, city=?, budget=?, room=?, smoking=?, pets=?, bio=?, image=?
        WHERE user_id=?
        """, (
            data.get("name"),
            data.get("age"),
            data.get("gender"),
            data.get("city"),
            data.get("budget"),
            data.get("room"),
            data.get("smoking"),
            data.get("pets"),
            data.get("bio"),
            data.get("image"),
            data.get("user_id")
        ))
    else:
        cursor.execute("""
        INSERT INTO profiles (user_id, name, age, gender, city, budget, room, smoking, pets, bio, image)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        """, (
            data.get("user_id"),
            data.get("name"),
            data.get("age"),
            data.get("gender"),
            data.get("city"),
            data.get("budget"),
            data.get("room"),
            data.get("smoking"),
            data.get("pets"),
            data.get("bio"),
            data.get("image")
        ))

    conn.commit()
    conn.close()

    return jsonify({"message": "Profile saved"})


# ✅ GET PROFILES WITH FILTER
@profile_bp.route("/profiles", methods=["GET"])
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
        query += " AND budget = ?"
        params.append(budget)

    cursor.execute(query, params)
    profiles = cursor.fetchall()

    conn.close()

    return jsonify([dict(p) for p in profiles])


# ✅ CHECK PROFILE
@profile_bp.route("/profile/<int:user_id>", methods=["GET"])
def check_profile(user_id):
    conn = get_db()
    cursor = conn.cursor()

    cursor.execute("SELECT * FROM profiles WHERE user_id=?", (user_id,))
    profile = cursor.fetchone()

    conn.close()

    return jsonify({"exists": bool(profile)})