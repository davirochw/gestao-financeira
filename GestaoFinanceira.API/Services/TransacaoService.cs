using GastosResidenciais.API.Data;
using GastosResidenciais.API.DTOs.Transacao;
using GastosResidenciais.API.Exceptions;
using GastosResidenciais.API.Models;
using GastosResidenciais.API.Services.Interfaces;
using Microsoft.EntityFrameworkCore;

namespace GastosResidenciais.API.Services;

public class TransacaoService : ITransacaoService
{
    private readonly AppDbContext _db;

    public TransacaoService(AppDbContext db)
    {
        _db = db;
    }

    public async Task<IEnumerable<TransacaoResponseDto>> ListarAsync()
    {
        return await _db.Transacoes
            .Include(t => t.Pessoa)
            .Include(t => t.Categoria)
            .OrderBy(t => t.Descricao)
            .Select(t => new TransacaoResponseDto(
                t.Id,
                t.Descricao,
                t.Valor,
                t.Tipo,
                t.Tipo.ToString(),
                t.CategoriaId,
                t.Categoria.Descricao,
                t.PessoaId,
                t.Pessoa.Nome
            ))
            .ToListAsync();
    }

    public async Task<TransacaoResponseDto?> BuscarPorIdAsync(Guid id)
    {
        var t = await _db.Transacoes
            .Include(t => t.Pessoa)
            .Include(t => t.Categoria)
            .FirstOrDefaultAsync(t => t.Id == id);

        if (t is null) return null;

        return new TransacaoResponseDto(
            t.Id, t.Descricao, t.Valor, t.Tipo, t.Tipo.ToString(),
            t.CategoriaId, t.Categoria.Descricao, t.PessoaId, t.Pessoa.Nome
        );
    }

    public async Task<TransacaoResponseDto> CriarAsync(CriarTransacaoDto dto)
    {
        var pessoa = await _db.Pessoas.FindAsync(dto.PessoaId)
            ?? throw new ApiException($"Pessoa com ID '{dto.PessoaId}' não encontrada.", 404);

        var categoria = await _db.Categorias.FindAsync(dto.CategoriaId)
            ?? throw new ApiException($"Categoria com ID '{dto.CategoriaId}' não encontrada.", 404);

        // Regra: menor de 18 anos só pode ter transações do tipo Despesa
        if (pessoa.Idade < 18 && dto.Tipo == TipoTransacao.Receita)
        {
            throw new ApiException(
                $"'{pessoa.Nome}' tem {pessoa.Idade} anos. Menores de 18 só podem ter Despesas.",
                422);
        }

        // Regra: categoria deve ser compatível com o tipo da transação
        var compativel = dto.Tipo switch
        {
            TipoTransacao.Despesa => categoria.Finalidade == Finalidade.Despesa || categoria.Finalidade == Finalidade.Ambas,
            TipoTransacao.Receita => categoria.Finalidade == Finalidade.Receita || categoria.Finalidade == Finalidade.Ambas,
            _ => false
        };

        if (!compativel)
        {
            throw new ApiException(
                $"A categoria '{categoria.Descricao}' (finalidade: {categoria.Finalidade}) " +
                $"não pode ser usada em transações do tipo '{dto.Tipo}'.",
                422);
        }

        var transacao = new Transacao
        {
            Descricao = dto.Descricao,
            Valor = dto.Valor,
            Tipo = dto.Tipo,
            CategoriaId = dto.CategoriaId,
            PessoaId = dto.PessoaId
        };

        _db.Transacoes.Add(transacao);
        await _db.SaveChangesAsync();

        return new TransacaoResponseDto(
            transacao.Id, transacao.Descricao, transacao.Valor, transacao.Tipo,
            transacao.Tipo.ToString(), categoria.Id, categoria.Descricao, pessoa.Id, pessoa.Nome
        );
    }
}
