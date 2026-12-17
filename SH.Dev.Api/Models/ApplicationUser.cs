
using Microsoft.AspNetCore.Identity;

namespace SH.Dev.Api.Models
{
    public class ApplicationUser : IdentityUser
    {
        public string FullName { get; set; } = string.Empty;
    }
}