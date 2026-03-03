namespace GastosResidenciais.API.DTOs.Pessoa;

public record CriarPessoaDto(string Nome, int Idade);
public record AtualizarPessoaDto(string Nome, int Idade);
public record PessoaResponseDto(Guid Id, string Nome, int Idade);
