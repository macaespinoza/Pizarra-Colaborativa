// Gestión de pizarras
class BoardsManager {
    constructor() {
        this.boards = [];
        this.init();
    }

    init() {
        // Botón crear pizarra
        document.getElementById('create-board-btn').addEventListener('click', () => {
            this.showCreateModal();
        });

        // Formulario crear pizarra
        document.getElementById('create-board-form').addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleCreateBoard();
        });

        // Cerrar modales
        document.querySelectorAll('.modal-close, .modal-cancel').forEach(btn => {
            btn.addEventListener('click', () => {
                this.closeModals();
            });
        });

        // Cerrar modal al hacer click fuera
        document.querySelectorAll('.modal').forEach(modal => {
            modal.addEventListener('click', (e) => {
                if (e.target === modal) {
                    this.closeModals();
                }
            });
        });
    }

    async loadBoards() {
        try {
            const response = await api.getBoards();
            this.boards = response.pizarras;
            this.renderBoards();
        } catch (error) {
            console.error('Error al cargar pizarras:', error);
            this.showEmptyState('Error al cargar las pizarras');
        }
    }

    renderBoards() {
        const container = document.getElementById('boards-grid');

        if (this.boards.length === 0) {
            this.showEmptyState('No tienes pizarras aún. ¡Crea tu primera pizarra!');
            return;
        }

        container.innerHTML = this.boards.map(board => `
      <div class="board-card" data-id="${board.id}">
        <h3>${this.escapeHtml(board.nombre)}</h3>
        <p>${this.escapeHtml(board.descripcion || 'Sin descripción')}</p>
        <div class="board-meta">
          <span>Rol: ${board.mi_rol}</span>
          <span>${this.formatDate(board.fecha_creacion)}</span>
        </div>
      </div>
    `).join('');

        // Agregar eventos click
        container.querySelectorAll('.board-card').forEach(card => {
            card.addEventListener('click', () => {
                const boardId = card.dataset.id;
                this.openBoard(boardId);
            });
        });
    }

    showEmptyState(message) {
        const container = document.getElementById('boards-grid');
        container.innerHTML = `
      <div class="empty-state">
        <h3>📋</h3>
        <p>${message}</p>
      </div>
    `;
    }

    showCreateModal() {
        document.getElementById('create-board-modal').classList.add('active');
        document.getElementById('board-name').value = '';
        document.getElementById('board-description').value = '';
    }

    async handleCreateBoard() {
        const nombre = document.getElementById('board-name').value;
        const descripcion = document.getElementById('board-description').value;

        try {
            await api.createBoard(nombre, descripcion);
            this.closeModals();
            await this.loadBoards();
        } catch (error) {
            alert('Error al crear la pizarra: ' + error.message);
        }
    }

    closeModals() {
        document.querySelectorAll('.modal').forEach(modal => {
            modal.classList.remove('active');
        });
    }

    openBoard(boardId) {
        // Cambiar a pantalla de pizarra
        document.querySelectorAll('.screen').forEach(screen => {
            screen.classList.remove('active');
        });
        document.getElementById('board-screen').classList.add('active');

        // Cargar notas de la pizarra
        if (window.notesManager) {
            window.notesManager.loadBoard(boardId);
        }
    }

    formatDate(dateString) {
        const date = new Date(dateString);
        const now = new Date();
        const diff = now - date;
        const days = Math.floor(diff / (1000 * 60 * 60 * 24));

        if (days === 0) return 'Hoy';
        if (days === 1) return 'Ayer';
        if (days < 7) return `Hace ${days} días`;

        return date.toLocaleDateString('es-ES', {
            day: 'numeric',
            month: 'short'
        });
    }

    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }
}

window.boardsManager = new BoardsManager();
