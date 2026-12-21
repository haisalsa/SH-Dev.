using System.ComponentModel.DataAnnotations;

namespace SH.Dev.Api.DTOs;

public class SaveProfileDto
{
    [Required]
    [MaxLength(100)]
    public string FullName { get; set; } = string.Empty;

    [Required]
    [MaxLength(150)]
    public string Headline { get; set; } = string.Empty;

    public string ShortBio { get; set; } = string.Empty;

    public string AboutMe { get; set; } = string.Empty;

    public string? ProfileImageUrl { get; set; }

    public string? AboutImageUrl { get; set; }

    [Required]
    [EmailAddress]
    public string Email { get; set; } = string.Empty;

    public string Location { get; set; } = string.Empty;

    [Url]
    public string? GithubUrl { get; set; }

    [Url]
    public string? LinkedinUrl { get; set; }
}