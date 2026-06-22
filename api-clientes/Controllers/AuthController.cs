using Microsoft.AspNetCore.Mvc;

namespace ApiClientes.Controllers;

[ApiController]
[Route("api/[controller]")]
public class AuthController : ControllerBase
{
    private const string TokenValido = "token-simulado-xyz123";

    [HttpPost("login")]
    public IActionResult Login([FromBody] LoginRequest request)
    {
        if (request.Username == "admin" && request.Password == "1234")
        {
            return Ok(new
            {
                token = TokenValido,
                username = "Administrador"
            });
        }

        return BadRequest(new
        {
            message = "Usuario o clave incorrectos"
        });
    }

    [HttpPost("validate")]
    public IActionResult Validate([FromBody] ValidateRequest request)
    {
        return Ok(new
        {
            isValid = request.Token == TokenValido
        });
    }
}

public class LoginRequest
{
    public string Username { get; set; } = string.Empty;
    public string Password { get; set; } = string.Empty;
}

public class ValidateRequest
{
    public string Token { get; set; } = string.Empty;
}
