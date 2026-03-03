using GastosResidenciais.API.DTOs.Transacao;

namespace GastosResidenciais.API.Services.Interfaces;

public interface ITransacaoService
{
    Task<IEnumerable<TransacaoResponseDto>> ListarAsync();
    Task<TransacaoResponseDto?> BuscarPorIdAsync(Guid id);
    Task<TransacaoResponseDto> CriarAsync(CriarTransacaoDto dto);
}
