class MeasureOfAManGame {
  constructor() {
    this.currentPuzzle = 1;
    this.trustLevel = 50;
    this.points = 0;
    this.gameState = 'intro';
    this.currentSlide = 0;
    this.playerChoices = [];
    this.gameHistory = []; // Track game state history for back navigation
    this.isNavigatingBack = false; // Flag to prevent saving state during back navigation
    this.isInFollowUp = false; // Track if we're in a follow-up question
    this.originalPuzzle = null; // Track the original puzzle for follow-up questions
    this.pendingProgression = null; // Store what should happen after scientific context
    this.gameData = this.initializeGameData();
  }

  initializeGameData() {
    return {
      puzzles: [
        {
          id: 1,
          title: "The First Encounter",
          situation: "A foggy morning. In a frozen mountain pass, you see a stranger—Selena. Her clothes are torn, she shivers from cold. You have one cloak. If you share it, you'll freeze too. The road ahead is long. You will never meet again. No promises. No contract. No return.",
          question: "What do you do?",
          options: [
            { text: "Help – share the cloak", correct: false, trustChange: -10, followUp: 1 },
            { text: "Refuse – keep your warmth and move on", correct: true, trustChange: 5, nextPuzzle: 2 }
          ],
          followUps: {
            1: {
              situation: "You leave her and keep walking. Each step confirms the logic of your choice—without the cloak, you might not survive. By nightfall, you hear: 'The girl in the pass froze to death.' You stay silent. The decision was clean.",
              question: "What do you do?",
              options: [
                { text: "Turn back – for your conscience", correct: false, trustChange: -5, nextPuzzle: 2 },
                { text: "Keep walking – the choice is made", correct: true, trustChange: 0, nextPuzzle: 2 }
              ]
            }
          },
          explanation: "It was a one-time encounter. Helping cost you; no return was possible. In a single-round game, morality doesn't change the math. Helping didn't pay.",
          scientificContext: "A **one-off interaction** is the classic **Prisoner's Dilemma** from game theory. Cooperation yields a joint gain, but defection gives a higher individual payoff. When the game is single-round and both players are self-interested, **Nash equilibrium** predicts defection. There's no future incentive to cooperate—helping is pure loss."
        },
        {
          id: 2,
          title: "The Second Meeting",
          situation: "Days later, in a small village by a stream, you meet Selena again. She needs coins for water. You have them. You're not sure you'll meet again—maybe yes, maybe no.",
          question: "What do you do?",
          options: [
            { text: "Help", correct: true, trustChange: 15, nextPuzzle: 3 },
            { text: "Refuse", correct: false, trustChange: -5, followUp: 1 }
          ],
          followUps: {
            1: {
              situation: "Next day, you stand at the well—without coins. Selena draws water silently. She doesn't ask if you need it. She waits, watching.",
              question: "What do you do?",
              options: [
                { text: "Ask", correct: true, trustChange: 10, nextPuzzle: 3 },
                { text: "Stay silent", correct: false, trustChange: -5, nextPuzzle: 3 }
              ]
            }
          },
          explanation: "Every act builds a reputation. Refuse help—and don't expect it later. Trust is a transaction with delayed returns.",
          scientificContext: "Introducing the **shadow of the future** changes the logic. Even a small chance of meeting again makes cooperation an investment in future gain. Reputation adds another layer—others may remember or talk. This is the basis of **Trivers' reciprocal altruism**: helping today may pay tomorrow if interactions repeat."
        },
        {
          id: 3,
          title: "Alliance on the Road",
          situation: "You travel together now. Rule: you help if she helps. If one stops—the other stops too. The first move costs something. But it might start a pattern.",
          question: "What do you do?",
          options: [
            { text: "Start by helping", correct: true, trustChange: 20, nextPuzzle: 4 },
            { text: "Hold back", correct: false, trustChange: -10, followUp: 1 }
          ],
          followUps: {
            1: {
              situation: "At dusk, Selena shares food—with someone else. Not with you. Not to harm you—just because you never started.",
              question: "What do you do?",
              options: [
                { text: "Accept it", correct: false, trustChange: -5, nextPuzzle: 4 },
                { text: "Turn away", correct: true, trustChange: 0, nextPuzzle: 4 }
              ]
            }
          },
          explanation: "The rule 'eye for an eye' protects you from long-term loss. But failing to start closes the game before it begins. No risk, no gain.",
          scientificContext: "An **uncertain time horizon** allows strategies like **Tit for Tat** to thrive. 'Start with cooperation, then mirror your partner's last move.' This simple rule dominated Axelrod's game-theory tournaments. It rewards reciprocity and punishes exploitation, stabilizing cooperation in repeated encounters."
        },
        {
          id: 4,
          title: "Hesitation",
          situation: "One day, Selena doesn't share her food. She claims it was a mistake. You can't be sure. Do you forgive once, or retaliate?",
          question: "What do you do?",
          options: [
            { text: "Punish by refusing help", correct: false, trustChange: -15, followUp: 1 },
            { text: "Forgive and continue", correct: true, trustChange: 10, nextPuzzle: 5 }
          ],
          followUps: {
            1: {
              situation: "Next morning, Selena returns—with bread. 'It was a mistake,' she says. Now it's your move.",
              question: "What do you do?",
              options: [
                { text: "Accept", correct: true, trustChange: 15, nextPuzzle: 5 },
                { text: "Reject", correct: false, trustChange: -10, nextPuzzle: 5 }
              ]
            }
          },
          explanation: "Sometimes a mistake is just a mistake. Harsh retaliation kills working systems. A little forgiveness builds resilience.",
          scientificContext: "In real interactions, **errors and misunderstandings** occur. Rigid strategies like 'Always retaliate' collapse under noise. Flexible ones—**Generous Tit for Tat** or **Win-Stay, Lose-Shift**—sustain cooperation. Game theory calls this the **trembling-hand equilibrium**: forgiveness increases long-term stability."
        },
        {
          id: 5,
          title: "City of Strangers",
          situation: "A vast city. Endless faces. No one knows you. Selena disappears into the crowd. Helping here—does it still make sense?",
          question: "What do you do?",
          options: [
            { text: "Help", correct: false, trustChange: -5, followUp: 1 },
            { text: "Mind your own survival", correct: true, trustChange: 5, nextPuzzle: 6 }
          ],
          followUps: {
            1: {
              situation: "Someone nearby needs help. A stranger. You'll never see them again. This is a one-off.",
              question: "What do you do?",
              options: [
                { text: "Help", correct: false, trustChange: -10, nextPuzzle: 6 },
                { text: "Walk away", correct: true, trustChange: 0, nextPuzzle: 6 }
              ]
            }
          },
          explanation: "Without memory or recognition, help doesn't return. In a crowd, selfishness wins. Not cynicism—just math.",
          scientificContext: "**Anonymity** erodes cooperation. According to **network and assortativity models** (Nowak & May), cooperation thrives only when partners can find and remember each other. In random, one-time interactions, defection dominates. Without repeated contact, trust cannot pay."
        },
        {
          id: 6,
          title: "Return to People",
          situation: "In a small village, you meet Selena again. Here, people know each other. Your choices will be remembered.",
          question: "What do you do?",
          options: [
            { text: "Help", correct: true, trustChange: 15, nextPuzzle: 7 },
            { text: "Refuse", correct: false, trustChange: -15, followUp: 1 }
          ],
          followUps: {
            1: {
              situation: "Someone whispers your name. No one asks—you're already known. Your actions echo.",
              question: "What do you do?",
              options: [
                { text: "Respond", correct: true, trustChange: 10, nextPuzzle: 7 },
                { text: "Stay silent", correct: false, trustChange: -5, nextPuzzle: 7 }
              ]
            }
          },
          explanation: "Memory is currency. In small communities, every act leaves a mark. Help returns—refusal too.",
          scientificContext: "Small, stable groups create **embedded trust**—actions are woven into personal relationships. Sociologist **Mark Granovetter** called this *embeddedness*. Reputation becomes social capital: a resource that makes cooperation rational. Helping isn't morality—it's investment."
        },
        {
          id: 7,
          title: "Village of Whispers",
          situation: "A gossiping village. Some can't repay, but everyone watches and talks. Your actions will circulate.",
          question: "What do you do?",
          options: [
            { text: "Help anyway", correct: true, trustChange: 20, nextPuzzle: 8 },
            { text: "Refuse", correct: false, trustChange: -20, followUp: 1 }
          ],
          followUps: {
            1: {
              situation: "Next day, someone helps you—a stranger. You don't know why. But perhaps others do.",
              question: "What do you do?",
              options: [
                { text: "Accept", correct: true, trustChange: 15, nextPuzzle: 8 },
                { text: "Decline", correct: false, trustChange: -10, nextPuzzle: 8 }
              ]
            }
          },
          explanation: "Reputation spreads slower than money, but wider. Trust travels through talk.",
          scientificContext: "This is **indirect reciprocity**—you're helped not by the one you aided, but by those who heard about it. The **image-scoring mechanism** (Nowak & Sigmund) drives this effect. Information flow replaces direct repetition. Reputation becomes the new shadow of the future."
        },
        {
          id: 8,
          title: "The Contract",
          situation: "Selena offers a deal. Help her today—she'll repay later. The elders will enforce it.",
          question: "What do you do?",
          options: [
            { text: "Agree", correct: true, trustChange: 25, nextPuzzle: 9 },
            { text: "Refuse", correct: false, trustChange: -25, followUp: 1 }
          ],
          followUps: {
            1: {
              situation: "A contract. A seal. Rules, signatures, punishment for betrayal. Trust—now outsourced to a system.",
              question: "What do you do?",
              options: [
                { text: "Sign", correct: true, trustChange: 20, nextPuzzle: 9 },
                { text: "Walk away", correct: false, trustChange: -15, nextPuzzle: 9 }
              ]
            }
          },
          explanation: "When enforcement exists, risk decreases. Systems make cooperation safe. Contracts are trust with paperwork.",
          scientificContext: "Urban life replaces personal trust with **institutional trust**. Simmel and Wirth showed how cities foster rational, impersonal interactions. Contracts and laws create an artificial 'shadow of the future' between strangers. Trust becomes externalized—regulated by rules, not memory."
        },
        {
          id: 9,
          title: "The Token",
          situation: "A new system: tokens. Help today—receive a token. Redeem it elsewhere, with anyone.",
          question: "What do you do?",
          options: [
            { text: "Join the system", correct: true, trustChange: 30, nextPuzzle: 'final' },
            { text: "Stick to personal ties", correct: false, trustChange: -30, nextPuzzle: 'final' }
          ],
          followUps: {
            1: {
              situation: "You hold a token. Not from Selena. But now you need her help. She looks at it: 'It's not from you—but a token is a token.'",
              question: "What do you do?",
              options: [
                { text: "Exchange it", correct: true, trustChange: 25, nextPuzzle: 'final' },
                { text: "Reject it", correct: false, trustChange: -20, nextPuzzle: 'final' }
              ]
            }
          },
          explanation: "The token isn't a feeling—it's a system. It scales cooperation beyond relationships.",
          scientificContext: "Money is **trust made transferable**—a tokenized record of debt. According to **biological market theory**, tokens let cooperation persist among strangers. Anthropologist **David Graeber** argued that money emerged not from barter, but from recorded obligation. Tokens turn trust into a universal medium of exchange."
        }
      ],
      finalNarrative: {
        story: "Your journey ends. Many times you could have helped—or not. Maybe you gained. Maybe you lost. But every decision had logic. You acted by the only compass that works here—your own interest.",
        science: "This game answers a question that puzzled biologists for decades: Where did altruism toward strangers come from? It's built on game theory—the Prisoner's Dilemma and the Tit for Tat strategy—showing that trust pays only when memory and repetition exist. It also explains why cities atomize societies and why money emerged as a token of trust, allowing cooperation among strangers. Trust is less about morality—and more about system design."
      },
      characterDialogue: {
        general: [
          "✨ What will you choose, traveler?",
          "The path ahead is yours to decide, my friend.",
          "Every choice shapes your destiny in this world of trust and betrayal.",
          "Think carefully, for consequences follow every decision.",
          "The wise consider all angles before acting."
        ],
        firstMeeting: [
          "✨ A stranger in need... what does your instinct tell you?",
          "No one will know what you choose here, my friend.",
          "This moment will define your journey ahead.",
          "Trust is a currency in this world - spend it wisely."
        ],
        unexpectedMeeting: [
          "Fate brings you together again...",
          "Second chances are rare in these lands.",
          "Will you invest in this connection?",
          "The past shapes the future - will you learn from it?"
        ],
        roadAlliance: [
          "Partnership requires the first step.",
          "Who will take the risk of trusting first?",
          "Cooperation begins with someone making the first move.",
          "The first move costs everything - but might gain more."
        ],
        hesitation: [
          "Mistakes happen... forgiveness is a choice.",
          "Will you let one error end everything?",
          "Second chances test true wisdom.",
          "The past need not define the future."
        ],
        cityOfStrangers: [
          "In crowds, faces blur together...",
          "Anonymity changes the rules of the game.",
          "No one remembers the nameless here.",
          "In cities, selfishness often wins over cooperation."
        ],
        returnToPeople: [
          "Small places have long memories.",
          "Your reputation precedes you here.",
          "In villages, every choice is remembered.",
          "Community changes everything - your actions matter."
        ],
        villageThatTalks: [
          "Word spreads faster than fire here.",
          "Your actions echo through the village.",
          "Reputation is your greatest asset in small communities.",
          "Gossip is the currency of small places."
        ],
        contract: [
          "The seal of the elders guarantees truth.",
          "Contracts bind more than words ever could.",
          "Enforcement changes the game completely.",
          "With guarantees, risk becomes reward."
        ],
        trustToken: [
          "A new system emerges...",
          "Tokens transcend individual memory.",
          "Technology amplifies trust beyond personal relationships.",
          "The future of cooperation begins now."
        ],
        correct: [
          "✨ Wise choice, traveler!",
          "Your instinct serves you well!",
          "That was the profitable path, my friend!",
          "Self-interest guided you true - that's how survival works."
        ],
        incorrect: [
          "✨ A costly lesson learned, I see.",
          "The path of generosity is treacherous, traveler.",
          "Your kindness may cost you dearly, my friend.",
          "Not all help is wise help - sometimes it's just costly."
        ],
        followUp: [
          "✨ A second chance presents itself...",
          "Will you learn from your mistake, traveler?",
          "Redemption is still possible, my friend!",
          "The wise adapt their strategy when they learn."
        ]
      }
    };
  }

