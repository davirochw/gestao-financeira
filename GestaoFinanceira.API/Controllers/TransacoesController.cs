using GastosResidenciais.API.DTOs.Transacao;
using GastosResidenciais.API.Services.Interfaces;
using Microsoft.AspNetCore.Mvc;

namespace GastosResidenciais.API.Controllers;

/// <summary>
/// Gerenciamento de transações.
/// Regras: menor de 18 só pode ter Despesa; categoria deve ser compatível com o tipo.
/// </summary>
[ApiController]
[Route("api/[controller]")]
[Produces("application/json")]
public class TransacoesController : ControllerBase
{
    private readonly ITransacaoService _service;

    public TransacoesController(ITransacaoService service)
    {
        _service = service;
    }

    /// <summary>Lista todas as transações com dados de pessoa e categoria.</summary>
    [HttpGet]
    [ProducesResponseType(typeof(IEnumerable<TransacaoResponseDto>), 200)]
    public async Task<IActionResult> Listar()
    {
        return Ok(await _service.ListarAsync());
    }

    /// <summary>Busca transação pelo ID.</summary>
    [HttpGet("{id:guid}")]
    [ProducesResponseType(typeof(TransacaoResponseDto), 200)]
    [ProducesResponseType(404)]
    public async Task<IActionResult> BuscarPorId(Guid id)
    {
        var transacao = await _service.BuscarPorIdAsync(id);
        if (transacao is null) return NotFound(new { message = $"Transação '{id}' não encontrada." });
        return Ok(transacao);
    }

    /// <summary>Cria uma transação aplicando todas as regras de negócio. Retorna 422 se alguma regra for violada.</summary>
    [HttpPost]
    [ProducesResponseType(typeof(TransacaoResponseDto), 201)]
    [ProducesResponseType(400)]
    [ProducesResponseType(404)]
    [ProducesResponseType(422)]
    public async Task<IActionResult> Criar([FromBody] CriarTransacaoDto dto)
    {
        var transacao = await _service.CriarAsync(dto);
        return CreatedAtAction(nameof(BuscarPorId), new { id = transacao.Id }, transacao);
    }
}
