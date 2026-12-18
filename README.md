# Calculator

An interactive, responsive web calculator built with HTML, CSS, and JavaScript as the final capstone project for The Odin Project's Foundations Course.

## Features

* Supports addition, subtraction, multiplication, and division.
* Evaluates expressions step-by-step (e.g., `12 + 7 - 1 = 18`) without losing track of previous results.
* Displays an error message (`"Error!"`) when attempting to divide by zero and safely resets state on the next input.
* Rounds long floating-point decimals to prevent display overflow.
* Ignores consecutive operator presses and premature `=` presses.
* **Decimal Support (`.`):** Allows floating-point inputs while preventing multiple decimals within a single number.
* **Backspace (`⌫`):** Lets users delete the last entered digit without clearing the entire calculation.
* **Full Keyboard Support:** Type digits (`0–9`), operators (`+`, `-`, `*`, `/`), decimals (`.`), `Enter` / `=` to evaluate, `Backspace` to delete, and `Escape` to clear.
* **Responsive Design:** Built with CSS Grid and Flexbox to adapt cleanly across desktop and mobile screens.

## Built With

* HTML5
* CSS3(CSS Grid, Flexbox, responsive viewport units)
* JavaScript (ES6+)(DOM manipulation & keyboard event listeners)