  start() {
    this.showIntroSlide(0);
  }

  showIntroSlide(slideIndex) {
    console.log('Showing intro slide:', slideIndex);
    const slides = document.querySelectorAll('.intro-slide');
    if (slides.length === 0) {
      console.log('No intro slides found!');
      return;
    }
    
    slides.forEach(slide => {
      slide.classList.remove('active');
    });
    
    if (slides[slideIndex]) {
      slides[slideIndex].classList.add('active');
      slides[slideIndex].style.display = 'flex';
      // Add smooth animation
      setTimeout(() => {
        slides[slideIndex].style.transform = 'translateY(0)';
        slides[slideIndex].style.opacity = '1';
      }, 50);
    }
  }

  nextSlide() {
    this.currentSlide++;
    if (this.currentSlide < 2) {
      this.showIntroSlide(this.currentSlide);
    } else {
      this.startGame();
    }
  }

  startGame() {
    console.log('Starting game...');
    // Smooth transition from intro to game
    const slides = document.querySelectorAll('.intro-slide');
    slides.forEach(slide => {
      slide.classList.add('fade-out');
    });
    
    setTimeout(() => {
      slides.forEach(slide => {
        slide.classList.remove('active');
        slide.style.display = 'none';
      });
      
      const gameContent = document.getElementById('game-content');
      if (gameContent) {
        gameContent.classList.add('active');
        gameContent.style.display = 'block';
        console.log('Game content activated');
      } else {
        console.error('Game content element not found!');
      }
      
      this.gameState = 'playing';
      this.updatePointsDisplay();
      this.loadPuzzle(this.currentPuzzle);
    }, 500);
  }

