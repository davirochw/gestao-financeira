using GastosResidenciais.API.DTOs.Pessoa;

namespace GastosResidenciais.API.Services.Interfaces;

public interface IPessoaService
{
    Task<IEnumerable<PessoaResponseDto>> ListarAsync();
    Task<PessoaResponseDto?> BuscarPorIdAsync(Guid id);
    Task<PessoaResponseDto> CriarAsync(CriarPessoaDto dto);
    Task<PessoaResponseDto> AtualizarAsync(Guid id, AtualizarPessoaDto dto);
    Task DeletarAsync(Guid id);
}
