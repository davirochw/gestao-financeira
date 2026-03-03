namespace GastosResidenciais.API.Exceptions;

// Exceção para erros de negócio — permite retornar códigos HTTP específicos com mensagem amigável
public class ApiException : Exception
{
    public int StatusCode { get; }

    public ApiException(string message, int statusCode = 400) : base(message)
    {
        StatusCode = statusCode;
    }
}
