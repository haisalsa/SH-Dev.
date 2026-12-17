
using System.ComponentModel.DataAnnotations;

namespace SH.Dev.Api.Models;

public class Project
{
    public int Id { get; set; }

    [MaxLength(150)]
    public string Title { get; set; } = string.Empty;

    [MaxLength(150)]
    public string Slug { get; set; } = string.Empty;

    [MaxLength(300)]
    public string ShortDescription { get; set; } = string.Empty;

    public string Description { get; set; } = string.Empty;

    [MaxLength(100)]
    public string Category { get; set; } = string.Empty;

    [MaxLength(100)]
    public string Role { get; set; } = string.Empty;

    public string? ThumbnailUrl { get; set; }

    public string? GithubUrl { get; set; }

    public string? DemoUrl { get; set; }

    public string? VideoUrl { get; set; }

    public DateOnly? StartDate { get; set; }

    public DateOnly? EndDate { get; set; }

    public bool IsFeatured { get; set; }

    public bool IsPublished { get; set; } = true;

    public int DisplayOrder { get; set; }

    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

    public DateTime UpdatedAt { get; set; } = DateTime.UtcNow;

    public ICollection<ProjectSkill> ProjectSkills { get; set; }
        = new List<ProjectSkill>();

    public ICollection<ProjectImage> ProjectImages { get; set; }
        = new List<ProjectImage>();
}
