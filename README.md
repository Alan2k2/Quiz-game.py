# Quiz Club

Quiz Club is a browser quiz with Python and general knowledge questions, two difficulty levels, instant answer feedback, and a review after each round. Mental math generates addition or multiplication questions for each round. Choose three or five questions and see your longest correct-answer streak at the end. Every round excludes the previous round’s questions. Use **Skip question** to reveal the answer and move on. Skipped questions earn zero points and appear in the review. The browser saves a separate best score for each round length.

## Run locally

From the repository root, run:

```sh
python3 -m http.server 8000 --directory web
```

Open http://localhost:8000 in a browser.

## Play in the terminal

Run `python3 index.py` for the classic quiz or `python3 index.py --topic general` for general knowledge. Run `python3 index.py --topic math` for five randomly selected multiplication questions each round. Type `/hint` at a question to reveal one clue per round. After each round, you can review missed answers and replay with a different set of questions. The terminal quiz tracks your best score until you exit.

## Deploy to Render

Push the project changes to a GitHub branch that Render can access. In the Render dashboard, select **New > Blueprint**, connect the repository, and select that branch. Render reads `render.yaml` and publishes the `web` directory as a static site with no build step or environment variables. Open the URL Render assigns after the deploy completes.
