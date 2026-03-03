using GastosResidenciais.API.DTOs.Relatorios;
using GastosResidenciais.API.Services.Interfaces;
using Microsoft.AspNetCore.Mvc;

namespace GastosResidenciais.API.Controllers;

/// <summary>Relatórios financeiros por pessoa e por categoria.</summary>
[ApiController]
[Route("api/[controller]")]
[Produces("application/json")]
public class RelatoriosController : ControllerBase
{
    private readonly IRelatorioService _service;

    public RelatoriosController(IRelatorioService service)
    {
        _service = service;
    }

    /// <summary>Totais de receitas, despesas e saldo por pessoa + totais gerais.</summary>
    [HttpGet("pessoas")]
    [ProducesResponseType(typeof(RelatoriosPessoasDto), 200)]
    public async Task<IActionResult> RelatorioPessoas()
    {
        return Ok(await _service.RelatorioPessoasAsync());
    }

    /// <summary>Totais de receitas, despesas e saldo por categoria + totais gerais.</summary>
    [HttpGet("categorias")]
    [ProducesResponseType(typeof(RelatoriosCategoriasDto), 200)]
    public async Task<IActionResult> RelatorioCategorias()
    {
        return Ok(await _service.RelatorioCategoriasAsync());
    }
}
