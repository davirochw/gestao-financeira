using GastosResidenciais.API.Data;
using GastosResidenciais.API.DTOs.Relatorios;
using GastosResidenciais.API.Models;
using GastosResidenciais.API.Services.Interfaces;
using Microsoft.EntityFrameworkCore;

namespace GastosResidenciais.API.Services;

public class RelatorioService : IRelatorioService
{
    private readonly AppDbContext _db;

    public RelatorioService(AppDbContext db)
    {
        _db = db;
    }

    public async Task<RelatoriosPessoasDto> RelatorioPessoasAsync()
    {
        var pessoas = await _db.Pessoas
            .Include(p => p.Transacoes)
            .OrderBy(p => p.Nome)
            .ToListAsync();

        var itens = pessoas.Select(p =>
        {
            var receitas = p.Transacoes.Where(t => t.Tipo == TipoTransacao.Receita).Sum(t => t.Valor);
            var despesas = p.Transacoes.Where(t => t.Tipo == TipoTransacao.Despesa).Sum(t => t.Valor);

            return new ItemRelatorioPessoa(p.Id, p.Nome, p.Idade, receitas, despesas, receitas - despesas);
        }).ToList();

        var totalReceitas = itens.Sum(i => i.TotalReceitas);
        var totalDespesas = itens.Sum(i => i.TotalDespesas);

        return new RelatoriosPessoasDto(itens, totalReceitas, totalDespesas, totalReceitas - totalDespesas);
    }

    public async Task<RelatoriosCategoriasDto> RelatorioCategoriasAsync()
    {
        var categorias = await _db.Categorias
            .Include(c => c.Transacoes)
            .OrderBy(c => c.Descricao)
            .ToListAsync();

        var itens = categorias.Select(c =>
        {
            var receitas = c.Transacoes.Where(t => t.Tipo == TipoTransacao.Receita).Sum(t => t.Valor);
            var despesas = c.Transacoes.Where(t => t.Tipo == TipoTransacao.Despesa).Sum(t => t.Valor);

            return new ItemRelatorioCategoria(c.Id, c.Descricao, c.Finalidade.ToString(), receitas, despesas, receitas - despesas);
        }).ToList();

        var totalReceitas = itens.Sum(i => i.TotalReceitas);
        var totalDespesas = itens.Sum(i => i.TotalDespesas);

        return new RelatoriosCategoriasDto(itens, totalReceitas, totalDespesas, totalReceitas - totalDespesas);
    }
}
