import os
import sqlite3
import datetime
import re
from flask import Flask, jsonify, request

app = Flask(__name__)

def db_path():
    tmp_dir = os.environ.get("TMPDIR") or "/tmp"
    # Use v2 database to support new schema without deleting old data
    default = os.path.join(tmp_dir, "certiyup_v2.sqlite3")
    local = os.path.join(os.path.dirname(__file__), "certiyup_v2.sqlite3")
    return default if os.path.exists(tmp_dir) else local

DB_PATH = db_path()

def get_conn():
    return sqlite3.connect(DB_PATH, check_same_thread=False)

def init_db():
    conn = get_conn()
    cur = conn.cursor()
    # Expanded schema to match frontend requirements
    cur.execute(
        """
        CREATE TABLE IF NOT EXISTS internships (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            title TEXT NOT NULL,
            company TEXT NOT NULL,
            description TEXT NOT NULL,
            location TEXT NOT NULL,
            category TEXT DEFAULT 'Other',
            stipend TEXT DEFAULT 'Unpaid',
            duration TEXT DEFAULT 'Flexible',
            verified INTEGER DEFAULT 0,
            posted_date TEXT NOT NULL
        )
        """
    )
    conn.commit()
    cur.execute("SELECT COUNT(*) FROM internships")
    count = cur.fetchone()[0]
    if count == 0:
        today = datetime.date.today().isoformat()
        cur.execute(
            """INSERT INTO internships 
            (title, company, description, location, category, stipend, duration, verified, posted_date) 
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)""",
            ("Software Engineer Intern", "Tech Corp", "Great opportunity for learning React and Python.", "Remote", "Engineering", "$2000/mo", "3 Months", 1, today),
        )
        cur.execute(
            """INSERT INTO internships 
            (title, company, description, location, category, stipend, duration, verified, posted_date) 
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)""",
            ("Data Science Intern", "Data Inc", "Analyze big data using Pandas and SQL.", "New York, NY", "Data Science", "$2500/mo", "6 Months", 1, today),
        )
        conn.commit()
    conn.close()

def as_dict(row):
    stipend_str = row[6]
    stipend_val = 0
    # Simple extraction of first number found in stipend string
    match = re.search(r'\d+', stipend_str)
    if match:
        stipend_val = int(match.group())
        
    return {
        "id": str(row[0]),
        "title": row[1],
        "company": row[2],
        "description": row[3],
        "location": row[4],
        "category": row[5],
        "stipend": stipend_str,
        "stipendValue": stipend_val,
        "duration": row[7],
        "verified": bool(row[8]),
        "postedDate": row[9]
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
        cur.execute("SELECT id, title, company, description, location, category, stipend, duration, verified, posted_date FROM internships ORDER BY id DESC")
        rows = cur.fetchall()
        conn.close()
        return jsonify([as_dict(r) for r in rows])
    
    data = request.get_json(force=True) or {}
    
    # Extract fields with defaults
    title = data.get("title")
    company = data.get("company") or "Unknown Company"
    description = data.get("description") or "No description provided."
    location = data.get("location") or "Remote"
    category = data.get("category") or "Other"
    stipend = data.get("stipend") or "Unpaid"
    duration = data.get("duration") or "Flexible"
    verified = 1  # Auto-verify for now or 0 based on logic
    posted_date = datetime.date.today().isoformat()

    if not title:
        return jsonify({"error": "missing_title"}), 400

    conn = get_conn()
    cur = conn.cursor()
    cur.execute(
        """INSERT INTO internships 
        (title, company, description, location, category, stipend, duration, verified, posted_date) 
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)""",
        (title, company, description, location, category, stipend, duration, verified, posted_date),
    )
    conn.commit()
    new_id = cur.lastrowid
    conn.close()
    
    new_internship = {
        "id": str(new_id),
        "title": title,
        "company": company,
        "description": description,
        "location": location,
        "category": category,
        "stipend": stipend,
        "stipendValue": 0, # Placeholder for response
        "duration": duration,
        "verified": bool(verified),
        "postedDate": posted_date
    }
    return jsonify(new_internship), 201

def ensure_ready():
    # Only try to create dirs if not in a serverless env or if we have write access
    try:
        if DB_PATH.startswith("/tmp"):
             os.makedirs(os.path.dirname(DB_PATH), exist_ok=True)
        init_db()
    except Exception as e:
        print(f"DB Init Error: {e}")

ensure_ready()

if __name__ == "__main__":
    app.run(port=5000, debug=True)
