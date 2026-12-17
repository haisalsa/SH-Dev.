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
public class ProjectsController : ControllerBase
{
    private readonly ProjectService _projectService;

    public ProjectsController(ProjectService projectService)
    {
        _projectService = projectService;
    }

    [HttpGet]
    [AllowAnonymous]
    public async Task<IActionResult> GetProjects()
    {
        var projects =
            await _projectService.GetProjectsAsync();

        if (!User.IsInRole("Admin"))
        {
            var publishedProjects = projects
                .Where(p => p.IsPublished)
                .ToList();

            foreach (var project in publishedProjects)
            {
                project.Skills = project.Skills
                    .Where(s => s.IsPublished)
                    .ToList();
            }

            return Ok(publishedProjects);
        }

        return Ok(projects);
    }

    [HttpGet("{id:int}")]
    [AllowAnonymous]
    public async Task<IActionResult> GetProject(int id)
    {
        var project =
            await _projectService.GetProjectAsync(id);

        if (project == null)
            return NotFound();

        if (!User.IsInRole("Admin"))
        {
            if (!project.IsPublished)
                return NotFound();

            project.Skills = project.Skills
                .Where(s => s.IsPublished)
                .ToList();
        }

        return Ok(project);
    }

    [HttpGet("slug/{slug}")]
    [AllowAnonymous]
    public async Task<IActionResult> GetProjectBySlug(string slug)
    {
        var project =
            await _projectService.GetProjectBySlugAsync(slug);

        if (project == null)
            return NotFound();

        if (!User.IsInRole("Admin"))
        {
            if (!project.IsPublished)
                return NotFound();

            project.Skills = project.Skills
                .Where(s => s.IsPublished)
                .ToList();
        }

        return Ok(project);
    }

    [HttpPost]
    public async Task<IActionResult> AddProject(SaveProjectDto dto)
    {
        try
        {
            var created = await _projectService.AddProjectAsync(dto);

            return CreatedAtAction(
                nameof(GetProject),
                new { id = created.Id },
                created);
        }
        catch (ArgumentException ex)
        {
            return BadRequest(ex.Message);
        }
        catch (DbUpdateException ex)
            when (ex.InnerException is PostgresException pg
            && pg.SqlState == PostgresErrorCodes.UniqueViolation)
        {
            return Conflict("Project slug already exists.");
        }
    }

    [HttpPut("{id:int}")]
    public async Task<IActionResult> UpdateProject(
        int id, SaveProjectDto dto)
    {
        try
        {
            if (!await _projectService.UpdateProjectAsync(id, dto))
                return NotFound();

            return NoContent();
        }
        catch (ArgumentException ex)
        {
            return BadRequest(ex.Message);
        }
        catch (DbUpdateException ex)
            when (ex.InnerException is PostgresException pg
            && pg.SqlState == PostgresErrorCodes.UniqueViolation)
        {
            return Conflict("Project slug already exists.");
        }
    }

    [HttpDelete("{id:int}")]
    public async Task<IActionResult> DeleteProject(int id)
    {
        if (!await _projectService.DeleteProjectAsync(id))
            return NotFound();

        return NoContent();
    }
}
