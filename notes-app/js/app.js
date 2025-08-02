let editNoteId = null;

function saveNote() {
    const titleInput = document.getElementById('note-title');
    const descriptionInput = document.getElementById('note-description');
    let notes = JSON.parse(localStorage.getItem('notes')) || [];

    if (titleInput.value && descriptionInput.value) {
        if (editNoteId) {
            // Update existing note
            notes = notes.map(note =>
                note.id === editNoteId
                    ? { ...note, title: titleInput.value, description: descriptionInput.value }
                    : note
            );
            editNoteId = null;
        } else {
            // Add new note
            const note = {
                title: titleInput.value,
                description: descriptionInput.value,
                id: Date.now()
            };
            notes.push(note);
        }
        localStorage.setItem('notes', JSON.stringify(notes));
        titleInput.value = '';
        descriptionInput.value = '';
        displayNotes();
    } else {
        alert('Please enter both title and description.');
    }
}

function displayNotes() {
    const notesContainer = document.getElementById('notes-container');
    notesContainer.innerHTML = '';
    const notes = JSON.parse(localStorage.getItem('notes')) || [];

    if (notes.length === 0) {
        notesContainer.innerHTML = '<p>No notes yet.</p>';
        return;
    }

    notes.forEach(note => {
        const noteElement = document.createElement('div');
        noteElement.classList.add('note');
        noteElement.innerHTML = `
            <h3>${note.title}</h3>
            <p>${note.description}</p>
            <button onclick="updateNote(${note.id})">Update</button>
            <button onclick="deleteNote(${note.id})">Delete</button>
        `;
        notesContainer.appendChild(noteElement);
    });
}

window.updateNote = function(noteId) {
    const notes = JSON.parse(localStorage.getItem('notes')) || [];
    const noteToUpdate = notes.find(note => note.id === noteId);

    if (noteToUpdate) {
        document.getElementById('note-title').value = noteToUpdate.title;
        document.getElementById('note-description').value = noteToUpdate.description;
        editNoteId = noteId;
    }
};

window.deleteNote = function(noteId) {
    let notes = JSON.parse(localStorage.getItem('notes')) || [];
    notes = notes.filter(note => note.id !== noteId);
    localStorage.setItem('notes', JSON.stringify(notes));
    displayNotes();
};

document.getElementById('save-button').addEventListener('click', function(e) {
    e.preventDefault();
    saveNote();
});

window.onload = displayNotes;