/**
 * QuizNova - Question Bank & Random Selection Engine
 * Contains 200 verified unique questions (20 per category across 10 categories)
 * with Easy, Medium, and Hard difficulties, option shuffling, and
 * non-repeating session history persisted in localStorage.
 */

const QUIZ_CONFIG = {
  marksPerQuestion: 1,
  storageKey: 'quiznova_session_v2',
  resultKey: 'quiznova_result_v2',
  historyKey: 'quiznova_question_history_v1',
  pendingConfigKey: 'quiznova_pending_config_v1',
  durationsByCount: {
    5: 3 * 60,   // 3 minutes
    10: 5 * 60,  // 5 minutes
    15: 8 * 60   // 8 minutes
  }
};

const QUIZ_QUESTIONS = [
  // =========================================================================
  // 1. MATHEMATICS (20 questions: 7 Easy, 7 Medium, 6 Hard)
  // =========================================================================
  {
    id: 'MTH001',
    category: 'Mathematics',
    difficulty: 'Easy',
    question: 'What is the value of 15% of 200?',
    options: ['20', '25', '30', '35'],
    correctAnswer: '30',
    explanation: '15% of 200 equals (15 / 100) × 200 = 30.'
  },
  {
    id: 'MTH002',
    category: 'Mathematics',
    difficulty: 'Easy',
    question: 'What is the sum of the interior angles of a triangle?',
    options: ['90°', '180°', '270°', '360°'],
    correctAnswer: '180°',
    explanation: 'In Euclidean geometry, the three interior angles of any triangle always sum to 180°.'
  },
  {
    id: 'MTH003',
    category: 'Mathematics',
    difficulty: 'Easy',
    question: 'What is the square root of 144?',
    options: ['11', '12', '13', '14'],
    correctAnswer: '12',
    explanation: '12 × 12 = 144, so the principal square root of 144 is 12.'
  },
  {
    id: 'MTH004',
    category: 'Mathematics',
    difficulty: 'Easy',
    question: 'If 3x + 7 = 22, what is the value of x?',
    options: ['3', '4', '5', '6'],
    correctAnswer: '5',
    explanation: 'Subtracting 7 gives 3x = 15, and dividing by 3 gives x = 5.'
  },
  {
    id: 'MTH005',
    category: 'Mathematics',
    difficulty: 'Easy',
    question: 'Which of the following is the only even prime number?',
    options: ['0', '2', '4', '6'],
    correctAnswer: '2',
    explanation: '2 is divisible only by 1 and itself; every larger even number is divisible by 2.'
  },
  {
    id: 'MTH006',
    category: 'Mathematics',
    difficulty: 'Easy',
    question: 'What is the perimeter of a square whose side length is 9 cm?',
    options: ['18 cm', '27 cm', '36 cm', '81 cm'],
    correctAnswer: '36 cm',
    explanation: 'A square has 4 equal sides, so its perimeter is 4 × 9 cm = 36 cm.'
  },
  {
    id: 'MTH007',
    category: 'Mathematics',
    difficulty: 'Easy',
    question: 'What is the value of 2^5 (2 raised to the power of 5)?',
    options: ['10', '16', '32', '64'],
    correctAnswer: '32',
    explanation: '2 × 2 × 2 × 2 × 2 = 32.'
  },
  {
    id: 'MTH008',
    category: 'Mathematics',
    difficulty: 'Medium',
    question: 'What is the greatest common divisor (GCD) of 36 and 48?',
    options: ['6', '8', '12', '18'],
    correctAnswer: '12',
    explanation: '12 is the largest positive integer that divides both 36 and 48 evenly.'
  },
  {
    id: 'MTH009',
    category: 'Mathematics',
    difficulty: 'Medium',
    question: 'A train travels 180 km in 2.5 hours. What is its average speed?',
    options: ['60 km/h', '72 km/h', '75 km/h', '90 km/h'],
    correctAnswer: '72 km/h',
    explanation: 'Average speed = distance / time = 180 / 2.5 = 72 km/h.'
  },
  {
    id: 'MTH010',
    category: 'Mathematics',
    difficulty: 'Medium',
    question: 'What is the slope of the line passing through (2, 3) and (6, 11)?',
    options: ['1', '2', '3', '4'],
    correctAnswer: '2',
    explanation: 'Slope = (11 - 3) / (6 - 2) = 8 / 4 = 2.'
  },
  {
    id: 'MTH011',
    category: 'Mathematics',
    difficulty: 'Medium',
    question: 'What is the area of a circle with radius 7 cm (using π ≈ 22/7)?',
    options: ['44 cm²', '77 cm²', '154 cm²', '308 cm²'],
    correctAnswer: '154 cm²',
    explanation: 'Area = πr² ≈ (22/7) × 7 × 7 = 154 cm².'
  },
  {
    id: 'MTH012',
    category: 'Mathematics',
    difficulty: 'Medium',
    question: 'In a fair 6-sided die roll, what is the probability of rolling a number greater than 4?',
    options: ['1/6', '1/3', '1/2', '2/3'],
    correctAnswer: '1/3',
    explanation: 'Outcomes greater than 4 are {5, 6}, which is 2 out of 6 = 1/3.'
  },
  {
    id: 'MTH013',
    category: 'Mathematics',
    difficulty: 'Medium',
    question: 'What is the arithmetic mean of 12, 18, 24, and 26?',
    options: ['18', '20', '21', '22'],
    correctAnswer: '20',
    explanation: 'The sum is 12 + 18 + 24 + 26 = 80, and 80 / 4 = 20.'
  },
  {
    id: 'MTH014',
    category: 'Mathematics',
    difficulty: 'Medium',
    question: 'If log₁₀(x) = 3, what is the value of x?',
    options: ['30', '100', '300', '1000'],
    correctAnswer: '1000',
    explanation: 'log₁₀(x) = 3 means x = 10³ = 1000.'
  },
  {
    id: 'MTH015',
    category: 'Mathematics',
    difficulty: 'Hard',
    question: 'What is the sum of the infinite geometric series 1 + 1/2 + 1/4 + 1/8 + ...?',
    options: ['1.5', '2', '2.5', '4'],
    correctAnswer: '2',
    explanation: 'For |r| < 1, S = a / (1 - r) = 1 / (1 - 1/2) = 2.'
  },
  {
    id: 'MTH016',
    category: 'Mathematics',
    difficulty: 'Hard',
    question: 'How many distinct permutations can be formed from the letters of the word "LEVEL"?',
    options: ['20', '30', '60', '120'],
    correctAnswer: '30',
    explanation: '5! / (2! × 2!) = 120 / 4 = 30 distinct arrangements.'
  },
  {
    id: 'MTH017',
    category: 'Mathematics',
    difficulty: 'Hard',
    question: 'What is the derivative of f(x) = 3x³ - 4x + 7 with respect to x?',
    options: ['9x² - 4', '9x³ - 4', '3x² - 4', '9x² + 7'],
    correctAnswer: '9x² - 4',
    explanation: 'Applying the power rule gives 3(3x²) - 4 + 0 = 9x² - 4.'
  },
  {
    id: 'MTH018',
    category: 'Mathematics',
    difficulty: 'Hard',
    question: 'What are the roots of the quadratic equation x² - 7x + 12 = 0?',
    options: ['2 and 6', '3 and 4', '-3 and -4', '1 and 12'],
    correctAnswer: '3 and 4',
    explanation: 'Factoring gives (x - 3)(x - 4) = 0, so x = 3 or x = 4.'
  },
  {
    id: 'MTH019',
    category: 'Mathematics',
    difficulty: 'Hard',
    question: 'What is the determinant of the 2×2 matrix [[4, 3], [2, 5]]?',
    options: ['14', '16', '20', '26'],
    correctAnswer: '14',
    explanation: 'det = (4 × 5) - (3 × 2) = 20 - 6 = 14.'
  },
  {
    id: 'MTH020',
    category: 'Mathematics',
    difficulty: 'Hard',
    question: 'What is the exact value of sin(30°) + cos(60°)?',
    options: ['0.5', '1', '√3 / 2', '√2'],
    correctAnswer: '1',
    explanation: 'sin(30°) = 0.5 and cos(60°) = 0.5, so their sum is 1.'
  },

  // =========================================================================
  // 2. BIOLOGY (20 questions: 7 Easy, 7 Medium, 6 Hard)
  // =========================================================================
  {
    id: 'BIO001',
    category: 'Biology',
    difficulty: 'Easy',
    question: 'Which organelle is known as the powerhouse of the cell?',
    options: ['Ribosome', 'Mitochondrion', 'Golgi apparatus', 'Lysosome'],
    correctAnswer: 'Mitochondrion',
    explanation: 'Mitochondria generate most of the cell\'s supply of ATP through cellular respiration.'
  },
  {
    id: 'BIO002',
    category: 'Biology',
    difficulty: 'Easy',
    question: 'Which gas do plants primarily absorb from the atmosphere for photosynthesis?',
    options: ['Oxygen', 'Nitrogen', 'Carbon dioxide', 'Hydrogen'],
    correctAnswer: 'Carbon dioxide',
    explanation: 'Plants take in carbon dioxide and water to produce glucose and oxygen using sunlight.'
  },
  {
    id: 'BIO003',
    category: 'Biology',
    difficulty: 'Easy',
    question: 'What is the basic structural and functional unit of all living organisms?',
    options: ['Tissue', 'Organ', 'Cell', 'Molecule'],
    correctAnswer: 'Cell',
    explanation: 'The cell is the smallest unit capable of performing all life processes.'
  },
  {
    id: 'BIO004',
    category: 'Biology',
    difficulty: 'Easy',
    question: 'Which blood cells are responsible for carrying oxygen throughout the human body?',
    options: ['White blood cells', 'Red blood cells', 'Platelets', 'Plasma cells'],
    correctAnswer: 'Red blood cells',
    explanation: 'Red blood cells contain hemoglobin, which binds and transports oxygen.'
  },
  {
    id: 'BIO005',
    category: 'Biology',
    difficulty: 'Easy',
    question: 'How many chambers does a normal human heart have?',
    options: ['Two', 'Three', 'Four', 'Six'],
    correctAnswer: 'Four',
    explanation: 'The human heart has four chambers: two upper atria and two lower ventricles.'
  },
  {
    id: 'BIO006',
    category: 'Biology',
    difficulty: 'Easy',
    question: 'Which pigment gives green plants their color and absorbs light for photosynthesis?',
    options: ['Melanin', 'Hemoglobin', 'Chlorophyll', 'Keratin'],
    correctAnswer: 'Chlorophyll',
    explanation: 'Chlorophyll in chloroplasts absorbs blue and red light, reflecting green light.'
  },
  {
    id: 'BIO007',
    category: 'Biology',
    difficulty: 'Easy',
    question: 'What is the largest organ of the human body?',
    options: ['Liver', 'Skin', 'Lungs', 'Small intestine'],
    correctAnswer: 'Skin',
    explanation: 'The skin is the largest external organ, protecting the body and regulating temperature.'
  },
  {
    id: 'BIO008',
    category: 'Biology',
    difficulty: 'Medium',
    question: 'Which macromolecule is synthesized by ribosomes?',
    options: ['Lipids', 'Proteins', 'Polysaccharides', 'Nucleic acids'],
    correctAnswer: 'Proteins',
    explanation: 'Ribosomes translate mRNA sequences into polypeptide chains that fold into proteins.'
  },
  {
    id: 'BIO009',
    category: 'Biology',
    difficulty: 'Medium',
    question: 'Which type of cell division produces four genetically unique haploid gametes?',
    options: ['Mitosis', 'Meiosis', 'Binary fission', 'Budding'],
    correctAnswer: 'Meiosis',
    explanation: 'Meiosis halves the chromosome number and introduces variation through crossing over.'
  },
  {
    id: 'BIO010',
    category: 'Biology',
    difficulty: 'Medium',
    question: 'Which part of the human brain is primarily responsible for balance and coordination?',
    options: ['Cerebellum', 'Medulla oblongata', 'Hypothalamus', 'Hippocampus'],
    correctAnswer: 'Cerebellum',
    explanation: 'The cerebellum coordinates voluntary movements, posture, and balance.'
  },
  {
    id: 'BIO011',
    category: 'Biology',
    difficulty: 'Medium',
    question: 'Which nitrogenous base is found in RNA but NOT in DNA?',
    options: ['Adenine', 'Cytosine', 'Uracil', 'Guanine'],
    correctAnswer: 'Uracil',
    explanation: 'RNA uses uracil (U) in place of thymine (T), which is found in DNA.'
  },
  {
    id: 'BIO012',
    category: 'Biology',
    difficulty: 'Medium',
    question: 'What is the functional filtration unit of the human kidney?',
    options: ['Neuron', 'Alveolus', 'Nephron', 'Villus'],
    correctAnswer: 'Nephron',
    explanation: 'Each kidney contains about a million nephrons that filter blood and form urine.'
  },
  {
    id: 'BIO013',
    category: 'Biology',
    difficulty: 'Medium',
    question: 'Which hormone lowers blood glucose levels by promoting glucose uptake into cells?',
    options: ['Glucagon', 'Insulin', 'Adrenaline', 'Thyroxine'],
    correctAnswer: 'Insulin',
    explanation: 'Secreted by pancreatic beta cells, insulin signals cells to absorb glucose from blood.'
  },
  {
    id: 'BIO014',
    category: 'Biology',
    difficulty: 'Medium',
    question: 'Through which plant vascular tissue is water transported upward from roots to leaves?',
    options: ['Phloem', 'Xylem', 'Cortex', 'Cambium'],
    correctAnswer: 'Xylem',
    explanation: 'Xylem conducts water and dissolved minerals upward; phloem transports sugars.'
  },
  {
    id: 'BIO015',
    category: 'Biology',
    difficulty: 'Hard',
    question: 'During which stage of cellular respiration is the majority of ATP produced?',
    options: ['Glycolysis', 'Pyruvate oxidation', 'Citric acid cycle', 'Oxidative phosphorylation'],
    correctAnswer: 'Oxidative phosphorylation',
    explanation: 'The electron transport chain and chemiosmosis yield roughly 28–32 ATP per glucose.'
  },
  {
    id: 'BIO016',
    category: 'Biology',
    difficulty: 'Hard',
    question: 'Which enzyme synthesizes a new DNA strand during DNA replication?',
    options: ['RNA primase', 'DNA polymerase', 'DNA helicase', 'Topoisomerase'],
    correctAnswer: 'DNA polymerase',
    explanation: 'DNA polymerase adds complementary deoxyribonucleotides in the 5\' to 3\' direction.'
  },
  {
    id: 'BIO017',
    category: 'Biology',
    difficulty: 'Hard',
    question: 'What is the role of RuBisCO in the Calvin cycle of photosynthesis?',
    options: ['Splitting water molecules', 'Fixing CO₂ to RuBP', 'Pumping protons into thylakoids', 'Synthesizing NADPH'],
    correctAnswer: 'Fixing CO₂ to RuBP',
    explanation: 'RuBisCO catalyzes carbon fixation by attaching CO₂ to ribulose-1,5-bisphosphate.'
  },
  {
    id: 'BIO018',
    category: 'Biology',
    difficulty: 'Hard',
    question: 'In classical genetics, what phenotypic ratio appears in the F2 generation of a dihybrid cross (AaBb × AaBb) with complete dominance?',
    options: ['3:1', '1:2:1', '9:3:3:1', '1:1:1:1'],
    correctAnswer: '9:3:3:1',
    explanation: 'Independent assortment of two heterozygous traits produces a 9:3:3:1 phenotypic ratio.'
  },
  {
    id: 'BIO019',
    category: 'Biology',
    difficulty: 'Hard',
    question: 'Which immune cells mature in the thymus and directly kill virus-infected cells when activated as CD8+ cells?',
    options: ['B lymphocytes', 'Cytotoxic T cells', 'Neutrophils', 'Eosinophils'],
    correctAnswer: 'Cytotoxic T cells',
    explanation: 'Cytotoxic (CD8+) T cells mature in the thymus and destroy infected or abnormal host cells.'
  },
  {
    id: 'BIO020',
    category: 'Biology',
    difficulty: 'Hard',
    question: 'Which codon normally signals the start of translation and codes for methionine in eukaryotes?',
    options: ['UAA', 'UAG', 'AUG', 'UGA'],
    correctAnswer: 'AUG',
    explanation: 'AUG is the universal start codon; UAA, UAG, and UGA are stop codons.'
  },

  // =========================================================================
  // 3. ENGLISH (20 questions: 7 Easy, 7 Medium, 6 Hard)
  // =========================================================================
  {
    id: 'ENG001',
    category: 'English',
    difficulty: 'Easy',
    question: 'Which word is a synonym for "happy"?',
    options: ['Gloomy', 'Joyful', 'Angry', 'Weary'],
    correctAnswer: 'Joyful',
    explanation: '"Joyful" shares the same positive meaning as "happy".'
  },
  {
    id: 'ENG002',
    category: 'English',
    difficulty: 'Easy',
    question: 'Identify the noun in the sentence: "The quick fox jumped swiftly."',
    options: ['quick', 'fox', 'jumped', 'swiftly'],
    correctAnswer: 'fox',
    explanation: '"Fox" names an animal, making it the noun in the sentence.'
  },
  {
    id: 'ENG003',
    category: 'English',
    difficulty: 'Easy',
    question: 'What is the plural form of the word "child"?',
    options: ['childs', 'childes', 'children', 'childrens'],
    correctAnswer: 'children',
    explanation: '"Child" has an irregular plural form: "children".'
  },
  {
    id: 'ENG004',
    category: 'English',
    difficulty: 'Easy',
    question: 'Choose the correctly spelled word:',
    options: ['Recieve', 'Receive', 'Receeve', 'Receve'],
    correctAnswer: 'Receive',
    explanation: 'Following the rule "i before e except after c," "receive" is the correct spelling.'
  },
  {
    id: 'ENG005',
    category: 'English',
    difficulty: 'Easy',
    question: 'Which punctuation mark ends a direct question?',
    options: ['Period', 'Comma', 'Question mark', 'Exclamation mark'],
    correctAnswer: 'Question mark',
    explanation: 'A question mark (?) indicates an interrogative sentence.'
  },
  {
    id: 'ENG006',
    category: 'English',
    difficulty: 'Easy',
    question: 'What is the antonym of "ancient"?',
    options: ['Old', 'Modern', 'Historic', 'Distant'],
    correctAnswer: 'Modern',
    explanation: '"Ancient" means very old, while "modern" refers to the present or recent times.'
  },
  {
    id: 'ENG007',
    category: 'English',
    difficulty: 'Easy',
    question: 'Choose the correct article: "She adopted ___ honest puppy."',
    options: ['a', 'an', 'the', 'no article'],
    correctAnswer: 'an',
    explanation: '"Honest" begins with a silent "h" and a vowel sound, so it takes "an".'
  },
  {
    id: 'ENG008',
    category: 'English',
    difficulty: 'Medium',
    question: 'Which sentence uses the correct subject-verb agreement?',
    options: [
      'The team of players are ready.',
      'Each of the students has a notebook.',
      'Neither of the answers are right.',
      'Everyone in the hall were cheering.'
    ],
    correctAnswer: 'Each of the students has a notebook.',
    explanation: '"Each" is a singular indefinite pronoun and requires the singular verb "has".'
  },
  {
    id: 'ENG009',
    category: 'English',
    difficulty: 'Medium',
    question: 'What figure of speech is used in "The wind whispered through the trees"?',
    options: ['Simile', 'Personification', 'Hyperbole', 'Alliteration'],
    correctAnswer: 'Personification',
    explanation: 'Giving the human action of whispering to the wind is personification.'
  },
  {
    id: 'ENG010',
    category: 'English',
    difficulty: 'Medium',
    question: 'Which word means "brief and clearly expressed"?',
    options: ['Verbose', 'Concise', 'Ambiguous', 'Redundant'],
    correctAnswer: 'Concise',
    explanation: '"Concise" means giving a lot of information clearly in a few words.'
  },
  {
    id: 'ENG011',
    category: 'English',
    difficulty: 'Medium',
    question: 'Identify the passive voice sentence:',
    options: [
      'The chef prepared a delicious meal.',
      'A delicious meal was prepared by the chef.',
      'The chef is preparing a meal now.',
      'Did the chef prepare the meal?'
    ],
    correctAnswer: 'A delicious meal was prepared by the chef.',
    explanation: 'In passive voice, the subject receives the action ("was prepared by").'
  },
  {
    id: 'ENG012',
    category: 'English',
    difficulty: 'Medium',
    question: 'What does the idiom "to bite the bullet" mean?',
    options: [
      'To eat something spicy',
      'To face a difficult situation bravely',
      'To make a careless mistake',
      'To avoid a responsibility'
    ],
    correctAnswer: 'To face a difficult situation bravely',
    explanation: '"Bite the bullet" means to endure a painful or difficult situation with courage.'
  },
  {
    id: 'ENG013',
    category: 'English',
    difficulty: 'Medium',
    question: 'Which word is a homophone for "flour"?',
    options: ['Floor', 'Flower', 'Flaw', 'Flyer'],
    correctAnswer: 'Flower',
    explanation: '"Flour" and "flower" sound identical when spoken despite different spellings and meanings.'
  },
  {
    id: 'ENG014',
    category: 'English',
    difficulty: 'Medium',
    question: 'Choose the correct preposition: "He is proficient ___ three languages."',
    options: ['at', 'in', 'on', 'with'],
    correctAnswer: 'in',
    explanation: 'The standard English collocation is "proficient in" a subject or language.'
  },
  {
    id: 'ENG015',
    category: 'English',
    difficulty: 'Hard',
    question: 'Which word best fits: "Her ___ remarks offended no one because she spoke with great tact."',
    options: ['diplomatic', 'caustic', 'belligerent', 'brusque'],
    correctAnswer: 'diplomatic',
    explanation: '"Diplomatic" means handling sensitive matters with skill and tact.'
  },
  {
    id: 'ENG016',
    category: 'English',
    difficulty: 'Hard',
    question: 'What is a "malapropism"?',
    options: [
      'Repetition of initial consonant sounds',
      'Mistaken use of a word in place of a similar-sounding one',
      'A contradiction that reveals a deeper truth',
      'An understated expression using a negative'
    ],
    correctAnswer: 'Mistaken use of a word in place of a similar-sounding one',
    explanation: 'A malapropism substitutes a similar-sounding word humorously or mistakenly (e.g., "electrical" for "electoral").'
  },
  {
    id: 'ENG017',
    category: 'English',
    difficulty: 'Hard',
    question: 'In which sentence is the semicolon used correctly?',
    options: [
      'She likes apples; and oranges.',
      'Although it rained; we walked home.',
      'The deadline is tomorrow; however, we are already finished.',
      'We packed snacks; water, and maps.'
    ],
    correctAnswer: 'The deadline is tomorrow; however, we are already finished.',
    explanation: 'A semicolon properly joins two independent clauses linked by a conjunctive adverb like "however".'
  },
  {
    id: 'ENG018',
    category: 'English',
    difficulty: 'Hard',
    question: 'What is the meaning of the word "ephemeral"?',
    options: ['Lasting forever', 'Lasting for a very short time', 'Extremely complicated', 'Impossible to prove'],
    correctAnswer: 'Lasting for a very short time',
    explanation: '"Ephemeral" describes things that are short-lived or transitory.'
  },
  {
    id: 'ENG019',
    category: 'English',
    difficulty: 'Hard',
    question: 'Which sentence correctly uses the subjunctive mood?',
    options: [
      'If I was taller, I could reach the shelf.',
      'If I were the captain, I would change the strategy.',
      'I wish he was here today.',
      'She suggested that he goes early.'
    ],
    correctAnswer: 'If I were the captain, I would change the strategy.',
    explanation: 'Hypothetical or counterfactual "if" clauses formally use the subjunctive "were".'
  },
  {
    id: 'ENG020',
    category: 'English',
    difficulty: 'Hard',
    question: 'Which literary term refers to a mild or indirect expression substituted for a harsh one?',
    options: ['Euphemism', 'Oxymoron', 'Metonymy', 'Anaphora'],
    correctAnswer: 'Euphemism',
    explanation: 'A euphemism softens an unpleasant reality (e.g., "passed away" instead of "died").'
  },

  // =========================================================================
  // 4. GENERAL SCIENCE (20 questions: 7 Easy, 7 Medium, 6 Hard)
  // =========================================================================
  {
    id: 'GSC001',
    category: 'General Science',
    difficulty: 'Easy',
    question: 'Which planet in our solar system is known as the Red Planet?',
    options: ['Venus', 'Mars', 'Jupiter', 'Saturn'],
    correctAnswer: 'Mars',
    explanation: 'Iron oxide (rust) on Mars\'s surface gives it a reddish appearance.'
  },
  {
    id: 'GSC002',
    category: 'General Science',
    difficulty: 'Easy',
    question: 'At standard atmospheric pressure, at what temperature does pure water boil?',
    options: ['90°C', '100°C', '110°C', '120°C'],
    correctAnswer: '100°C',
    explanation: 'Water boils at 100°C (212°F) at sea-level atmospheric pressure.'
  },
  {
    id: 'GSC003',
    category: 'General Science',
    difficulty: 'Easy',
    question: 'Which vitamin is primarily produced when human skin is exposed to sunlight?',
    options: ['Vitamin A', 'Vitamin C', 'Vitamin D', 'Vitamin K'],
    correctAnswer: 'Vitamin D',
    explanation: 'UVB rays trigger Vitamin D synthesis in the skin.'
  },
  {
    id: 'GSC004',
    category: 'General Science',
    difficulty: 'Easy',
    question: 'Which gas makes up about 78% of Earth\'s atmosphere?',
    options: ['Oxygen', 'Carbon dioxide', 'Nitrogen', 'Argon'],
    correctAnswer: 'Nitrogen',
    explanation: 'Earth\'s dry atmosphere is roughly 78% nitrogen and 21% oxygen.'
  },
  {
    id: 'GSC005',
    category: 'General Science',
    difficulty: 'Easy',
    question: 'What is the hardest naturally occurring mineral on Earth?',
    options: ['Quartz', 'Topaz', 'Diamond', 'Corundum'],
    correctAnswer: 'Diamond',
    explanation: 'Diamond ranks 10 (the highest) on the Mohs hardness scale.'
  },
  {
    id: 'GSC006',
    category: 'General Science',
    difficulty: 'Easy',
    question: 'Which instrument is used to measure atmospheric pressure?',
    options: ['Thermometer', 'Barometer', 'Hygrometer', 'Anemometer'],
    correctAnswer: 'Barometer',
    explanation: 'A barometer measures air pressure, helping predict weather changes.'
  },
  {
    id: 'GSC007',
    category: 'General Science',
    difficulty: 'Easy',
    question: 'How long does it take Earth to complete one full orbit around the Sun?',
    options: ['24 hours', '30 days', '365.25 days', '730 days'],
    correctAnswer: '365.25 days',
    explanation: 'One Earth revolution takes approximately 365.25 days, which is why leap years add a day every 4 years.'
  },
  {
    id: 'GSC008',
    category: 'General Science',
    difficulty: 'Medium',
    question: 'Why does the sky normally appear blue during a clear day?',
    options: [
      'Oceans reflect blue light into space',
      'Atmospheric gases scatter shorter blue wavelengths more than red',
      'The ozone layer emits blue radiation',
      'Sunlight contains only blue light'
    ],
    correctAnswer: 'Atmospheric gases scatter shorter blue wavelengths more than red',
    explanation: 'Rayleigh scattering scatters shorter-wavelength blue light strongly in all directions.'
  },
  {
    id: 'GSC009',
    category: 'General Science',
    difficulty: 'Medium',
    question: 'Which layer of Earth\'s atmosphere contains the majority of the protective ozone layer?',
    options: ['Troposphere', 'Stratosphere', 'Mesosphere', 'Thermosphere'],
    correctAnswer: 'Stratosphere',
    explanation: 'The ozone layer sits in the stratosphere and absorbs harmful ultraviolet radiation.'
  },
  {
    id: 'GSC010',
    category: 'General Science',
    difficulty: 'Medium',
    question: 'What causes tides in Earth\'s oceans?',
    options: [
      'Underwater volcanic eruptions',
      'Gravitational pull of the Moon and the Sun',
      'Seasonal temperature changes',
      'Earth\'s magnetic field'
    ],
    correctAnswer: 'Gravitational pull of the Moon and the Sun',
    explanation: 'The Moon\'s gravity (assisted by the Sun\'s) creates tidal bulges in Earth\'s oceans.'
  },
  {
    id: 'GSC011',
    category: 'General Science',
    difficulty: 'Medium',
    question: 'What is the approximate speed of light in a vacuum?',
    options: ['300,000 m/s', '300,000 km/s', '30,000 km/s', '150,000 km/s'],
    correctAnswer: '300,000 km/s',
    explanation: 'Light travels at roughly 299,792 km/s (about 3 × 10⁸ m/s) in a vacuum.'
  },
  {
    id: 'GSC012',
    category: 'General Science',
    difficulty: 'Medium',
    question: 'Which blood type is known as the universal red-cell donor for emergency transfusions?',
    options: ['AB+', 'O-', 'O+', 'A-'],
    correctAnswer: 'O-',
    explanation: 'O-negative red blood cells lack A, B, and Rh antigens, minimizing transfusion reactions.'
  },
  {
    id: 'GSC013',
    category: 'General Science',
    difficulty: 'Medium',
    question: 'What type of energy is stored in a stretched rubber band?',
    options: ['Kinetic energy', 'Elastic potential energy', 'Thermal energy', 'Nuclear energy'],
    correctAnswer: 'Elastic potential energy',
    explanation: 'Deforming an elastic object stores mechanical elastic potential energy.'
  },
  {
    id: 'GSC014',
    category: 'General Science',
    difficulty: 'Medium',
    question: 'Which metal is liquid at standard room temperature?',
    options: ['Sodium', 'Mercury', 'Aluminum', 'Lead'],
    correctAnswer: 'Mercury',
    explanation: 'Mercury melts at -38.8°C, making it liquid at room temperature.'
  },
  {
    id: 'GSC015',
    category: 'General Science',
    difficulty: 'Hard',
    question: 'Which phenomenon explains why an ambulance siren sounds higher in pitch as it approaches and lower as it moves away?',
    options: ['Photoelectric effect', 'Doppler effect', 'Coriolis effect', 'Greenhouse effect'],
    correctAnswer: 'Doppler effect',
    explanation: 'Motion between source and observer compresses or stretches sound waves, shifting perceived frequency.'
  },
  {
    id: 'GSC016',
    category: 'General Science',
    difficulty: 'Hard',
    question: 'What nuclear process powers the Sun\'s core?',
    options: ['Nuclear fission of uranium', 'Nuclear fusion of hydrogen into helium', 'Beta decay of carbon', 'Chemical combustion'],
    correctAnswer: 'Nuclear fusion of hydrogen into helium',
    explanation: 'Under immense temperature and pressure, hydrogen nuclei fuse into helium, releasing vast energy.'
  },
  {
    id: 'GSC017',
    category: 'General Science',
    difficulty: 'Hard',
    question: 'What is the unit used to measure the intensity or loudness level of sound on a logarithmic scale?',
    options: ['Hertz', 'Decibel', 'Watt', 'Pascal'],
    correctAnswer: 'Decibel',
    explanation: 'Decibels (dB) express sound intensity ratios on a logarithmic scale; Hertz measures frequency.'
  },
  {
    id: 'GSC018',
    category: 'General Science',
    difficulty: 'Hard',
    question: 'What is the astronomical distance defined as the average distance from Earth to the Sun?',
    options: ['Light-year', 'Parsec', 'Astronomical Unit (AU)', 'Solar radius'],
    correctAnswer: 'Astronomical Unit (AU)',
    explanation: '1 Astronomical Unit (AU) is approximately 149.6 million kilometers.'
  },
  {
    id: 'GSC019',
    category: 'General Science',
    difficulty: 'Hard',
    question: 'Which seismic waves arrive first at a seismograph station after an earthquake?',
    options: ['Surface waves', 'S-waves', 'P-waves', 'Rayleigh waves'],
    correctAnswer: 'P-waves',
    explanation: 'Primary (P) compressional waves travel fastest through Earth and arrive first.'
  },
  {
    id: 'GSC020',
    category: 'General Science',
    difficulty: 'Hard',
    question: 'Who formulated the three laws of planetary motion?',
    options: ['Johannes Kepler', 'Galileo Galilei', 'Nicolaus Copernicus', 'Edwin Hubble'],
    correctAnswer: 'Johannes Kepler',
    explanation: 'Johannes Kepler discovered that planets move in elliptical orbits around the Sun.'
  },

  // =========================================================================
  // 5. GENERAL KNOWLEDGE (20 questions: 7 Easy, 7 Medium, 6 Hard)
  // =========================================================================
  {
    id: 'GNK001',
    category: 'General Knowledge',
    difficulty: 'Easy',
    question: 'Which is the largest ocean on Earth?',
    options: ['Atlantic Ocean', 'Indian Ocean', 'Pacific Ocean', 'Arctic Ocean'],
    correctAnswer: 'Pacific Ocean',
    explanation: 'The Pacific Ocean covers about one-third of Earth\'s surface.'
  },
  {
    id: 'GNK002',
    category: 'General Knowledge',
    difficulty: 'Easy',
    question: 'What is the capital city of Japan?',
    options: ['Kyoto', 'Osaka', 'Tokyo', 'Hiroshima'],
    correctAnswer: 'Tokyo',
    explanation: 'Tokyo has served as Japan\'s capital city since 1868.'
  },
  {
    id: 'GNK003',
    category: 'General Knowledge',
    difficulty: 'Easy',
    question: 'How many continents are there on Earth according to the standard seven-continent model?',
    options: ['Five', 'Six', 'Seven', 'Eight'],
    correctAnswer: 'Seven',
    explanation: 'Asia, Africa, North America, South America, Antarctica, Europe, and Australia.'
  },
  {
    id: 'GNK004',
    category: 'General Knowledge',
    difficulty: 'Easy',
    question: 'Who painted the famous artwork "Mona Lisa"?',
    options: ['Vincent van Gogh', 'Pablo Picasso', 'Leonardo da Vinci', 'Michelangelo'],
    correctAnswer: 'Leonardo da Vinci',
    explanation: 'Leonardo da Vinci painted the Mona Lisa during the Italian Renaissance.'
  },
  {
    id: 'GNK005',
    category: 'General Knowledge',
    difficulty: 'Easy',
    question: 'Which country gifted the Statue of Liberty to the United States?',
    options: ['United Kingdom', 'France', 'Spain', 'Italy'],
    correctAnswer: 'France',
    explanation: 'France gifted the Statue of Liberty, dedicated in New York Harbor in 1886.'
  },
  {
    id: 'GNK006',
    category: 'General Knowledge',
    difficulty: 'Easy',
    question: 'Which is the smallest country in the world by land area?',
    options: ['Monaco', 'San Marino', 'Vatican City', 'Malta'],
    correctAnswer: 'Vatican City',
    explanation: 'Vatican City covers roughly 0.49 square kilometers.'
  },
  {
    id: 'GNK007',
    category: 'General Knowledge',
    difficulty: 'Easy',
    question: 'Which river flows through Cairo, Egypt?',
    options: ['Amazon', 'Nile', 'Danube', 'Yangtze'],
    correctAnswer: 'Nile',
    explanation: 'The Nile River flows northward through Egypt and its capital, Cairo.'
  },
  {
    id: 'GNK008',
    category: 'General Knowledge',
    difficulty: 'Medium',
    question: 'In which year did humans first land on the Moon during the Apollo 11 mission?',
    options: ['1965', '1969', '1971', '1975'],
    correctAnswer: '1969',
    explanation: 'Neil Armstrong and Buzz Aldrin landed on the Moon on July 20, 1969.'
  },
  {
    id: 'GNK009',
    category: 'General Knowledge',
    difficulty: 'Medium',
    question: 'Which city is the headquarters of the United Nations?',
    options: ['Geneva', 'New York City', 'Vienna', 'Brussels'],
    correctAnswer: 'New York City',
    explanation: 'The main UN Headquarters complex is located in Manhattan, New York City.'
  },
  {
    id: 'GNK010',
    category: 'General Knowledge',
    difficulty: 'Medium',
    question: 'Which mountain range separates Europe from Asia?',
    options: ['Andes', 'Alps', 'Ural Mountains', 'Rockies'],
    correctAnswer: 'Ural Mountains',
    explanation: 'The Ural Mountains run north-to-south through western Russia, forming a traditional boundary.'
  },
  {
    id: 'GNK011',
    category: 'General Knowledge',
    difficulty: 'Medium',
    question: 'What is the currency of Switzerland?',
    options: ['Euro', 'Swiss Franc', 'Krone', 'Pound'],
    correctAnswer: 'Swiss Franc',
    explanation: 'Switzerland uses the Swiss Franc (CHF), not the Euro.'
  },
  {
    id: 'GNK012',
    category: 'General Knowledge',
    difficulty: 'Medium',
    question: 'Who was the first woman to win a Nobel Prize?',
    options: ['Rosalind Franklin', 'Marie Curie', 'Ada Lovelace', 'Jane Addams'],
    correctAnswer: 'Marie Curie',
    explanation: 'Marie Curie won the Nobel Prize in Physics in 1903 and later in Chemistry in 1911.'
  },
  {
    id: 'GNK013',
    category: 'General Knowledge',
    difficulty: 'Medium',
    question: 'Which desert is the largest hot desert in the world?',
    options: ['Gobi Desert', 'Kalahari Desert', 'Sahara Desert', 'Mojave Desert'],
    correctAnswer: 'Sahara Desert',
    explanation: 'The Sahara spans roughly 9.2 million square kilometers across North Africa.'
  },
  {
    id: 'GNK014',
    category: 'General Knowledge',
    difficulty: 'Medium',
    question: 'How many rings are on the official Olympic flag?',
    options: ['Four', 'Five', 'Six', 'Seven'],
    correctAnswer: 'Five',
    explanation: 'The five interlocking rings represent the union of the five inhabited continents.'
  },
  {
    id: 'GNK015',
    category: 'General Knowledge',
    difficulty: 'Hard',
    question: 'Which ancient wonder of the world was located in Alexandria, Egypt?',
    options: ['Colossus of Rhodes', 'Lighthouse of Alexandria', 'Hanging Gardens', 'Temple of Artemis'],
    correctAnswer: 'Lighthouse of Alexandria',
    explanation: 'The Pharos (Lighthouse) of Alexandria guided ships into the city\'s harbor for centuries.'
  },
  {
    id: 'GNK016',
    category: 'General Knowledge',
    difficulty: 'Hard',
    question: 'Which country has the longest coastline in the world?',
    options: ['Russia', 'Indonesia', 'Canada', 'Australia'],
    correctAnswer: 'Canada',
    explanation: 'Due to its vast Arctic archipelago, Canada has over 202,000 km of coastline.'
  },
  {
    id: 'GNK017',
    category: 'General Knowledge',
    difficulty: 'Hard',
    question: 'In which city was the Gutenberg printing press invented in the 15th century?',
    options: ['Mainz', 'Florence', 'Prague', 'Antwerp'],
    correctAnswer: 'Mainz',
    explanation: 'Johannes Gutenberg developed movable-type printing in Mainz, Germany, around 1440.'
  },
  {
    id: 'GNK018',
    category: 'General Knowledge',
    difficulty: 'Hard',
    question: 'Which strait separates Asia from North America?',
    options: ['Strait of Gibraltar', 'Bering Strait', 'Strait of Malacca', 'Bosporus Strait'],
    correctAnswer: 'Bering Strait',
    explanation: 'The Bering Strait lies between Russia and Alaska, connecting the Pacific and Arctic oceans.'
  },
  {
    id: 'GNK019',
    category: 'General Knowledge',
    difficulty: 'Hard',
    question: 'Who wrote the dystopian novel "1984"?',
    options: ['Aldous Huxley', 'George Orwell', 'Ray Bradbury', 'H.G. Wells'],
    correctAnswer: 'George Orwell',
    explanation: 'George Orwell published "1984" in 1949, introducing terms like "Big Brother".'
  },
  {
    id: 'GNK020',
    category: 'General Knowledge',
    difficulty: 'Hard',
    question: 'Which sovereign nation spans the most time zones when including overseas territories?',
    options: ['Russia', 'United States', 'France', 'United Kingdom'],
    correctAnswer: 'France',
    explanation: 'Because of its overseas departments and territories across the globe, France spans 12 time zones.'
  },

  // =========================================================================
  // 6. COMPUTER SCIENCE (20 questions: 7 Easy, 7 Medium, 6 Hard)
  // =========================================================================
  {
    id: 'CS001',
    category: 'Computer Science',
    difficulty: 'Easy',
    question: 'What does CPU stand for?',
    options: [
      'Central Processing Unit',
      'Computer Personal Unit',
      'Central Program Utility',
      'Core Processing User'
    ],
    correctAnswer: 'Central Processing Unit',
    explanation: 'The CPU executes program instructions and coordinates hardware operations.'
  },
  {
    id: 'CS002',
    category: 'Computer Science',
    difficulty: 'Easy',
    question: 'How many bits make up 1 Byte?',
    options: ['4 bits', '8 bits', '16 bits', '32 bits'],
    correctAnswer: '8 bits',
    explanation: 'One byte equals 8 bits, capable of representing 256 distinct values (0 to 255).'
  },
  {
    id: 'CS003',
    category: 'Computer Science',
    difficulty: 'Easy',
    question: 'Which data structure follows the LIFO (Last In, First Out) principle?',
    options: ['Queue', 'Stack', 'Tree', 'Graph'],
    correctAnswer: 'Stack',
    explanation: 'In a stack, the last element pushed is the first element popped.'
  },
  {
    id: 'CS004',
    category: 'Computer Science',
    difficulty: 'Easy',
    question: 'What number system uses only the digits 0 and 1?',
    options: ['Decimal', 'Octal', 'Binary', 'Hexadecimal'],
    correctAnswer: 'Binary',
    explanation: 'Binary (base-2) represents all digital data using 0s and 1s.'
  },
  {
    id: 'CS005',
    category: 'Computer Science',
    difficulty: 'Easy',
    question: 'Which type of memory loses its data when power is turned off?',
    options: ['SSD', 'ROM', 'RAM', 'Hard Disk'],
    correctAnswer: 'RAM',
    explanation: 'RAM is volatile memory that clears when power is removed.'
  },
  {
    id: 'CS006',
    category: 'Computer Science',
    difficulty: 'Easy',
    question: 'What does URL stand for?',
    options: [
      'Universal Reference Link',
      'Uniform Resource Locator',
      'Unified Routing Language',
      'User Resource List'
    ],
    correctAnswer: 'Uniform Resource Locator',
    explanation: 'A URL is the address used to locate a resource on the internet.'
  },
  {
    id: 'CS007',
    category: 'Computer Science',
    difficulty: 'Easy',
    question: 'Which HTTP status code means "Not Found"?',
    options: ['200', '301', '404', '500'],
    correctAnswer: '404',
    explanation: 'HTTP 404 indicates the server could not find the requested resource.'
  },
  {
    id: 'CS008',
    category: 'Computer Science',
    difficulty: 'Medium',
    question: 'What is the worst-case time complexity of Binary Search on a sorted array of n items?',
    options: ['O(1)', 'O(n)', 'O(log n)', 'O(n log n)'],
    correctAnswer: 'O(log n)',
    explanation: 'Binary search halves the search range at every step, yielding O(log n).'
  },
  {
    id: 'CS009',
    category: 'Computer Science',
    difficulty: 'Medium',
    question: 'Which data structure follows the FIFO (First In, First Out) principle?',
    options: ['Stack', 'Queue', 'Heap', 'Binary Search Tree'],
    correctAnswer: 'Queue',
    explanation: 'A queue processes items in arrival order: first in, first out.'
  },
  {
    id: 'CS010',
    category: 'Computer Science',
    difficulty: 'Medium',
    question: 'Which protocol is used to translate human-readable domain names into IP addresses?',
    options: ['HTTP', 'FTP', 'DNS', 'SMTP'],
    correctAnswer: 'DNS',
    explanation: 'The Domain Name System (DNS) resolves domain names like example.com to IP addresses.'
  },
  {
    id: 'CS011',
    category: 'Computer Science',
    difficulty: 'Medium',
    question: 'In relational databases, what ensures each row in a table can be uniquely identified?',
    options: ['Foreign Key', 'Primary Key', 'Index Cache', 'View'],
    correctAnswer: 'Primary Key',
    explanation: 'A primary key uniquely identifies each record and cannot contain NULL values.'
  },
  {
    id: 'CS012',
    category: 'Computer Science',
    difficulty: 'Medium',
    question: 'Which tree traversal visits Left subtree, Root, then Right subtree?',
    options: ['Pre-order', 'In-order', 'Post-order', 'Level-order'],
    correctAnswer: 'In-order',
    explanation: 'In-order traversal (Left, Root, Right) visits a Binary Search Tree in sorted order.'
  },
  {
    id: 'CS013',
    category: 'Computer Science',
    difficulty: 'Medium',
    question: 'Which OSI model layer is responsible for logical addressing (IP) and routing?',
    options: ['Data Link Layer', 'Network Layer', 'Transport Layer', 'Session Layer'],
    correctAnswer: 'Network Layer',
    explanation: 'Layer 3 (Network Layer) handles IP addressing and packet routing across networks.'
  },
  {
    id: 'CS014',
    category: 'Computer Science',
    difficulty: 'Medium',
    question: 'What is the decimal equivalent of the binary number 10110?',
    options: ['18', '20', '22', '26'],
    correctAnswer: '22',
    explanation: '10110₂ = 16 + 0 + 4 + 2 + 0 = 22.'
  },
  {
    id: 'CS015',
    category: 'Computer Science',
    difficulty: 'Hard',
    question: 'Which condition is NOT one of the four Coffman conditions required for a deadlock?',
    options: ['Mutual exclusion', 'Hold and wait', 'Preemption', 'Circular wait'],
    correctAnswer: 'Preemption',
    explanation: 'Deadlock requires NO preemption (alongside mutual exclusion, hold and wait, and circular wait).'
  },
  {
    id: 'CS016',
    category: 'Computer Science',
    difficulty: 'Hard',
    question: 'What is the average-case time complexity for looking up a key in a well-sized hash table?',
    options: ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)'],
    correctAnswer: 'O(1)',
    explanation: 'A good hash function distributes keys evenly, giving constant O(1) expected lookup time.'
  },
  {
    id: 'CS017',
    category: 'Computer Science',
    difficulty: 'Hard',
    question: 'Which graph algorithm finds shortest paths from a single source in a graph with non-negative edge weights?',
    options: ['Kruskal\'s algorithm', 'Dijkstra\'s algorithm', 'Prim\'s algorithm', 'Floyd-Warshall'],
    correctAnswer: 'Dijkstra\'s algorithm',
    explanation: 'Dijkstra\'s algorithm greedily computes shortest paths from one source when weights are >= 0.'
  },
  {
    id: 'CS018',
    category: 'Computer Science',
    difficulty: 'Hard',
    question: 'According to the CAP theorem, during a network partition a distributed data store must choose between:',
    options: [
      'Consistency and Availability',
      'Caching and Authentication',
      'Compression and Latency',
      'Concurrency and Atomicity'
    ],
    correctAnswer: 'Consistency and Availability',
    explanation: 'When a partition (P) occurs, a distributed system trades off Consistency (C) versus Availability (A).'
  },
  {
    id: 'CS019',
    category: 'Computer Science',
    difficulty: 'Hard',
    question: 'Which sorting algorithm has O(n log n) worst-case time complexity and uses divide-and-conquer?',
    options: ['Quick Sort', 'Insertion Sort', 'Merge Sort', 'Bubble Sort'],
    correctAnswer: 'Merge Sort',
    explanation: 'Merge Sort splits and merges halves recursively, guaranteeing O(n log n) even in the worst case.'
  },
  {
    id: 'CS020',
    category: 'Computer Science',
    difficulty: 'Hard',
    question: 'What does ACID stand for in database transactions?',
    options: [
      'Atomicity, Consistency, Isolation, Durability',
      'Access, Control, Integrity, Data',
      'Asynchronous, Concurrent, Indexed, Distributed',
      'Authentication, Caching, Isolation, Delivery'
    ],
    correctAnswer: 'Atomicity, Consistency, Isolation, Durability',
    explanation: 'ACID properties guarantee reliable processing of database transactions.'
  },

  // =========================================================================
  // 7. CODING AND PROGRAMMING (20 questions: 7 Easy, 7 Medium, 6 Hard)
  // =========================================================================
  {
    id: 'COD001',
    category: 'Coding and Programming',
    difficulty: 'Easy',
    question: 'What does HTML stand for?',
    options: [
      'Hyper Text Markup Language',
      'High Tech Modern Language',
      'Home Tool Markup Language',
      'Hyperlink Text Management Language'
    ],
    correctAnswer: 'Hyper Text Markup Language',
    explanation: 'HTML is the standard markup language used to structure web pages.'
  },
  {
    id: 'COD002',
    category: 'Coding and Programming',
    difficulty: 'Easy',
    question: 'Which JavaScript keyword declares a block-scoped constant that cannot be reassigned?',
    options: ['var', 'let', 'const', 'static'],
    correctAnswer: 'const',
    explanation: 'const declares a block-scoped binding whose reference cannot be reassigned.'
  },
  {
    id: 'COD003',
    category: 'Coding and Programming',
    difficulty: 'Easy',
    question: 'Which CSS property adds space inside an element between its content and border?',
    options: ['margin', 'padding', 'border-spacing', 'float'],
    correctAnswer: 'padding',
    explanation: 'Padding adds inner space; margin adds outer space outside the border.'
  },
  {
    id: 'COD004',
    category: 'Coding and Programming',
    difficulty: 'Easy',
    question: 'Which Git command downloads a remote repository into a new local folder?',
    options: ['git init', 'git clone', 'git commit', 'git status'],
    correctAnswer: 'git clone',
    explanation: 'git clone creates a local copy of an existing remote repository.'
  },
  {
    id: 'COD005',
    category: 'Coding and Programming',
    difficulty: 'Easy',
    question: 'Which SQL keyword is used to retrieve records from a table?',
    options: ['GET', 'FETCH', 'SELECT', 'READ'],
    correctAnswer: 'SELECT',
    explanation: 'SELECT queries rows and columns from one or more SQL tables.'
  },
  {
    id: 'COD006',
    category: 'Coding and Programming',
    difficulty: 'Easy',
    question: 'In Python, which symbol starts a single-line comment?',
    options: ['//', '#', '/*', '--'],
    correctAnswer: '#',
    explanation: 'Python ignores everything after # until the end of that line.'
  },
  {
    id: 'COD007',
    category: 'Coding and Programming',
    difficulty: 'Easy',
    question: 'In zero-indexed arrays like [10, 20, 30, 40], what is the value at index 2?',
    options: ['10', '20', '30', '40'],
    correctAnswer: '30',
    explanation: 'Index 0 is 10, index 1 is 20, and index 2 is 30.'
  },
  {
    id: 'COD008',
    category: 'Coding and Programming',
    difficulty: 'Medium',
    question: 'What is the output of console.log(typeof null) in JavaScript?',
    options: ['"null"', '"undefined"', '"object"', '"boolean"'],
    correctAnswer: '"object"',
    explanation: 'Due to a historic JavaScript quirk preserved for compatibility, typeof null returns "object".'
  },
  {
    id: 'COD009',
    category: 'Coding and Programming',
    difficulty: 'Medium',
    question: 'What do we call a function that calls itself until a base condition is reached?',
    options: ['Callback', 'Closure', 'Recursion', 'Polymorphism'],
    correctAnswer: 'Recursion',
    explanation: 'A recursive function breaks a problem down by calling itself on smaller inputs.'
  },
  {
    id: 'COD010',
    category: 'Coding and Programming',
    difficulty: 'Medium',
    question: 'Which array method in JavaScript creates a new array by transforming every element?',
    options: ['forEach()', 'map()', 'find()', 'push()'],
    correctAnswer: 'map()',
    explanation: 'Array.prototype.map() applies a callback to each element and returns a new array of results.'
  },
  {
    id: 'COD011',
    category: 'Coding and Programming',
    difficulty: 'Medium',
    question: 'Which HTTP method is conventionally used to update or replace an existing resource idempotently?',
    options: ['GET', 'POST', 'PUT', 'CONNECT'],
    correctAnswer: 'PUT',
    explanation: 'PUT replaces a target resource idempotently, whereas POST creates or triggers non-idempotent actions.'
  },
  {
    id: 'COD012',
    category: 'Coding and Programming',
    difficulty: 'Medium',
    question: 'In CSS Flexbox, which property aligns flex items along the main axis?',
    options: ['align-items', 'justify-content', 'flex-wrap', 'place-self'],
    correctAnswer: 'justify-content',
    explanation: 'justify-content controls alignment along the main axis; align-items controls the cross axis.'
  },
  {
    id: 'COD013',
    category: 'Coding and Programming',
    difficulty: 'Medium',
    question: 'What does JSON stand for?',
    options: [
      'Java Source Object Network',
      'JavaScript Object Notation',
      'Joined System Open Node',
      'JavaScript Output Name'
    ],
    correctAnswer: 'JavaScript Object Notation',
    explanation: 'JSON is a lightweight text format for representing structured data.'
  },
  {
    id: 'COD014',
    category: 'Coding and Programming',
    difficulty: 'Medium',
    question: 'In Python, what does len({"a": 1, "b": 2, "c": 3}) return?',
    options: ['2', '3', '6', 'Error'],
    correctAnswer: '3',
    explanation: 'len() on a dictionary returns the number of key-value pairs, which is 3.'
  },
  {
    id: 'COD015',
    category: 'Coding and Programming',
    difficulty: 'Hard',
    question: 'What is a "closure" in JavaScript?',
    options: [
      'A syntax error caused by a missing brace',
      'A function bundled together with references to its lexical environment',
      'A loop that terminates automatically',
      'A class that cannot be inherited'
    ],
    correctAnswer: 'A function bundled together with references to its lexical environment',
    explanation: 'A closure lets an inner function continue accessing outer scope variables even after the outer function returns.'
  },
  {
    id: 'COD016',
    category: 'Coding and Programming',
    difficulty: 'Hard',
    question: 'Which method converts a JavaScript Promise into an array of outcome objects even if some reject?',
    options: ['Promise.all()', 'Promise.race()', 'Promise.allSettled()', 'Promise.any()'],
    correctAnswer: 'Promise.allSettled()',
    explanation: 'Promise.allSettled() waits for every promise to fulfill or reject and reports each status.'
  },
  {
    id: 'COD017',
    category: 'Coding and Programming',
    difficulty: 'Hard',
    question: 'In Git, what does `git rebase` primarily do compared to `git merge`?',
    options: [
      'Deletes the remote branch permanently',
      'Reapplies commits onto a new base commit for a linear history',
      'Stages untracked files automatically',
      'Reverts the last commit into a stash'
    ],
    correctAnswer: 'Reapplies commits onto a new base commit for a linear history',
    explanation: 'Rebasing replays branch commits on top of another commit, creating a clean linear commit history.'
  },
  {
    id: 'COD018',
    category: 'Coding and Programming',
    difficulty: 'Hard',
    question: 'What is the main advantage of event delegation in DOM programming?',
    options: [
      'It disables event bubbling completely',
      'It handles events for many child elements via a single parent listener',
      'It runs CSS animations on the GPU',
      'It replaces HTML forms with WebSockets'
    ],
    correctAnswer: 'It handles events for many child elements via a single parent listener',
    explanation: 'Event delegation uses bubbling to reduce memory overhead and automatically supports dynamically added children.'
  },
  {
    id: 'COD019',
    category: 'Coding and Programming',
    difficulty: 'Hard',
    question: 'In REST APIs, what does it mean for a request method like DELETE or PUT to be "idempotent"?',
    options: [
      'It requires an API key in the header',
      'Making the same request multiple times produces the same server state as making it once',
      'It always returns HTTP 200 OK',
      'It encrypts the request body automatically'
    ],
    correctAnswer: 'Making the same request multiple times produces the same server state as making it once',
    explanation: 'Idempotent operations can be safely retried without creating unintended duplicate effects.'
  },
  {
    id: 'COD020',
    category: 'Coding and Programming',
    difficulty: 'Hard',
    question: 'In Python, what is the difference between a list `[1, 2]` and a tuple `(1, 2)`?',
    options: [
      'Lists are immutable; tuples are mutable',
      'Lists are mutable; tuples are immutable',
      'Tuples cannot store mixed data types',
      'Lists cannot be indexed'
    ],
    correctAnswer: 'Lists are mutable; tuples are immutable',
    explanation: 'Lists can be modified after creation, whereas tuples cannot have elements added, removed, or reassigned.'
  },

  // =========================================================================
  // 8. LOGICAL REASONING (20 questions: 7 Easy, 7 Medium, 6 Hard)
  // =========================================================================
  {
    id: 'LOG001',
    category: 'Logical Reasoning',
    difficulty: 'Easy',
    question: 'Find the next number in the sequence: 2, 6, 12, 20, 30, ___',
    options: ['38', '40', '42', '44'],
    correctAnswer: '42',
    explanation: 'Differences increase by 2 each time: +4, +6, +8, +10, so next is 30 + 12 = 42.'
  },
  {
    id: 'LOG002',
    category: 'Logical Reasoning',
    difficulty: 'Easy',
    question: 'Which item does NOT belong in the group: Apple, Banana, Carrot, Mango?',
    options: ['Apple', 'Banana', 'Carrot', 'Mango'],
    correctAnswer: 'Carrot',
    explanation: 'Apple, Banana, and Mango are fruits, whereas Carrot is a root vegetable.'
  },
  {
    id: 'LOG003',
    category: 'Logical Reasoning',
    difficulty: 'Easy',
    question: 'If ALL roses are flowers and SOME flowers fade quickly, which conclusion MUST be true?',
    options: [
      'All roses fade quickly',
      'Some roses are flowers',
      'No roses fade quickly',
      'All flowers are roses'
    ],
    correctAnswer: 'Some roses are flowers',
    explanation: 'Since all roses are flowers, it necessarily follows that some roses are flowers.'
  },
  {
    id: 'LOG004',
    category: 'Logical Reasoning',
    difficulty: 'Easy',
    question: 'Book is to Reading as Fork is to ___?',
    options: ['Drawing', 'Writing', 'Eating', 'Sleeping'],
    correctAnswer: 'Eating',
    explanation: 'A book is a tool used for reading, just as a fork is a utensil used for eating.'
  },
  {
    id: 'LOG005',
    category: 'Logical Reasoning',
    difficulty: 'Easy',
    question: 'If today is Wednesday, what day of the week will it be 10 days from today?',
    options: ['Friday', 'Saturday', 'Sunday', 'Monday'],
    correctAnswer: 'Saturday',
    explanation: '10 mod 7 = 3 days after Wednesday: Thursday (1), Friday (2), Saturday (3).'
  },
  {
    id: 'LOG006',
    category: 'Logical Reasoning',
    difficulty: 'Easy',
    question: 'Find the missing letter in the series: A, C, F, J, O, ___',
    options: ['S', 'T', 'U', 'V'],
    correctAnswer: 'U',
    explanation: 'Positions increase by +2, +3, +4, +5, +6: O (15) + 6 = 21st letter, which is U.'
  },
  {
    id: 'LOG007',
    category: 'Logical Reasoning',
    difficulty: 'Easy',
    question: 'Sara is taller than Maya, and Maya is taller than Liam. Who is the shortest?',
    options: ['Sara', 'Maya', 'Liam', 'Cannot be determined'],
    correctAnswer: 'Liam',
    explanation: 'Order from tallest to shortest is Sara > Maya > Liam, so Liam is shortest.'
  },
  {
    id: 'LOG008',
    category: 'Logical Reasoning',
    difficulty: 'Medium',
    question: 'In a code language, CAT is written as 3-1-20. How is DOG written in the same code?',
    options: ['4-15-7', '4-14-7', '3-15-8', '5-15-7'],
    correctAnswer: '4-15-7',
    explanation: 'Each letter maps to its alphabetical position: D=4, O=15, G=7.'
  },
  {
    id: 'LOG009',
    category: 'Logical Reasoning',
    difficulty: 'Medium',
    question: 'A clock shows 3:00. What is the smaller angle between the hour and minute hands?',
    options: ['60°', '75°', '90°', '120°'],
    correctAnswer: '90°',
    explanation: 'At 3:00, the minute hand points at 12 and hour hand at 3, forming a 90° right angle.'
  },
  {
    id: 'LOG010',
    category: 'Logical Reasoning',
    difficulty: 'Medium',
    question: 'Find the next term: 3, 9, 27, 81, ___',
    options: ['162', '216', '243', '324'],
    correctAnswer: '243',
    explanation: 'Each term is multiplied by 3: 81 × 3 = 243.'
  },
  {
    id: 'LOG011',
    category: 'Logical Reasoning',
    difficulty: 'Medium',
    question: 'Pointing to a photograph, Alex says, "He is the only son of my father\'s father." Who is in the photograph?',
    options: ['Alex\'s brother', 'Alex\'s uncle', 'Alex\'s father', 'Alex\'s cousin'],
    correctAnswer: 'Alex\'s father',
    explanation: 'The only son of Alex\'s grandfather is Alex\'s father.'
  },
  {
    id: 'LOG012',
    category: 'Logical Reasoning',
    difficulty: 'Medium',
    question: 'A person walks 5 km North, turns right and walks 3 km, then turns right and walks 5 km. How far is the person from the starting point?',
    options: ['3 km', '5 km', '8 km', '13 km'],
    correctAnswer: '3 km',
    explanation: 'North 5 km and South 5 km cancel out, leaving 3 km East of the starting point.'
  },
  {
    id: 'LOG013',
    category: 'Logical Reasoning',
    difficulty: 'Medium',
    question: 'If 5 machines take 5 minutes to make 5 widgets, how long would 100 machines take to make 100 widgets?',
    options: ['1 minute', '5 minutes', '20 minutes', '100 minutes'],
    correctAnswer: '5 minutes',
    explanation: 'Each machine takes 5 minutes to make 1 widget, so 100 machines working in parallel take 5 minutes for 100 widgets.'
  },
  {
    id: 'LOG014',
    category: 'Logical Reasoning',
    difficulty: 'Medium',
    question: 'Find the odd one out: 16, 25, 36, 48, 64',
    options: ['16', '25', '36', '48'],
    correctAnswer: '48',
    explanation: '16, 25, 36, and 64 are perfect squares; 48 is not.'
  },
  {
    id: 'LOG015',
    category: 'Logical Reasoning',
    difficulty: 'Hard',
    question: 'Which statement is logically equivalent to: "If it rains, then the ground is wet"?',
    options: [
      'If the ground is wet, then it rained',
      'If the ground is not wet, then it did not rain',
      'If it does not rain, the ground is not wet',
      'Rain and dry ground occur together'
    ],
    correctAnswer: 'If the ground is not wet, then it did not rain',
    explanation: 'A conditional statement (P → Q) is always logically equivalent to its contrapositive (¬Q → ¬P).'
  },
  {
    id: 'LOG016',
    category: 'Logical Reasoning',
    difficulty: 'Hard',
    question: 'Four friends sit in a row: Kabir is at the far right, Meera sits immediately left of Kabir, and Rohan sits immediately left of Priya. Who is at the far left?',
    options: ['Priya', 'Rohan', 'Kabir', 'Meera'],
    correctAnswer: 'Rohan',
    explanation: 'From left to right the only valid order is Rohan, Priya, Meera, Kabir — putting Rohan at the far left.'
  },
  {
    id: 'LOG017',
    category: 'Logical Reasoning',
    difficulty: 'Hard',
    question: 'In a class of 40 students, 25 study Python and 20 study Java. Every student studies at least one language. How many study BOTH?',
    options: ['5', '10', '15', '20'],
    correctAnswer: '5',
    explanation: 'By inclusion-exclusion: 25 + 20 - 40 = 5 students study both languages.'
  },
  {
    id: 'LOG018',
    category: 'Logical Reasoning',
    difficulty: 'Hard',
    question: 'A snail climbs 3 meters up a wall each day and slips down 2 meters each night. How many days does it take to reach the top of a 10-meter wall?',
    options: ['7 days', '8 days', '9 days', '10 days'],
    correctAnswer: '8 days',
    explanation: 'After 7 full day-night cycles it is at 7 meters; on day 8 it climbs 3 meters to reach 10 meters without slipping back.'
  },
  {
    id: 'LOG019',
    category: 'Logical Reasoning',
    difficulty: 'Hard',
    question: 'Find the missing number in the pattern: 1, 1, 2, 3, 5, 8, 13, ___',
    options: ['18', '20', '21', '24'],
    correctAnswer: '21',
    explanation: 'In the Fibonacci sequence, each term is the sum of the previous two: 8 + 13 = 21.'
  },
  {
    id: 'LOG020',
    category: 'Logical Reasoning',
    difficulty: 'Hard',
    question: 'Two boxes are labeled "Apples" and "Oranges", and a third is labeled "Mixed". ALL labels are wrong. You pick one fruit from the box labeled "Mixed" and it is an apple. What is in the box labeled "Oranges"?',
    options: ['Apples', 'Oranges', 'Mixed', 'Cannot be determined'],
    correctAnswer: 'Mixed',
    explanation: 'Since "Mixed" is mislabeled and gave an apple, it holds only Apples. The box labeled "Oranges" cannot hold Oranges or Apples, so it must hold Mixed.'
  },

  // =========================================================================
  // 9. PHYSICS (20 questions: 7 Easy, 7 Medium, 6 Hard)
  // =========================================================================
  {
    id: 'PHY001',
    category: 'Physics',
    difficulty: 'Easy',
    question: 'What is the SI unit of force?',
    options: ['Joule', 'Watt', 'Newton', 'Pascal'],
    correctAnswer: 'Newton',
    explanation: 'Force is measured in Newtons (N), where 1 N = 1 kg·m/s².'
  },
  {
    id: 'PHY002',
    category: 'Physics',
    difficulty: 'Easy',
    question: 'Which Newton\'s law states that every action has an equal and opposite reaction?',
    options: ['First Law', 'Second Law', 'Third Law', 'Law of Gravitation'],
    correctAnswer: 'Third Law',
    explanation: 'Newton\'s Third Law describes action-reaction force pairs between two interacting bodies.'
  },
  {
    id: 'PHY003',
    category: 'Physics',
    difficulty: 'Easy',
    question: 'What is the SI unit of electrical resistance?',
    options: ['Volt', 'Ampere', 'Ohm', 'Coulomb'],
    correctAnswer: 'Ohm',
    explanation: 'Resistance is measured in Ohms (Ω), defined as volts per ampere.'
  },
  {
    id: 'PHY004',
    category: 'Physics',
    difficulty: 'Easy',
    question: 'Which quantity has both magnitude and direction?',
    options: ['Speed', 'Mass', 'Velocity', 'Temperature'],
    correctAnswer: 'Velocity',
    explanation: 'Velocity is a vector quantity; speed, mass, and temperature are scalars.'
  },
  {
    id: 'PHY005',
    category: 'Physics',
    difficulty: 'Easy',
    question: 'What is the approximate acceleration due to gravity near Earth\'s surface?',
    options: ['4.9 m/s²', '9.8 m/s²', '12.5 m/s²', '19.6 m/s²'],
    correctAnswer: '9.8 m/s²',
    explanation: 'Standard gravitational acceleration on Earth is approximately 9.81 m/s².'
  },
  {
    id: 'PHY006',
    category: 'Physics',
    difficulty: 'Easy',
    question: 'Which type of mirror is commonly used as a rear-view mirror in vehicles for a wider field of view?',
    options: ['Plane mirror', 'Concave mirror', 'Convex mirror', 'Parabolic mirror'],
    correctAnswer: 'Convex mirror',
    explanation: 'Convex mirrors diverge light outward, forming upright, diminished images over a wide field.'
  },
  {
    id: 'PHY007',
    category: 'Physics',
    difficulty: 'Easy',
    question: 'What is the SI unit of frequency?',
    options: ['Hertz', 'Joule', 'Tesla', 'Kelvin'],
    correctAnswer: 'Hertz',
    explanation: 'One Hertz (Hz) equals one cycle per second.'
  },
  {
    id: 'PHY008',
    category: 'Physics',
    difficulty: 'Medium',
    question: 'According to Ohm\'s Law (V = IR), what current flows through a 10 Ω resistor connected to a 20 V battery?',
    options: ['0.5 A', '2 A', '10 A', '200 A'],
    correctAnswer: '2 A',
    explanation: 'I = V / R = 20 V / 10 Ω = 2 A.'
  },
  {
    id: 'PHY009',
    category: 'Physics',
    difficulty: 'Medium',
    question: 'A 4 kg object moves at 3 m/s. What is its kinetic energy?',
    options: ['6 J', '12 J', '18 J', '36 J'],
    correctAnswer: '18 J',
    explanation: 'KE = ½mv² = 0.5 × 4 × 3² = 2 × 9 = 18 J.'
  },
  {
    id: 'PHY010',
    category: 'Physics',
    difficulty: 'Medium',
    question: 'Which property of a light wave changes when it passes from air into glass?',
    options: ['Frequency', 'Speed and wavelength', 'Energy per photon', 'Color in vacuum'],
    correctAnswer: 'Speed and wavelength',
    explanation: 'Refraction slows light in glass and shortens its wavelength, while frequency stays constant.'
  },
  {
    id: 'PHY011',
    category: 'Physics',
    difficulty: 'Medium',
    question: 'If two resistors of 6 Ω and 3 Ω are connected in parallel, what is their equivalent resistance?',
    options: ['2 Ω', '4.5 Ω', '9 Ω', '18 Ω'],
    correctAnswer: '2 Ω',
    explanation: '1/R_eq = 1/6 + 1/3 = 3/6 = 1/2, so R_eq = 2 Ω.'
  },
  {
    id: 'PHY012',
    category: 'Physics',
    difficulty: 'Medium',
    question: 'Which physical law explains why a submerged object experiences an upward buoyant force equal to the weight of displaced fluid?',
    options: ['Pascal\'s Principle', 'Archimedes\' Principle', 'Bernoulli\'s Principle', 'Hooke\'s Law'],
    correctAnswer: 'Archimedes\' Principle',
    explanation: 'Archimedes\' Principle relates buoyant force directly to the weight of fluid displaced.'
  },
  {
    id: 'PHY013',
    category: 'Physics',
    difficulty: 'Medium',
    question: 'What is the momentum of a 10 kg cart moving at 5 m/s?',
    options: ['2 kg·m/s', '15 kg·m/s', '50 kg·m/s', '125 kg·m/s'],
    correctAnswer: '50 kg·m/s',
    explanation: 'Linear momentum p = m × v = 10 × 5 = 50 kg·m/s.'
  },
  {
    id: 'PHY014',
    category: 'Physics',
    difficulty: 'Medium',
    question: 'Which electromagnetic wave has the shortest wavelength?',
    options: ['Radio waves', 'Infrared', 'Ultraviolet', 'Gamma rays'],
    correctAnswer: 'Gamma rays',
    explanation: 'Gamma rays have the highest frequency and shortest wavelength in the electromagnetic spectrum.'
  },
  {
    id: 'PHY015',
    category: 'Physics',
    difficulty: 'Hard',
    question: 'What does the Second Law of Thermodynamics state about the total entropy of an isolated system?',
    options: [
      'It always decreases to zero',
      'It remains constant in every process',
      'It never decreases over time',
      'It equals total kinetic energy'
    ],
    correctAnswer: 'It never decreases over time',
    explanation: 'In an isolated system, entropy increases in irreversible processes and remains constant only in ideal reversible ones.'
  },
  {
    id: 'PHY016',
    category: 'Physics',
    difficulty: 'Hard',
    question: 'Which phenomenon proved that light carries energy in discrete packets called photons?',
    options: ['Young\'s double-slit interference', 'Photoelectric effect', 'Polarization', 'Diffraction'],
    correctAnswer: 'Photoelectric effect',
    explanation: 'Einstein explained the photoelectric effect by showing electrons are ejected by discrete light quanta (photons).'
  },
  {
    id: 'PHY017',
    category: 'Physics',
    difficulty: 'Hard',
    question: 'What happens to the gravitational force between two masses if the distance between their centers is doubled?',
    options: [
      'It becomes twice as strong',
      'It becomes half as strong',
      'It becomes one-fourth as strong',
      'It remains unchanged'
    ],
    correctAnswer: 'It becomes one-fourth as strong',
    explanation: 'By Newton\'s inverse-square law (F ∝ 1/r²), doubling r reduces force by a factor of 2² = 4.'
  },
  {
    id: 'PHY018',
    category: 'Physics',
    difficulty: 'Hard',
    question: 'Faraday\'s Law of Electromagnetic Induction states that an induced EMF is proportional to the rate of change of:',
    options: ['Electric current', 'Magnetic flux', 'Capacitance', 'Static charge'],
    correctAnswer: 'Magnetic flux',
    explanation: 'Changing magnetic flux through a coil induces an electromotive force (EMF).'
  },
  {
    id: 'PHY019',
    category: 'Physics',
    difficulty: 'Hard',
    question: 'What is the SI unit of capacitance?',
    options: ['Henry', 'Farad', 'Weber', 'Tesla'],
    correctAnswer: 'Farad',
    explanation: 'Capacitance is measured in Farads (F), equal to one Coulomb per Volt.'
  },
  {
    id: 'PHY020',
    category: 'Physics',
    difficulty: 'Hard',
    question: 'In special relativity, as an object with rest mass approaches the speed of light, its relativistic kinetic energy:',
    options: [
      'Drops to zero',
      'Grows without bound toward infinity',
      'Reaches a fixed constant',
      'Becomes negative'
    ],
    correctAnswer: 'Grows without bound toward infinity',
    explanation: 'The Lorentz factor γ approaches infinity as v → c, requiring infinite energy to reach c.'
  },

  // =========================================================================
  // 10. CHEMISTRY (20 questions: 7 Easy, 7 Medium, 6 Hard)
  // =========================================================================
  {
    id: 'CHM001',
    category: 'Chemistry',
    difficulty: 'Easy',
    question: 'What is the chemical symbol for Gold?',
    options: ['Gd', 'Go', 'Au', 'Ag'],
    correctAnswer: 'Au',
    explanation: 'Au comes from the Latin word for gold, "aurum" (Ag is silver).'
  },
  {
    id: 'CHM002',
    category: 'Chemistry',
    difficulty: 'Easy',
    question: 'What is the pH value of pure neutral water at 25°C?',
    options: ['0', '5', '7', '14'],
    correctAnswer: '7',
    explanation: 'On the 0–14 pH scale, 7 is neutral, below 7 is acidic, and above 7 is basic.'
  },
  {
    id: 'CHM003',
    category: 'Chemistry',
    difficulty: 'Easy',
    question: 'Which subatomic particle carries a negative electrical charge?',
    options: ['Proton', 'Neutron', 'Electron', 'Positron'],
    correctAnswer: 'Electron',
    explanation: 'Electrons carry a -1 elementary charge; protons are +1 and neutrons are neutral.'
  },
  {
    id: 'CHM004',
    category: 'Chemistry',
    difficulty: 'Easy',
    question: 'What is the chemical formula of table salt (sodium chloride)?',
    options: ['NaCO₃', 'NaCl', 'KCl', 'CaCl₂'],
    correctAnswer: 'NaCl',
    explanation: 'Sodium (Na⁺) and chloride (Cl⁻) combine in a 1:1 ratio to form NaCl.'
  },
  {
    id: 'CHM005',
    category: 'Chemistry',
    difficulty: 'Easy',
    question: 'Which element has atomic number 1 on the periodic table?',
    options: ['Helium', 'Hydrogen', 'Lithium', 'Carbon'],
    correctAnswer: 'Hydrogen',
    explanation: 'Hydrogen has 1 proton in its nucleus, giving it atomic number 1.'
  },
  {
    id: 'CHM006',
    category: 'Chemistry',
    difficulty: 'Easy',
    question: 'Which state of matter has a definite volume but takes the shape of its container?',
    options: ['Solid', 'Liquid', 'Gas', 'Plasma'],
    correctAnswer: 'Liquid',
    explanation: 'Liquids maintain nearly constant volume while flowing to match container shape.'
  },
  {
    id: 'CHM007',
    category: 'Chemistry',
    difficulty: 'Easy',
    question: 'Which gas is produced when vinegar (acetic acid) reacts with baking soda (sodium bicarbonate)?',
    options: ['Oxygen', 'Nitrogen', 'Carbon dioxide', 'Hydrogen'],
    correctAnswer: 'Carbon dioxide',
    explanation: 'The acid-bicarbonate reaction releases CO₂ gas bubbles.'
  },
  {
    id: 'CHM008',
    category: 'Chemistry',
    difficulty: 'Medium',
    question: 'What type of chemical bond is formed by the sharing of electron pairs between atoms?',
    options: ['Ionic bond', 'Covalent bond', 'Metallic bond', 'Hydrogen bond'],
    correctAnswer: 'Covalent bond',
    explanation: 'Covalent bonds form when two nonmetal atoms share valence electrons.'
  },
  {
    id: 'CHM009',
    category: 'Chemistry',
    difficulty: 'Medium',
    question: 'Isotopes of the same element always have the same number of:',
    options: ['Neutrons', 'Protons', 'Mass units', 'Nucleons'],
    correctAnswer: 'Protons',
    explanation: 'Isotopes share the same atomic number (protons) but differ in neutron count.'
  },
  {
    id: 'CHM010',
    category: 'Chemistry',
    difficulty: 'Medium',
    question: 'What is the approximate value of Avogadro\'s number (particles per mole)?',
    options: ['6.022 × 10²³', '3.14 × 10⁸', '1.602 × 10⁻¹⁹', '9.81 × 10²'],
    correctAnswer: '6.022 × 10²³',
    explanation: 'One mole of any substance contains approximately 6.022 × 10²³ elementary entities.'
  },
  {
    id: 'CHM011',
    category: 'Chemistry',
    difficulty: 'Medium',
    question: 'Which group of elements in the periodic table is known as the Noble Gases?',
    options: ['Group 1', 'Group 2', 'Group 17', 'Group 18'],
    correctAnswer: 'Group 18',
    explanation: 'Group 18 elements (He, Ne, Ar, Kr, Xe, Rn) have full valence shells and very low reactivity.'
  },
  {
    id: 'CHM012',
    category: 'Chemistry',
    difficulty: 'Medium',
    question: 'What happens to a chemical species that undergoes oxidation?',
    options: [
      'It gains electrons',
      'It loses electrons',
      'It gains protons',
      'Its atomic number increases'
    ],
    correctAnswer: 'It loses electrons',
    explanation: 'Remember OIL RIG: Oxidation Is Loss (of electrons), Reduction Is Gain.'
  },
  {
    id: 'CHM013',
    category: 'Chemistry',
    difficulty: 'Medium',
    question: 'What is the process of a solid turning directly into a gas without becoming a liquid?',
    options: ['Condensation', 'Evaporation', 'Sublimation', 'Deposition'],
    correctAnswer: 'Sublimation',
    explanation: 'Dry ice (solid CO₂) sublimes directly from solid to gas at atmospheric pressure.'
  },
  {
    id: 'CHM014',
    category: 'Chemistry',
    difficulty: 'Medium',
    question: 'Which element is the backbone of all organic chemistry compounds?',
    options: ['Silicon', 'Nitrogen', 'Carbon', 'Phosphorus'],
    correctAnswer: 'Carbon',
    explanation: 'Carbon forms four stable covalent bonds, enabling chains, rings, and complex biomolecules.'
  },
  {
    id: 'CHM015',
    category: 'Chemistry',
    difficulty: 'Hard',
    question: 'What does a catalyst do to a chemical reaction?',
    options: [
      'Increases the equilibrium constant K',
      'Lowers the activation energy without being consumed',
      'Raises the enthalpy change ΔH',
      'Shifts equilibrium exclusively toward products'
    ],
    correctAnswer: 'Lowers the activation energy without being consumed',
    explanation: 'A catalyst provides an alternate pathway with lower activation energy, speeding both forward and reverse rates.'
  },
  {
    id: 'CHM016',
    category: 'Chemistry',
    difficulty: 'Hard',
    question: 'According to the Ideal Gas Law (PV = nRT), if temperature T (in Kelvin) doubles at constant volume and moles, pressure P:',
    options: ['Halves', 'Stays constant', 'Doubles', 'Quadruples'],
    correctAnswer: 'Doubles',
    explanation: 'With V, n, and R constant, P is directly proportional to absolute temperature T.'
  },
  {
    id: 'CHM017',
    category: 'Chemistry',
    difficulty: 'Hard',
    question: 'What is the molecular geometry of a methane (CH₄) molecule?',
    options: ['Linear', 'Trigonal planar', 'Tetrahedral', 'Bent'],
    correctAnswer: 'Tetrahedral',
    explanation: 'Four bonding pairs around carbon repel equally into a tetrahedral geometry (109.5° bond angles).'
  },
  {
    id: 'CHM018',
    category: 'Chemistry',
    difficulty: 'Hard',
    question: 'Which element has the highest electronegativity on the Pauling scale?',
    options: ['Oxygen', 'Chlorine', 'Fluorine', 'Nitrogen'],
    correctAnswer: 'Fluorine',
    explanation: 'Fluorine (EN ≈ 3.98) attracts shared bonding electrons more strongly than any other element.'
  },
  {
    id: 'CHM019',
    category: 'Chemistry',
    difficulty: 'Hard',
    question: 'In an aqueous solution at 25°C, if the pH is 3, what is the concentration of H⁺ ions?',
    options: ['10⁻³ M', '10⁻¹¹ M', '3 M', '10³ M'],
    correctAnswer: '10⁻³ M',
    explanation: 'pH = -log₁₀[H⁺], so pH 3 corresponds to [H⁺] = 10⁻³ mol/L.'
  },
  {
    id: 'CHM020',
    category: 'Chemistry',
    difficulty: 'Hard',
    question: 'Which principle states that no two electrons in the same atom can share all four quantum numbers?',
    options: [
      'Hund\'s Rule',
      'Aufbau Principle',
      'Pauli Exclusion Principle',
      'Heisenberg Uncertainty Principle'
    ],
    correctAnswer: 'Pauli Exclusion Principle',
    explanation: 'The Pauli Exclusion Principle limits each orbital to at most two electrons with opposite spins.'
  }
];

