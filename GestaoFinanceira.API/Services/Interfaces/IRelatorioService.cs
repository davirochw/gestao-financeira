using GastosResidenciais.API.DTOs.Relatorios;

namespace GastosResidenciais.API.Services.Interfaces;

public interface IRelatorioService
{
    Task<RelatoriosPessoasDto> RelatorioPessoasAsync();
    Task<RelatoriosCategoriasDto> RelatorioCategoriasAsync();
}
