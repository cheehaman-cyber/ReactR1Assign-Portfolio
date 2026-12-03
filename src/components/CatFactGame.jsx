// CatFactGame.jsx: my API minigame "Real or Fake? Cat Facts"
// API: Cat Facts (https://catfact.ninja), from the list at apipheny.io/free-api
// It gives me one REAL cat fact each time. No key needed.
// The game: I show the real fact next to a FAKE fact I wrote myself. Pick the real one. 10 rounds.
// All the API + game code lives HERE (not in App.jsx), so it is easy to add more later.

import { useState, useEffect } from "react";   // useState = remember a value, useEffect = run code when the page opens
import { useNavigate } from "react-router-dom";   // useNavigate = go to another page from code (for Log out)
import "./CatFactGame.css";                      // this component's own styles
import "./Auth.css";                             // for the Log out button style

// ===== MY FAKE FACTS =====
// These are all FALSE on purpose. The game mixes one of them with a real fact from the API.
const FAKE_FACTS = [
    "Cats have four toes on every paw.",
    "A cat only purrs when it is happy.",
    "Cats can see in complete darkness.",
    "Cats sleep only about four hours a day.",
    "Milk is the best drink for adult cats.",
    "Most cats have exactly twelve whiskers.",
    "A group of cats is called a herd.",
    "Cats can taste sweet food just like humans can.",
    "A cat's heart beats about 40 times a minute.",
    "Cats were first kept as pets in Japan.",
    "Adult cats have only 20 teeth.",
    "Every cat has the same nose print.",
    "Kittens never lose their baby teeth.",
    "A cat can jump 20 times its own height.",
    "Cats hear fewer high sounds than humans do.",
    "Cats sweat all over their body, like people.",
    "Kittens are born with their eyes open.",
    "A cat's tail has no bones in it.",
    "Cats see only in black and white.",
    "Cats have just one eyelid on each eye.",
];
const TOTAL_ROUNDS = 10;                         // how many rounds per game

// Small helper: pick one random item from a list
function randomItem(list) {
    return list[Math.floor(Math.random() * list.length)];
}

// ===== FETCH ONE ROUND FROM THE API =====
// async = this function waits for the internet.
// It gives back { realFact, choices }. choices = the 2 facts in a random order.
async function fetchRound() {
    // max_length=140 = only short facts, so they fit nicely on the card
    const response = await fetch("https://catfact.ninja/fact?max_length=140");
    if (!response.ok) throw new Error("Bad answer from the API");  // e.g. server is down
    const data = await response.json();          // turn the reply into a JS object: { fact: "...", length: 91 }

    const realFact = data.fact;                  // the REAL fact from the API
    const fakeFact = randomItem(FAKE_FACTS);     // one of my FAKE facts
    // flip a coin: is the real fact on the left or on the right?
    const choices = Math.random() < 0.5 ? [realFact, fakeFact] : [fakeFact, realFact];
    return { realFact, choices };
}

