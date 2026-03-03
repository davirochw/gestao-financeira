using GastosResidenciais.API.DTOs.Pessoa;
using GastosResidenciais.API.Services.Interfaces;
using Microsoft.AspNetCore.Mvc;

namespace GastosResidenciais.API.Controllers;

/// <summary>CRUD de pessoas. Deletar remove todas as transações associadas (cascade).</summary>
[ApiController]
[Route("api/[controller]")]
[Produces("application/json")]
public class PessoasController : ControllerBase
{
    private readonly IPessoaService _service;

    public PessoasController(IPessoaService service)
    {
        _service = service;
    }

    /// <summary>Lista todas as pessoas.</summary>
    [HttpGet]
    [ProducesResponseType(typeof(IEnumerable<PessoaResponseDto>), 200)]
    public async Task<IActionResult> Listar()
    {
        return Ok(await _service.ListarAsync());
    }

    /// <summary>Busca pessoa pelo ID.</summary>
    [HttpGet("{id:guid}")]
    [ProducesResponseType(typeof(PessoaResponseDto), 200)]
    [ProducesResponseType(404)]
    public async Task<IActionResult> BuscarPorId(Guid id)
    {
        var pessoa = await _service.BuscarPorIdAsync(id);
        if (pessoa is null) return NotFound(new { message = $"Pessoa '{id}' não encontrada." });
        return Ok(pessoa);
    }

    /// <summary>Cria uma nova pessoa.</summary>
    [HttpPost]
    [ProducesResponseType(typeof(PessoaResponseDto), 201)]
    [ProducesResponseType(400)]
    public async Task<IActionResult> Criar([FromBody] CriarPessoaDto dto)
    {
        var pessoa = await _service.CriarAsync(dto);
        return CreatedAtAction(nameof(BuscarPorId), new { id = pessoa.Id }, pessoa);
    }

    /// <summary>Atualiza os dados de uma pessoa.</summary>
    [HttpPut("{id:guid}")]
    [ProducesResponseType(typeof(PessoaResponseDto), 200)]
    [ProducesResponseType(404)]
    public async Task<IActionResult> Atualizar(Guid id, [FromBody] AtualizarPessoaDto dto)
    {
        return Ok(await _service.AtualizarAsync(id, dto));
    }

    /// <summary>Remove a pessoa e todas as suas transações.</summary>
    [HttpDelete("{id:guid}")]
    [ProducesResponseType(204)]
    [ProducesResponseType(404)]
    public async Task<IActionResult> Deletar(Guid id)
    {
        await _service.DeletarAsync(id);
        return NoContent();
    }
}
