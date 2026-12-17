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
public class EducationsController : ControllerBase
{
    private readonly EducationService _educationService;

    public EducationsController(
        EducationService educationService)
    {
        _educationService = educationService;
    }

    [HttpGet]
    [AllowAnonymous]
    public async Task<IActionResult> GetEducations()
    {
        var educations =
            await _educationService.GetEducationsAsync();

        if (!User.IsInRole("Admin"))
        {
            return Ok(educations.Where(e => e.IsPublished));
        }

        return Ok(educations);
    }

    [HttpGet("{id:int}")]
    [AllowAnonymous]
    public async Task<IActionResult> GetEducation(int id)
    {
        var education =
            await _educationService.GetEducationAsync(id);

        if (education == null)
            return NotFound();

        if (!education.IsPublished && !User.IsInRole("Admin"))
            return NotFound();

        return Ok(education);
    }

    [HttpPost]
    public async Task<IActionResult> AddEducation(
        SaveEducationDto dto)
    {
        var created = await _educationService.AddEducationAsync(dto);

        return CreatedAtAction(
            nameof(GetEducation),
            new { id = created.Id },
            created);
    }

    [HttpPut("{id}")]
    public async Task<IActionResult> UpdateEducation(
        int id, SaveEducationDto dto)
    {
        if (!await _educationService.UpdateEducationAsync(id, dto))
            return NotFound();

        return NoContent();
    }

    [HttpDelete("{id}")]
    public async Task<IActionResult> DeleteEducation(int id)
    {
        if (!await _educationService.DeleteEducationAsync(id))
            return NotFound();

        return NoContent();
    }
}