function CatFactGame() {
    // ===== MEMORY (state) =====
    const [realFact, setRealFact] = useState("");    // the real fact this round
    const [choices, setChoices] = useState([]);      // the 2 facts on the buttons
    const [guess, setGuess] = useState(null);        // the fact the player clicked (null = not answered yet)
    const [score, setScore] = useState(0);           // how many right
    const [round, setRound] = useState(1);           // which round we are on (1 to 10)
    const [learned, setLearned] = useState([]);      // list of real facts seen so far (shown at the bottom)
    const [loading, setLoading] = useState(true);    // true while waiting for the API
    const [error, setError] = useState("");          // a message if the API fails
    const navigate = useNavigate();

    // ===== LOG OUT (Lesson R6) =====
    // Remove the "logged in" note from localStorage, then go back to the login page.
    // The username + password stay saved, so the user can log in again.
    function logout() {
        localStorage.removeItem("isLoggedIn");
        navigate("/login");
    }

    // ===== GET A ROUND, THEN SAVE IT IN MEMORY =====
    // .then  = when the API has answered: save the facts
    // .catch = if something went wrong: save an error message
    function loadRound() {
        fetchRound()
            .then((result) => {
                setRealFact(result.realFact);
                setChoices(result.choices);
                setLoading(false);               // hide "Loading..."
            })
            .catch(() => {
                setError("Could not load a cat fact. Check your internet and try again.");
                setLoading(false);
            });
    }

    // Clear the old round, show "Loading...", then fetch a new one (used by the buttons)
    function startLoading() {
        setLoading(true);                            // show "Loading..."
        setError("");
        setGuess(null);                              // new round: no answer yet
        loadRound();
    }

    // useEffect with [] = run ONCE when the game first appears on the page
    useEffect(() => {
        loadRound();
    }, []);

    // ===== WHEN THE PLAYER CLICKS A FACT =====
    function handleGuess(fact) {
        if (guess) return;                           // already answered: ignore extra clicks
        setGuess(fact);
        if (fact === realFact) setScore(score + 1);  // picked the real one: +1 point
        setLearned([realFact, ...learned]);          // add the real fact to the top of the "learned" list
    }

    // ===== NEXT BUTTON =====
    function nextRound() {
        setRound(round + 1);
        startLoading();
    }

    // ===== PLAY AGAIN BUTTON =====
    function restart() {
        setScore(0);
        setRound(1);
        setLearned([]);
        startLoading();
    }

    const gameOver = round === TOTAL_ROUNDS && guess !== null;   // last round answered = finished

    // ===== WHAT SHOWS ON THE PAGE =====
    return (
        <section className="game">
            {/* who is playing + Log out button */}
            <p>
                Hi, {localStorage.getItem("username")}!{" "}
                <button className="logout-button" onClick={logout}>Log out</button>
            </p>
            <h1>Real or Fake? 🐱</h1>
            <p className="game-intro">One cat fact is real, one is made up. Can you spot the real one?</p>

            {/* score bar */}
            <div className="game-score">
                <span>Round {round} / {TOTAL_ROUNDS}</span>
                <span>Score: {score}</span>
            </div>

            {loading && <p className="game-message">Loading a cat fact...</p>}
            {error && (
                <div className="game-message">
                    <p>{error}</p>
                    <button className="game-button" onClick={startLoading}>Try again</button>
                </div>
            )}

            {/* the 2 fact buttons: only when loaded and no error */}
            {!loading && !error && (
                <div className="game-card">
                    {choices.map((fact) => {
                        // pick a colour class after the guess: green = the real fact, red = a wrong click
                        let className = "game-fact";
                        if (guess && fact === realFact) className += " right";
                        else if (guess === fact) className += " wrong";

                        return (
                            <button key={fact} className={className} onClick={() => handleGuess(fact)}>
                                {fact}
                                {/* after guessing, label each fact REAL or FAKE */}
                                {guess && <strong>{fact === realFact ? " ✔ Real" : " ✘ Fake"}</strong>}
                            </button>
                        );
                    })}

                    {/* feedback + next step, after the guess */}
                    {guess && (
                        <p className="game-feedback">
                            {guess === realFact ? "Correct! 🎉" : "Oops, that one was made up!"}
                        </p>
                    )}
                    {guess && !gameOver && (
                        <button className="game-button" onClick={nextRound}>Next fact</button>
                    )}
                    {gameOver && (
                        <div>
                            <p className="game-feedback">Game over! You got {score} out of {TOTAL_ROUNDS}.</p>
                            <button className="game-button" onClick={restart}>Play again</button>
                        </div>
                    )}
                </div>
            )}

            {/* all the real facts from the API so far: map = one <li> for each fact */}
            {learned.length > 0 && (
                <div className="game-learned">
                    <h2>Real facts you learned</h2>
                    <ul>
                        {learned.map((fact) => (
                            <li key={fact}>{fact}</li>
                        ))}
                    </ul>
                </div>
            )}
        </section>
    );
}

export default CatFactGame;                      // send it out so App.jsx can show it on the /game page