/**
 * Granular Topic Mapping for all 200 questions so the Smart Weakness Analyzer
 * and "Practice This Topic Again" feature operate on authentic sub-topics.
 */
const QUESTION_TOPIC_MAP = {
  // Mathematics
  MTH001: 'Percentages & Arithmetic', MTH002: 'Geometry', MTH003: 'Roots & Powers',
  MTH004: 'Linear Algebra', MTH005: 'Number Theory', MTH006: 'Geometry',
  MTH007: 'Roots & Powers', MTH008: 'Number Theory', MTH009: 'Rates & Ratios',
  MTH010: 'Coordinate Geometry', MTH011: 'Geometry', MTH012: 'Probability & Statistics',
  MTH013: 'Probability & Statistics', MTH014: 'Logarithms & Series', MTH015: 'Logarithms & Series',
  MTH016: 'Combinatorics', MTH017: 'Calculus', MTH018: 'Quadratic Equations',
  MTH019: 'Matrices & Linear Algebra', MTH020: 'Trigonometry',
  // Biology
  BIO001: 'Cell Biology', BIO002: 'Plant Biology', BIO003: 'Cell Biology',
  BIO004: 'Human Physiology', BIO005: 'Human Physiology', BIO006: 'Plant Biology',
  BIO007: 'Human Anatomy', BIO008: 'Molecular Biology', BIO009: 'Genetics & Cell Division',
  BIO010: 'Neurobiology', BIO011: 'Molecular Biology', BIO012: 'Human Physiology',
  BIO013: 'Endocrinology', BIO014: 'Plant Biology', BIO015: 'Cellular Respiration',
  BIO016: 'Molecular Biology', BIO017: 'Plant Biology', BIO018: 'Genetics & Cell Division',
  BIO019: 'Immunology', BIO020: 'Molecular Biology',
  // English
  ENG001: 'Vocabulary & Synonyms', ENG002: 'Parts of Speech', ENG003: 'Grammar & Usage',
  ENG004: 'Spelling & Mechanics', ENG005: 'Spelling & Mechanics', ENG006: 'Vocabulary & Synonyms',
  ENG007: 'Grammar & Usage', ENG008: 'Grammar & Usage', ENG009: 'Literary Devices',
  ENG010: 'Vocabulary & Synonyms', ENG011: 'Sentence Structure', ENG012: 'Idioms & Phrases',
  ENG013: 'Vocabulary & Synonyms', ENG014: 'Grammar & Usage', ENG015: 'Vocabulary & Synonyms',
  ENG016: 'Literary Devices', ENG017: 'Spelling & Mechanics', ENG018: 'Vocabulary & Synonyms',
  ENG019: 'Grammar & Usage', ENG020: 'Literary Devices',
  // General Science
  GSC001: 'Astronomy', GSC002: 'Matter & Heat', GSC003: 'Human Health',
  GSC004: 'Earth & Atmosphere', GSC005: 'Earth & Minerals', GSC006: 'Weather & Instruments',
  GSC007: 'Astronomy', GSC008: 'Optics & Atmosphere', GSC009: 'Earth & Atmosphere',
  GSC010: 'Astronomy', GSC011: 'Waves & Light', GSC012: 'Human Health',
  GSC013: 'Energy & Mechanics', GSC014: 'Matter & Elements', GSC015: 'Waves & Sound',
  GSC016: 'Astronomy', GSC017: 'Waves & Sound', GSC018: 'Astronomy',
  GSC019: 'Earth & Geology', GSC020: 'Astronomy',
  // General Knowledge
  GNK001: 'World Geography', GNK002: 'World Capitals', GNK003: 'World Geography',
  GNK004: 'Art & Culture', GNK005: 'World History', GNK006: 'World Geography',
  GNK007: 'World Geography', GNK008: 'Space & Modern History', GNK009: 'Global Institutions',
  GNK010: 'World Geography', GNK011: 'World Economy', GNK012: 'Science History',
  GNK013: 'World Geography', GNK014: 'Sports & Culture', GNK015: 'Ancient History',
  GNK016: 'World Geography', GNK017: 'World History', GNK018: 'World Geography',
  GNK019: 'World Literature', GNK020: 'World Geography',
  // Computer Science
  CS001: 'Computer Architecture', CS002: 'Data Representation', CS003: 'Data Structures',
  CS004: 'Data Representation', CS005: 'Computer Architecture', CS006: 'Web & Networking',
  CS007: 'Web & Networking', CS008: 'Algorithms & Complexity', CS009: 'Data Structures',
  CS010: 'Web & Networking', CS011: 'Databases', CS012: 'Data Structures',
  CS013: 'Web & Networking', CS014: 'Data Representation', CS015: 'Operating Systems',
  CS016: 'Algorithms & Complexity', CS017: 'Algorithms & Complexity', CS018: 'Distributed Systems',
  CS019: 'Algorithms & Complexity', CS020: 'Databases',
  // Coding and Programming
  COD001: 'Web Markup & CSS', COD002: 'JavaScript Fundamentals', COD003: 'Web Markup & CSS',
  COD004: 'Version Control (Git)', COD005: 'SQL & Databases', COD006: 'Python Fundamentals',
  COD007: 'Programming Basics', COD008: 'JavaScript Fundamentals', COD009: 'Programming Concepts',
  COD010: 'JavaScript Fundamentals', COD011: 'Web APIs & HTTP', COD012: 'Web Markup & CSS',
  COD013: 'Data Formats', COD014: 'Python Fundamentals', COD015: 'JavaScript Fundamentals',
  COD016: 'Async JavaScript', COD017: 'Version Control (Git)', COD018: 'DOM & Events',
  COD019: 'Web APIs & HTTP', COD020: 'Python Fundamentals',
  // Logical Reasoning
  LOG001: 'Number Sequences', LOG002: 'Classification', LOG003: 'Syllogisms & Deduction',
  LOG004: 'Analogies', LOG005: 'Calendar & Modular Logic', LOG006: 'Letter Series',
  LOG007: 'Ordering & Ranking', LOG008: 'Coding & Decoding', LOG009: 'Clocks & Angles',
  LOG010: 'Number Sequences', LOG011: 'Blood Relations', LOG012: 'Direction Sense',
  LOG013: 'Analytical Word Problems', LOG014: 'Classification', LOG015: 'Propositional Logic',
  LOG016: 'Seating Arrangement', LOG017: 'Set Theory & Venn', LOG018: 'Analytical Word Problems',
  LOG019: 'Number Sequences', LOG020: 'Deductive Puzzles',
  // Physics
  PHY001: 'Mechanics & Forces', PHY002: 'Mechanics & Forces', PHY003: 'Electricity & Circuits',
  PHY004: 'Kinematics', PHY005: 'Gravitation', PHY006: 'Optics',
  PHY007: 'Waves & Oscillations', PHY008: 'Electricity & Circuits', PHY009: 'Energy & Work',
  PHY010: 'Optics', PHY011: 'Electricity & Circuits', PHY012: 'Fluid Mechanics',
  PHY013: 'Mechanics & Forces', PHY014: 'Electromagnetism', PHY015: 'Thermodynamics',
  PHY016: 'Quantum & Modern Physics', PHY017: 'Gravitation', PHY018: 'Electromagnetism',
  PHY019: 'Electricity & Circuits', PHY020: 'Relativity',
  // Chemistry
  CHM001: 'Periodic Table & Elements', CHM002: 'Acids, Bases & pH', CHM003: 'Atomic Structure',
  CHM004: 'Chemical Formulas', CHM005: 'Periodic Table & Elements', CHM006: 'States of Matter',
  CHM007: 'Chemical Reactions', CHM008: 'Chemical Bonding', CHM009: 'Atomic Structure',
  CHM010: 'Stoichiometry', CHM011: 'Periodic Table & Elements', CHM012: 'Redox Reactions',
  CHM013: 'States of Matter', CHM014: 'Organic Chemistry', CHM015: 'Kinetics & Catalysis',
  CHM016: 'Gas Laws', CHM017: 'Chemical Bonding', CHM018: 'Periodic Table & Elements',
  CHM019: 'Acids, Bases & pH', CHM020: 'Atomic Structure'
};