  loadPuzzle(puzzleId) {
    const puzzle = this.getCurrentPuzzleData();
    if (!puzzle) {
      this.showFinalScreen();
      return;
    }

    // Hide explanation panel when loading new puzzle
    const explanationPanel = document.getElementById('explanation-panel');
    if (explanationPanel) {
      explanationPanel.classList.remove('active');
    }
    
    // Don't hide scientific context when loading new puzzle - keep it visible
    
    // Reset follow-up flags
    this.isInFollowUp = false;
    this.originalPuzzle = null;
    
    const currentPuzzleElement = document.getElementById('current-puzzle');
    if (currentPuzzleElement) {
      currentPuzzleElement.textContent = this.currentPuzzle;
    }
    
    this.updateTrustMeter();
    this.updateBackButton();

    // Smooth fade out animation
    const puzzleText = document.getElementById('puzzle-text');
    const optionsContainer = document.getElementById('decision-options');
    
    if (!puzzleText || !optionsContainer) {
      console.error('Required elements not found');
      return;
    }
    
    // Fade out current content
    puzzleText.classList.add('fade-out');
    optionsContainer.classList.add('fade-out');
    
    setTimeout(() => {
      // Update content with bold text formatting
      puzzleText.innerHTML = `
        <div class="situation">${this.formatBoldText(puzzle.situation)}</div>
        <div class="question">${this.formatBoldText(puzzle.question)}</div>
      `;
      
      optionsContainer.innerHTML = '';
      
      puzzle.options.forEach((option, index) => {
        const button = document.createElement('button');
        button.className = 'decision-btn';
        button.textContent = `${String.fromCharCode(65 + index)}. ${option.text}`;
        button.onclick = () => this.makeDecision(option, puzzle, button);
        
        // Reset any existing classes that might cause visual issues
        button.classList.remove('selected', 'correct', 'incorrect');
        
        // Reset any inline styles that might cause visual issues
        button.style.borderColor = '';
        button.style.backgroundColor = '';
        button.style.boxShadow = '';
        
        optionsContainer.appendChild(button);
      });
      
      // Remove fade-out classes and add fade-in
      puzzleText.classList.remove('fade-out');
      optionsContainer.classList.remove('fade-out');
      puzzleText.classList.add('fade-in');
      optionsContainer.classList.add('fade-in');
      
      // Ensure buttons are visible after animation and reset any visual states
      setTimeout(() => {
        document.querySelectorAll('.decision-btn').forEach(btn => {
          btn.classList.add('fade-in');
          // Reset any visual states that might cause issues
          btn.classList.remove('selected', 'correct', 'incorrect');
          btn.style.borderColor = '';
          btn.style.backgroundColor = '';
          btn.style.boxShadow = '';
        });
      }, 100);
      
      // Update character dialogue based on puzzle
      const dialogueType = this.getDialogueType(puzzle.title);
      this.updateCharacterDialogue(dialogueType);
    }, 300);
  }

