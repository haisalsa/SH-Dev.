
using System.ComponentModel.DataAnnotations;

namespace SH.Dev.Api.Models;

public class Resume
{
    public int Id { get; set; }

    [MaxLength(150)]
    public string FileName { get; set; } = string.Empty;

    public string FileUrl { get; set; } = string.Empty;

    public bool IsActive { get; set; } = true;

    public DateTime UploadedAt { get; set; } = DateTime.UtcNow;
}
