using System.ComponentModel.DataAnnotations;

namespace SH.Dev.Api.Models;

public class Skill
{
    public int Id { get; set; }

    [MaxLength(100)]
    public string Name { get; set; } = string.Empty;

    [MaxLength(50)]
    public string Category { get; set; } = string.Empty;

    public string? IconUrl { get; set; }

    public int DisplayOrder { get; set; }

    public bool IsPublished { get; set; } = true;

    public ICollection<ProjectSkill> ProjectSkills { get; set; }
    = new List<ProjectSkill>();
}