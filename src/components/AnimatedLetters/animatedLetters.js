import './animatedLetters.scss'

// Splits the letters into words, each keeping its trailing space, so a line can only break between words.
const groupWords = (letters) => {
  const words = [[]]
  letters.forEach((char, i) => {
    words[words.length - 1].push({ char, i })
    if (char === ' ' && i < letters.length - 1) {
      words.push([])
    }
  })
  return words
}

const AnimatedLetters = ({ letterClass, strArray, idx }) => {
  return (
    <span>
      {groupWords(strArray).map((word, w) => (
        <span key={w} className="animated-word">
          {word.map(({ char, i }) => (
            <span key={char + i} className={`${letterClass} _${i + idx}`}>
              {char}
            </span>
          ))}
        </span>
      ))}
    </span>
  )
}

export default AnimatedLetters