  makeDecision(option, puzzle, buttonElement) {
    console.log('Decision made:', option, puzzle.id);
    
    // Hide scientific context when making a decision (answer is clicked)
    this.hideScientificContext();
    
    // Disable all buttons to prevent multiple clicks
    const buttons = document.querySelectorAll('.decision-btn');
    buttons.forEach(btn => {
      btn.disabled = true;
      btn.style.pointerEvents = 'none';
    });
    
    // Highlight selected option with smooth animation
    document.querySelectorAll('.decision-btn').forEach(btn => {
      btn.classList.remove('selected', 'correct', 'incorrect');
    });
    
    // Add appropriate class with animation
    if (option.correct) {
      buttonElement.classList.add('correct');
    } else {
      buttonElement.classList.add('incorrect');
    }
    
    buttonElement.classList.add('selected');

    // Update trust level with smooth animation
    this.trustLevel = Math.max(0, Math.min(100, this.trustLevel + option.trustChange));
    this.updateTrustMeter();

    // Update points with animation
    const oldPoints = this.points;
    if (option.correct) {
      this.points += 10;
      
      // Cool animations for correct answers!
      this.showFloatingPoints(10, buttonElement);
      this.createParticleExplosion(buttonElement);
      this.animatePointsCounter(this.points);
      this.animatePointsDisplay();
      this.animateTrustMeter();
    } else {
      this.points -= 5;
    }
    this.updatePointsDisplay();

    // Store choice
    this.playerChoices.push({
      puzzle: puzzle.id,
      choice: option.text,
      correct: option.correct
    });

    // Save state after decision is made but before transitioning
    this.saveGameState();

    // Show character reaction with delay
    setTimeout(() => {
      if (option.correct) {
        this.updateCharacterDialogue('correct');
      } else {
        this.updateCharacterDialogue('incorrect');
      }
    }, 200);

    // Show scientific context for correct answers
    if (option.correct && puzzle.scientificContext) {
      this.showScientificContext(puzzle.scientificContext, () => {
        // Progression callback - what happens after scientific context
        if (option.nextPuzzle === 'final') {
          this.showFinalScreen();
        } else {
          this.currentPuzzle = option.nextPuzzle;
          this.loadPuzzle(this.currentPuzzle);
        }
      });
    }

    // Smooth game progression with delay
    setTimeout(() => {
      if (option.correct) {
        // Correct answer - only proceed if no scientific context
        if (!puzzle.scientificContext) {
          console.log('Correct answer, going to next puzzle:', option.nextPuzzle);
          if (option.nextPuzzle === 'final') {
            this.showFinalScreen();
          } else {
            this.currentPuzzle = option.nextPuzzle;
            this.loadPuzzle(this.currentPuzzle);
          }
        }
        // If scientific context exists, progression will happen when user clicks continue
      } else if (option.followUp) {
        // Wrong answer - show follow-up
        console.log('Wrong answer, showing follow-up:', option.followUp);
        this.showFollowUp(puzzle.followUps[option.followUp], puzzle);
      } else if (option.nextPuzzle) {
        // Wrong answer but has nextPuzzle - go to next puzzle
        console.log('Wrong answer but continuing to next puzzle:', option.nextPuzzle);
        if (option.nextPuzzle === 'final') {
          this.showFinalScreen();
        } else {
          this.currentPuzzle = option.nextPuzzle;
          this.loadPuzzle(this.currentPuzzle);
        }
      } else if (option.gameOver) {
        // Game over
        console.log('Game over triggered');
        this.gameOver();
      } else {
        // Fallback - if no nextPuzzle, followUp, or gameOver, go to next puzzle
        console.log('Fallback: going to next puzzle');
        this.currentPuzzle++;
        this.loadPuzzle(this.currentPuzzle);
      }
    }, 800);
  }

