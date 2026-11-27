export const topics = { python: "Python", general: "General knowledge" };

// Each question lists its correct answer first. The game shuffles the choices.
export const questions = {
  python: {
    easy: [
      ["Which keyword defines a function?", "def", "let", "func", "function"],
      ["What does len('quiz') return?", "4", "3", "5", "'quiz'"],
      ["Which value has type bool?", "True", "0", "'False'", "None"],
      ["What is the first index of a list?", "0", "1", "-1", "2"],
      ["Which function shows text in the terminal?", "print()", "len()", "type()", "input()"],
    ],
    hard: [
      ["What does 7 // 2 evaluate to?", "3", "4", "3.5", "1"],
      ["What does [1, 2, 3][::-1] return?", "[3, 2, 1]", "[1, 2]", "[1, 2, 3]", "[2, 3]"],
      ["Which expression creates an empty set?", "set()", "{}", "[]", "()"],
      ["What does the is operator compare?", "Object identity", "Numeric value", "String length", "Object type"],
      ["When does a function’s default argument expression run?", "When the function is defined", "On every call", "On the first call", "When the argument is omitted"],
    ],
  },
  general: {
    easy: [
      ["Which planet is known as the Red Planet?", "Mars", "Venus", "Saturn", "Mercury"],
      ["How many sides does a hexagon have?", "Six", "Five", "Seven", "Eight"],
      ["Which ocean is the largest?", "Pacific", "Atlantic", "Indian", "Arctic"],
      ["What is the chemical symbol for oxygen?", "O", "Ox", "Og", "On"],
      ["What is the capital of Japan?", "Tokyo", "Kyoto", "Osaka", "Seoul"],
    ],
    hard: [
      ["Which element has atomic number 26?", "Iron", "Copper", "Nickel", "Zinc"],
      ["Who wrote Frankenstein?", "Mary Shelley", "Jane Austen", "Charlotte Brontë", "George Eliot"],
      ["Which country is completely surrounded by South Africa?", "Lesotho", "Eswatini", "Botswana", "Namibia"],
      ["Which moon is the largest in the Solar System?", "Ganymede", "Titan", "Callisto", "Io"],
      ["Which instrument measures atmospheric pressure?", "Barometer", "Hygrometer", "Anemometer", "Seismometer"],
    ],
  },
};
