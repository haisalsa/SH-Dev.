using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using SH.Dev.Api.DTOs;
using SH.Dev.Api.Services;

namespace SH.Dev.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
[Authorize(Roles = "Admin")]
[AutoValidateAntiforgeryToken]
[ResponseCache(
    NoStore = true,
    Location = ResponseCacheLocation.None)]
public class ProfileController : ControllerBase
{
    private readonly ProfileService _profileService;

    public ProfileController(ProfileService profileService)
    {
        _profileService = profileService;
    }

    [HttpGet]
    [AllowAnonymous]
    public async Task<IActionResult> GetProfile()
    {
        var profile = await _profileService.GetProfileAsync();

        if (profile == null)
            return NotFound();

        return Ok(profile);
    }

    [HttpPost]
    public async Task<IActionResult> CreateProfile(SaveProfileDto dto)
    {
        var profile = await _profileService.CreateProfileAsync(dto);

        if (profile == null)
            return Conflict("Profile already exists.");

        return CreatedAtAction(nameof(GetProfile), profile);
    }

    [HttpPut]
    public async Task<IActionResult> UpdateProfile(SaveProfileDto dto)
    {
        if (!await _profileService.UpdateProfileAsync(dto))
            return NotFound();

        return NoContent();
    }
}