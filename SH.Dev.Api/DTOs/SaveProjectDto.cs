using System.ComponentModel.DataAnnotations;

namespace SH.Dev.Api.DTOs;

public class SaveProjectDto : IValidatableObject
{
    [Required]
    [MaxLength(150)]
    public string Title { get; set; } = string.Empty;

    [Required]
    [MaxLength(150)]
    [RegularExpression("^[a-z0-9]+(-[a-z0-9]+)*$")]
    public string Slug { get; set; } = string.Empty;

    [Required]
    [MaxLength(300)]
    public string ShortDescription { get; set; } = string.Empty;

    public string Description { get; set; } = string.Empty;

    [Required]
    [MaxLength(100)]
    public string Category { get; set; } = string.Empty;

    public string? ThumbnailUrl { get; set; }

    [Url]
    public string? GithubUrl { get; set; }

    [Url]
    public string? DemoUrl { get; set; }

    [Url]
    public string? VideoUrl { get; set; }

    [Required]
    [Range(1900, 2100)]
    public int? Year { get; set; }

    public bool IsFeatured { get; set; }

    public bool IsPublished { get; set; } = true;

    [Range(0, int.MaxValue)]
    public int DisplayOrder { get; set; }

    [Required]
    public List<int> SkillIds { get; set; } = new();

    [Required]
    public List<SaveProjectImageDto> Images { get; set; } = new();

    public IEnumerable<ValidationResult> Validate(
        ValidationContext validationContext)
    {
        if (!string.IsNullOrWhiteSpace(ThumbnailUrl)
            && !ImagePathValidator.IsValid(
                ThumbnailUrl, "thumbnails"))
        {
            yield return new ValidationResult(
                "Invalid thumbnail image path.",
                new[] { nameof(ThumbnailUrl) });
        }
    }
}