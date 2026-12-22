namespace SH.Dev.Api.DTOs;

public class EducationDto
{
    public int Id { get; set; }

    public string Institution { get; set; } = string.Empty;

    public int StartYear { get; set; }

    public int? EndYear { get; set; }

    public string Description { get; set; } = string.Empty;

    public int DisplayOrder { get; set; }

    public bool IsPublished { get; set; }
}