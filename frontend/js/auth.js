// Gestión de autenticación
class Auth {
    constructor() {
        this.currentUser = null;
        this.init();
    }

    init() {
        // Cambiar entre tabs de login/registro
        document.querySelectorAll('.tab').forEach(tab => {
            tab.addEventListener('click', (e) => {
                const tabName = e.target.dataset.tab;
                this.switchTab(tabName);
            });
        });

        // Formulario de login
        document.getElementById('login-form').addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleLogin();
        });

        // Formulario de registro
        document.getElementById('register-form').addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleRegister();
        });

        // Botón de logout
        document.getElementById('logout-btn').addEventListener('click', () => {
            this.logout();
        });

        // Verificar si ya está autenticado
        this.checkAuth();
    }

    switchTab(tabName) {
        // Actualizar tabs
        document.querySelectorAll('.tab').forEach(tab => {
            tab.classList.remove('active');
        });
        document.querySelector(`[data-tab="${tabName}"]`).classList.add('active');

        // Actualizar formularios
        document.querySelectorAll('.auth-form').forEach(form => {
            form.classList.remove('active');
        });
        document.getElementById(`${tabName}-form`).classList.add('active');

        // Limpiar errores
        this.clearErrors();
    }

    async handleLogin() {
        const email = document.getElementById('login-email').value;
        const password = document.getElementById('login-password').value;

        try {
            const response = await api.login(email, password);

            // Guardar token y usuario
            api.setToken(response.token);
            this.currentUser = response.usuario;
            localStorage.setItem('user', JSON.stringify(response.usuario));

            // Conectar Socket.io
            socketClient.connect(response.token);

            // Ir a pantalla de pizarras
            this.showBoardsScreen();
        } catch (error) {
            this.showError('login-error', error.message);
        }
    }

    async handleRegister() {
        const nombre = document.getElementById('register-name').value;
        const email = document.getElementById('register-email').value;
        const password = document.getElementById('register-password').value;

        if (password.length < 6) {
            this.showError('register-error', 'La contraseña debe tener al menos 6 caracteres');
            return;
        }

        try {
            const response = await api.register(nombre, email, password);

            // Guardar token y usuario
            api.setToken(response.token);
            this.currentUser = response.usuario;
            localStorage.setItem('user', JSON.stringify(response.usuario));

            // Conectar Socket.io
            socketClient.connect(response.token);

            // Ir a pantalla de pizarras
            this.showBoardsScreen();
        } catch (error) {
            this.showError('register-error', error.message);
        }
    }

    logout() {
        // Limpiar datos
        api.clearToken();
        localStorage.removeItem('user');
        this.currentUser = null;

        // Desconectar Socket.io
        socketClient.disconnect();

        // Volver a login
        this.showLoginScreen();
    }

    checkAuth() {
        const token = localStorage.getItem('token');
        const user = localStorage.getItem('user');

        if (token && user) {
            api.setToken(token);
            this.currentUser = JSON.parse(user);
            socketClient.connect(token);
            this.showBoardsScreen();
        } else {
            this.showLoginScreen();
        }
    }

    showLoginScreen() {
        document.querySelectorAll('.screen').forEach(screen => {
            screen.classList.remove('active');
        });
        document.getElementById('login-screen').classList.add('active');
    }

    showBoardsScreen() {
        document.querySelectorAll('.screen').forEach(screen => {
            screen.classList.remove('active');
        });
        document.getElementById('boards-screen').classList.add('active');

        // Actualizar nombre de usuario
        document.getElementById('user-name').textContent = this.currentUser.nombre;

        // Cargar pizarras
        if (window.boardsManager) {
            window.boardsManager.loadBoards();
        }
    }

    showError(elementId, message) {
        const errorElement = document.getElementById(elementId);
        errorElement.textContent = message;
        errorElement.classList.add('show');

        setTimeout(() => {
            errorElement.classList.remove('show');
        }, 5000);
    }

    clearErrors() {
        document.querySelectorAll('.error-message').forEach(error => {
            error.classList.remove('show');
            error.textContent = '';
        });
    }
}

const auth = new Auth();
