export const APTITUDE_SUBJECTS = [
  {
    id: 'quant',
    label: 'Quantitative Aptitude',
    icon: 'fas fa-calculator',
    intro: 'The most scoring section if you memorise the shortcuts below — most questions are variations of the same five topics.',
    formulaHeading: 'Formulas',
    topics: [
      {
        id: 'quant-1',
        number: 1,
        title: 'Percentages',
        defaultOpen: true,
        notes: [
          'A percentage is just a fraction expressed out of 100 — 25% is the same as 25/100 or 0.25.',
          '"x% of y" always equals "y% of x" — pick whichever is easier to compute mentally.',
          'To find what percentage A is of B, compute (A / B) × 100.'
        ],
        formulas: [
          'Percentage change = (New − Old) / Old × 100',
          'Successive % change = a + b + (a × b / 100)',
          'New value after change = Old × (1 ± rate/100)'
        ],
        questions: [
          {
            id: 'quant-1-q1',
            question: 'A number is increased by 20% and then decreased by 20%. What is the net percentage change?',
            options: ['No change (0%)', '4% increase', '4% decrease', '2% decrease'],
            correctIndex: 2,
            answer: 'A net decrease of 4%. Using successive change: 20 − 20 + (20 × −20)/100 = −4%.'
          },
          {
            id: 'quant-1-q2',
            question: 'In an election, a candidate got 65% of the votes and won by 4,200 votes. What was the total number of votes cast?',
            options: ['12,000', '14,000', '15,000', '16,500'],
            correctIndex: 1,
            answer: '14,000. Winning margin = 30% of total = 4,200, so total = 4,200 / 0.30 = 14,000.'
          }
        ]
      },
      {
        id: 'quant-2',
        number: 2,
        title: 'Profit & Loss',
        notes: [
          'Cost Price (CP) is what the seller paid; Selling Price (SP) is what the buyer pays.',
          'Marked Price (MP) is the "sticker price" before any discount is applied.',
          'When two articles are sold at the same price with equal % profit and loss, there is always a net loss.'
        ],
        formulas: [
          'Profit % = (SP − CP) / CP × 100',
          'Loss % = (CP − SP) / CP × 100',
          'SP = MP × (1 − discount%/100)'
        ],
        questions: [
          {
            id: 'quant-2-q1',
            question: 'A shopkeeper marks an item 40% above cost price and gives a 25% discount. What is his overall profit or loss %?',
            options: ['5% profit', '5% loss', '10% profit', '15% profit'],
            correctIndex: 0,
            answer: '5% profit. Take CP = 100 → MP = 140 → SP = 140 × 0.75 = 105, so profit = 5%.'
          },
          {
            id: 'quant-2-q2',
            question: 'By selling an article for ₹720, a man loses 10%. At what price should he sell it to gain 15%?',
            options: ['₹880', '₹900', '₹920', '₹960'],
            correctIndex: 2,
            answer: '₹920. CP = 720 / 0.90 = ₹800. Required SP = 800 × 1.15 = ₹920.'
          }
        ]
      },
      {
        id: 'quant-3',
        number: 3,
        title: 'Time, Speed & Distance',
        notes: [
          'Speed, distance and time always follow the same core relationship — fix one to solve for the other two.',
          'For a moving train crossing a platform, the distance covered = length of train + length of platform.',
          'In boats and streams, "downstream" adds the current\'s speed, "upstream" subtracts it.'
        ],
        formulas: [
          'Speed = Distance / Time',
          'km/h to m/s: multiply by 5/18',
          'Downstream speed = boat + stream, Upstream speed = boat − stream'
        ],
        questions: [
          {
            id: 'quant-3-q1',
            question: 'A train 150 m long crosses a platform 250 m long in 20 seconds. What is the speed of the train in km/h?',
            options: ['54 km/h', '60 km/h', '72 km/h', '80 km/h'],
            correctIndex: 2,
            answer: '72 km/h. Total distance = 400 m in 20 s → 20 m/s → 20 × 18/5 = 72 km/h.'
          },
          {
            id: 'quant-3-q2',
            question: 'A boat covers 32 km downstream in 4 hours and the same distance upstream in 8 hours. Find the speed of the boat in still water.',
            options: ['4 km/h', '5 km/h', '6 km/h', '8 km/h'],
            correctIndex: 2,
            answer: '6 km/h. Downstream speed = 8 km/h, upstream speed = 4 km/h. Boat speed = (8 + 4)/2 = 6 km/h.'
          }
        ]
      },
      {
        id: 'quant-4',
        number: 4,
        title: 'Time & Work',
        notes: [
          'Think in terms of "work done per day" (1/n of the job) rather than tracking the whole job at once.',
          'When people work together, add their individual one-day work rates.',
          'Efficiency and time taken are inversely proportional — more efficient means less time.'
        ],
        formulas: [
          "If A finishes work in n days, A's 1-day work = 1/n",
          'Combined 1-day work = 1/A + 1/B',
          'Total time together = 1 / (1/A + 1/B)'
        ],
        questions: [
          {
            id: 'quant-4-q1',
            question: 'A can do a piece of work in 12 days and B in 18 days. In how many days can they finish it together?',
            options: ['6.5 days', '7.2 days', '8 days', '9 days'],
            correctIndex: 1,
            answer: '7.2 days. Combined rate = 1/12 + 1/18 = 5/36, so time = 36/5 = 7.2 days.'
          },
          {
            id: 'quant-4-q2',
            question: 'A and B together can finish a job in 10 days. A alone can do it in 15 days. How long would B alone take?',
            options: ['20 days', '25 days', '30 days', '35 days'],
            correctIndex: 2,
            answer: "30 days. B's rate = 1/10 − 1/15 = 1/30, so B alone takes 30 days."
          }
        ]
      },
      {
        id: 'quant-5',
        number: 5,
        title: 'Simple & Compound Interest',
        notes: [
          'Simple interest is calculated only on the original principal, every year.',
          'Compound interest is calculated on principal + accumulated interest, so it grows faster.',
          'For short durations (1–2 years) at the same rate, CI is only slightly more than SI.'
        ],
        formulas: [
          'SI = (P × R × T) / 100',
          'CI = P × (1 + R/100)^T − P',
          'Difference between CI and SI for 2 years = P × (R/100)²'
        ],
        questions: [
          {
            id: 'quant-5-q1',
            question: 'Find the compound interest on ₹10,000 for 2 years at 10% per annum, compounded annually.',
            options: ['₹2,000', '₹2,100', '₹2,200', '₹2,500'],
            correctIndex: 1,
            answer: '₹2,100. Amount = 10,000 × 1.1² = 12,100, so CI = ₹2,100.'
          },
          {
            id: 'quant-5-q2',
            question: 'The difference between CI and SI on a sum for 2 years at 5% per annum is ₹25. Find the sum.',
            options: ['₹5,000', '₹8,000', '₹10,000', '₹12,500'],
            correctIndex: 2,
            answer: '₹10,000. Using difference = P × (R/100)², 25 = P × 0.0025, so P = ₹10,000.'
          }
        ]
      },
      {
        id: 'quant-6',
        number: 6,
        title: 'HCF & LCM',
        notes: [
          'HCF (Highest Common Factor) is the largest number that divides two or more numbers exactly.',
          'LCM (Lowest Common Multiple) is the smallest number that is divisible by all the given numbers.',
          'For fractions, find HCF using numerators/denominators separately rather than converting to decimals.'
        ],
        formulas: [
          'HCF × LCM = Product of the two numbers (for exactly two numbers)',
          'HCF of fractions = HCF(numerators) / LCM(denominators)',
          'LCM of fractions = LCM(numerators) / HCF(denominators)'
        ],
        questions: [
          {
            id: 'quant-6-q1',
            question: 'Find the HCF and LCM of 24 and 36.',
            options: ['HCF = 6, LCM = 72', 'HCF = 12, LCM = 48', 'HCF = 12, LCM = 72', 'HCF = 24, LCM = 144'],
            correctIndex: 2,
            answer: 'HCF = 12, LCM = 72. Since HCF × LCM = 24 × 36 = 864, LCM = 864 / 12 = 72.'
          },
          {
            id: 'quant-6-q2',
            question: 'The HCF of two numbers is 12 and their LCM is 240. If one number is 48, find the other.',
            options: ['40', '54', '60', '72'],
            correctIndex: 2,
            answer: '60. Product of numbers = HCF × LCM = 12 × 240 = 2,880. Other number = 2,880 / 48 = 60.'
          }
        ]
      },
      {
        id: 'quant-7',
        number: 7,
        title: 'Permutation & Combination',
        notes: [
          "Permutation counts arrangements where order matters; combination counts selections where order doesn't.",
          'Use permutation for "arrangement", "ranking", or "seating" problems, and combination for "selection" or "grouping" problems.',
          'Factorial notation n! means n × (n−1) × (n−2) × ... × 1, with 0! defined as 1.'
        ],
        formulas: [
          'nPr = n! / (n − r)!',
          'nCr = n! / (r! × (n − r)!)',
          'nCr = nC(n − r)'
        ],
        questions: [
          {
            id: 'quant-7-q1',
            question: 'In how many ways can 5 people be seated in a row?',
            options: ['24 ways', '60 ways', '120 ways', '240 ways'],
            correctIndex: 2,
            answer: '120 ways. 5 people in 5 seats = 5! = 120.'
          },
          {
            id: 'quant-7-q2',
            question: 'From a group of 7 people, in how many ways can a committee of 3 be formed?',
            options: ['21 ways', '35 ways', '42 ways', '210 ways'],
            correctIndex: 1,
            answer: '35 ways. 7C3 = 7! / (3! × 4!) = 35.'
          }
        ]
      },
      {
        id: 'quant-8',
        number: 8,
        title: 'Probability',
        notes: [
          'Probability of an event = favourable outcomes / total possible outcomes, and always lies between 0 and 1.',
          'For independent events, multiply individual probabilities to get the probability of both happening.',
          'For mutually exclusive events, add individual probabilities to get the probability of either happening.'
        ],
        formulas: [
          'P(Event) = Favourable outcomes / Total outcomes',
          'P(A and B) = P(A) × P(B), for independent events',
          'P(A or B) = P(A) + P(B), for mutually exclusive events'
        ],
        questions: [
          {
            id: 'quant-8-q1',
            question: 'A die is rolled once. What is the probability of getting a number greater than 4?',
            options: ['1/6', '1/3', '1/2', '2/3'],
            correctIndex: 1,
            answer: '1/3. Favourable outcomes {5, 6} = 2, total outcomes = 6, so probability = 2/6 = 1/3.'
          },
          {
            id: 'quant-8-q2',
            question: 'A bag contains 4 red and 6 blue balls. One ball is drawn at random. What is the probability it is red?',
            options: ['1/5', '2/5', '3/5', '2/3'],
            correctIndex: 1,
            answer: '2/5. Favourable = 4, total = 10, so probability = 4/10 = 2/5.'
          }
        ]
      },
      {
        id: 'quant-9',
        number: 9,
        title: 'Number System',
        notes: [
          'Natural numbers start from 1; whole numbers include 0; integers additionally include negative numbers.',
          'A number is divisible by 3 if its digit sum is divisible by 3, and by 9 if its digit sum is divisible by 9.',
          'Prime numbers have exactly two factors (1 and itself); 2 is the only even prime number.'
        ],
        formulas: [
          'Sum of first n natural numbers = n(n + 1) / 2',
          'Sum of first n squares = n(n + 1)(2n + 1) / 6',
          'Divisibility by 11: (sum of digits at odd places) − (sum of digits at even places) is 0 or a multiple of 11'
        ],
        questions: [
          {
            id: 'quant-9-q1',
            question: 'What is the remainder when 2^50 is divided by 7?',
            options: ['1', '2', '4', '6'],
            correctIndex: 2,
            answer: '4. Since 2^3 = 8 ≡ 1 (mod 7), 2^50 = (2^3)^16 × 2^2 ≡ 1 × 4 = 4 (mod 7).'
          },
          {
            id: 'quant-9-q2',
            question: 'Find the sum of the first 20 natural numbers.',
            options: ['190', '200', '210', '220'],
            correctIndex: 2,
            answer: '210. Using n(n + 1)/2 = (20 × 21)/2 = 210.'
          }
        ]
      },
      {
        id: 'quant-10',
        number: 10,
        title: 'Averages',
        notes: [
          'Average is the sum of all values divided by the number of values.',
          'Adding a new value shifts the average toward that value, proportional to the size of the group.',
          'Weighted average is used when items in a group carry different importance or quantity.'
        ],
        formulas: [
          'Average = Sum of observations / Number of observations',
          'New average after adding one term = (Old sum + New value) / (n + 1)',
          'Weighted average = (w1x1 + w2x2 + ...) / (w1 + w2 + ...)'
        ],
        questions: [
          {
            id: 'quant-10-q1',
            question: 'The average of 5 numbers is 20. If one number is excluded, the average becomes 19. Find the excluded number.',
            options: ['21', '22', '24', '25'],
            correctIndex: 2,
            answer: '24. Original sum = 5 × 20 = 100; remaining sum = 4 × 19 = 76; excluded number = 100 − 76 = 24.'
          },
          {
            id: 'quant-10-q2',
            question: "The average age of a class of 30 students is 15 years. Including the teacher's age, the average becomes 15.5. Find the teacher's age.",
            options: ['29.5 years', '30 years', '30.5 years', '31 years'],
            correctIndex: 2,
            answer: "30.5 years. Original total = 30 × 15 = 450; new total = 31 × 15.5 = 480.5; teacher's age = 480.5 − 450 = 30.5."
          }
        ]
      }
    ]
  },
  {
    id: 'logical',
    label: 'Logical Reasoning',
    icon: 'fas fa-brain',
    intro: 'Less about formulas, more about pattern spotting — the fastest way to improve here is timed practice.',
    formulaHeading: 'Key Rules',
    topics: [
      {
        id: 'logical-1',
        number: 1,
        title: 'Blood Relations',
        defaultOpen: true,
        notes: [
          "Draw a quick family tree as you read — don't try to hold the relationships in your head.",
          'Use "+" for male and "−" for female next to each name to avoid confusion later in the question.',
          'Watch for indirect phrasing like "the only son of my mother\'s mother" — that\'s simply "my uncle/maternal uncle".'
        ],
        formulas: [
          "Mother's/Father's son = Brother",
          "Son's wife = Daughter-in-law",
          "Father's/Mother's father = Grandfather"
        ],
        questions: [
          {
            id: 'logical-1-q1',
            question: 'Pointing to a photograph, a man says, "She is the daughter of my grandfather\'s only son." How is the girl related to the man?',
            options: ['Cousin', 'Sister', 'Aunt', 'Niece'],
            correctIndex: 1,
            answer: 'Sister. "My grandfather\'s only son" is the man\'s father, so the girl is his father\'s daughter — his sister.'
          },
          {
            id: 'logical-1-q2',
            question: "A is B's sister. C is B's mother. D is C's father. E is D's mother. How is A related to D?",
            options: ['Daughter', 'Granddaughter', 'Niece', 'Sister'],
            correctIndex: 1,
            answer: "Granddaughter. C is D's daughter, and A is C's daughter, so A is D's granddaughter."
          }
        ]
      },
      {
        id: 'logical-2',
        number: 2,
        title: 'Coding–Decoding',
        notes: [
          'Write out the alphabet with position numbers (A=1 … Z=26) on rough paper before you start.',
          'Check if the code shifts letters by a fixed number, reverses the word, or substitutes by a pattern.',
          'Once you crack the rule on the example given, apply the exact same rule to the actual question.'
        ],
        formulas: [
          'Forward shift by n: letter position + n',
          'Reverse coding: A↔Z, B↔Y, C↔X ...'
        ],
        questions: [
          {
            id: 'logical-2-q1',
            question: 'In a code, "CAT" is written as "DBU". How is "DOG" written in the same code?',
            options: ['EOG', 'EPH', 'FPI', 'DPH'],
            correctIndex: 1,
            answer: 'EPH. Each letter is shifted forward by 1: D→E, O→P, G→H.'
          },
          {
            id: 'logical-2-q2',
            question: 'If "PAPER" is coded as "QCSIW", what is the coding pattern applied to each letter?',
            options: ['+1, +1, +1, +1, +1', '+1, +2, +3, +4, +5', '+2, +2, +2, +2, +2', '+1, −1, +2, −2, +3'],
            correctIndex: 1,
            answer: 'Each letter shifts forward by an increasing amount (+1, +2, +3, +4, +5): P→Q, A→C, P→S, E→I, R→W.'
          }
        ]
      },
      {
        id: 'logical-3',
        number: 3,
        title: 'Series & Sequences',
        notes: [
          'Check the difference between consecutive terms first — constant, increasing, or alternating.',
          "If differences don't reveal a pattern, try ratios, squares/cubes, or alternate-term series.",
          'For letter series, convert to numbers (A=1...Z=26) to spot the pattern faster.'
        ],
        formulas: [
          'Arithmetic series: constant difference between terms',
          'Geometric series: constant ratio between terms'
        ],
        questions: [
          {
            id: 'logical-3-q1',
            question: 'Find the next term: 2, 6, 12, 20, 30, ?',
            options: ['38', '40', '42', '44'],
            correctIndex: 2,
            answer: '42. Differences are 4, 6, 8, 10, 12 — each term is n(n+1), so the next is 6×7 = 42.'
          },
          {
            id: 'logical-3-q2',
            question: 'Find the missing letter: B, D, G, K, ?',
            options: ['N', 'O', 'P', 'Q'],
            correctIndex: 2,
            answer: 'P. The gap between letters increases by 1 each time (+2, +3, +4, +5): K + 5 = P.'
          }
        ]
      },
      {
        id: 'logical-4',
        number: 4,
        title: 'Syllogisms',
        notes: [
          'Draw Venn diagrams for each statement rather than reasoning in your head.',
          'Evaluate a conclusion as true only if it holds in every possible diagram, not just one.',
          '"Some" statements only guarantee overlap — they don\'t say anything about the rest of the group.'
        ],
        formulas: [
          'All A are B + All B are C → All A are C',
          "Some A are B does NOT imply Some B are A is false — it's actually always true (reversible)"
        ],
        questions: [
          {
            id: 'logical-4-q1',
            question: 'Statements: All pens are books. All books are tables. Conclusion: All pens are tables. Is the conclusion valid?',
            options: ['Valid', 'Not valid', 'Partially valid', 'Cannot be determined'],
            correctIndex: 0,
            answer: 'Valid. This is a direct chain: All A are B, All B are C, so All A are C holds in every possible diagram.'
          },
          {
            id: 'logical-4-q2',
            question: 'Statements: Some cats are dogs. Some dogs are rats. Conclusion: Some cats are rats. Is the conclusion valid?',
            options: ['Valid', 'Not valid', 'Only if all dogs are cats', 'Always true'],
            correctIndex: 1,
            answer: 'Not valid. Two "some" statements never combine into a guaranteed conclusion — the overlaps might not intersect.'
          }
        ]
      },
      {
        id: 'logical-5',
        number: 5,
        title: 'Puzzles & Seating Arrangement',
        notes: [
          'Read all clues once fully before drawing anything, then place the most specific clue first.',
          'For circular arrangements, fix one person\'s position to stop the whole diagram from "rotating" in your head.',
          "Cross off clues as you use them so you don't accidentally reapply or skip one."
        ],
        formulas: [
          '"Facing centre" in a circle: left/right are as the person sees them',
          '"Facing outward": left/right are reversed from an outside view'
        ],
        questions: [
          {
            id: 'logical-5-q1',
            question: 'Five friends P, Q, R, S, T sit in a row. Q is immediately right of P. R is at one end. S is between Q and T. Who is at the other end?',
            options: ['P', 'Q', 'S', 'T'],
            correctIndex: 3,
            answer: 'One valid order is R, P, Q, S, T — so T sits at the other end, opposite R.'
          },
          {
            id: 'logical-5-q2',
            question: 'Six people sit around a circular table facing the centre. A is second to the right of B, and C is immediately left of A. Where is C relative to B?',
            options: [
              'Immediately to the left of B',
              'Immediately to the right of B',
              'Opposite to B',
              'Second to the left of B'
            ],
            correctIndex: 1,
            answer: 'C is immediately to the right of B — since A is two seats right of B and C sits just before A (going clockwise), C lands directly next to B.'
          }
        ]
      },
      {
        id: 'logical-6',
        number: 6,
        title: 'Number Series',
        notes: [
          'Check the difference or ratio between consecutive numbers before guessing the next term.',
          'Some series mix two interleaved patterns — check the odd-position and even-position terms separately.',
          'Squares, cubes, and prime-number series are common; recognise the first 15–20 of each by memory.'
        ],
        formulas: [
          'Check simple difference/ratio pattern first',
          'If no pattern is found, split into two alternating sub-series',
          'Try squares (1, 4, 9, 16...), cubes (1, 8, 27, 64...), or primes (2, 3, 5, 7, 11...)'
        ],
        questions: [
          {
            id: 'logical-6-q1',
            question: 'Find the next term: 5, 11, 23, 47, ?',
            options: ['71', '89', '95', '96'],
            correctIndex: 2,
            answer: '95. Each term follows ×2 + 1: 5×2+1=11, 11×2+1=23, 23×2+1=47, 47×2+1=95.'
          },
          {
            id: 'logical-6-q2',
            question: 'Find the missing term: 3, 8, 15, 24, 35, ?',
            options: ['44', '46', '48', '50'],
            correctIndex: 2,
            answer: '48. Differences are 5, 7, 9, 11, 13 (increasing by 2), so 35 + 13 = 48.'
          }
        ]
      },
      {
        id: 'logical-7',
        number: 7,
        title: 'Direction Sense',
        notes: [
          'Sketch a rough compass (N, S, E, W) and mark the starting point before plotting any movements.',
          'A left turn rotates you 90° anticlockwise; a right turn rotates you 90° clockwise from your current facing direction.',
          'To find the shortest distance between the start and end points, apply the Pythagorean theorem to the net horizontal and vertical displacement.'
        ],
        formulas: [
          'Facing North, left turn → West; right turn → East',
          'Net displacement: distance = √(x² + y²)',
          'Facing the sunrise means facing East; facing the sunset means facing West'
        ],
        questions: [
          {
            id: 'logical-7-q1',
            question: 'A man walks 4 km North, then turns right and walks 3 km. How far is he from his starting point?',
            options: ['4 km', '5 km', '6 km', '7 km'],
            correctIndex: 1,
            answer: '5 km. He now stands 4 km North and 3 km East of start — straight-line distance = √(4² + 3²) = √25 = 5 km.'
          },
          {
            id: 'logical-7-q2',
            question: 'Ravi walks 6 km East, turns left and walks 6 km, then turns left again and walks 6 km. In which direction is he from his starting point?',
            options: ['East', 'West', 'North', 'South'],
            correctIndex: 2,
            answer: 'North. His path forms three sides of a square — East, then North, then West — cancelling the East move and leaving him 6 km due North of the start.'
          }
        ]
      },
      {
        id: 'logical-8',
        number: 8,
        title: 'Calendar & Clock',
        notes: [
          'An ordinary year has 365 days (52 weeks + 1 odd day); a leap year has 366 days (52 weeks + 2 odd days).',
          'A calendar repeats for a given year when the total odd days between the two years is 0 and February has the same number of days.',
          'On a clock, the minute hand moves 6° per minute and the hour hand moves 0.5° per minute — use their relative speed for angle problems.'
        ],
        formulas: [
          'Angle between hands = |(11/2 × M) − (30 × H)| degrees',
          'Odd days: ordinary year = 1, leap year = 2',
          'A correct clock completes a 12-hour cycle in 720 minutes'
        ],
        questions: [
          {
            id: 'logical-8-q1',
            question: 'If 1st January 2026 is a Thursday, what day of the week is 1st January 2027?',
            options: ['Thursday', 'Friday', 'Saturday', 'Wednesday'],
            correctIndex: 1,
            answer: 'Friday. 2026 is not a leap year, so it has 1 odd day — the day advances by exactly one, from Thursday to Friday.'
          },
          {
            id: 'logical-8-q2',
            question: "At what time between 3 and 4 o'clock will the hands of a clock first be at right angles?",
            options: ['3:30:00', '3:32:44', '3:35:00', '3:27:16'],
            correctIndex: 1,
            answer: 'About 3:32:44. Solving (11/2)M − 90 = 90 gives M ≈ 32.7 minutes past 3.'
          }
        ]
      }
    ]
  },
  {
    id: 'verbal',
    label: 'Verbal Ability',
    icon: 'fas fa-comments',
    intro: 'Vocabulary and grammar reward daily practice more than last-minute cramming — little and often works best here.',
    formulaHeading: 'Key Rules',
    topics: [
      {
        id: 'verbal-1',
        number: 1,
        title: 'Reading Comprehension',
        defaultOpen: true,
        notes: [
          "Skim the passage once for the main idea before reading the questions — don't hunt line by line first.",
          "Answers to fact-based questions are usually stated directly; don't overthink them.",
          'For "tone" or "inference" questions, look for the author\'s word choice rather than your own opinion.'
        ],
        formulas: [
          'Main idea = usually in the first or last sentence of a paragraph',
          'Eliminate extreme-word options ("always", "never") unless the passage itself is extreme'
        ],
        questions: [
          {
            id: 'verbal-1-q1',
            question: 'Passage: "Remote work reduced commute times but blurred the boundary between office hours and personal time for many employees." What is the passage\'s main point?',
            options: [
              'Remote work completely eliminated work-life balance',
              'Remote work brought a trade-off — it saved commute time but made work-life boundaries less clear',
              'Employees prefer commuting over working from home',
              'Office hours are shorter during remote work'
            ],
            correctIndex: 1,
            answer: 'Remote work brought a trade-off — it saved commute time but made work-life boundaries less clear.'
          },
          {
            id: 'verbal-1-q2',
            question: 'In the same passage, what tone does the author take toward remote work?',
            options: ['Strongly critical', 'Overly enthusiastic', 'Balanced / neutral', 'Sarcastic'],
            correctIndex: 2,
            answer: 'Balanced/neutral — the sentence presents one benefit and one drawback without favoring either.'
          }
        ]
      },
      {
        id: 'verbal-2',
        number: 2,
        title: 'Synonyms & Antonyms',
        notes: [
          'Learn words in groups by theme (e.g. words for "criticize": rebuke, admonish, reprimand) — it sticks better than isolated lists.',
          'If unsure of the exact meaning, judge whether the word feels positive, negative, or neutral and match that tone.',
          'Watch for options that are related but not actually synonymous — a common trap in MCQs.'
        ],
        formulas: [
          'Synonym = closest same meaning, not just "related topic"',
          'Antonym questions: eliminate any option that is itself a synonym first'
        ],
        questions: [
          {
            id: 'verbal-2-q1',
            question: 'Choose the synonym of "TRANSIENT": (a) Permanent (b) Fleeting (c) Solid (d) Massive',
            options: ['(a) Permanent', '(b) Fleeting', '(c) Solid', '(d) Massive'],
            correctIndex: 1,
            answer: '(b) Fleeting — both mean lasting only a short time.'
          },
          {
            id: 'verbal-2-q2',
            question: 'Choose the antonym of "FRUGAL": (a) Thrifty (b) Wasteful (c) Careful (d) Modest',
            options: ['(a) Thrifty', '(b) Wasteful', '(c) Careful', '(d) Modest'],
            correctIndex: 1,
            answer: '(b) Wasteful — frugal means careful with money/resources, so its opposite is wasteful.'
          }
        ]
      },
      {
        id: 'verbal-3',
        number: 3,
        title: 'Sentence Correction',
        notes: [
          "Check subject-verb agreement first — it's the most commonly tested error.",
          'Read the sentence in your head with each option substituted; the correct one should sound natural, not just "less wrong".',
          'Keep tense consistent across a sentence unless the meaning clearly requires a shift.'
        ],
        formulas: [
          'Singular subject → singular verb; Plural subject → plural verb',
          '"Neither...nor" and "Either...or" agree with the nearer subject'
        ],
        questions: [
          {
            id: 'verbal-3-q1',
            question: 'Correct the error: "Each of the students have submitted their assignment."',
            options: [
              'Change "have" to "has"',
              'Change "students" to "student"',
              'Change "submitted" to "submitting"',
              'No error'
            ],
            correctIndex: 0,
            answer: '"Each of the students has submitted their assignment." — "Each" is singular, so it takes "has", not "have".'
          },
          {
            id: 'verbal-3-q2',
            question: 'Correct the error: "Neither the manager nor the employees was informed about the change."',
            options: [
              'Change "nor" to "or"',
              'Change "employees" to "employee"',
              'Change "was" to "were"',
              'No error'
            ],
            correctIndex: 2,
            answer: '"...were informed..." — the verb agrees with the nearer subject "employees", which is plural.'
          }
        ]
      },
      {
        id: 'verbal-4',
        number: 4,
        title: 'Para Jumbles',
        notes: [
          'Find the sentence that introduces the topic — it usually doesn\'t contain pronouns like "it" or "this" referring back.',
          'Look for linking words ("however", "therefore", "this") to chain sentences together.',
          'Once you have a likely first and last sentence, the middle order is often easier to lock in.'
        ],
        formulas: [
          'Opening line: introduces subject, no dangling pronoun',
          'Closing line: often has a concluding word ("thus", "finally", "in the end")'
        ],
        questions: [
          {
            id: 'verbal-4-q1',
            question: 'Arrange into a coherent paragraph: (1) This made the harvest larger than expected. (2) The monsoon arrived early this year. (3) Farmers were initially worried about the timing. (4) However, the rains were steady and well-spread.',
            options: ['1-2-3-4', '2-3-4-1', '2-4-3-1', '3-2-4-1'],
            correctIndex: 1,
            answer: '2-3-4-1. Introduce the event (2), reaction (3), contrast with "however" (4), then the result (1).'
          },
          {
            id: 'verbal-4-q2',
            question: 'Which sentence most likely opens the paragraph: "It soon became the city\'s most visited landmark." / "The old clock tower was restored last year after decades of neglect."',
            options: [
              "It soon became the city's most visited landmark.",
              'The old clock tower was restored last year after decades of neglect.',
              'Both can open equally well',
              'Neither can open the paragraph'
            ],
            correctIndex: 1,
            answer: '"The old clock tower was restored last year after decades of neglect." — it introduces the subject; the other sentence relies on "it" referring back to something already named.'
          }
        ]
      },
      {
        id: 'verbal-5',
        number: 5,
        title: 'One-Word Substitution',
        notes: [
          'These are best learned in small daily batches of 8–10 words rather than long lists at once.',
          'Group words by category (people, places, actions) to make them easier to recall under time pressure.',
          'Many of these words also double as vocabulary/synonym questions, so learning them helps both sections.'
        ],
        formulas: [
          'Learn the word + a one-line definition + a sample sentence together'
        ],
        questions: [
          {
            id: 'verbal-5-q1',
            question: 'One word for "a person who knows a lot about many different subjects": (a) Specialist (b) Polymath (c) Novice (d) Skeptic',
            options: ['(a) Specialist', '(b) Polymath', '(c) Novice', '(d) Skeptic'],
            correctIndex: 1,
            answer: '(b) Polymath.'
          },
          {
            id: 'verbal-5-q2',
            question: 'One word for "a statement that is obviously true and not worth mentioning": (a) Paradox (b) Truism (c) Anomaly (d) Fallacy',
            options: ['(a) Paradox', '(b) Truism', '(c) Anomaly', '(d) Fallacy'],
            correctIndex: 1,
            answer: '(b) Truism.'
          }
        ]
      },
      {
        id: 'verbal-6',
        number: 6,
        title: 'Spotting Errors',
        notes: [
          'Read the sentence in parts (usually split into 3–4 chunks) and check each chunk independently for a grammatical error.',
          'Common error zones: subject-verb agreement, article usage (a/an/the), preposition choice, and tense consistency.',
          'If no error is found after checking every part, the answer is often "No error" — don\'t force-fit a mistake.'
        ],
        formulas: [
          'Check subject-verb agreement, tense, and article usage first — they cover most errors',
          'A comparative sentence ("more...than", "as...as") needs matching structure on both sides',
          'Certain verbs take fixed prepositions ("depend on", "different from") — memorise the common ones'
        ],
        questions: [
          {
            id: 'verbal-6-q1',
            question: 'Spot the error: "Neither of the two students / have completed / their homework on time."',
            options: [
              'Part 1 ("Neither of the two students")',
              'Part 2 ("have completed")',
              'Part 3 ("their homework on time")',
              'No error'
            ],
            correctIndex: 1,
            answer: 'Error in part 2 — "have" should be "has", since "Neither of" takes a singular verb.'
          },
          {
            id: 'verbal-6-q2',
            question: 'Spot the error: "She is enough intelligent / to solve / this problem easily."',
            options: [
              'Part 1 ("She is enough intelligent")',
              'Part 2 ("to solve")',
              'Part 3 ("this problem easily")',
              'No error'
            ],
            correctIndex: 0,
            answer: 'Error in part 1 — "enough" should follow the adjective: "intelligent enough", not "enough intelligent".'
          }
        ]
      },
      {
        id: 'verbal-7',
        number: 7,
        title: 'Idioms & Phrases',
        notes: [
          'Learn idioms together with their meaning and a sample sentence, not as a standalone phrase — context helps recall.',
          "Most idioms can't be understood literally, so guessing from the individual words rarely works.",
          'Group idioms by theme (body parts, animals, colours) to make revision faster and stickier.'
        ],
        formulas: [
          "An idiom's meaning is figurative, not literal — always learn its intended sense",
          'Match the idiom to the closest meaning, not the most literal-sounding option'
        ],
        questions: [
          {
            id: 'verbal-7-q1',
            question: 'Choose the meaning of "to burn the midnight oil": (a) To waste money (b) To work late into the night (c) To start a fire (d) To relax',
            options: [
              '(a) To waste money',
              '(b) To work late into the night',
              '(c) To start a fire',
              '(d) To relax'
            ],
            correctIndex: 1,
            answer: '(b) To work late into the night.'
          },
          {
            id: 'verbal-7-q2',
            question: 'Choose the meaning of "to let the cat out of the bag": (a) To adopt a pet (b) To reveal a secret accidentally (c) To escape danger (d) To cause confusion',
            options: [
              '(a) To adopt a pet',
              '(b) To reveal a secret accidentally',
              '(c) To escape danger',
              '(d) To cause confusion'
            ],
            correctIndex: 1,
            answer: '(b) To reveal a secret accidentally.'
          }
        ]
      },
      {
        id: 'verbal-8',
        number: 8,
        title: 'Sentence Completion',
        notes: [
          'Read the whole sentence first to grasp its overall logic before deciding on the missing word — the second half often signals the answer.',
          'Watch for contrast words ("but", "although", "however") and continuation words ("and", "similarly") — they hint whether the blank should match or oppose the rest.',
          "For double-blank questions, eliminate any option where even one word doesn't fit before checking the other."
        ],
        formulas: [
          'Contrast connectors ("but", "yet", "despite", "although") signal the blank should oppose the rest of the sentence',
          'Continuation connectors ("and", "also", "moreover") signal the blank should align with the rest of the sentence'
        ],
        questions: [
          {
            id: 'verbal-8-q1',
            question: 'Complete: "The manager was known for his __________ approach; he always listened carefully before making decisions." (a) Impulsive (b) Thoughtful (c) Careless (d) Hasty',
            options: ['(a) Impulsive', '(b) Thoughtful', '(c) Careless', '(d) Hasty'],
            correctIndex: 1,
            answer: '(b) Thoughtful — it matches "listened carefully before deciding".'
          },
          {
            id: 'verbal-8-q2',
            question: 'Complete: "Although the weather was __________, the trekking group decided to continue their journey." (a) Pleasant (b) Harsh (c) Sunny (d) Calm',
            options: ['(a) Pleasant', '(b) Harsh', '(c) Sunny', '(d) Calm'],
            correctIndex: 1,
            answer: '(b) Harsh — "Although" signals a contrast: the weather was bad, yet they continued.'
          }
        ]
      }
    ]
  }
];
