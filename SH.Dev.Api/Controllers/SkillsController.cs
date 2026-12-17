using Microsoft.AspNetCore.Authorization;
using Microsoft.EntityFrameworkCore;
using Npgsql;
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
public class SkillsController : ControllerBase
{
    private readonly SkillService _skillService;

    public SkillsController(SkillService skillService)
    {
        _skillService = skillService;
    }

    [HttpGet]
    [AllowAnonymous]
    public async Task<IActionResult> GetSkills()
    {
        var skills = await _skillService.GetSkillsAsync();

        if (!User.IsInRole("Admin"))
        {
            return Ok(skills.Where(s => s.IsPublished));
        }

        return Ok(skills);
    }

    [HttpGet("{id:int}")]
    [AllowAnonymous]
    public async Task<IActionResult> GetSkill(int id)
    {
        var skill = await _skillService.GetSkillAsync(id);

        if (skill == null)
            return NotFound();

        if (!skill.IsPublished && !User.IsInRole("Admin"))
            return NotFound();

        return Ok(skill);
    }

    [HttpPost]
    public async Task<IActionResult> AddSkill(CreateSkillDto dto)
    {
        try
        {
            var created = await _skillService.AddSkillAsync(dto);

            return CreatedAtAction(
                nameof(GetSkill),
                new { id = created.Id },
                created);
        }
        catch (DbUpdateException ex)
            when (ex.InnerException is PostgresException pg
            && pg.SqlState == PostgresErrorCodes.UniqueViolation)
        {
            return Conflict("Skill already exists.");
        }
    }

    [HttpPut("{id}")]
    public async Task<IActionResult> UpdateSkill(int id, UpdateSkillDto dto)
    {
        try
        {
            if (!await _skillService.UpdateSkillAsync(id, dto))
                return NotFound();

            return NoContent();
        }
        catch (DbUpdateException ex)
            when (ex.InnerException is PostgresException pg
            && pg.SqlState == PostgresErrorCodes.UniqueViolation)
        {
            return Conflict("Skill already exists.");
        }
    }

    [HttpDelete("{id}")]
    public async Task<IActionResult> DeleteSkill(int id)
    {
        if (!await _skillService.DeleteSkillAsync(id))
            return NotFound();

        return NoContent();
    }
}