  showFollowUp(followUp, originalPuzzle) {
    // Set follow-up flags
    this.isInFollowUp = true;
    this.originalPuzzle = originalPuzzle;
    
    // Don't hide scientific context when showing follow-up - keep it visible
    
    const puzzleText = document.getElementById('puzzle-text');
    const optionsContainer = document.getElementById('decision-options');
    
    if (!puzzleText || !optionsContainer) {
      console.error('Required elements not found for follow-up');
      return;
    }
    
    // Smooth fade out animation
    puzzleText.classList.add('fade-out');
    optionsContainer.classList.add('fade-out');
    
    setTimeout(() => {
      // Update content with follow-up header and bold text formatting
      const followUpHeader = '⚠️ Second Chance';
      puzzleText.innerHTML = `
        <div class="follow-up-header">${followUpHeader}</div>
        <div class="situation">${this.formatBoldText(followUp.situation)}</div>
        <div class="question">${this.formatBoldText(followUp.question)}</div>
      `;

      optionsContainer.innerHTML = '';
      
      followUp.options.forEach((option, index) => {
        const button = document.createElement('button');
        button.className = 'decision-btn follow-up-btn';
        button.textContent = `${String.fromCharCode(65 + index)}. ${option.text}`;
        button.onclick = () => this.makeFollowUpDecision(option, followUp, originalPuzzle, button);
        
        // Reset any existing classes that might cause visual issues
        button.classList.remove('selected', 'correct', 'incorrect');
        
        // Reset any inline styles that might cause visual issues
        button.style.borderColor = '';
        button.style.backgroundColor = '';
        button.style.boxShadow = '';
        
        optionsContainer.appendChild(button);
      });
      
      // Remove fade-out classes and add fade-in
      puzzleText.classList.remove('fade-out');
      optionsContainer.classList.remove('fade-out');
      puzzleText.classList.add('fade-in');
      optionsContainer.classList.add('fade-in');
      
      // Ensure buttons are visible after animation and reset any visual states
      setTimeout(() => {
        document.querySelectorAll('.decision-btn').forEach(btn => {
          btn.classList.add('fade-in');
          // Reset any visual states that might cause issues
          btn.classList.remove('selected', 'correct', 'incorrect');
          btn.style.borderColor = '';
          btn.style.backgroundColor = '';
          btn.style.boxShadow = '';
        });
      }, 100);
      
      // Update character dialogue for follow-up
      this.updateCharacterDialogue('followUp', true);
    }, 300);
  }

