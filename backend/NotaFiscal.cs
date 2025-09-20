
using System;

namespace NotaFiscalAPI.Models
{
    public class NotaFiscal
    {
        public int Numero { get; set; }
        public string Cliente { get; set; } = string.Empty;
        public decimal Valor { get; set; }
        public DateTime DataEmissao { get; set; }
        public DateTime DataCadastro { get; set; }
    }
}
