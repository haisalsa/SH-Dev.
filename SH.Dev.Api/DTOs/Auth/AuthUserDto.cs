
namespace SH.Dev.Api.DTOs.Auth;

public class AuthUserDto
{
    public string Id { get; set; } = string.Empty;

    public string FullName { get; set; } = string.Empty;

    public string Email { get; set; } = string.Empty;

    public IList<string> Roles { get; set; } =
        new List<string>();
}
