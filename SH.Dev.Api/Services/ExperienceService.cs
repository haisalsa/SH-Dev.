
using Microsoft.EntityFrameworkCore;
using SH.Dev.Api.Data;
using SH.Dev.Api.Models;
using SH.Dev.Api.DTOs;

namespace SH.Dev.Api.Services;

public class ExperienceService
{
    private readonly AppDbContext _context;

    public ExperienceService(AppDbContext context)
    {
        _context = context;
    }

    private static ExperienceDto MapToDto(Experience experience)
    {
        return new ExperienceDto
        {
            Id = experience.Id,
            Company = experience.Company,
            Position = experience.Position,
            EmploymentType = experience.EmploymentType,
            Location = experience.Location,
            StartDate = experience.StartDate,
            EndDate = experience.EndDate,
            Description = experience.Description,
            DisplayOrder = experience.DisplayOrder,
            IsPublished = experience.IsPublished
        };
    }

    private static void ApplyDto(
        Experience experience, SaveExperienceDto dto)
    {
        experience.Company = dto.Company.Trim();
        experience.Position = dto.Position.Trim();
        experience.EmploymentType = dto.EmploymentType.Trim();
        experience.Location = dto.Location.Trim();
        experience.StartDate = dto.StartDate!.Value;
        experience.EndDate = dto.EndDate;
        experience.Description = dto.Description;
        experience.DisplayOrder = dto.DisplayOrder;
        experience.IsPublished = dto.IsPublished;
    }

    public async Task<List<ExperienceDto>> GetExperiencesAsync()
    {
        var experiences = await _context.Experiences
            .OrderBy(e => e.DisplayOrder)
            .ThenByDescending(e => e.StartDate)
            .ToListAsync();

        return experiences.Select(MapToDto).ToList();
    }

    public async Task<ExperienceDto?> GetExperienceAsync(int id)
    {
        var experience = await _context.Experiences.FindAsync(id);

        return experience == null ? null : MapToDto(experience);
    }

    public async Task<ExperienceDto> AddExperienceAsync(
        SaveExperienceDto dto)
    {
        var experience = new Experience();

        ApplyDto(experience, dto);

        _context.Experiences.Add(experience);
        await _context.SaveChangesAsync();

        return MapToDto(experience);
    }

    public async Task<bool> UpdateExperienceAsync(
        int id, SaveExperienceDto dto)
    {
        var experience = await _context.Experiences.FindAsync(id);

        if (experience == null)
            return false;

        ApplyDto(experience, dto);

        await _context.SaveChangesAsync();

        return true;
    }

    public async Task<bool> DeleteExperienceAsync(int id)
    {
        var experience = await _context.Experiences.FindAsync(id);

        if (experience == null)
            return false;

        _context.Experiences.Remove(experience);
        await _context.SaveChangesAsync();

        return true;
    }
}
