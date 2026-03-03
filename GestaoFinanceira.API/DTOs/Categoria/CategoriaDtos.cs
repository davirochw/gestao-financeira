using GastosResidenciais.API.Models;

namespace GastosResidenciais.API.DTOs.Categoria;

public record CriarCategoriaDto(string Descricao, Finalidade Finalidade);

public record CategoriaResponseDto(
    Guid Id,
    string Descricao,
    Finalidade Finalidade,
    string FinalidadeDescricao
);
