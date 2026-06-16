const input = document.getElementById("note-input");

const button = document.getElementById("add-button");

const notesList = document.getElementById("notes-list");

button.addEventListener("click", addNote);

function addNote() {
  const noteText = input.value;

  if (noteText === "") {
    return;
  }

  const note = document.createElement("div");

  note.classList.add("note");

  note.innerHTML = `
        <span>${noteText}</span>
        <button class="delete-button">X</button>
    `;

  const deleteButton = note.querySelector(".delete-button");

  deleteButton.addEventListener("click", function () {
    note.remove();
  });

  notesList.appendChild(note);

  input.value = "";
}
