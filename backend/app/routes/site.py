
"""Serves React frontend and redirects home to Admin Login."""

import os

from flask import (
    Blueprint, abort, current_app, send_from_directory,
    redirect, url_for
)

site_bp = Blueprint("site", __name__)


@site_bp.get("/", defaults={"path": ""})
@site_bp.get("/<path:path>")
def spa(path):

    # Open Admin Login when accessing backend home URL
    if not path:
        return redirect(url_for("admin.login"))

    # Prevent React from handling API and admin URLs
    if path.startswith(("api/", "admin")):
        abort(404)

    dist = current_app.config["FRONTEND_DIST"]

    if os.path.isfile(os.path.join(dist, path)):
        return send_from_directory(dist, path)

    if os.path.isfile(os.path.join(dist, "index.html")):
        return send_from_directory(dist, "index.html")

    return "React build not found. Run `npm run build` inside /frontend.", 404
