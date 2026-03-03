using GastosResidenciais.API.DTOs.Categoria;
using GastosResidenciais.API.Services.Interfaces;
using Microsoft.AspNetCore.Mvc;

namespace GastosResidenciais.API.Controllers;

/// <summary>CRUD de categorias (criação e listagem).</summary>
[ApiController]
[Route("api/[controller]")]
[Produces("application/json")]
public class CategoriasController : ControllerBase
{
    private readonly ICategoriaService _service;

    public CategoriasController(ICategoriaService service)
    {
        _service = service;
    }

    /// <summary>Lista todas as categorias.</summary>
    [HttpGet]
    [ProducesResponseType(typeof(IEnumerable<CategoriaResponseDto>), 200)]
    public async Task<IActionResult> Listar()
    {
        return Ok(await _service.ListarAsync());
    }

    /// <summary>Busca categoria pelo ID.</summary>
    [HttpGet("{id:guid}")]
    [ProducesResponseType(typeof(CategoriaResponseDto), 200)]
    [ProducesResponseType(404)]
    public async Task<IActionResult> BuscarPorId(Guid id)
    {
        var categoria = await _service.BuscarPorIdAsync(id);
        if (categoria is null) return NotFound(new { message = $"Categoria '{id}' não encontrada." });
        return Ok(categoria);
    }

    /// <summary>Cria uma nova categoria.</summary>
    [HttpPost]
    [ProducesResponseType(typeof(CategoriaResponseDto), 201)]
    [ProducesResponseType(400)]
    public async Task<IActionResult> Criar([FromBody] CriarCategoriaDto dto)
    {
        var categoria = await _service.CriarAsync(dto);
        return CreatedAtAction(nameof(BuscarPorId), new { id = categoria.Id }, categoria);
    }
}
