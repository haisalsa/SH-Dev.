namespace SH.Dev.Api.DTOs;

public class SkillDto
{
    public int Id { get; set; }

    public string Name { get; set; } = string.Empty;

    public string Category { get; set; } = string.Empty;

    public string? IconUrl { get; set; }

    public int DisplayOrder { get; set; }

    public bool IsPublished { get; set; } = true;
}