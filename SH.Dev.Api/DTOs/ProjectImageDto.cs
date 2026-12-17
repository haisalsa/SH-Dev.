
namespace SH.Dev.Api.DTOs;

public class ProjectImageDto
{
    public int Id { get; set; }

    public string ImageUrl { get; set; } = string.Empty;

    public string? Caption { get; set; }

    public int DisplayOrder { get; set; }
}
