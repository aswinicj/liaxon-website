
import os

from flask import Blueprint, abort, current_app, send_from_directory

site_bp = Blueprint("site", __name__)


@site_bp.get("/", defaults={"path": ""})
@site_bp.get("/<path:path>")
def spa(path):
    # Keep API and Admin routes separate
    if path == "api" or path.startswith("api/"):
        abort(404)

    if path == "admin" or path.startswith("admin/"):
        abort(404)

    dist = current_app.config["FRONTEND_DIST"]

    # Serve existing files like CSS, JS, images
    requested_file = os.path.join(dist, path)

    if path and os.path.isfile(requested_file):
        return send_from_directory(dist, path)

    # Serve React application for homepage and frontend routes
    index_file = os.path.join(dist, "index.html")

    if os.path.isfile(index_file):
        return send_from_directory(dist, "index.html")

    return "React build not found.", 404
