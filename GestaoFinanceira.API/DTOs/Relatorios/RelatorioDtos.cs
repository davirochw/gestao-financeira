namespace GastosResidenciais.API.DTOs.Relatorios;

public record ItemRelatorioPessoa(
    Guid PessoaId,
    string Nome,
    int Idade,
    decimal TotalReceitas,
    decimal TotalDespesas,
    decimal Saldo
);

public record RelatoriosPessoasDto(
    IEnumerable<ItemRelatorioPessoa> Pessoas,
    decimal TotalGeralReceitas,
    decimal TotalGeralDespesas,
    decimal SaldoLiquido
);

public record ItemRelatorioCategoria(
    Guid CategoriaId,
    string Descricao,
    string Finalidade,
    decimal TotalReceitas,
    decimal TotalDespesas,
    decimal Saldo
);

public record RelatoriosCategoriasDto(
    IEnumerable<ItemRelatorioCategoria> Categorias,
    decimal TotalGeralReceitas,
    decimal TotalGeralDespesas,
    decimal SaldoLiquido
);
