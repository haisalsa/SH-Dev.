
using System.ComponentModel.DataAnnotations;

namespace SH.Dev.Api.DTOs;

public class SaveResumeDto
{
    [Required]
    [MaxLength(150)]
    public string FileName { get; set; } = string.Empty;

    [Required]
    [Url]
    public string FileUrl { get; set; } = string.Empty;

    public bool IsActive { get; set; } = true;
}
