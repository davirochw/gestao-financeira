using FluentValidation;
using GastosResidenciais.API.DTOs.Pessoa;

namespace GastosResidenciais.API.Validators;

public class CriarPessoaValidator : AbstractValidator<CriarPessoaDto>
{
    public CriarPessoaValidator()
    {
        RuleFor(x => x.Nome)
            .NotEmpty().WithMessage("O nome é obrigatório.")
            .MaximumLength(200).WithMessage("O nome deve ter no máximo 200 caracteres.");

        RuleFor(x => x.Idade)
            .GreaterThanOrEqualTo(0).WithMessage("A idade deve ser maior ou igual a zero.")
            .LessThanOrEqualTo(150).WithMessage("Idade inválida.");
    }
}

public class AtualizarPessoaValidator : AbstractValidator<AtualizarPessoaDto>
{
    public AtualizarPessoaValidator()
    {
        RuleFor(x => x.Nome)
            .NotEmpty().WithMessage("O nome é obrigatório.")
            .MaximumLength(200).WithMessage("O nome deve ter no máximo 200 caracteres.");

        RuleFor(x => x.Idade)
            .GreaterThanOrEqualTo(0).WithMessage("A idade deve ser maior ou igual a zero.")
            .LessThanOrEqualTo(150).WithMessage("Idade inválida.");
    }
}
