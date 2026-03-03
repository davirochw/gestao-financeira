using GastosResidenciais.API.Data;
using GastosResidenciais.API.DTOs.Categoria;
using GastosResidenciais.API.Services.Interfaces;
using Microsoft.EntityFrameworkCore;

namespace GastosResidenciais.API.Services;

public class CategoriaService : ICategoriaService
{
    private readonly AppDbContext _db;

    public CategoriaService(AppDbContext db)
    {
        _db = db;
    }

    public async Task<IEnumerable<CategoriaResponseDto>> ListarAsync()
    {
        return await _db.Categorias
            .OrderBy(c => c.Descricao)
            .Select(c => new CategoriaResponseDto(c.Id, c.Descricao, c.Finalidade, c.Finalidade.ToString()))
            .ToListAsync();
    }

    public async Task<CategoriaResponseDto?> BuscarPorIdAsync(Guid id)
    {
        var categoria = await _db.Categorias.FindAsync(id);
        if (categoria is null) return null;
        return new CategoriaResponseDto(categoria.Id, categoria.Descricao, categoria.Finalidade, categoria.Finalidade.ToString());
    }

    public async Task<CategoriaResponseDto> CriarAsync(CriarCategoriaDto dto)
    {
        var categoria = new Models.Categoria { Descricao = dto.Descricao, Finalidade = dto.Finalidade };
        _db.Categorias.Add(categoria);
        await _db.SaveChangesAsync();
        return new CategoriaResponseDto(categoria.Id, categoria.Descricao, categoria.Finalidade, categoria.Finalidade.ToString());
    }
}
