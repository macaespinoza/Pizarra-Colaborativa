// Gestión de notas
class NotesManager {
    constructor() {
        this.currentBoardId = null;
        this.currentBoard = null;
        this.notes = [];
        this.draggedNote = null;
        this.dragOffset = { x: 0, y: 0 };
        this.init();
    }

    init() {
        // Botón volver
        document.getElementById('back-to-boards').addEventListener('click', () => {
            this.backToBoards();
        });

        // Botón agregar nota
        document.getElementById('add-note-btn').addEventListener('click', () => {
            this.showCreateNoteModal();
        });

        // Formulario crear nota
        document.getElementById('create-note-form').addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleCreateNote();
        });

        // Configurar eventos de Socket.io
        this.setupSocketEvents();
    }

    async loadBoard(boardId) {
        this.currentBoardId = boardId;

        try {
            // Cargar información de la pizarra
            const boardResponse = await api.getBoard(boardId);
            this.currentBoard = boardResponse.pizarra;
            document.getElementById('board-title').textContent = this.currentBoard.nombre;

            // Cargar notas
            const notesResponse = await api.getNotes(boardId);
            this.notes = notesResponse.notas;
            this.renderNotes();

            // Unirse a la sala de Socket.io
            socketClient.joinBoard(boardId);
        } catch (error) {
            console.error('Error al cargar pizarra:', error);
            alert('Error al cargar la pizarra');
            this.backToBoards();
        }
    }

    renderNotes() {
        const canvas = document.getElementById('canvas');
        canvas.innerHTML = '';

        this.notes.forEach(note => {
            this.createNoteElement(note);
        });
    }

    createNoteElement(note) {
        const canvas = document.getElementById('canvas');
        const noteEl = document.createElement('div');
        noteEl.className = 'note';
        noteEl.dataset.id = note.id;
        noteEl.style.backgroundColor = note.color;
        noteEl.style.left = `${note.posicion_x}px`;
        noteEl.style.top = `${note.posicion_y}px`;

        noteEl.innerHTML = `
      <div class="note-header">
        <div class="note-title">${this.escapeHtml(note.titulo)}</div>
        <div class="note-actions">
          <button class="note-btn edit-note" title="Editar">✏️</button>
          <button class="note-btn delete-note" title="Eliminar">🗑️</button>
        </div>
      </div>
      <div class="note-content">${this.escapeHtml(note.contenido || '')}</div>
      <div class="note-footer">
        Por ${this.escapeHtml(note.creador_nombre)}
      </div>
    `;

        // Eventos de arrastre
        noteEl.addEventListener('mousedown', (e) => this.startDrag(e, noteEl, note));

        // Botón editar
        noteEl.querySelector('.edit-note').addEventListener('click', (e) => {
            e.stopPropagation();
            this.editNote(note);
        });

        // Botón eliminar
        noteEl.querySelector('.delete-note').addEventListener('click', (e) => {
            e.stopPropagation();
            this.deleteNote(note.id);
        });

        canvas.appendChild(noteEl);
    }

    startDrag(e, noteEl, note) {
        // Solo arrastrar si se hace click en el área de la nota, no en los botones
        if (e.target.classList.contains('note-btn')) {
            return;
        }

        this.draggedNote = { element: noteEl, data: note };

        const rect = noteEl.getBoundingClientRect();
        this.dragOffset = {
            x: e.clientX - rect.left,
            y: e.clientY - rect.top
        };

        noteEl.classList.add('dragging');

        document.addEventListener('mousemove', this.drag);
        document.addEventListener('mouseup', this.stopDrag);
    }

    drag = (e) => {
        if (!this.draggedNote) return;

        const canvas = document.getElementById('canvas');
        const canvasRect = canvas.getBoundingClientRect();

        let x = e.clientX - canvasRect.left - this.dragOffset.x;
        let y = e.clientY - canvasRect.top - this.dragOffset.y;

        // Limitar a los bordes del canvas
        x = Math.max(0, Math.min(x, canvasRect.width - this.draggedNote.element.offsetWidth));
        y = Math.max(0, Math.min(y, canvasRect.height - this.draggedNote.element.offsetHeight));

        this.draggedNote.element.style.left = `${x}px`;
        this.draggedNote.element.style.top = `${y}px`;
    }

    stopDrag = async (e) => {
        if (!this.draggedNote) return;

        this.draggedNote.element.classList.remove('dragging');

        const canvas = document.getElementById('canvas');
        const canvasRect = canvas.getBoundingClientRect();

        const x = parseInt(this.draggedNote.element.style.left);
        const y = parseInt(this.draggedNote.element.style.top);

        // Actualizar posición en el servidor
        try {
            await api.updateNotePosition(this.draggedNote.data.id, x, y);
        } catch (error) {
            console.error('Error al actualizar posición:', error);
        }

        this.draggedNote = null;
        document.removeEventListener('mousemove', this.drag);
        document.removeEventListener('mouseup', this.stopDrag);
    }

    showCreateNoteModal() {
        document.getElementById('create-note-modal').classList.add('active');
        document.getElementById('note-title').value = '';
        document.getElementById('note-content').value = '';
        document.querySelector('input[name="note-color"]:checked').checked = false;
        document.getElementById('color-yellow').checked = true;
    }

    async handleCreateNote() {
        const titulo = document.getElementById('note-title').value;
        const contenido = document.getElementById('note-content').value;
        const color = document.querySelector('input[name="note-color"]:checked').value;

        try {
            const response = await api.createNote(
                titulo,
                contenido,
                color,
                this.currentBoardId,
                Math.random() * 300 + 50,
                Math.random() * 200 + 50
            );

            window.boardsManager.closeModals();

            // La nota se agregará automáticamente vía Socket.io
            // pero por si acaso, la agregamos localmente
            this.notes.push(response.nota);
            this.createNoteElement(response.nota);
        } catch (error) {
            alert('Error al crear la nota: ' + error.message);
        }
    }

    async deleteNote(noteId) {
        if (!confirm('¿Estás seguro de eliminar esta nota?')) {
            return;
        }

        try {
            await api.deleteNote(noteId);

            // Eliminar del DOM
            const noteEl = document.querySelector(`[data-id="${noteId}"]`);
            if (noteEl) {
                noteEl.remove();
            }

            // Eliminar del array
            this.notes = this.notes.filter(n => n.id !== noteId);
        } catch (error) {
            alert('Error al eliminar la nota: ' + error.message);
        }
    }

    editNote(note) {
        const newTitle = prompt('Nuevo título:', note.titulo);
        if (!newTitle) return;

        const newContent = prompt('Nuevo contenido:', note.contenido);
        if (newContent === null) return;

        this.updateNote(note.id, { titulo: newTitle, contenido: newContent });
    }

    async updateNote(noteId, data) {
        try {
            await api.updateNote(noteId, data);

            // Actualizar localmente
            const note = this.notes.find(n => n.id === noteId);
            if (note) {
                Object.assign(note, data);

                // Actualizar DOM
                const noteEl = document.querySelector(`[data-id="${noteId}"]`);
                if (noteEl) {
                    noteEl.querySelector('.note-title').textContent = data.titulo || note.titulo;
                    noteEl.querySelector('.note-content').textContent = data.contenido || note.contenido;
                }
            }
        } catch (error) {
            alert('Error al actualizar la nota: ' + error.message);
        }
    }

    setupSocketEvents() {
        // Nota creada
        socketClient.onNoteCreated((nota) => {
            // Solo agregar si no existe ya
            if (!this.notes.find(n => n.id === nota.id)) {
                this.notes.push(nota);
                this.createNoteElement(nota);
            }
        });

        // Nota actualizada
        socketClient.onNoteUpdated((nota) => {
            const index = this.notes.findIndex(n => n.id === nota.id);
            if (index !== -1) {
                this.notes[index] = nota;

                const noteEl = document.querySelector(`[data-id="${nota.id}"]`);
                if (noteEl) {
                    noteEl.querySelector('.note-title').textContent = nota.titulo;
                    noteEl.querySelector('.note-content').textContent = nota.contenido || '';
                    noteEl.style.backgroundColor = nota.color;
                }
            }
        });

        // Nota movida
        socketClient.onNoteMoved((data) => {
            const noteEl = document.querySelector(`[data-id="${data.id}"]`);
            if (noteEl && (!this.draggedNote || this.draggedNote.data.id !== data.id)) {
                noteEl.style.left = `${data.posicion_x}px`;
                noteEl.style.top = `${data.posicion_y}px`;
            }
        });

        // Nota eliminada
        socketClient.onNoteDeleted((data) => {
            const noteEl = document.querySelector(`[data-id="${data.id}"]`);
            if (noteEl) {
                noteEl.remove();
            }
            this.notes = this.notes.filter(n => n.id !== data.id);
        });

        // Errores
        socketClient.onError((error) => {
            console.error('Socket error:', error);
        });
    }

    backToBoards() {
        // Salir de la sala de Socket.io
        if (this.currentBoardId) {
            socketClient.leaveBoard(this.currentBoardId);
        }

        // Volver a pantalla de pizarras
        document.querySelectorAll('.screen').forEach(screen => {
            screen.classList.remove('active');
        });
        document.getElementById('boards-screen').classList.add('active');

        // Limpiar estado
        this.currentBoardId = null;
        this.currentBoard = null;
        this.notes = [];
    }

    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }
}

window.notesManager = new NotesManager();
