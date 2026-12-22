using System.ComponentModel.DataAnnotations;

namespace SH.Dev.Api.DTOs;

public class SaveProjectImageDto : IValidatableObject
{
    [Required]
    public string ImageUrl { get; set; } = string.Empty;

    [MaxLength(200)]
    public string? Caption { get; set; }

    [Range(0, int.MaxValue)]
    public int DisplayOrder { get; set; }

    public IEnumerable<ValidationResult> Validate(
        ValidationContext validationContext)
    {
        if (!ImagePathValidator.IsValid(ImageUrl, "gallery"))
        {
            yield return new ValidationResult(
                "Invalid gallery image path.",
                new[] { nameof(ImageUrl) });
        }
    }
}