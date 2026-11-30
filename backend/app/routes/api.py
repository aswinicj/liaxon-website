"""JSON API used by the React website."""
import re
from datetime import datetime

from flask import Blueprint, jsonify, request

from ..db import get_db

api_bp = Blueprint("api", __name__)
EMAIL_RE = re.compile(r"^[^@\s]+@[^@\s]+\.[^@\s]+$")


@api_bp.get("/health")
def health():
    return jsonify(status="ok")


@api_bp.post("/contact")
def contact():
    data = request.get_json(silent=True) or request.form
    name = (data.get("name") or "").strip()
    email = (data.get("email") or "").strip()
    message = (data.get("message") or "").strip()
    phone = (data.get("phone") or "").strip()
    topic = (data.get("topic") or "General Enquiry").strip()

    errors = {}
    if len(name) < 2:
        errors["name"] = "Please enter your name."
    if not EMAIL_RE.match(email):
        errors["email"] = "Please enter a valid email address."
    if len(message) < 5:
        errors["message"] = "Please enter your message."
    if errors:
        return jsonify(ok=False, errors=errors), 400

    db = get_db()
    db.execute(
        "INSERT INTO messages (name,email,phone,topic,message,created_at) VALUES (?,?,?,?,?,?)",
        (name[:120], email[:160], phone[:30], topic[:60], message[:4000],
         datetime.now().strftime("%Y-%m-%d %H:%M:%S")),
    )
    db.commit()
    return jsonify(ok=True, message="Thank you! We'll get back to you soon."), 201
