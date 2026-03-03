using FluentValidation;
using GastosResidenciais.API.DTOs.Categoria;

namespace GastosResidenciais.API.Validators;

public class CriarCategoriaValidator : AbstractValidator<CriarCategoriaDto>
{
    public CriarCategoriaValidator()
    {
        RuleFor(x => x.Descricao)
            .NotEmpty().WithMessage("A descrição é obrigatória.")
            .MaximumLength(400).WithMessage("A descrição deve ter no máximo 400 caracteres.");

        RuleFor(x => x.Finalidade)
            .IsInEnum().WithMessage("Finalidade inválida. Use: 1=Despesa, 2=Receita, 3=Ambas.");
    }
}
