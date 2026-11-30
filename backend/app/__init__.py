from flask import Flask
from flask_cors import CORS

from .config import Config
from .db import init_db
from .routes.api import api_bp
from .routes.admin import admin_bp
from .routes.site import site_bp


def create_app():
    app = Flask(__name__, static_folder=None)
    app.config.from_object(Config)
    CORS(app, resources={r"/api/*": {"origins": "*"}})
    init_db(app)
    app.register_blueprint(api_bp, url_prefix="/api")
    app.register_blueprint(admin_bp, url_prefix="/admin")
    app.register_blueprint(site_bp)   # serves the React build; keep last
    return app
