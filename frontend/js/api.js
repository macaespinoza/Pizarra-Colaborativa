// API Client
class API {
    constructor() {
        this.baseURL = API_URL;
        this.token = localStorage.getItem('token');
    }

    setToken(token) {
        this.token = token;
        localStorage.setItem('token', token);
    }

    clearToken() {
        this.token = null;
        localStorage.removeItem('token');
    }

    getHeaders() {
        const headers = {
            'Content-Type': 'application/json',
        };

        if (this.token) {
            headers['Authorization'] = `Bearer ${this.token}`;
        }

        return headers;
    }

    async request(endpoint, options = {}) {
        const url = `${this.baseURL}${endpoint}`;
        const config = {
            ...options,
            headers: this.getHeaders(),
        };

        try {
            const response = await fetch(url, config);
            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.mensaje || data.error || 'Error en la petición');
            }

            return data;
        } catch (error) {
            console.error('API Error:', error);
            throw error;
        }
    }

    // Auth
    async register(nombre, email, password) {
        return this.request('/auth/registro', {
            method: 'POST',
            body: JSON.stringify({ nombre, email, password }),
        });
    }

    async login(email, password) {
        return this.request('/auth/login', {
            method: 'POST',
            body: JSON.stringify({ email, password }),
        });
    }

    async getProfile() {
        return this.request('/auth/perfil');
    }

    // Pizarras
    async getBoards() {
        return this.request('/pizarras');
    }

    async getBoard(id) {
        return this.request(`/pizarras/${id}`);
    }

    async createBoard(nombre, descripcion) {
        return this.request('/pizarras', {
            method: 'POST',
            body: JSON.stringify({ nombre, descripcion }),
        });
    }

    async updateBoard(id, nombre, descripcion) {
        return this.request(`/pizarras/${id}`, {
            method: 'PUT',
            body: JSON.stringify({ nombre, descripcion }),
        });
    }

    async deleteBoard(id) {
        return this.request(`/pizarras/${id}`, {
            method: 'DELETE',
        });
    }

    // Notas
    async getNotes(pizarraId) {
        return this.request(`/notas/pizarra/${pizarraId}`);
    }

    async createNote(titulo, contenido, color, pizarra_id, posicion_x = 100, posicion_y = 100) {
        return this.request('/notas', {
            method: 'POST',
            body: JSON.stringify({ titulo, contenido, color, pizarra_id, posicion_x, posicion_y }),
        });
    }

    async updateNote(id, data) {
        return this.request(`/notas/${id}`, {
            method: 'PUT',
            body: JSON.stringify(data),
        });
    }

    async updateNotePosition(id, posicion_x, posicion_y) {
        return this.request(`/notas/${id}/posicion`, {
            method: 'PATCH',
            body: JSON.stringify({ posicion_x, posicion_y }),
        });
    }

    async deleteNote(id) {
        return this.request(`/notas/${id}`, {
            method: 'DELETE',
        });
    }
}

const api = new API();
