using GastosResidenciais.API.Data;
using GastosResidenciais.API.DTOs.Pessoa;
using GastosResidenciais.API.Exceptions;
using GastosResidenciais.API.Services.Interfaces;
using Microsoft.EntityFrameworkCore;

namespace GastosResidenciais.API.Services;

public class PessoaService : IPessoaService
{
    private readonly AppDbContext _db;

    public PessoaService(AppDbContext db)
    {
        _db = db;
    }

    public async Task<IEnumerable<PessoaResponseDto>> ListarAsync()
    {
        return await _db.Pessoas
            .OrderBy(p => p.Nome)
            .Select(p => new PessoaResponseDto(p.Id, p.Nome, p.Idade))
            .ToListAsync();
    }

    public async Task<PessoaResponseDto?> BuscarPorIdAsync(Guid id)
    {
        var pessoa = await _db.Pessoas.FindAsync(id);
        if (pessoa is null) return null;
        return new PessoaResponseDto(pessoa.Id, pessoa.Nome, pessoa.Idade);
    }

    public async Task<PessoaResponseDto> CriarAsync(CriarPessoaDto dto)
    {
        var pessoa = new Models.Pessoa { Nome = dto.Nome, Idade = dto.Idade };
        _db.Pessoas.Add(pessoa);
        await _db.SaveChangesAsync();
        return new PessoaResponseDto(pessoa.Id, pessoa.Nome, pessoa.Idade);
    }

    public async Task<PessoaResponseDto> AtualizarAsync(Guid id, AtualizarPessoaDto dto)
    {
        var pessoa = await _db.Pessoas.FindAsync(id)
            ?? throw new ApiException($"Pessoa com ID '{id}' não encontrada.", 404);

        pessoa.Nome = dto.Nome;
        pessoa.Idade = dto.Idade;
        await _db.SaveChangesAsync();

        return new PessoaResponseDto(pessoa.Id, pessoa.Nome, pessoa.Idade);
    }

    // Cascade delete: as transações da pessoa são removidas automaticamente pelo EF Core
    public async Task DeletarAsync(Guid id)
    {
        var pessoa = await _db.Pessoas.FindAsync(id)
            ?? throw new ApiException($"Pessoa com ID '{id}' não encontrada.", 404);

        _db.Pessoas.Remove(pessoa);
        await _db.SaveChangesAsync();
    }
}
