using GastosResidenciais.API.Models;

namespace GastosResidenciais.API.DTOs.Transacao;

public record CriarTransacaoDto(
    string Descricao,
    decimal Valor,
    TipoTransacao Tipo,
    Guid CategoriaId,
    Guid PessoaId
);

// Inclui nomes de pessoa e categoria para não precisar de joins extras no frontend
public record TransacaoResponseDto(
    Guid Id,
    string Descricao,
    decimal Valor,
    TipoTransacao Tipo,
    string TipoDescricao,
    Guid CategoriaId,
    string CategoriaNome,
    Guid PessoaId,
    string PessoaNome
);
