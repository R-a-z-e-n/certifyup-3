import os
import sqlite3
from flask import Flask, jsonify, request

app = Flask(__name__)

def db_path():
    tmp_dir = os.environ.get("TMPDIR") or "/tmp"
    default = os.path.join(tmp_dir, "certiyup.sqlite3")
    local = os.path.join(os.path.dirname(__file__), "certiyup.sqlite3")
    return default if os.path.exists(tmp_dir) else local

DB_PATH = db_path()

def get_conn():
    return sqlite3.connect(DB_PATH, check_same_thread=False)

def init_db():
    conn = get_conn()
    cur = conn.cursor()
    cur.execute(
        """
        CREATE TABLE IF NOT EXISTS internships (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            title TEXT NOT NULL,
            company TEXT NOT NULL,
            description TEXT NOT NULL,
            location TEXT NOT NULL
        )
        """
    )
    conn.commit()
    cur.execute("SELECT COUNT(*) FROM internships")
    count = cur.fetchone()[0]
    if count == 0:
        cur.execute(
            "INSERT INTO internships (title, company, description, location) VALUES (?, ?, ?, ?)",
            ("Software Engineer Intern", "Tech Corp", "Great opportunity for learning.", "Remote"),
        )
        cur.execute(
            "INSERT INTO internships (title, company, description, location) VALUES (?, ?, ?, ?)",
            ("Data Science Intern", "Data Inc", "Analyze big data.", "New York, NY"),
        )
        conn.commit()
    conn.close()

def as_dict(row):
    return {
        "id": row[0],
        "title": row[1],
        "company": row[2],
        "description": row[3],
        "location": row[4],
    }

@app.after_request
def add_cors(resp):
    resp.headers["Access-Control-Allow-Origin"] = "*"
    resp.headers["Access-Control-Allow-Methods"] = "GET,POST,OPTIONS"
    resp.headers["Access-Control-Allow-Headers"] = "Content-Type"
    return resp

@app.route("/api/health", methods=["GET"])
def health():
    return jsonify({"status": "ok"})

@app.route("/api/internships", methods=["GET", "POST", "OPTIONS"])
def internships():
    if request.method == "OPTIONS":
        return ("", 204)
    if request.method == "GET":
        conn = get_conn()
        cur = conn.cursor()
        cur.execute("SELECT id, title, company, description, location FROM internships")
        rows = cur.fetchall()
        conn.close()
        return jsonify([as_dict(r) for r in rows])
    data = request.get_json(force=True) or {}
    title = data.get("title")
    company = data.get("company")
    description = data.get("description")
    location = data.get("location")
    if not all([title, company, description, location]):
        return jsonify({"error": "missing_fields"}), 400
    conn = get_conn()
    cur = conn.cursor()
    cur.execute(
        "INSERT INTO internships (title, company, description, location) VALUES (?, ?, ?, ?)",
        (title, company, description, location),
    )
    conn.commit()
    new_id = cur.lastrowid
    conn.close()
    return jsonify({"id": new_id, "title": title, "company": company, "description": description, "location": location}), 201

def ensure_ready():
    os.makedirs(os.path.dirname(DB_PATH), exist_ok=True) if DB_PATH.startswith("/tmp") else None
    init_db()

ensure_ready()

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000)
