class NotaFiscalService {
    constructor() {
        this.baseUrl = 'http://localhost:5000/api/notafiscal';
    }

    async cadastrar(nota) {
        try {
            const response = await $.ajax({
                url: this.baseUrl,
                method: 'POST',
                contentType: 'application/json',
                data: JSON.stringify(nota)
            });
            return { success: true, data: response };
        } catch (xhr) {
            return { success: false, error: this.tratarErro(xhr) };
        }
    }

    async listar() {
        try {
            const response = await $.ajax({
                url: this.baseUrl,
                method: 'GET'
            });
            return { success: true, data: response };
        } catch (xhr) {
            return { success: false, error: 'Erro ao carregar notas' };
        }
    }

    tratarErro(xhr) {
        if (xhr.responseText) {
            return xhr.responseText;
        }
        return 'Erro ao cadastrar nota';
    }
}
