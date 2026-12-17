
using System.ComponentModel.DataAnnotations;

namespace SH.Dev.Api.DTOs;

public class UpdateMessageStatusDto
{
    [Required]
    public bool? IsRead { get; set; }
}
