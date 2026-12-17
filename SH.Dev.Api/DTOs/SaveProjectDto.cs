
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

    [MaxLength(100)]
    public string Role { get; set; } = string.Empty;

    [Url]
    public string? ThumbnailUrl { get; set; }

    [Url]
    public string? GithubUrl { get; set; }

    [Url]
    public string? DemoUrl { get; set; }

    [Url]
    public string? VideoUrl { get; set; }

    public DateOnly? StartDate { get; set; }

    public DateOnly? EndDate { get; set; }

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
        if (StartDate.HasValue && EndDate.HasValue
            && EndDate.Value < StartDate.Value)
        {
            yield return new ValidationResult(
                "End date cannot be earlier than start date.",
                new[] { nameof(EndDate) });
        }
    }
}
