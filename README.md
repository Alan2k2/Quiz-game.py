# Quiz Club

Quiz Club is a browser quiz with Python and general knowledge questions, two difficulty levels, instant answer feedback, and a review after each round. Each round has five questions. The browser stores your best score locally.

## Run locally

From the repository root, run:

```sh
python3 -m http.server 8000 --directory web
```

Open http://localhost:8000 in a browser. For the original terminal quiz, run `python3 index.py`.

## Deploy to Render

Push the project changes to a GitHub branch that Render can access. In the Render dashboard, select **New > Blueprint**, connect the repository, and select that branch. Render reads `render.yaml` and publishes the `web` directory as a static site with no build step or environment variables. Open the URL Render assigns after the deploy completes.
