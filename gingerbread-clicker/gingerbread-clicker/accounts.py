import os
import secrets
import sqlite3
from pathlib import Path

from flask import Blueprint, abort, current_app, flash, g, redirect, render_template, request, session, url_for


accounts = Blueprint("accounts", __name__)


def init_app(app):
    app.secret_key = os.environ.get("GINGERBREAD_SECRET_KEY") or secrets.token_hex(32)
    app.config.setdefault("ACCOUNTS_DATABASE", Path(app.instance_path) / "users.db")
    app.register_blueprint(accounts)
    app.teardown_appcontext(close_db)


def get_db():
    if "accounts_db" not in g:
        database = Path(current_app.config["ACCOUNTS_DATABASE"])
        database.parent.mkdir(parents=True, exist_ok=True)
        g.accounts_db = sqlite3.connect(database)
        g.accounts_db.execute(
            "CREATE TABLE IF NOT EXISTS users ("
            "id INTEGER PRIMARY KEY, username TEXT NOT NULL UNIQUE)"
        )
    return g.accounts_db


def close_db(_error):
    db = g.pop("accounts_db", None)
    if db is not None:
        db.close()


@accounts.app_template_global()
def account_form_token():
    if "account_form_token" not in session:
        session["account_form_token"] = secrets.token_urlsafe(32)
    return session["account_form_token"]


@accounts.before_request
def verify_account_form():
    if request.method == "POST":
        expected = session.get("account_form_token")
        submitted = request.form.get("form_token", "")
        if not expected or not secrets.compare_digest(expected.encode(), submitted.encode()):
            abort(400, "Please reload the page and try again.")


@accounts.route("/register", methods=["GET", "POST"])
def register():
    if request.method == "POST":
        username = request.form.get("username", "").strip()
        if not 1 <= len(username) <= 40:
            flash("Enter a username between 1 and 40 characters.")
        else:
            db = get_db()
            with db:
                inserted = db.execute(
                    "INSERT INTO users (username) VALUES (?) ON CONFLICT(username) DO NOTHING",
                    (username,),
                ).rowcount

            if inserted:
                flash("You're registered. Log in with your username.")
                return redirect(url_for("accounts.login"))
            flash("That username is already taken.")

    return render_template("account_form.html", action="Register", autocomplete="off")


@accounts.route("/login", methods=["GET", "POST"])
def login():
    if request.method == "POST":
        username = request.form.get("username", "").strip()
        if not 1 <= len(username) <= 40:
            flash("Enter a username between 1 and 40 characters.")
        else:
            user = get_db().execute(
                "SELECT username FROM users WHERE username = ?", (username,)
            ).fetchone()
            if user:
                session.clear()
                session["username"] = user[0]
                return redirect(url_for("home"))
            flash("No account found with that username.")

    return render_template("account_form.html", action="Log in", autocomplete="username")


@accounts.post("/logout")
def logout():
    session.clear()
    return redirect(url_for("home"))
