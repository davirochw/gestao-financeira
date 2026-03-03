using GastosResidenciais.API.DTOs.Categoria;

namespace GastosResidenciais.API.Services.Interfaces;

public interface ICategoriaService
{
    Task<IEnumerable<CategoriaResponseDto>> ListarAsync();
    Task<CategoriaResponseDto?> BuscarPorIdAsync(Guid id);
    Task<CategoriaResponseDto> CriarAsync(CriarCategoriaDto dto);
}
