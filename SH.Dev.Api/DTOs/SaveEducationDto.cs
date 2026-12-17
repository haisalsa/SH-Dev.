
using System.ComponentModel.DataAnnotations;

namespace SH.Dev.Api.DTOs;

public class SaveEducationDto : IValidatableObject
{
    [Required]
    [MaxLength(150)]
    public string Institution { get; set; } = string.Empty;

    [Required]
    [MaxLength(150)]
    public string Qualification { get; set; } = string.Empty;

    [Required]
    [MaxLength(150)]
    public string FieldOfStudy { get; set; } = string.Empty;

    [Required]
    public DateOnly? StartDate { get; set; }

    public DateOnly? EndDate { get; set; }

    public string Description { get; set; } = string.Empty;

    [Range(0, int.MaxValue)]
    public int DisplayOrder { get; set; }

    public bool IsPublished { get; set; } = true;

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
