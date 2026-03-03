namespace GastosResidenciais.API.Models;

// Ao remover uma pessoa, todas as suas transações são deletadas (cascade configurado no DbContext)
public class Pessoa
{
    public Guid Id { get; set; } = Guid.NewGuid();
    public string Nome { get; set; } = string.Empty;

    // Regra: menores de 18 anos só podem ter transações do tipo Despesa
    public int Idade { get; set; }

    public ICollection<Transacao> Transacoes { get; set; } = new List<Transacao>();
}
