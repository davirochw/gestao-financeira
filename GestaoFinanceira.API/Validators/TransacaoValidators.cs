using FluentValidation;
using GastosResidenciais.API.DTOs.Transacao;

namespace GastosResidenciais.API.Validators;

// Valida apenas formato; as regras de negócio ficam no TransacaoService
public class CriarTransacaoValidator : AbstractValidator<CriarTransacaoDto>
{
    public CriarTransacaoValidator()
    {
        RuleFor(x => x.Descricao)
            .NotEmpty().WithMessage("A descrição é obrigatória.")
            .MaximumLength(400).WithMessage("A descrição deve ter no máximo 400 caracteres.");

        RuleFor(x => x.Valor)
            .GreaterThan(0).WithMessage("O valor deve ser maior que zero.");

        RuleFor(x => x.Tipo)
            .IsInEnum().WithMessage("Tipo inválido. Use: 1=Despesa, 2=Receita.");

        RuleFor(x => x.CategoriaId)
            .NotEmpty().WithMessage("A categoria é obrigatória.");

        RuleFor(x => x.PessoaId)
            .NotEmpty().WithMessage("A pessoa é obrigatória.");
    }
}