QUIZ_QUESTIONS.forEach((q) => {
  q.topic = QUESTION_TOPIC_MAP[q.id] || q.category;
});

/**
 * Fisher-Yates shuffle returning a new shuffled array.
 */
function shuffleArray(items) {
  const copy = items.slice();
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/**
 * Deterministic PRNG (Mulberry32) used so Daily Challenge picks the same
 * 5 questions for a given calendar date while still shuffling cleanly.
 */
function createSeededRandom(seedStr) {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < seedStr.length; i += 1) {
    h ^= seedStr.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  let state = h >>> 0;
  return function () {
    state += 0x6D2B79F5;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t ^= t + Math.imul(t ^ (t >>> 7), 61 | t);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function seededShuffleArray(items, rng) {
  const copy = items.slice();
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rng() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/**
 * Safely reads the per-category seen-question history from localStorage.
 */
function readQuestionHistory() {
  try {
    const raw = localStorage.getItem(QUIZ_CONFIG.historyKey);
    const parsed = raw ? JSON.parse(raw) : {};
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch (error) {
    return {};
  }
}

/**
 * Safely persists the seen-question history to localStorage.
 */
function writeQuestionHistory(history) {
  try {
    localStorage.setItem(QUIZ_CONFIG.historyKey, JSON.stringify(history));
  } catch (error) {
    // Ignore storage errors in restricted environments
  }
}

/**
 * Returns duration in seconds for a chosen question count.
 */
function getDurationForCount(count) {
  if (QUIZ_CONFIG.durationsByCount[count]) {
    return QUIZ_CONFIG.durationsByCount[count];
  }
  return Math.max(90, count * 36);
}

/**
 * Returns available counts for a category across difficulties.
 */
function getCategoryAvailability(categoryName) {
  const allInCategory = QUIZ_QUESTIONS.filter((q) => q.category === categoryName);
  return {
    total: allInCategory.length,
    Easy: allInCategory.filter((q) => q.difficulty === 'Easy').length,
    Medium: allInCategory.filter((q) => q.difficulty === 'Medium').length,
    Hard: allInCategory.filter((q) => q.difficulty === 'Hard').length
  };
}

/**
 * Prepares cloned question objects with shuffled options while preserving topic & correctAnswer.
 */
function prepareQuizQuestions(selected, rng) {
  const shuffler = rng ? (arr) => seededShuffleArray(arr, rng) : shuffleArray;
  return shuffler(selected).map((q) => ({
    id: q.id,
    category: q.category,
    topic: q.topic || q.category,
    difficulty: q.difficulty,
    question: q.question,
    options: shuffler(q.options),
    correctAnswer: q.correctAnswer,
    explanation: q.explanation
  }));
}

/**
 * Selects 5 deterministic Daily Challenge questions across 5 distinct categories
 * for a given YYYY-MM-DD date string.
 */
function selectDailyChallengeQuestions(dateKey) {
  const rng = createSeededRandom(`quiznova-daily-${dateKey}`);
  const categories = Array.from(new Set(QUIZ_QUESTIONS.map((q) => q.category)));
  const pickedCategories = seededShuffleArray(categories, rng).slice(0, 5);
  const picked = pickedCategories.map((cat) => {
    const pool = QUIZ_QUESTIONS.filter((q) => q.category === cat);
    return seededShuffleArray(pool, rng)[0];
  });

  return {
    ok: true,
    questions: prepareQuizQuestions(picked, rng),
    difficultyLabel: 'Daily Mix',
    categoryLabel: 'Daily Challenge (Mixed)'
  };
}

/**
 * Selects real questions matching target topic(s) for Smart Weakness Revision
 * or "Practice This Topic Again". Never fabricates questions.
 */
function selectTopicRevisionQuestions({ topics = [], category = '', maxCount = 5 }) {
  const topicSet = new Set(topics.filter(Boolean));
  let matching = QUIZ_QUESTIONS.filter((q) => topicSet.has(q.topic) && (!category || q.category === category));

  if (matching.length === 0 && topicSet.size > 0) {
    matching = QUIZ_QUESTIONS.filter((q) => topicSet.has(q.topic));
  }

  if (matching.length === 0 && category) {
    matching = QUIZ_QUESTIONS.filter((q) => q.category === category);
  }

  if (matching.length === 0) {
    return {
      ok: false,
      availableCount: 0,
      totalCategoryCount: 0,
      message: 'No matching questions were found for the requested revision topic.'
    };
  }

  const chosen = shuffleArray(matching).slice(0, Math.min(maxCount, matching.length));
  return {
    ok: true,
    questions: prepareQuizQuestions(chosen),
    difficultyLabel: 'Targeted Revision',
    categoryLabel: category || (topicSet.size === 1 ? [...topicSet][0] : 'Weak Topics Revision')
  };
}

/**
 * Randomly selects unique questions for a category & difficulty without
 * repeating recently seen questions until the pool is exhausted.
 * Shuffles options safely while preserving correctAnswer string matching.
 */
function selectRandomQuestions({ category, difficulty, count, allowMixedFallback = false }) {
  const categoryPool = QUIZ_QUESTIONS.filter((q) => q.category === category);
  if (categoryPool.length === 0) {
    return {
      ok: false,
      availableCount: 0,
      totalCategoryCount: 0,
      message: `Category "${category}" was not found.`
    };
  }

  const strictPool = categoryPool.filter((q) => q.difficulty === difficulty);
  if (strictPool.length < count && !allowMixedFallback) {
    return {
      ok: false,
      availableCount: strictPool.length,
      totalCategoryCount: categoryPool.length,
      message: `"${category}" currently has ${strictPool.length} ${difficulty} questions (${categoryPool.length} total across all difficulties).`
    };
  }

  if (categoryPool.length < count) {
    return {
      ok: false,
      availableCount: strictPool.length,
      totalCategoryCount: categoryPool.length,
      message: `"${category}" only has ${categoryPool.length} questions total, which is fewer than ${count}.`
    };
  }

  const history = readQuestionHistory();
  const seenIds = Array.isArray(history[category]) ? history[category] : [];
  const seenSet = new Set(seenIds);

  function pickFromPool(pool, needed, alreadyPickedIds) {
    const eligible = pool.filter((q) => !alreadyPickedIds.has(q.id));
    const unseen = shuffleArray(eligible.filter((q) => !seenSet.has(q.id)));

    if (unseen.length >= needed) {
      return unseen.slice(0, needed);
    }

    const poolIds = new Set(pool.map((q) => q.id));
    for (const id of poolIds) {
      seenSet.delete(id);
    }

    const chosenIds = new Set(unseen.map((q) => q.id));
    const remainder = shuffleArray(eligible.filter((q) => !chosenIds.has(q.id)));
    return unseen.concat(remainder).slice(0, needed);
  }

  const pickedIds = new Set();
  const primaryPicked = pickFromPool(strictPool, Math.min(count, strictPool.length), pickedIds);
  primaryPicked.forEach((q) => pickedIds.add(q.id));

  let selected = primaryPicked;
  let usedMixedFallback = false;

  if (selected.length < count && allowMixedFallback) {
    usedMixedFallback = true;
    const otherPool = categoryPool.filter((q) => q.difficulty !== difficulty);
    const extraNeeded = count - selected.length;
    const extraPicked = pickFromPool(otherPool, extraNeeded, pickedIds);
    selected = selected.concat(extraPicked);
  }

  selected.forEach((q) => seenSet.add(q.id));
  history[category] = Array.from(seenSet);
  writeQuestionHistory(history);

  return {
    ok: true,
    questions: prepareQuizQuestions(selected),
    usedMixedFallback,
    difficultyLabel: usedMixedFallback ? `${difficulty} + Mixed` : difficulty
  };
}
