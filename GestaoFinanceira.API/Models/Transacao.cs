namespace GastosResidenciais.API.Models;

public enum TipoTransacao
{
    Despesa = 1,
    Receita = 2
}

public class Transacao
{
    public Guid Id { get; set; } = Guid.NewGuid();
    public string Descricao { get; set; } = string.Empty;
    public decimal Valor { get; set; }
    public TipoTransacao Tipo { get; set; }
    public Guid CategoriaId { get; set; }
    public Categoria Categoria { get; set; } = null!;
    public Guid PessoaId { get; set; }
    public Pessoa Pessoa { get; set; } = null!;
}