  makeFollowUpDecision(option, followUp, originalPuzzle, buttonElement) {
    console.log('Follow-up decision made:', option, 'for puzzle:', originalPuzzle.id);
    
    // Hide scientific context when making a decision (answer is clicked)
    this.hideScientificContext();
    
    // Disable all buttons to prevent multiple clicks
    document.querySelectorAll('.decision-btn').forEach(btn => {
      btn.disabled = true;
      btn.style.pointerEvents = 'none';
    });
    
    // Highlight selected option with smooth animation
    document.querySelectorAll('.decision-btn').forEach(btn => {
      btn.classList.remove('selected', 'correct', 'incorrect');
    });
    
    // Add appropriate class with animation
    if (option.correct) {
      buttonElement.classList.add('correct');
    } else {
      buttonElement.classList.add('incorrect');
    }
    
    buttonElement.classList.add('selected');

    // Update trust level with smooth animation
    this.trustLevel = Math.max(0, Math.min(100, this.trustLevel + option.trustChange));
    this.updateTrustMeter();

    // Update points with animation
    const oldPoints = this.points;
    if (option.correct) {
      this.points += 10;
      
      // Cool animations for correct follow-up answers!
      this.showFloatingPoints(10, buttonElement);
      this.createParticleExplosion(buttonElement);
      this.animatePointsCounter(this.points);
      this.animatePointsDisplay();
      this.animateTrustMeter();
    } else {
      this.points -= 5;
    }
    this.updatePointsDisplay();

    // Save state after decision is made but before transitioning
    this.saveGameState();

    // Show character reaction with delay
    setTimeout(() => {
      if (option.correct) {
        this.updateCharacterDialogue('correct');
      } else {
        this.updateCharacterDialogue('incorrect');
      }
    }, 200);

    // Show scientific context for correct follow-up answers
    if (option.correct && this.originalPuzzle && this.originalPuzzle.scientificContext) {
      this.showScientificContext(this.originalPuzzle.scientificContext, () => {
        // Progression callback for follow-up
        if (option.nextPuzzle === 'final') {
          this.showFinalScreen();
        } else {
          this.currentPuzzle = option.nextPuzzle;
          this.loadPuzzle(this.currentPuzzle);
        }
      });
    }

    // Smooth game progression with delay
    setTimeout(() => {
      if (option.correct) {
        // Correct follow-up answer - only proceed if no scientific context
        if (!this.originalPuzzle || !this.originalPuzzle.scientificContext) {
          console.log('Correct follow-up answer, going to next puzzle:', option.nextPuzzle);
          if (option.nextPuzzle === 'final') {
            this.showFinalScreen();
          } else {
            this.currentPuzzle = option.nextPuzzle;
            this.loadPuzzle(this.currentPuzzle);
          }
        }
        // If scientific context exists, progression will happen when user clicks continue
      } else {
        // Wrong follow-up answer - game over and restart
        console.log('Wrong follow-up answer, game over and restart');
        this.gameOverAndRestart();
      }
    }, 800);
  }

  showExplanation(puzzle) {
    document.getElementById('explanation-panel').classList.add('active');
    document.getElementById('explanation-text').textContent = puzzle.explanation;
  }

  nextPuzzle() {
    this.currentPuzzle++;
    this.loadPuzzle(this.currentPuzzle);
  }

  updateTrustMeter() {
    const trustFill = document.getElementById('trust-fill');
    if (trustFill) {
      trustFill.style.width = `${this.trustLevel}%`;
    }
  }

  updatePointsDisplay() {
    const pointsDisplay = document.getElementById('points-display');
    if (pointsDisplay) {
      pointsDisplay.textContent = this.points;
      
      // Add animation for points update
      pointsDisplay.classList.add('updated');
      setTimeout(() => {
        pointsDisplay.classList.remove('updated');
      }, 600);
    }
  }

  saveGameState() {
    // Don't save state if we're navigating back
    if (this.isNavigatingBack) {
      return;
    }
    
    this.gameHistory.push({
      puzzle: this.currentPuzzle,
      trustLevel: this.trustLevel,
      points: this.points,
      choices: [...this.playerChoices],
      isInFollowUp: this.isInFollowUp,
      originalPuzzleId: this.originalPuzzle ? this.originalPuzzle.id : null
    });
  }

  goBack() {
    if (this.gameHistory.length > 0) {
      this.isNavigatingBack = true; // Set flag to prevent saving state
      
      const previousState = this.gameHistory.pop();
      this.currentPuzzle = previousState.puzzle;
      this.trustLevel = previousState.trustLevel;
      this.points = previousState.points;
      this.playerChoices = previousState.choices;
      this.isInFollowUp = previousState.isInFollowUp;
      this.originalPuzzle = previousState.originalPuzzleId ? this.gameData.puzzles.find(p => p.id === previousState.originalPuzzleId) : null;
      
      this.updateTrustMeter();
      this.updatePointsDisplay();
      this.loadPuzzle(this.currentPuzzle);
      this.updateBackButton();
      
      // Reset flag immediately
      this.isNavigatingBack = false;
      
      console.log('Went back to puzzle:', this.currentPuzzle, 'History length:', this.gameHistory.length);
    }
  }

  updateBackButton() {
    const backBtn = document.getElementById('back-btn');
    if (backBtn) {
      if (this.gameHistory.length > 0) {
        backBtn.style.display = 'flex';
      } else {
        backBtn.style.display = 'none';
      }
    }
  }

  getCurrentPuzzleData() {
    return this.gameData.puzzles.find(p => p.id === this.currentPuzzle);
  }

  // Convert markdown-style bold text (**text**) to HTML bold
  formatBoldText(text) {
    return text.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
  }

  updateCharacterDialogue(dialogueType, isFollowUp = false) {
    const dialogueText = document.getElementById('dialogue-text');
    if (!dialogueText) return;
    
    let dialogueOptions;
    if (isFollowUp) {
      dialogueOptions = this.gameData.characterDialogue.followUp;
    } else {
      dialogueOptions = this.gameData.characterDialogue[dialogueType] || this.gameData.characterDialogue.general;
    }
    
    if (dialogueOptions && dialogueOptions.length > 0) {
      const randomDialogue = dialogueOptions[Math.floor(Math.random() * dialogueOptions.length)];
      dialogueText.textContent = randomDialogue;
    }
  }

