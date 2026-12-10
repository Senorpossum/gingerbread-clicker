# gingerbread-clicker

## Run locally

From the repository root, install Flask and start the game:

```sh
python -m pip install -r requirements.txt
python gingerbread-clicker/app.py
```

Open http://127.0.0.1:5000. Use **Register** to create a username, **Log in**
to use it, and **Log out** to return to guest mode. The game is available to
guests too.

The username-only login follows the classroom guide. Anyone who knows a
registered username can sign in as that user. Usernames are stored in a local
SQLite database. Set `GINGERBREAD_SECRET_KEY` to keep sessions between restarts.
