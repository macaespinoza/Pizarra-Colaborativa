// Socket.io Client
class SocketClient {
    constructor() {
        this.socket = null;
        this.connected = false;
    }

    connect(token) {
        if (this.socket) {
            this.disconnect();
        }

        this.socket = io(SOCKET_URL, {
            ...SOCKET_CONFIG,
            auth: { token },
        });

        this.socket.on('connect', () => {
            console.log('✅ Socket.io conectado');
            this.connected = true;
        });

        this.socket.on('disconnect', () => {
            console.log('❌ Socket.io desconectado');
            this.connected = false;
        });

        this.socket.on('connect_error', (error) => {
            console.error('Error de conexión Socket.io:', error);
        });

        return this.socket;
    }

    disconnect() {
        if (this.socket) {
            this.socket.disconnect();
            this.socket = null;
            this.connected = false;
        }
    }

    joinBoard(boardId) {
        if (this.socket && this.connected) {
            this.socket.emit('unirse_pizarra', boardId);
        }
    }

    leaveBoard(boardId) {
        if (this.socket && this.connected) {
            this.socket.emit('salir_pizarra', boardId);
        }
    }

    // Eventos de notas
    onNoteCreated(callback) {
        if (this.socket) {
            this.socket.on('nota_creada', callback);
        }
    }

    onNoteUpdated(callback) {
        if (this.socket) {
            this.socket.on('nota_actualizada', callback);
        }
    }

    onNoteMoved(callback) {
        if (this.socket) {
            this.socket.on('nota_movida', callback);
        }
    }

    onNoteDeleted(callback) {
        if (this.socket) {
            this.socket.on('nota_eliminada', callback);
        }
    }

    onError(callback) {
        if (this.socket) {
            this.socket.on('error', callback);
        }
    }
}

const socketClient = new SocketClient();
