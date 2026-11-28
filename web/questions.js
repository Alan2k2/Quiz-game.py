export const topics = { python: "Python", general: "General knowledge", math: "Mental math" };

// Each question lists its correct answer first. The game shuffles the choices.
export const questions = {
  python: {
    easy: [
      ["Which keyword defines a function?", "def", "let", "func", "function"],
      ["What does len('quiz') return?", "4", "3", "5", "'quiz'"],
      ["Which value has type bool?", "True", "0", "'False'", "None"],
      ["What is the first index of a list?", "0", "1", "-1", "2"],
      ["Which function shows text in the terminal?", "print()", "len()", "type()", "input()"],
      ["Which brackets create a list literal?", "[]", "{}", "()", "<>"],
      ["What does int('8') return?", "8 as an integer", "'8' as a string", "8.0 as a float", "An error"],
      ["Which keyword starts a conditional?", "if", "when", "switch", "check"],
      ["What does 'Py' + 'thon' produce?", "'Python'", "'Py thon'", "'thonPy'", "An error"],
      ["Which keyword exits the current loop?", "break", "stop", "continue", "yield"],
    ],
    hard: [
      ["What does 7 // 2 evaluate to?", "3", "4", "3.5", "1"],
      ["What does [1, 2, 3][::-1] return?", "[3, 2, 1]", "[1, 2]", "[1, 2, 3]", "[2, 3]"],
      ["Which expression creates an empty set?", "set()", "{}", "[]", "()"],
      ["What does the is operator compare?", "Object identity", "Numeric value", "String length", "Object type"],
      ["When does a function’s default argument expression run?", "When the function is defined", "On every call", "On the first call", "When the argument is omitted"],
      ["What does bool([]) return?", "False", "True", "None", "An error"],
      ["Which expression creates a one-item tuple?", "(1,)", "(1)", "[1]", "{1}"],
      ["What does list(range(2, 5)) return?", "[2, 3, 4]", "[2, 3, 4, 5]", "[0, 1, 2, 3, 4]", "[3, 4, 5]"],
      ["What does divmod(17, 5) return?", "(3, 2)", "(2, 3)", "(3, 5)", "(4, 2)"],
      ["What does {'a': 1}.get('b', 0) return?", "0", "1", "None", "An error"],
    ],
  },
  general: {
    easy: [
      ["Which planet is known as the Red Planet?", "Mars", "Venus", "Saturn", "Mercury"],
      ["How many sides does a hexagon have?", "Six", "Five", "Seven", "Eight"],
      ["Which ocean is the largest?", "Pacific", "Atlantic", "Indian", "Arctic"],
      ["What is the chemical symbol for oxygen?", "O", "Ox", "Og", "On"],
      ["What is the capital of Japan?", "Tokyo", "Kyoto", "Osaka", "Seoul"],
      ["Which gas do plants absorb during photosynthesis?", "Carbon dioxide", "Oxygen", "Helium", "Hydrogen"],
      ["How many minutes are in two hours?", "120", "60", "100", "150"],
      ["On which continent is Egypt mainly located?", "Africa", "Asia", "Europe", "South America"],
      ["What is the largest land animal?", "African elephant", "White rhinoceros", "Hippopotamus", "Giraffe"],
      ["Which musical instrument typically has 88 keys?", "Piano", "Violin", "Trumpet", "Flute"],
    ],
    hard: [
      ["Which element has atomic number 26?", "Iron", "Copper", "Nickel", "Zinc"],
      ["Who wrote Frankenstein?", "Mary Shelley", "Jane Austen", "Charlotte Brontë", "George Eliot"],
      ["Which country is completely surrounded by South Africa?", "Lesotho", "Eswatini", "Botswana", "Namibia"],
      ["Which moon is the largest in the Solar System?", "Ganymede", "Titan", "Callisto", "Io"],
      ["Which instrument measures atmospheric pressure?", "Barometer", "Hygrometer", "Anemometer", "Seismometer"],
      ["Which strait separates Spain from Morocco?", "Strait of Gibraltar", "Strait of Hormuz", "Bering Strait", "Bosporus"],
      ["Which city hosted the first modern Olympic Games?", "Athens", "Paris", "London", "Rome"],
      ["What is the SI unit of electric capacitance?", "Farad", "Henry", "Weber", "Tesla"],
      ["Which is the longest bone in the human body?", "Femur", "Tibia", "Humerus", "Radius"],
      ["Who painted The Persistence of Memory?", "Salvador Dalí", "Pablo Picasso", "Claude Monet", "René Magritte"],
    ],
  },
};

// Build a pool of unique prompts. The game draws a new sample each round.
export function mathQuestions(level) {
  const hard = level === "hard";
  const minimum = hard ? 6 : 2;
  const maximum = hard ? 15 : 12;
  const pool = [];

  for (let left = minimum; left <= maximum; left++) {
    for (let right = left; right <= maximum; right++) {
      const answer = hard ? left * right : left + right;
      const step = hard ? left : 1;
      const prompt = `What is ${left} ${hard ? "×" : "+"} ${right}?`;
      pool.push([prompt, answer, answer - step, answer + step, answer + 2 * step].map(String));
    }
  }
  return pool;
}

export function shuffle(items) {
  const copy = [...items];
  for (let end = copy.length - 1; end > 0; end--) {
    const swap = Math.floor(Math.random() * (end + 1));
    [copy[end], copy[swap]] = [copy[swap], copy[end]];
  }
  return copy;
}

export function drawRound(topic, level, length, previous = []) {
  const previousPrompts = new Set(previous.map(([prompt]) => prompt));
  const pool = topic === "math" ? mathQuestions(level) : questions[topic][level];
  return shuffle(pool.filter(([prompt]) => !previousPrompts.has(prompt))).slice(0, length);
}
