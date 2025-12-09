let notes = []
let editingNoteId =null

function loadNotes () {
    const savedNotes = localStorage.getItem('quickNotes')
    return savedNotes ? JSON.parse(savedNotes) : []
}

function saveNote (event){
    event.preventDefault ()

    const title = document.getElementById('noteTitle').value.trim()
    const content = document.getElementById('noteContent').value.trim()

    if (editingNoteId){
        const noteIndex = notes.findIndex(note => note.id === editingNoteId)
        notes [noteIndex] = {
            ...notes [noteIndex],
            title: title,
            content: content
        }
    }
    else {
        notes.unshift({
            id: generateId(),
            title: title,
            content: content
        })
    }

   
    closeNoteDialog ()
    saveNotes()
    renderNotes()
}

function generateId(){
    return Date.now().toString()
}

function saveNotes () {
    localStorage.setItem('quickNotes',JSON.stringify(notes))
}

function deleteNote(noteId) {
    notes = notes.filter (note => note.id != noteId)
    saveNotes()
    renderNotes()
}

function renderNotes() {
    const notesContainer = document.getElementById('notesContainer');

    if (notes.length === 0) {
        notesContainer.innerHTML = `<div class="empty-state">
            <h2>Ninguna nota aún</h2>
            <p>Crea tu primera nota para empezar!</p>
            <button class="add-note-btn">+ Agregar tu primera</button>
        </div>`

        return
    }

    notesContainer.innerHTML = notes.map (note => 
        `<div class="note-card">
            <h3 class="note-title">${note.title}</h3>
            <p class="note-content">${note.content}</p>
        <div class="note-actions">
            <button class=edit-btn onclick="openNoteDialog('${note.id}')" title=Edit Note">

            <button class=delete-btn onclick="deleteNote('${note.id}')" title=Delete Note">



        </div>
        
    </div>`
        ).join (``)
}

function openNoteDialog(noteId = null) {
    const dialog = document.getElementById('noteDialog');
    const titleInput = document.getElementById ('noteTitle');
    const contentInput = document.getElementById ('noteContent');

    if (noteId) {
        //Edicion modo
        const noteToEdit = notes.find (note => note.id === noteId);
        editingNoteId = noteId
        document.getElementById('dialogTitle').textContent = "Editando nota"
        titleInput.value = noteToEdit.title
        contentInput.value = noteToEdit.content
    }
    else 
    {
        //Agregar modo
        editingNoteId = null
        document.getElementById('dialogTitle').textContent = 'Agregar nueva nota'
        titleInput.value = ''
        contentInput.value = ''
    }

    dialog.showModal()
    titleInput.focus()
}

function closeNoteDialog () {
    document.getElementById ('noteDialog').close()
}

function ToggleTheme() { 
    const isDark = document.body.classList.toggle('dark-theme')
    localStorage.setItem ('theme', isDark ? 'dark' : 'light')
    document.getElementById('themeToggleBtn').textContent = isDark ? '☀️' : '🌙'
}

function applyStoredTheme (){
    if (localStorage.getItem ('theme')=== 'dark')
    document.body.classList.add('dark-theme')
    document.getElementById('themeToggleBtn').textContent = '☀️'
}

document.addEventListener('DOMContentLoaded', function()
{
    applyStoredTheme ()
    notes = loadNotes()
    renderNotes()


document.getElementById('noteForm').addEventListener ('submit',saveNote)

document.getElementById ('themeToggleBtn').addEventListener ("click", ToggleTheme)

    // Aquí estamos escuchando si hay un click fuera del cuadro de dialogo para que se cierre el cuadro
    document.getElementById ('noteDialog').addEventListener ('click', function (event)
    {
        if (event.target === this)
        {
            closeNoteDialog ()
        }
    })
})