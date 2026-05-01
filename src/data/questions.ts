export interface Problem {
  id: number;
  title: string;
  category: string;
  subCategory: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  status: 'Unsolved' | 'Attempted' | 'Solved';
  description: string;
  options: string[];
  correctAnswer: number;
}

export interface CodingProblem {
  id: number;
  title: string;
  category: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  description: string;
  starterCode: string;
  testCases: { input: string; expected: string }[];
}

const generateAptitudeQuestions = (subCategory: string, startId: number): Problem[] => {
  const aptitudeData: Record<string, { q: string, o: string[], a: number }[]> = {
    'Number System': [
      { q: "Find the unit digit of 234^95 + 765^82.", o: ["4", "9", "5", "1"], a: 1 },
      { q: "The product of two numbers is 120 and the sum of their squares is 289. Find the sum of the numbers.", o: ["20", "23", "25", "27"], a: 1 },
      { q: "How many numbers between 1 and 1000 are divisible by 7 but not by 14?", o: ["71", "72", "142", "143"], a: 1 },
      { q: "If 1/3 of a number is 15, what is 40% of the number?", o: ["15", "18", "20", "25"], a: 1 }
    ],
    'Profit & Loss': [
      { q: "A shopkeeper marks his goods 20% above CP and allows a 10% discount. Find his gain %.", o: ["8%", "10%", "12%", "15%"], a: 0 },
      { q: "By selling 33 meters of cloth, a person gains the cost price of 11 meters. Find the gain %.", o: ["25%", "33.33%", "40%", "50%"], a: 1 },
      { q: "If the cost price of 10 articles is equal to the selling price of 8 articles, find the profit %.", o: ["20%", "25%", "30%", "40%"], a: 1 },
      { q: "A merchant loses 10% by selling an article for ₹270. At what price must he sell to gain 10%?", o: ["₹300", "₹320", "₹330", "₹350"], a: 2 }
    ],
    'Time & Work': [
      { q: "A can do a piece of work in 10 days and B in 15 days. How long will they take working together?", o: ["5 days", "6 days", "8 days", "9 days"], a: 1 },
      { q: "3 men or 5 women can do a work in 12 days. How long will 6 men and 5 women take?", o: ["4 days", "5 days", "6 days", "8 days"], a: 0 },
      { q: "A is twice as good a workman as B. Together they finish in 14 days. How many days for A alone?", o: ["21 days", "28 days", "35 days", "42 days"], a: 0 },
      { q: "Pipes A and B can fill a tank in 20 and 30 minutes. If both are open, how long to fill?", o: ["10 min", "12 min", "15 min", "18 min"], a: 1 }
    ],
    'Probability': [
      { q: "What is the probability of getting a sum of 7 when two dice are thrown?", o: ["1/6", "1/12", "5/36", "7/36"], a: 0 },
      { q: "A card is drawn from a pack of 52. What is the probability it is a king or a heart?", o: ["4/13", "1/4", "17/52", "13/52"], a: 0 },
      { q: "A bag contains 5 red and 7 green balls. Two balls are drawn. Find prob that both are red.", o: ["5/33", "5/22", "7/22", "1/11"], a: 0 },
      { q: "In a leap year, find the probability of having 53 Sundays.", o: ["1/7", "2/7", "3/7", "4/7"], a: 1 }
    ]
  };

  const questions: Problem[] = [];
  const categoryData = aptitudeData[subCategory] || [{ q: "Sample question", o: ["A", "B", "C", "D"], a: 0 }];
  
  for (let i = 1; i <= 30; i++) {
    const qData = categoryData[(i - 1) % categoryData.length];
    questions.push({
      id: startId + i,
      title: `${subCategory} Problem #${i}`,
      category: 'Aptitude',
      subCategory: subCategory,
      difficulty: i % 3 === 0 ? 'Hard' : (i % 2 === 0 ? 'Medium' : 'Easy'),
      status: 'Unsolved',
      description: qData.q,
      options: qData.o,
      correctAnswer: qData.a
    });
  }
  return questions;
};