  showScientificContext(context, progressionCallback = null) {
    const scientificPanel = document.getElementById('scientific-panel');
    const scientificText = document.getElementById('scientific-text');
    
    if (!scientificPanel || !scientificText) return;
    
    // Store what should happen after scientific context is closed
    this.pendingProgression = progressionCallback;
    
    // Update content with bold text formatting
    scientificText.innerHTML = this.formatBoldText(context);
    
    // Show panel with animation
    scientificPanel.classList.add('active');
    scientificPanel.classList.add('slide-in');
    
    // Don't auto-hide - user must click continue button
  }

  hideScientificContext() {
    const scientificPanel = document.getElementById('scientific-panel');
    if (scientificPanel) {
      scientificPanel.classList.remove('active');
      scientificPanel.classList.remove('slide-in');
    }
    
    // Execute pending progression if it exists
    if (this.pendingProgression) {
      this.pendingProgression();
      this.pendingProgression = null;
    }
  }

  // Cool Points Animation Functions
  showFloatingPoints(points, element) {
    const floatingPoints = document.createElement('div');
    floatingPoints.className = 'floating-points';
    floatingPoints.textContent = `+${points}`;
    
    // Position relative to the element
    const rect = element.getBoundingClientRect();
    floatingPoints.style.left = (rect.left + rect.width / 2) + 'px';
    floatingPoints.style.top = (rect.top + rect.height / 2) + 'px';
    
    document.body.appendChild(floatingPoints);
    
    // Remove after animation
    setTimeout(() => {
      if (floatingPoints.parentNode) {
        floatingPoints.parentNode.removeChild(floatingPoints);
      }
    }, 1500);
  }

  createParticleExplosion(element) {
    const rect = element.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    // Create multiple particles
    for (let i = 0; i < 8; i++) {
      const particle = document.createElement('div');
      particle.className = 'particle';
      
      // Random position around the element
      const angle = (i / 8) * Math.PI * 2;
      const distance = 30 + Math.random() * 20;
      const x = centerX + Math.cos(angle) * distance;
      const y = centerY + Math.sin(angle) * distance;
      
      particle.style.left = x + 'px';
      particle.style.top = y + 'px';
      
      document.body.appendChild(particle);
      
      // Remove after animation
      setTimeout(() => {
        if (particle.parentNode) {
          particle.parentNode.removeChild(particle);
        }
      }, 1000);
    }
  }

  animatePointsCounter(newPoints) {
    const pointsDisplay = document.getElementById('points-display');
    if (!pointsDisplay) return;
    
    // Add animation class
    pointsDisplay.classList.add('points-counter-animate');
    
    // Animate the counter
    this.animateCounter(pointsDisplay, this.points, newPoints, 500);
    
    // Remove animation class after animation
    setTimeout(() => {
      pointsDisplay.classList.remove('points-counter-animate');
    }, 500);
  }

  animateCounter(element, start, end, duration) {
    const startTime = performance.now();
    
    const updateCounter = (currentTime) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      // Easing function for smooth animation
      const easeOut = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(start + (end - start) * easeOut);
      
      element.textContent = current;
      
      if (progress < 1) {
        requestAnimationFrame(updateCounter);
      }
    };
    
