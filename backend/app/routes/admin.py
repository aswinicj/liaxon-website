"""Server-rendered admin dashboard to manage website form submissions."""
import csv
import io
from functools import wraps

from flask import (Blueprint, Response, abort, current_app, flash, redirect,
                   render_template, request, session, url_for)

from ..db import get_db

admin_bp = Blueprint("admin", __name__, template_folder="../templates/admin")


def login_required(fn):
    @wraps(fn)
    def wrapper(*a, **kw):
        if not session.get("admin"):
            return redirect(url_for("admin.login", next=request.path))
        return fn(*a, **kw)
    return wrapper


@admin_bp.route("/login", methods=["GET", "POST"])
def login():
    if request.method == "POST":
        cfg = current_app.config
        if (request.form.get("username") == cfg["ADMIN_USERNAME"]
                and request.form.get("password") == cfg["ADMIN_PASSWORD"]):
            session["admin"] = True
            return redirect(request.args.get("next") or url_for("admin.dashboard"))
        flash("Invalid username or password.")
    return render_template("login.html")


@admin_bp.get("/logout")
def logout():
    session.clear()
    return redirect(url_for("admin.login"))


@admin_bp.get("")
@login_required
def dashboard():
    q = (request.args.get("q") or "").strip()
    flt = request.args.get("filter", "all")
    sql, args = "SELECT * FROM messages WHERE 1=1", []
    if q:
        sql += " AND (name LIKE ? OR email LIKE ? OR message LIKE ?)"
        args += [f"%{q}%"] * 3
    if flt == "unread":
        sql += " AND is_read=0"
    db = get_db()
    rows = db.execute(sql + " ORDER BY id DESC", args).fetchall()
    stats = db.execute("SELECT COUNT(*) total, COALESCE(SUM(is_read=0),0) unread FROM messages").fetchone()
    return render_template("dashboard.html", rows=rows, stats=stats, q=q, flt=flt)


@admin_bp.get("/message/<int:mid>")
@login_required
def message(mid):
    db = get_db()
    row = db.execute("SELECT * FROM messages WHERE id=?", (mid,)).fetchone()
    if not row:
        abort(404)
    db.execute("UPDATE messages SET is_read=1 WHERE id=?", (mid,))
    db.commit()
    return render_template("message.html", m=row)


@admin_bp.post("/message/<int:mid>/delete")
@login_required
def delete(mid):
    db = get_db()
    db.execute("DELETE FROM messages WHERE id=?", (mid,))
    db.commit()
    flash("Message deleted.")
    return redirect(url_for("admin.dashboard"))


@admin_bp.post("/message/<int:mid>/toggle")
@login_required
def toggle(mid):
    db = get_db()
    db.execute("UPDATE messages SET is_read = 1 - is_read WHERE id=?", (mid,))
    db.commit()
    return redirect(request.referrer or url_for("admin.dashboard"))


@admin_bp.get("/export.csv")
@login_required
def export():
    rows = get_db().execute("SELECT * FROM messages ORDER BY id DESC").fetchall()
    buf = io.StringIO()
    w = csv.writer(buf)
    w.writerow(["ID", "Date", "Name", "Email", "Phone", "Topic", "Message", "Read"])
    for r in rows:
        w.writerow([r["id"], r["created_at"], r["name"], r["email"], r["phone"],
                    r["topic"], r["message"], "yes" if r["is_read"] else "no"])
    return Response(buf.getvalue(), mimetype="text/csv",
                    headers={"Content-Disposition": "attachment; filename=liaxon-messages.csv"})
