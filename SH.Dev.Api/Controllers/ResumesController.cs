using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Npgsql;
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
public class ResumesController : ControllerBase
{
    private readonly ResumeService _resumeService;

    public ResumesController(ResumeService resumeService)
    {
        _resumeService = resumeService;
    }

    [HttpGet]
    public async Task<IActionResult> GetResumes()
    {
        return Ok(await _resumeService.GetResumesAsync());
    }

    [HttpGet("{id:int}")]
    public async Task<IActionResult> GetResume(int id)
    {
        var resume = await _resumeService.GetResumeAsync(id);

        return resume == null ? NotFound() : Ok(resume);
    }

    [HttpGet("active")]
    [AllowAnonymous]
    public async Task<IActionResult> GetActiveResume()
    {
        var resume = await _resumeService.GetActiveResumeAsync();

        return resume == null ? NotFound() : Ok(resume);
    }

    [HttpPost]
    public async Task<IActionResult> AddResume(SaveResumeDto dto)
    {
        try
        {
            var created = await _resumeService.AddResumeAsync(dto);

            return CreatedAtAction(
                nameof(GetResume),
                new { id = created.Id },
                created);
        }
        catch (DbUpdateException ex)
            when (ex.InnerException is PostgresException pg
            && pg.SqlState == PostgresErrorCodes.UniqueViolation)
        {
            return Conflict("Another resume is already active. Please retry.");
        }
    }

    [HttpPut("{id:int}")]
    public async Task<IActionResult> UpdateResume(
        int id, SaveResumeDto dto)
    {
        try
        {
            if (!await _resumeService.UpdateResumeAsync(id, dto))
                return NotFound();

            return NoContent();
        }
        catch (DbUpdateException ex)
            when (ex.InnerException is PostgresException pg
            && pg.SqlState == PostgresErrorCodes.UniqueViolation)
        {
            return Conflict("Another resume is already active. Please retry.");
        }
    }

    [HttpDelete("{id:int}")]
    public async Task<IActionResult> DeleteResume(int id)
    {
        if (!await _resumeService.DeleteResumeAsync(id))
            return NotFound();

        return NoContent();
    }
}
