from flask import Flask, render_template
from accounts import init_app

app = Flask(__name__)
init_app(app)

@app.route("/")
def home():
    return render_template("index.html")

@app.route("/images/<filename>")
def game_image(filename):
    return app.send_static_file(f"images/{filename}")

if __name__ == "__main__":
    app.run(debug=True)