// Aplicación principal
class App {
    constructor() {
        this.init();
    }

    init() {
        console.log('🚀 Pizarra Colaborativa iniciada');

        // La autenticación se maneja automáticamente en auth.js
        // Los managers están disponibles globalmente como window.boardsManager y window.notesManager
    }
}

// Iniciar aplicación cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', () => {
    new App();
});
