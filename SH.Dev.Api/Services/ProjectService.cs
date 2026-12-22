
using Microsoft.EntityFrameworkCore;
using SH.Dev.Api.Data;
using SH.Dev.Api.Models;
using SH.Dev.Api.DTOs;

namespace SH.Dev.Api.Services;

public class ProjectService
{
    private readonly AppDbContext _context;

    public ProjectService(AppDbContext context)
    {
        _context = context;
    }
    private async Task<string> NormalizeCategoryAsync(string category)
    {
        var trimmedCategory = category.Trim();

        var existingCategories = await _context.Projects
            .OrderBy(p => p.Id)
            .Select(p => p.Category)
            .ToListAsync();

        var existingCategory = existingCategories
            .FirstOrDefault(c => string.Equals(
                c.Trim(),
                trimmedCategory,
                StringComparison.OrdinalIgnoreCase));

        return existingCategory?.Trim() ?? trimmedCategory;
    }

    private IQueryable<Project> ProjectQuery()
    {
        return _context.Projects
            .Include(p => p.ProjectSkills)
                .ThenInclude(ps => ps.Skill)
            .Include(p => p.ProjectImages);
    }

    private static ProjectDto MapToDto(Project project)
    {
        return new ProjectDto
        {
            Id = project.Id,
            Title = project.Title,
            Slug = project.Slug,
            ShortDescription = project.ShortDescription,
            Description = project.Description,
            Category = project.Category,
            ThumbnailUrl = project.ThumbnailUrl,
            GithubUrl = project.GithubUrl,
            DemoUrl = project.DemoUrl,
            VideoUrl = project.VideoUrl,
            Year = project.Year,
            IsFeatured = project.IsFeatured,
            IsPublished = project.IsPublished,
            DisplayOrder = project.DisplayOrder,
            CreatedAt = project.CreatedAt,
            UpdatedAt = project.UpdatedAt,

            Skills = project.ProjectSkills
                .OrderBy(ps => ps.Skill.DisplayOrder)
                .Select(ps => new SkillDto
                {
                    Id = ps.Skill.Id,
                    Name = ps.Skill.Name,
                    Category = ps.Skill.Category,
                    IconUrl = ps.Skill.IconUrl,
                    DisplayOrder = ps.Skill.DisplayOrder,
                    IsPublished = ps.Skill.IsPublished
                }).ToList(),

            Images = project.ProjectImages
                .OrderBy(pi => pi.DisplayOrder)
                .Select(pi => new ProjectImageDto
                {
                    Id = pi.Id,
                    ImageUrl = pi.ImageUrl,
                    Caption = pi.Caption,
                    DisplayOrder = pi.DisplayOrder
                }).ToList()
        };
    }

    private async Task ApplyDtoAsync(
    Project project, SaveProjectDto dto)
    {
        project.Title = dto.Title.Trim();
        project.Slug = dto.Slug;
        project.ShortDescription = dto.ShortDescription;
        project.Description = dto.Description;
        project.Category = await NormalizeCategoryAsync(dto.Category);
        project.ThumbnailUrl = dto.ThumbnailUrl;
        project.GithubUrl = dto.GithubUrl;
        project.DemoUrl = dto.DemoUrl;
        project.VideoUrl = dto.VideoUrl;
        project.Year = dto.Year;
        project.IsFeatured = dto.IsFeatured;
        project.IsPublished = dto.IsPublished;
        project.DisplayOrder = dto.DisplayOrder;
        project.UpdatedAt = DateTime.UtcNow;
    }

    private async Task ValidateSkillsAsync(List<int> skillIds)
    {
        var ids = skillIds.Distinct().ToList();

        var count = await _context.Skills
            .CountAsync(s => ids.Contains(s.Id));

        if (count != ids.Count)
            throw new ArgumentException(
                "One or more skill IDs do not exist.");
    }

    private void ApplyRelationships(
        Project project, SaveProjectDto dto)
    {
        var requestedIds = dto.SkillIds.Distinct().ToHashSet();

        var removedSkills = project.ProjectSkills
            .Where(ps => !requestedIds.Contains(ps.SkillId))
            .ToList();

        foreach (var skill in removedSkills)
        {
            project.ProjectSkills.Remove(skill);
            _context.ProjectSkills.Remove(skill);
        }

        var existingIds = project.ProjectSkills
            .Select(ps => ps.SkillId)
            .ToHashSet();

        foreach (var skillId in requestedIds.Except(existingIds))
        {
            project.ProjectSkills.Add(new ProjectSkill
            {
                SkillId = skillId
            });
        }

        _context.ProjectImages.RemoveRange(project.ProjectImages);
        project.ProjectImages.Clear();

        foreach (var image in dto.Images)
        {
            project.ProjectImages.Add(new ProjectImage
            {
                ImageUrl = image.ImageUrl,
                Caption = image.Caption,
                DisplayOrder = image.DisplayOrder
            });
        }
    }

    public async Task<List<ProjectDto>> GetProjectsAsync()
    {
        var projects = await ProjectQuery()
            .OrderBy(p => p.DisplayOrder)
            .ThenByDescending(p => p.CreatedAt)
            .ToListAsync();

        return projects.Select(MapToDto).ToList();
    }

    public async Task<ProjectDto?> GetProjectAsync(int id)
    {
        var project = await ProjectQuery()
            .FirstOrDefaultAsync(p => p.Id == id);

        return project == null ? null : MapToDto(project);
    }

    public async Task<ProjectDto?> GetProjectBySlugAsync(string slug)
    {
        var project = await ProjectQuery()
            .FirstOrDefaultAsync(p => p.Slug == slug);

        return project == null ? null : MapToDto(project);
    }

    public async Task<ProjectDto> AddProjectAsync(SaveProjectDto dto)
    {
        await ValidateSkillsAsync(dto.SkillIds);

        var project = new Project();

        await ApplyDtoAsync(project, dto);
        ApplyRelationships(project, dto);

        _context.Projects.Add(project);
        await _context.SaveChangesAsync();

        return (await GetProjectAsync(project.Id))!;
    }

    public async Task<bool> UpdateProjectAsync(
        int id, SaveProjectDto dto)
    {
        var project = await ProjectQuery()
            .FirstOrDefaultAsync(p => p.Id == id);

        if (project == null)
            return false;

        await ValidateSkillsAsync(dto.SkillIds);

        await ApplyDtoAsync(project, dto);
        ApplyRelationships(project, dto);

        await _context.SaveChangesAsync();

        return true;
    }

    public async Task<bool> DeleteProjectAsync(int id)
    {
        var project = await _context.Projects.FindAsync(id);

        if (project == null)
            return false;

        _context.Projects.Remove(project);
        await _context.SaveChangesAsync();

        return true;
    }
}
