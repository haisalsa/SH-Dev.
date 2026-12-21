using System.ComponentModel.DataAnnotations;

namespace SH.Dev.Api.Models;

public class Profile
{
    public int Id { get; set; }

    [MaxLength(100)]
    public string FullName { get; set; } = string.Empty;

    [MaxLength(150)]
    public string Headline { get; set; } = string.Empty;

    public string ShortBio { get; set; } = string.Empty;

    public string AboutMe { get; set; } = string.Empty;

    public string? ProfileImageUrl { get; set; }

    public string? AboutImageUrl { get; set; }

    public string Email { get; set; } = string.Empty;

    public string Location { get; set; } = string.Empty;

    public string? GithubUrl { get; set; }

    public string? LinkedinUrl { get; set; }

    public DateTime UpdatedAt { get; set; } = DateTime.UtcNow;
}