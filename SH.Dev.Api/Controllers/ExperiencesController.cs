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
public class ExperiencesController : ControllerBase
{
    private readonly ExperienceService _experienceService;

    public ExperiencesController(
        ExperienceService experienceService)
    {
        _experienceService = experienceService;
    }
    [HttpGet]
    [AllowAnonymous]
    public async Task<IActionResult> GetExperiences()
    {
        var experiences =
            await _experienceService.GetExperiencesAsync();

        if (!User.IsInRole("Admin"))
        {
            return Ok(experiences.Where(e => e.IsPublished));
        }

        return Ok(experiences);
    }

    [HttpGet("{id:int}")]
    [AllowAnonymous]
    public async Task<IActionResult> GetExperience(int id)
    {
        var experience =
            await _experienceService.GetExperienceAsync(id);

        if (experience == null)
            return NotFound();

        if (!experience.IsPublished && !User.IsInRole("Admin"))
            return NotFound();

        return Ok(experience);
    }

    [HttpPost]
    public async Task<IActionResult> AddExperience(
        SaveExperienceDto dto)
    {
        var created = await _experienceService.AddExperienceAsync(dto);

        return CreatedAtAction(
            nameof(GetExperience),
            new { id = created.Id },
            created);
    }

    [HttpPut("{id}")]
    public async Task<IActionResult> UpdateExperience(
        int id, SaveExperienceDto dto)
    {
        if (!await _experienceService.UpdateExperienceAsync(id, dto))
            return NotFound();

        return NoContent();
    }

    [HttpDelete("{id}")]
    public async Task<IActionResult> DeleteExperience(int id)
    {
        if (!await _experienceService.DeleteExperienceAsync(id))
            return NotFound();

        return NoContent();
    }
}
