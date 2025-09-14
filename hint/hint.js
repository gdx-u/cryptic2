const inputBox = document.getElementById("input-box");
const hintBox = document.getElementById("hint-box");
const clueInput = document.getElementById("clueInput");
const submitBtn = document.getElementById("submitBtn");
const clueLabel = document.getElementById("clueLabel");
const hintText = document.getElementById("hintText");

// Example hint dictionary
const hints = {
    "1A": "This is quite a difficult clue! \"bad\" in this clue is a synonym not for something generally bad, but more specifically for, for example, food which has gone bad. Try and find synonyms from that.",
    "3A": "What constant is more famous than pi? How rad!",
    "10A": "This clue is quite simple, just keep working at it :)",
    "12A": "This is very difficult to hint without giving it away, but think about what \"in\" could mean.",
    "14A": "This is my favourite clue :)\nThink about what \"hidden in\" could mean.",
    "16A": "This is a hidden word clue. I'm realizing there's quite a few in this puzzle now I'm writing these hints.",
    "17A": "Google translate might help you for this one.",
    "19A": "This one is quite simple. Keep working at it :)",
    "20A": "I have honestly no idea what a backfaced coffee is, but try splitting backfaced into two parts. The word is both indicator and fodder.",
    "22A": "This clue is quite difficult, I'd recommend just finding it from the down clues, but if you're really determined, \"audibly\" is a homophone indicator. That means that you're looking for a word that is a browser, and sounds like a synonym of journey.",
    "23A": "This clue is quite difficult, I'd recommend getting down clues to help. This is a double definition which means that the solution can mean both \"counter\" and \"delay\". \"delay\" in this context means \"procrastinate\" more than anything else.",
    "26A": "This is another hidden word indicator.",
    "27A": "I don't blame you for this one, \"recycled\" as an indicator is a bit of a stretch. It's an anagram indicator.",
    "30A": "This one is quite difficult. Unlucky. I would strongly suggest focusing on the \"Lisa's mom\" definition. It's spelt that way for a reason.",
    "31A": "The word \"audibly\" here means that you're looking for a synonym of \"grows bored\" which is also something you find on wheels",
    


    "2D": "What could \"bizarrely softer\" mean?",
    "4D": "\"the world\" is the definition here, and it's not a great one to be fair.",
    "5D": "🐟",
    "6D": "This is a very difficult clue. This is a charades clue, meaning that there are no indicators here, just a bunch of definitions for parts of the word. What do you get when you do be + a + romeo?",
    "7D": "You will absolutely not in a million years think of the solution without figuring out the wordplay, but I don't wanna hint it :)",
    "8D": "This clue is one of many reminders in cryptic crosswords that it pays to know the NATO phonetic alphabet.",
    "9D": "What is the most common greeting ever?",
    "11D": "Let's re-emphasize the clue: [Isolated] [heart of infant] [Romeo]",
    "12D": "I liked writing this clue. It sounds funny. Work on it, I deserve it.",
    "13D": "What could \"dirty\" mean in a cryptic clue?",
    "15D": "What could \"initially\" mean here?",
    "18D": "This is an indicator you're unlikely to pick up on unless you've solved a lot of cryptic crosswords. \"crown\" here refers to the first letter of a word.",
    "21D": "Fl :)",
    "23D": "\"directionless\" is an indicator you may not have seen before. It means that you should remove all compass points (N, E, S, and W) from the fodder.",
    "24D": "I was quite proud of this clue. \"A&E changed\" is actually the indicator in this clue.",
    "25D": "After you break up with someone, who are they now?",
    "27D": "Surprisingly, this is actually a charades clue. [Little] [Mike] [in] [India] are all separate parts. \"little\" is the definition.",
    "28D": "idk how to hint this one man i wont lie",
    "29D": "This is a very difficult clue! Here's a little fill in the blank for you: \"I planted the ____ of doubt in his mind\"." 
};

function showHint() {
    const code = clueInput.value.trim().toUpperCase();
    if (!code) return;

    // Animate swipe away
    inputBox.classList.add("swipe-out");

    setTimeout(() => {
        inputBox.style.display = "none";
        clueLabel.textContent = `Hint for ${code}`;
        hintText.textContent = hints[code] || "Sorry, no hint available for that clue.";
        hintBox.classList.remove("hidden");
        hintBox.classList.add("fade-in");
    }, 600); // match CSS transition duration
}

submitBtn.addEventListener("click", showHint);
clueInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
        showHint();
    }
});
