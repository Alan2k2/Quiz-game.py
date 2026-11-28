import argparse
import random


QUESTIONS = {
    "classic": (
        ("What is your favourite programming language?", "Python", "It is named after Monty Python."),
        ("Do you follow Alan2k2?", "yes", "It is the affirmative answer."),
        (
            "What is the name of your favourite website for learning Python?",
            "Pythommaster",
            "It starts with Pythom and ends with master.",
        ),
        ("Which Python keyword defines a function?", "def", "It is short for define."),
        ("Which Python function displays output? Enter the name only.", "print", "You also use this verb for putting ink on paper."),
        ("What is the first index in a Python list?", "0", "Python uses zero-based indexing."),
    ),
    "general": (
        ("Which planet is known as the Red Planet?", "Mars", "It is the fourth planet from the Sun."),
        ("What is the capital of Japan?", "Tokyo", "It hosted the 2020 Summer Olympics."),
        ("What is the chemical symbol for oxygen?", "O", "It is one letter long."),
        ("Which ocean is the largest?", "Pacific", "It borders the west coast of North America."),
        ("How many sides does an octagon have? Enter a number.", "8", "The prefix oct- is your clue."),
        ("What is the capital of France?", "Paris", "It is home to the Eiffel Tower."),
    ),
}


def generate_math_questions():
    pairs = [(left, right) for left in range(2, 13) for right in range(left, 13)]
    return [
        (f"What is {left} × {right}?", str(left * right), f"Find the sum of {right} copies of {left}.")
        for left, right in pairs
    ]


def draw_round(topic, previous=()):
    previous_prompts = {question for question, _, _ in previous}
    pool = generate_math_questions() if topic == "math" else QUESTIONS[topic]
    available = [item for item in pool if item[0] not in previous_prompts]
    return random.sample(available, k=5 if topic == "math" else 3)


def ask_to_play(prompt):
    while True:
        try:
            answer = input(prompt).strip().casefold()
        except EOFError:
            return False

        if answer in ("yes", "y"):
            return True
        if answer in ("no", "n"):
            return False
        print("Please enter yes or no.")


def play_round(questions):
    missed = []
    hint_available = True
    print("Type /hint to reveal one clue per round.")

    for number, (question, correct_answer, hint) in enumerate(questions, start=1):
        prompt = f"Question {number}: {question} "
        answer = input(prompt).strip()
        while answer.casefold() == "/hint":
            if hint_available:
                print(f"Hint: {hint}")
                hint_available = False
            else:
                print("You've already used your hint this round.")
            answer = input(prompt).strip()

        if answer.casefold() == correct_answer.casefold():
            print("correct")
        else:
            print("Wrong Answer :(")
            missed.append((number, question, answer, correct_answer))

    total = len(questions)
    score = total - len(missed)
    print(f"You answered {score} out of {total} questions correctly!")
    print(f"Marks obtained: {score / total:.2%}")

    if missed:
        print("\nReview your missed answers:")
        for number, question, answer, correct_answer in missed:
            print(f"  {number}. {question}")
            print(f"     Your answer: {answer or '(blank)'}")
            print(f"     Correct answer: {correct_answer}")

    return score


def main():
    parser = argparse.ArgumentParser(description="Play the terminal quiz.")
    parser.add_argument(
        "--topic",
        choices=(*QUESTIONS, "math"),
        default="classic",
        help="question set to play (default: classic)",
    )
    topic = parser.parse_args().topic
    best_score = 0
    questions = []

    print("Welcome to AskPython Quiz")
    wants_to_play = ask_to_play("Are you ready to play the Quiz? (yes/no): ")

    try:
        while wants_to_play:
            questions = draw_round(topic, questions)
            score = play_round(questions)
            best_score = max(best_score, score)
            print(f"Session best: {best_score}/{len(questions)}")
            print()
            wants_to_play = ask_to_play("Play again? (yes/no): ")
    except EOFError:
        print("\nRound ended before all questions were answered.")

    print("BYE!")


if __name__ == "__main__":
    main()
