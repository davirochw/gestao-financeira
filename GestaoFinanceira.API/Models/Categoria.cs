namespace GastosResidenciais.API.Models;

public enum Finalidade
{
    Despesa = 1,
    Receita = 2,
    Ambas = 3
}

public class Categoria
{
    public Guid Id { get; set; } = Guid.NewGuid();
    public string Descricao { get; set; } = string.Empty;

    // Define em quais tipos de transação esta categoria pode ser usada
    public Finalidade Finalidade { get; set; }

    public ICollection<Transacao> Transacoes { get; set; } = new List<Transacao>();
}
