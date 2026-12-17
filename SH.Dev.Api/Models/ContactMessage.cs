
using System.ComponentModel.DataAnnotations;

namespace SH.Dev.Api.Models;

public class ContactMessage
{
    public int Id { get; set; }

    [MaxLength(100)]
    public string SenderName { get; set; } = string.Empty;

    [MaxLength(254)]
    public string SenderEmail { get; set; } = string.Empty;

    [MaxLength(200)]
    public string Subject { get; set; } = string.Empty;

    [MaxLength(3000)]
    public string Message { get; set; } = string.Empty;

    public bool IsRead { get; set; } = false;

    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
}