const generateCodingQuizQuestions = (subCategory: string, startId: number): Problem[] => {
  const quizData: Record<string, { q: string, o: string[], a: number }[]> = {
    'Binary Search': [
      { q: "What is the time complexity of Binary Search in a sorted array?", o: ["O(n)", "O(log n)", "O(n log n)", "O(1)"], a: 1 },
      { q: "Binary search can be applied on which of these?", o: ["Sorted array", "Unsorted array", "Linked list", "Hash map"], a: 0 }
    ],
    'Trees & BST': [
      { q: "In which traversal of BST do we get elements in sorted order?", o: ["Pre-order", "In-order", "Post-order", "Level-order"], a: 1 },
      { q: "What is the maximum number of nodes in a binary tree of height h?", o: ["2^h", "2^(h+1)-1", "h^2", "log(h)"], a: 1 }
    ],
    'Graphs': [
      { q: "Which algorithm is used to find the shortest path in a weighted graph?", o: ["BFS", "DFS", "Dijkstra's", "Kruskal's"], a: 2 },
      { q: "Is it possible to have a cycle in a Tree?", o: ["Yes", "No", "Depends on nodes", "Only if it is a binary tree"], a: 1 }
    ],
    'Dynamic Programming': [
      { q: "Which property is essential for a problem to be solved using DP?", o: ["Greedy choice", "Optimal substructure", "LIFO", "FIFO"], a: 1 },
      { q: "Space complexity of optimized Fibonacci using DP is?", o: ["O(n)", "O(log n)", "O(1)", "O(n^2)"], a: 2 }
    ]
  };

  const questions: Problem[] = [];
  const categoryData = quizData[subCategory] || [{ q: "Sample question", o: ["A", "B", "C", "D"], a: 0 }];
  
  for (let i = 1; i <= 20; i++) {
    const qData = categoryData[(i - 1) % categoryData.length];
    questions.push({
      id: startId + i,
      title: `${subCategory} Quiz #${i}`,
      category: 'Coding + DSA',
      subCategory: subCategory,
      difficulty: i % 3 === 0 ? 'Hard' : (i % 2 === 0 ? 'Medium' : 'Easy'),
      status: 'Unsolved',
      description: qData.q,
      options: qData.o,
      correctAnswer: qData.a
    });
  }
  return questions;
};

export const codeChallenges: CodingProblem[] = Array.from({ length: 30 }, (_, i) => {
  const titles = [
    "Array Product Except Self", "Longest Substring Without Repeating", "Valid Parentheses", 
    "Maximum Subarray Sum", "Reverse Integer", "First Missing Positive", 
    "Anagram Checker", "Merge k Sorted Lists", "Binary Search implementation", 
    "Coin Change Problem", "LCS (Longest Common Subsequence)", "Level Order Traversal",
    "Rotate Image Matrix", "Group Anagrams", "Word Ladder", "Jump Game",
    "Spiral Matrix", "Climbing Stairs", "Edit Distance", "N-Queens Problem",
    "Course Schedule", "Sudoku Solver", "Longest Palindrome", "Add Two Numbers",
    "ZigZag Conversion", "Median of Two Arrays", "Regular Expression Match",
    "Container With Most Water", "Roman to Integer", "3Sum Problem"
  ];
  
  const difficulties: ('Easy' | 'Medium' | 'Hard')[] = ['Easy', 'Medium', 'Hard'];

  return {
    id: i + 1,
    title: titles[i % titles.length],
    category: "Placement Coding",
    difficulty: difficulties[i % 3],
    description: `Problem ID #${i + 1}: Implement the ${titles[i % titles.length]} algorithm optimally. This is a common question in top-tier placement interviews. Ensure your solution passes all hidden test cases.`,
    starterCode: "function solution() {\n  // Implement your logic\n}",
    testCases: [
      { input: "Sample input A", expected: "Output A" },
      { input: "Sample input B", expected: "Output B" }
    ]
  };
});

export const allProblems: Problem[] = [
  ...generateAptitudeQuestions('Number System', 0),
  ...generateAptitudeQuestions('Profit & Loss', 30),
  ...generateAptitudeQuestions('Time & Work', 60),
  ...generateAptitudeQuestions('Probability', 90),
  ...generateCodingQuizQuestions('Binary Search', 120),
  ...generateCodingQuizQuestions('Trees & BST', 140),
  ...generateCodingQuizQuestions('Graphs', 160),
  ...generateCodingQuizQuestions('Dynamic Programming', 180),
];
