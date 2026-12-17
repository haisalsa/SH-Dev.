
using System.ComponentModel.DataAnnotations;

namespace SH.Dev.Api.DTOs;

public class SaveProjectImageDto
{
    [Required]
    [Url]
    public string ImageUrl { get; set; } = string.Empty;

    [MaxLength(200)]
    public string? Caption { get; set; }

    [Range(0, int.MaxValue)]
    public int DisplayOrder { get; set; }
}
