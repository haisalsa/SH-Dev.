namespace SH.Dev.Api.DTOs;

public class ProfileDto
{
    public int Id { get; set; }

    public string FullName { get; set; } = string.Empty;

    public string Headline { get; set; } = string.Empty;

    public string ShortBio { get; set; } = string.Empty;

    public string AboutMe { get; set; } = string.Empty;

    public string? ProfileImageUrl { get; set; }

    public string? AboutImageUrl { get; set; }

    public string Email { get; set; } = string.Empty;

    public string Location { get; set; } = string.Empty;

    public string? GithubUrl { get; set; }

    public string? LinkedinUrl { get; set; }

    public DateTime UpdatedAt { get; set; }
}