# CV Application

[Live Demo](https://farisfitrijuraidi.github.io/cv-application/)

This is a dynamic, state-driven CV builder application. I built this project to master React state architecture, dynamic tracking arrays, and component lifecycles as part of The Odin Project's React curriculum.

The primary goal was to construct an interactive form interface where user changes instantly update a polished, live resume preview sheet without causing rendering delays or field collisions.

---

## Features

- **Dynamic Timeline Management**: Users can dynamically add an infinite number of separate professional roles and educational qualifications using specialised, independent editing cards.
- **Deeply Nested Data Arrays**: The professional experience engine handles multi-tier state tracking, which lets you append, clear, and display multiple custom job responsibilities inside individual employment records.
- **Instant Typing Preview**: Implements an immediate preview pipeline that utilises conditional array filtering. This ensures that blank template scratchpads hide from the final presentation page until you type your first letter.
- **Automated Form Reset Shuffling**: Generates clean, independent data blocks by shifting volatile form IDs into persistent string keys using `crypto.randomUUID()` every single time you hit save.
- **Defensive Boundary Layout**: Utilises responsive layout minimums that lock form dimensions safely inside the view panel, automatically forcing text blocks to wrap cleanly on long inputs.

---

## What I Learned

This project was a major milestone that pushed me to understand how data moves through a modern, component-driven architecture.

Key takeaways from this build include:

- **Declarative Array Pipelines**: I mastered chaining array manipulation methods like `.filter().map()` directly inside my layout return blocks. This taught me how to sanitise, reshape, and filter incoming data records on the fly without ever touching or damaging the core state database.
- **State Lifting and Cross-Component Flow**: I learned how to lift critical data handlers up to a shared parent layout file. I conquered complex bugs where independent edit toggles were discarding text fields by replacing local tracker variables with centralised state mutators.
- **Modern Identification Engines**: I integrated native browser tools like `crypto.randomUUID()` to swap temporary numeric tracking flags with solid, immutable string signatures. This allows the layout to safely differentiate between freshly opened scratchpads and finalised items.
- **Implicit Grid Track Mathematics**: I solved tricky container stretching bugs by breaking down how modern layouts handle text boundaries. By including `grid-template-columns: 1fr;`, this tells the grid to create one column that takes up one full fraction of the available free space. Removing `justify-content: center;` stops the grid from trying to shrink and pack everything into the middle.

---

## Acknowledgements

- This project is based on the [CV Application assignment](https://www.theodinproject.com/lessons/node-path-react-new-cv-application) from The Odin Project.
- Fonts: 'Inter' via locally hosted asset files to optimise rendering performance.