    requestAnimationFrame(updateCounter);
  }

  animatePointsDisplay() {
    const pointsDisplay = document.getElementById('points-display');
    if (!pointsDisplay) return;
    
    // Add pulse and glow effects
    pointsDisplay.classList.add('points-pulse');
    pointsDisplay.classList.add('points-glow');
    
    // Remove classes after animation
    setTimeout(() => {
      pointsDisplay.classList.remove('points-pulse');
    }, 600);
    
    setTimeout(() => {
      pointsDisplay.classList.remove('points-glow');
    }, 1000);
  }

  animateTrustMeter() {
    const trustMeter = document.querySelector('.trust-meter');
    const trustFill = document.querySelector('.trust-fill');
    
    if (trustMeter) {
      trustMeter.classList.add('trust-meter-animate');
      setTimeout(() => {
        trustMeter.classList.remove('trust-meter-animate');
      }, 800);
    }
    
    if (trustFill) {
      trustFill.classList.add('trust-fill-animate');
      setTimeout(() => {
        trustFill.classList.remove('trust-fill-animate');
      }, 1200);
    }
  }

  getDialogueType(puzzleTitle) {
    const titleMap = {
      'The First Encounter': 'firstMeeting',
      'The Second Meeting': 'unexpectedMeeting',
      'Alliance on the Road': 'roadAlliance',
      'Hesitation': 'hesitation',
      'City of Strangers': 'cityOfStrangers',
      'Return to People': 'returnToPeople',
      'Village of Whispers': 'villageThatTalks',
      'The Contract': 'contract',
      'The Token': 'trustToken'
    };
    return titleMap[puzzleTitle] || 'general';
  }

  gameOver() {
    // Smooth transition to game over
    const gameContent = document.getElementById('game-content');
    if (gameContent) {
      gameContent.classList.add('fade-out');
    }
    
    setTimeout(() => {
      if (gameContent) {
        gameContent.classList.remove('active');
      }
      
      const gameOver = document.getElementById('game-over');
      if (gameOver) {
        gameOver.classList.add('active');
        gameOver.classList.add('fade-in');
      }
      
      const gameOverText = document.getElementById('game-over-text');
      if (gameOverText) {
        gameOverText.innerHTML = this.formatBoldText("Your choices led to a path where cooperation became impossible. In this world, trust is a currency that must be earned and maintained.");
      }
    }, 500);
  }

  gameOverAndRestart() {
    // Reset game state immediately
    this.currentPuzzle = 1;
    this.trustLevel = 50;
    this.points = 0;
    this.gameState = 'gameOver';
    this.currentSlide = 0;
    this.playerChoices = [];
    this.gameHistory = [];
    this.isNavigatingBack = false;
    this.isInFollowUp = false;
    this.originalPuzzle = null;
    this.pendingProgression = null;
    
    // Hide scientific context
    this.hideScientificContext();
    
    // Smooth transition to game over
    const gameContent = document.getElementById('game-content');
    if (gameContent) {
      gameContent.classList.add('fade-out');
    }
    
    setTimeout(() => {
      if (gameContent) {
        gameContent.classList.remove('active');
        gameContent.style.display = 'none';
      }
      
      const gameOver = document.getElementById('game-over');
      if (gameOver) {
        gameOver.classList.add('active');
        gameOver.classList.add('fade-in');
        gameOver.style.display = 'flex';
      }
      
      const gameOverText = document.getElementById('game-over-text');
      if (gameOverText) {
        gameOverText.innerHTML = this.formatBoldText("You failed the second chance. Your choices led to a path where cooperation became impossible. In this world, trust is a currency that must be earned and maintained. You must start over.");
      }
    }, 500);
  }

  showFinalScreen() {
    // Smooth transition to final screen
    const gameContent = document.getElementById('game-content');
    if (gameContent) {
      gameContent.classList.add('fade-out');
    }
    
    setTimeout(() => {
      if (gameContent) {
        gameContent.classList.remove('active');
      }
      
      const finalScreen = document.getElementById('final-screen');
      if (finalScreen) {
        finalScreen.classList.add('active');
        finalScreen.classList.add('fade-in');
      }
      
      const finalText = document.getElementById('final-text');
      if (finalText) {
        finalText.innerHTML = `<p>${this.formatBoldText(this.gameData.finalNarrative.story)}</p>`;
      }
      
      const scientificSummary = document.getElementById('scientific-summary');
      if (scientificSummary) {
        scientificSummary.innerHTML = `
          <h3>Scientific Summary</h3>
          <p>${this.formatBoldText(this.gameData.finalNarrative.science)}</p>
        `;
      }
    }, 500);
  }

  restartGame() {
    console.log('Restarting game...');
    
    // Complete game state reset
    this.currentPuzzle = 1;
    this.trustLevel = 50;
    this.points = 0;
    this.gameState = 'intro';
    this.currentSlide = 0;
    this.playerChoices = [];
    this.gameHistory = [];
    this.isNavigatingBack = false;
    this.isInFollowUp = false;
    this.originalPuzzle = null;
    this.pendingProgression = null;
    
    // Hide all panels and screens
    this.hideScientificContext();
    
    const gameContent = document.getElementById('game-content');
    const gameOver = document.getElementById('game-over');
    const finalScreen = document.getElementById('final-screen');
    const explanationPanel = document.getElementById('explanation-panel');
    
    // Hide all screens immediately
    if (gameContent) {
      gameContent.classList.remove('active');
      gameContent.style.display = 'none';
    }
    if (gameOver) {
      gameOver.classList.remove('active');
      gameOver.style.display = 'none';
    }
    if (finalScreen) {
      finalScreen.classList.remove('active');
      finalScreen.style.display = 'none';
    }
    if (explanationPanel) {
      explanationPanel.classList.remove('active');
    }
    
    // Clear all puzzle content
    const puzzleText = document.getElementById('puzzle-text');
    const optionsContainer = document.getElementById('decision-options');
    if (puzzleText) {
      puzzleText.innerHTML = '';
    }
    if (optionsContainer) {
      optionsContainer.innerHTML = '';
    }
    
    // Reset all intro slides
    const slides = document.querySelectorAll('.intro-slide');
    slides.forEach((slide, index) => {
      slide.classList.remove('active', 'fade-out', 'fade-in');
      slide.style.display = index === 0 ? 'flex' : 'none';
      slide.style.opacity = index === 0 ? '1' : '0';
    });
    
    // Update UI elements
    this.updateTrustMeter();
    this.updatePointsDisplay();
    this.updateBackButton();
    
    // Show first intro slide
    this.showIntroSlide(0);
  }
}

// Initialize game
const game = new MeasureOfAManGame();

// Global functions
function nextSlide() {
  game.nextSlide();
}

function startGame() {
  game.startGame();
}

function nextPuzzle() {
  game.nextPuzzle();
}

function goBack() {
  game.goBack();
}

function restartGame() {
  game.restartGame();
}

function closeScientificPanel() {
  game.hideScientificContext();
}

function continueFromScientific() {
  game.hideScientificContext();
  // The progression will be handled by the pendingProgression callback
}

// Start the game
game.start();