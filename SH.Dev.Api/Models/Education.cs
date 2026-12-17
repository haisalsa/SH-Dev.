
using System.ComponentModel.DataAnnotations;

namespace SH.Dev.Api.Models;

public class Education
{
    public int Id { get; set; }

    [MaxLength(150)]
    public string Institution { get; set; } = string.Empty;

    [MaxLength(150)]
    public string Qualification { get; set; } = string.Empty;

    [MaxLength(150)]
    public string FieldOfStudy { get; set; } = string.Empty;

    public DateOnly StartDate { get; set; }

    public DateOnly? EndDate { get; set; }

    public string Description { get; set; } = string.Empty;

    public int DisplayOrder { get; set; }

    public bool IsPublished { get; set; } = true;
}
