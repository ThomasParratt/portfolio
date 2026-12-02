import hunchThumb from "../assets/hunch-thumb.webp"
import hunchFull from "../assets/hunch-full.webp"

const frontend = [
    {
        id: 'p2',
        clickable: false,
        featured: true,
        title: 'Hunch (React Word Guesser)',
        description: 'A five-letter word-guessing game built with React and Tailwind CSS. Play the classic six-guess mode or race the clock with unlimited guesses. The layout fits any screen, from phone to desktop.',
        thumb: { src: hunchThumb, width: 1200, height: 510, full: hunchFull, bg: '#e4eaf2' },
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