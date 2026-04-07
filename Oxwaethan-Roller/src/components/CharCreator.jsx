// // Main Roller.
// function rollDie(min, max) {
//   min = Math.ceil(min);
//   max = Math.floor(max);
//   return Math.floor(Math.random() * (max - min + 1)) + min;
// }

// // Character loop for 4d6

// function rollStat() {
//   let rolls = [];
//   for (let i = 0; i < 4; i++) {
//     rolls.push(rollDie(1, 6));
//   }
//   rolls.sort((a, b) => a - b); // sort ascending
//   rolls.shift(); // remove the first (lowest) value
//   return rolls.reduce((sum, val) => sum + val, 0); // add the remaining 3
// }

// function rollCharacter() {
//   let stats = [];
//   for (let i = 0; i < 6; i++) {
//     stats.push(rollStat());
//   }
//   return stats;
// }

// // listen for button click; roll stats :D
// document.getElementById("rollCharacter").addEventListener("click", function () {
//   let stats = rollCharacter();
//   let labels = ["STR", "DEX", "CON", "INT", "WIS", "CHA"];

//   let result = document.getElementById("characterResult");
//   result.innerHTML = ""; // clear previous result

//   stats.forEach(function (stat, index) {
//     let entry = document.createElement("p");
//     entry.textContent = `${labels[index]}: ${stat}`;
//     result.appendChild(entry);
//   });
// });

import { useState } from "react";

export default function CharCreator() {
  const [stats, setStats] = useState([]);
  const labels = ["STR", "DEX", "CON", "INT", "WIS", "CHA"];

  function rollDie(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + Math.ceil(min);
  }

  function rollStat() {
    let rolls = Array.from({ length: 4 }, () => rollDie(1, 6));
    rolls.sort((a, b) => a - b);
    rolls.shift();
    return rolls.reduce((sum, val) => sum + val, 0);
  }

  function handleRollCharacter() {
    setStats(Array.from({ length: 6 }, () => rollStat()));
  }

  return (
    <>
      <div className="card col-4">
        <div className="card-body">
          <h3 className="card-title">Character Creator</h3>
          <button onClick={handleRollCharacter}>Roll Character</button>
          <hr />
          <div>
            {stats.map((stat, i) => (
              <p key={i}>
                {labels[i]}: {stat}
              </p>
            ))}
          </div>
          <hr />
        </div>
      </div>
    </>
  );
}
