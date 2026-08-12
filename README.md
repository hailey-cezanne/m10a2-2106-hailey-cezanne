# Module 10 - Activity 2 - Search The Menu, And Decide

[![Made with Claude](https://img.shields.io/badge/Made_with-Claude-D97757?logo=anthropic&logoColor=white)](https://tjakoen.github.io/notes/ten-times-zero)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)

Activity 1 put your menu on the page from data. Now the page has to **respond**:
a search box that narrows the list as you type, a badge on the spicy dishes, and
a message when nothing matches.

**Start from your Activity 1 code.** This is that page plus three ideas. You edit
[`src/index.html`](src/index.html) and [`src/script.js`](src/script.js).

## What to do

1. **Keep the menu as an array of objects**, at least four dishes, and make sure
   **some are spicy and some are not**. A badge on every dish proves nothing: the
   point is that a decision was made.

2. **Mark the spicy ones.** When a dish is spicy, render an element with
   `class="spicy"` inside its `<li>`. Use an `if`, or the conditional operator.

3. **Filter as they type.** On every `'input'` event on `#search`, filter the
   menu and render from the filtered copy. Keep the full menu in its own variable
   and never change it: `filter` hands you a **new** array, which is exactly what
   you want.

4. **Ignore capitals.** Lowercase **both** the search text and the dish name, so
   "pad" finds "Pad Thai" and so does "PAD".

5. **Keep `#count`** equal to the number of dishes currently on the page.

6. **Handle the empty case.** When nothing matches, put a short message in
   `#empty`. When something does, clear `#empty` back to `''`.

7. **Fill in `student.json`** with your details (keep it identical to your other
   activities; the `classCode` must match your repo name).

```json
{
  "classCode": "1234",
  "fullName": "Juan Dela Cruz",
  "studentNumber": "2026-12345",
  "studentEmail": "juan.delacruz@hau.edu.ph",
  "personalEmail": "juan@example.com",
  "githubAccount": "juandelacruz"
}
```

> **Do not filter the original array.** `menu = menu.filter(...)` destroys your
> data on the first keystroke and the dishes never come back. Render the copy,
> keep `menu` untouched.

## Reference

The module reference is in the course content: **Module 10 - Arrays, Loops and
Decisions** (`Arrays-and-Control-Flow-Reference.md`) - making decisions,
`filter`, `includes`, and case-insensitive searching.

## Running the tests

```bash
npm install
npm test
```

The autograder is **13 checks** (roughly 1 point each):

- the page is valid HTML5
- an empty `#menu`, a `#search` input, a `#count`, and an `#empty` with no text
- an external `script.js` is linked, and no JavaScript sits in the HTML
- a decision per dish, with `if` or `? :`
- the comparison ignores capitals (`toLowerCase`)
- an empty search box shows all four or more dishes
- typing part of a dish name leaves only dishes containing that text
- searching in CAPITALS still finds the dish
- a search matching nothing leaves no dishes and fills `#empty`
- `#empty` is cleared again once results come back
- `#count` matches what is actually on the page
- at least one dish is spicy, and **not** every dish is
- `student.json` is completely filled in

## If you want to go further (not graded)

- A "spicy only" checkbox, combined with the text search using `&&`.
- Sort buttons for price low to high and high to low.
- Show the cheapest matching dish above the list, with `reduce` or `find`.

## Set up your repo

1. **Create from the template** - *Use this template -> Create a new repository*.
2. **Owner = the `HAU-6INTROWEB` course org.**
3. **Name it** `m10a2-<classcode>-yourname`. The `<classcode>` must match
   `student.json`.
4. **Make it Private.**

```bash
git clone https://github.com/HAU-6INTROWEB/m10a2-<classcode>-yourname.git
cd m10a2-<classcode>-yourname
```

## Confirm your submission

When your tests pass locally, **commit and push**:

```bash
git add -A
git commit -m "Live search with a spicy badge and an empty state"
git push
```

Pushing triggers the **Autograde** workflow. Open the **Actions** tab, then the
latest **Autograde** run, and confirm the green check and the "13 / 13 tests
passed" summary.

## Work in a Codespace (recommended)

A **Codespace** is a complete dev environment that runs in the cloud, so you do
not have to install anything on your own laptop. This repo is already configured:
open a Codespace and everything you need is ready.

**Open one:** click the green **Code** button -> **Codespaces** tab -> **Create
codespace on main**. The first launch takes a minute; after that it is instant.

**Use it in VS Code (recommended).** Install the **GitHub Codespaces** extension
in VS Code, or from the running Codespace click the menu -> **Open in VS Code
Desktop**. Same environment, your own editor.

### Make your free hours last (please read)
Your GitHub Education account includes a generous but limited monthly Codespaces
allowance. Three habits keep you from wasting it:

1. **Set your idle timeout to 10 minutes.** Go to
   **github.com/settings/codespaces -> Default idle timeout -> 10 minutes ->
   Save.** This makes a Codespace auto-stop after 10 idle minutes.
2. **Stop it when you finish - do not just close the tab.** Stop it at
   **github.com/codespaces -> ... -> Stop codespace**, or run *Codespaces: Stop
   Current Codespace* from the Command Palette.
3. **Delete the Codespace once you have submitted.** After your final push:
   **github.com/codespaces -> ... -> Delete.** You can recreate it later from the
   green **Code** button.

---
📚 **These materials were authored by [tjakoen](https://github.com/tjakoen), built with Claude.** I use AI in the open, and I expect you to use it to learn the material, not to skip the learning. [How I actually work with AI ->](https://tjakoen.github.io/notes/ten-times-zero)
