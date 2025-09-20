
class App {
    constructor() {
        this.notaFiscalService = new NotaFiscalService();
        this.notifications = Notifications;
        this.init();
    }

    async init() {
        this.notaFiscalTable = new NotaFiscalTable();
        this.notaFiscalForm = new NotaFiscalForm(this.notaFiscalService, this.notifications);
        
        this.bindEvents();
        
        await this.carregarNotas();
    }

    bindEvents() {
        $(document).on('notaCadastrada', () => {
            this.carregarNotas();
        });
    }

    async carregarNotas() {
        const resultado = await this.notaFiscalService.listar();
        
        if (resultado.success) {
            this.notaFiscalTable.exibir(resultado.data);
        } else {
            this.notifications.mostrar(resultado.error, 'danger');
        }
    }
}

$(document).ready(() => {
    new App();
});
