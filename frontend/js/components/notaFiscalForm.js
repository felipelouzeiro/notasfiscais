class NotaFiscalForm {
    constructor(notaFiscalService, notifications) {
        this.notaFiscalService = notaFiscalService;
        this.notifications = notifications;
        this.init();
    }

    init() {
        this.bindEvents();
    }

    bindEvents() {
        $('#formNota').on('submit', (e) => {
            e.preventDefault();
            this.cadastrar();
        });
    }

    async cadastrar() {
        const nota = this.obterDadosFormulario();
        
        const validacao = Validators.validarNota(nota);
        if (!validacao.valido) {
            this.notifications.mostrar(validacao.mensagem, 'warning');
            return;
        }

        const resultado = await this.notaFiscalService.cadastrar(nota);
        
        if (resultado.success) {
            this.limparFormulario();
            this.notifications.mostrar('Nota cadastrada com sucesso!', 'success');
            $(document).trigger('notaCadastrada');
        } else {
            this.notifications.mostrar(resultado.error, 'danger');
        }
    }

    obterDadosFormulario() {
        const numero = parseInt($('#numero').val());
        const valor = parseFloat($('#valor').val());
        
        return {
            numero: isNaN(numero) ? 0 : numero,
            cliente: $('#cliente').val(),
            valor: isNaN(valor) ? 0 : valor,
            dataEmissao: $('#dataEmissao').val()
        };
    }

    limparFormulario() {
        $('#formNota')[0].reset();
    }
}
