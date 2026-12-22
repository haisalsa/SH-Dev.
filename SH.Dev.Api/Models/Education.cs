using System.ComponentModel.DataAnnotations;

namespace SH.Dev.Api.Models;

public class Education
{
    public int Id { get; set; }

    [MaxLength(150)]
    public string Institution { get; set; } = string.Empty;

    public int StartYear { get; set; }

    public int? EndYear { get; set; }

    public string Description { get; set; } = string.Empty;

    public int DisplayOrder { get; set; }

    public bool IsPublished { get; set; } = true;
}