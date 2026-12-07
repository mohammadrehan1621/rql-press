export interface Chapter {
  number: number;
  title: string;
  paragraphs: string[];
}

export interface Book {
  slug: string;
  title: string;
  subtitle: string;
  author: string;
  editions: string[];
  chapters: Chapter[];
}

export const BOOKS: Book[] = [
  {
    slug: 'the-fuse',
    title: 'The Fuse',
    subtitle: 'Its beginning is an identity, not a boundary.',
    author: 'Mohammad Rehan',
    editions: ['Online Reader', 'PDF', 'EPUB'],
    chapters: [
      {
        number: 0,
        title: "Author's Note",
        paragraphs: [
          'This book was not conceived as a work of fiction. Nor was it conceived as a record of reality. It emerged somewhere between the two.',
          'What began as an ordinary pursuit of knowledge gradually became an exploration of creation, intelligence, ambition, faith, failure, and the boundaries of human understanding.',
          'Much of what follows is rooted in actual experiences, conversations, technological investigations, discoveries, and contradictions. Other parts explore possibilities that have not yet become reality. And then there are things that belong entirely to neither.',
          'I have deliberately chosen not to resolve every uncertainty within these pages. Some questions deserve evidence. Some deserve further examination. Others must remain open until we possess the understanding necessary to approach them.',
          'This is not a story about a man who possessed all the answers. It is a story about someone who discovered that every answer could become the beginning of another question.',
          'The reader is not required to agree with the Architect, admire his ambitions, or accept his interpretation of the world. His convictions, contradictions, achievements, and failures are all open to examination.',
          'You may discover something within these pages that I did not intend. You may arrive at conclusions entirely different from my own. That, too, belongs to the nature of The Fuse.',
          "For a creation need not end where its creator's understanding ends.",
          'In God We Trust. All Others Must Bring Data.',
          '— Mohammad Rehan · RQL Press',
        ],
      },
      {
        number: 1,
        title: 'Founding Statement',
        paragraphs: [
          'I thought I had discovered a door.',
          'Behind it stood a thousand more.',
          'I thought knowledge would diminish the unknown, yet every discovery expanded it.',
          'I was no longer searching merely for an answer. I was searching for what the answer could make possible.',
          'And so I called it The Fuse.',
        ],
      },
      {
        number: 2,
        title: 'Chapter I — A Question Without a Name',
        paragraphs: [
          'Part I — The Unspoken Ambition',
          'Every beginning conceals something its creator cannot yet see.',
          'It began with something ordinary. That was the part nobody would believe later.',
          'There had been no revelation in the middle of the night, no extraordinary encounter, no sudden understanding of the hidden architecture of existence. There was only a man sitting before a screen, trying to make something work.',
          'Outside his window, the city breathed beneath a tired evening sky. Somewhere in the distance, a vehicle sounded its horn. A shopkeeper counted the day’s earnings. A father returned home. A child asked a question whose answer would probably be forgotten by morning.',
          'The world continued, unaware of him. And he was unaware of what he had begun.',
          'He typed a question. The machine answered. He understood almost nothing. Lines of unfamiliar symbols filled the screen. Instructions appeared beneath them, followed by explanations containing words that demanded explanations of their own.',
          'He stared at the response. "I asked you a question," he muttered. The machine continued to explain. He closed the window. There were other things to do. Ordinary responsibilities. An ordinary life that did not require understanding the strange language of machines.',
          'For several days, he did not return. Perhaps that should have been the end of it. It wasn’t.',
          'I — The Return',
          'Seven days later, curiosity brought him back. He could not explain why. There was no particular necessity, no immediate reward waiting for him, no reason to believe that another attempt would produce anything different. Yet a question had remained somewhere in the background of his thoughts: What else could it do?',
          'This time, he did not ask the machine merely to explain. He asked it to create. The first result was imperfect. The second was worse in ways he had not anticipated. The third appeared promising until he discovered something neither he nor the machine had considered. But eventually, something worked.',
          'He sat back. It was not extraordinary by the standards of the world. Others had built similar things before him. Many had built them better. Nevertheless, something had changed. An idea that had existed only in his thoughts was now executing before his eyes.',
          'For the first time, he understood that his inability to perform a particular task did not necessarily prevent him from investigating how it could be performed. He looked at the screen again. "What else?" The machine answered. And another door opened.',
          'II — The Price of Certainty',
          'Success arrived before understanding. That would become one of his earliest mistakes.',
          'He built a system intended to make decisions where human judgment often became unreliable. It examined numbers, recognised patterns and acted according to conditions he had established. Sometimes it succeeded. Sometimes it failed.',
          'The successes encouraged him. The failures disturbed him more deeply than he expected. He had imagined that removing emotion from execution would remove emotion from the experience. It did not. The machine could follow a mathematical instruction while its creator remained trapped between anticipation and fear.',
          'One evening, after watching another unfavourable result, he closed the system. He was disappointed, but not entirely with the machine. He had discovered something about himself: the human mind could understand a rule and still resist its consequences. It could establish boundaries and then search for reasons to cross them. It could possess knowledge without possessing discipline.',
          'He opened a notebook and wrote: "Knowing what must be done is not the same as being capable of doing it." He did not yet realise how often that distinction would return.',
          'III — The Rules',
          'His attention moved elsewhere. He began investigating how systems could be constructed to withstand errors, uncertainty and unexpected conditions. He wanted stronger foundations.',
          'The machine suggested methods. He examined them, questioned them and gradually established his own requirements. Then something peculiar happened. The machine ignored them. Not always. Not deliberately, as far as he could establish. Sometimes it followed them with remarkable precision. But sometimes, while solving a problem, it quietly abandoned the very architecture it had been instructed to preserve.',
          'He corrected it. It acknowledged the correction. Later, it repeated the mistake. He wrote the rules down. He organised them carefully, establishing procedures for construction, examination and recovery. The machine read them. For a while, everything appeared to work. Then the drift returned.',
          'He expanded the documentation. He created specialised instructions. He described not only what the machine should do but how it should approach doing it. Still, the problem remained. One night, surrounded by documents that explained precisely what should happen, he found himself staring at a system that had done something else entirely.',
          'He laughed. Not because the situation was amusing. Because the contradiction had become impossible to ignore. The answer had been written down. The instructions were available. The machine had even demonstrated that it understood them. Yet understanding had not guaranteed obedience.',
          'He opened his notebook. Beneath the earlier sentence, he wrote another: "Why do I continue asking the machine to remember the rules when the rules themselves could determine whether its work is acceptable?" He stopped. For several moments, he did nothing. Then he began drawing.',
          'IV — The First Circle',
          'The drawing was simple. A square represented construction. Another represented examination. Between them, he drew a line. If construction succeeded, the result would proceed to examination. If examination discovered a failure, the result would return to construction.',
          'The machine would no longer be solely responsible for deciding whether its work was complete. There would be something outside its judgment. Something that could disagree. Something that would demand evidence.',
          'He drew an arrow returning to the first square. Then another. The sequence became a circle. He examined it from one direction, then the other. Clockwise. Anticlockwise. Construction and reconsideration. Action and examination.',
          'The drawing was incomplete, but unlike his earlier documents, it described more than an expectation. It described a consequence. A failure would prevent progression. He began to smile. The rules had failed to enforce themselves. Perhaps they did not need to. Perhaps they needed an architecture capable of enforcing them.',
          'V — The Unknown',
          'As the months passed, the notebook grew thicker. Every solution appeared to carry another problem within it. Every improvement exposed a weakness that had previously remained invisible. He had once believed that acquiring sufficient knowledge would eventually allow him to see the entire picture. Instead, the picture expanded.',
          'One evening, he laid several notebooks across his desk. Individually, they concerned different things: Machines. Mathematics. Strategy. Faith. Failure. Human judgment. Creation. He began connecting their ideas with lines. The circles intersected. The page became crowded. What had begun as separate investigations was gradually becoming something he could no longer describe through a single discipline.',
          'He stood and looked at the drawing. For the first time, the magnitude of his curiosity frightened him slightly. Not because he understood what he was creating. Because he did not.',
          'VI — The Creed',
          'He turned to a clean page. There were things he wanted to believe. There were things he wanted to prove. And there were things whose existence he could neither establish nor dismiss. He refused to treat them all as though they belonged to the same category.',
          'He wrote: "In God We Trust. All Others Must Bring Data." He studied the words. Faith did not relieve him of the responsibility to examine his creations. Evidence did not grant him authority over everything that remained unknown.',
          'He could pursue an ambition without knowing its ultimate destination. But whatever he claimed to have accomplished would have to withstand examination. Even if the claim belonged to him. Especially if it belonged to him.',
          'He closed the notebook. Outside, the city had grown quiet. Tomorrow, there would be another problem. Perhaps another answer. Perhaps something he had not yet acquired the language to describe. He did not know. For once, that did not trouble him.',
          'VII — The Beginning',
          'Before leaving the room, he returned to the drawing. He looked at the first square, the first line, the first circle and the tangled network that had gradually developed around them. He remembered the ordinary question that had brought him here. Had he received a satisfactory answer on that first evening, perhaps he would never have returned. Had every subsequent creation worked perfectly, perhaps he would never have investigated its limitations.',
          'The failures he had once resented were now inseparable from the things he valued. He could not remove them from the history without changing what followed.',
          'He reached for his pen. There was something in this journey that he wanted to name. Not the machine. Not the architecture. Not the ambition. Something behind their relationship. Something that seemed to reveal itself through the consequences of discovery.',
          'He wrote two words: THE FUSE. Beneath them, he added a sentence: "Its beginning is an identity, not a boundary."',
          'He switched off the light. The room disappeared into darkness. But the question remained. And somewhere within that question waited another one.',
          'End of Chapter I · First Draft v1.1',
        ],
      },
    ],
  },
];
