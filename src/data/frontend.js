import hunchThumb from "../assets/hunch-thumb.webp"
import hunchFull from "../assets/hunch-full.webp"
import hunchLogo from "../assets/hunch-logo.svg"

const frontend = [
    {
        id: 'p2',
        featured: true,
        title: 'Hunch (React Word Guesser)',
        logo: hunchLogo,
        description: 'A five-letter word-guessing game built with React and Tailwind CSS. Play the classic six-guess mode or race the clock with unlimited guesses. The layout fits any screen, from phone to desktop.',
        thumb: { src: hunchThumb, width: 1200, height: 510, full: hunchFull, bg: '#e4eaf2' },
        image: hunchFull,
        glance: {
            team: 'Solo project',
            role: 'Game logic, interface design, responsive layout and deployment',
            outcome: 'Live on Vercel and playable on phones, tablets and desktops, with two game modes. Online multiplayer is planned next',
        },
        para1: 'Hunch is a five-letter word-guessing game that runs entirely in the browser. Each game picks a hidden word at random, and every guess is checked against a list of nearly 15,000 accepted words. Each tile then turns green for the right letter in the right spot, amber for a letter that is in the word but somewhere else, or grey for a letter that is not in the word. The on-screen keyboard keeps track of what you have learned, and you can type on it or on a physical keyboard.\n\nThere are two ways to play. Guess in 6 gives you six tries to find the word. Against the clock gives you unlimited guesses but starts a timer, and the board scrolls to keep your latest guess in view. Animations show the result of each guess: tiles flip one after another to reveal their colours, a row shakes when the word is not in the list, and the winning row bounces.\n\nThe game is built with React, Vite and Tailwind CSS and deployed on Vercel. Recent work added a new homepage, its own name and identity, and a layout that always fits the whole game on screen. Next on the roadmap is online multiplayer for the timed mode, so friends can race each other to the same word.',
        para2: '• Correct Handling of Repeated Letters:\nEach guess is scored in two passes. Exact matches are marked green first, then the remaining letters of the answer are counted, so a letter is only marked amber as many times as it is still unaccounted for. Guessing a word with two Es against an answer with one E colours just one of them.\n\n• A Layout That Always Fits the Screen:\nEach game fills exactly one screen height. The keyboard sits at the bottom, and the board takes the space that is left, using CSS container query units to find the largest size at which six rows of square tiles still fit. Letters scale with the tiles, and the keyboard keys stretch to the screen width. It was checked with Playwright on screens from a 320-pixel-wide phone to a 1920-pixel desktop, including a phone held sideways.\n\n• Shared Board and Keyboard Components:\nBoth game modes draw their board and keyboard with the same two React components, so a layout or styling change is made in one place. The on-screen keys are real buttons that do not take focus when clicked, so pressing Enter on a physical keyboard never presses the last key you clicked again.\n\n• Reliable Keyboard Input:\nThe physical-keyboard listener is registered again after every update, so it always works with the current state of the game. Once a game is won, extra key presses are ignored instead of triggering the win a second time.\n\n• A Fresh Word Every Game:\nThe hidden word is chosen when a game starts rather than when the page loads, so going back to the menu and starting again always gives a new word.\n\n• Animations Timed to the Game Logic:\nThe flip, shake and bounce effects are custom keyframes in the Tailwind config. Each tile in a row starts its flip a little after the one before, and its colour is applied halfway through the turn, so it appears to be revealed on the back of the tile. The win bounce waits until the last flip has finished.',
        tech: ['React', 'JavaScript', 'Tailwind CSS', 'Vite'],
        repo: 'https://github.com/ThomasParratt/WordGuesser',
        live: 'https://word-guesser-iota.vercel.app/'
    },
    {
        id: 'p1',
        clickable: false,
        title: 'Portfolio',
        description: 'Check out the code for this site.',
        tech: ['React', 'JavaScript', 'TypeScript', 'Tailwind CSS'],
        repo: 'https://github.com/ThomasParratt/portfolio'
    },
    {
        id: 'p3',
        clickable: false,
        title: 'Pong!',
        description: 'My version of the classic Pong game written in TypeScript. Can be played alone (vs Computer) or with a friend.',
        tech: ['React', 'TypeScript', 'Node'],
        repo: 'https://github.com/ThomasParratt/pong',
        liveInternal: '/pong'
    }
]

export default frontend