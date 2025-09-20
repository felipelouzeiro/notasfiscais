using Microsoft.AspNetCore.Mvc;
using NotaFiscalAPI.Models;
using System;
using System.Collections.Generic;
using System.Linq;

namespace NotaFiscalAPI.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class NotaFiscalController : ControllerBase
    {
        private static List<NotaFiscal> _notas = new List<NotaFiscal>();

        [HttpPost]
        public IActionResult AdicionarNota([FromBody] NotaFiscal nota)
        {
            if (nota.Valor <= 0)
                return BadRequest("Valor deve ser maior que zero");

            if (string.IsNullOrEmpty(nota.Cliente))
                return BadRequest("Cliente é obrigatório");

            if (nota.Numero <= 0)
                return BadRequest("Número da nota deve ser maior que zero");

            if (_notas.Any(n => n.Numero == nota.Numero))
                return BadRequest("Já existe uma nota com este número");

            nota.DataCadastro = DateTime.Now;
            _notas.Add(nota);

            return Ok(nota);
        }

        [HttpGet]
        public IActionResult ListarNotas()
        {
            return Ok(_notas.OrderByDescending(n => n.DataCadastro));
        }
    }
}
