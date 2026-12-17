
using System.ComponentModel.DataAnnotations;

namespace SH.Dev.Api.Models;

public class ProjectImage
{
    public int Id { get; set; }

    public int ProjectId { get; set; }

    public Project Project { get; set; } = null!;

    public string ImageUrl { get; set; } = string.Empty;

    [MaxLength(200)]
    public string? Caption { get; set; }

    public int DisplayOrder { get; set; }
}
