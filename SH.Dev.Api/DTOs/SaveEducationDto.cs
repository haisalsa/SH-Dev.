using System.ComponentModel.DataAnnotations;

namespace SH.Dev.Api.DTOs;

public class SaveEducationDto : IValidatableObject
{
    [Required]
    [MaxLength(150)]
    public string Institution { get; set; } = string.Empty;

    [Required]
    [Range(1900, 2100)]
    public int? StartYear { get; set; }

    [Range(1900, 2100)]
    public int? EndYear { get; set; }

    public string Description { get; set; } = string.Empty;

    public int DisplayOrder { get; set; }

    public bool IsPublished { get; set; } = true;

    public IEnumerable<ValidationResult> Validate(
        ValidationContext validationContext)
    {
        if (StartYear.HasValue &&
            EndYear.HasValue &&
            EndYear.Value < StartYear.Value)
        {
            yield return new ValidationResult(
                "End year cannot be earlier than start year.",
                new[] { nameof(EndYear) });
        }
    }
}