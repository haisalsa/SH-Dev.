
using Microsoft.EntityFrameworkCore;
using SH.Dev.Api.Data;
using SH.Dev.Api.Models;
using SH.Dev.Api.DTOs;

namespace SH.Dev.Api.Services;

public class EducationService
{
    private readonly AppDbContext _context;

    public EducationService(AppDbContext context)
    {
        _context = context;
    }

    private static EducationDto MapToDto(Education education)
    {
        return new EducationDto
        {
            Id = education.Id,
            Institution = education.Institution,
            Qualification = education.Qualification,
            FieldOfStudy = education.FieldOfStudy,
            StartDate = education.StartDate,
            EndDate = education.EndDate,
            Description = education.Description,
            DisplayOrder = education.DisplayOrder,
            IsPublished = education.IsPublished
        };
    }

    private static void ApplyDto(
        Education education, SaveEducationDto dto)
    {
        education.Institution = dto.Institution.Trim();
        education.Qualification = dto.Qualification.Trim();
        education.FieldOfStudy = dto.FieldOfStudy.Trim();
        education.StartDate = dto.StartDate!.Value;
        education.EndDate = dto.EndDate;
        education.Description = dto.Description;
        education.DisplayOrder = dto.DisplayOrder;
        education.IsPublished = dto.IsPublished;
    }

    public async Task<List<EducationDto>> GetEducationsAsync()
    {
        var educations = await _context.Educations
            .OrderBy(e => e.DisplayOrder)
            .ThenByDescending(e => e.StartDate)
            .ToListAsync();

        return educations.Select(MapToDto).ToList();
    }

    public async Task<EducationDto?> GetEducationAsync(int id)
    {
        var education = await _context.Educations.FindAsync(id);

        return education == null ? null : MapToDto(education);
    }

    public async Task<EducationDto> AddEducationAsync(
        SaveEducationDto dto)
    {
        var education = new Education();

        ApplyDto(education, dto);

        _context.Educations.Add(education);
        await _context.SaveChangesAsync();

        return MapToDto(education);
    }

    public async Task<bool> UpdateEducationAsync(
        int id, SaveEducationDto dto)
    {
        var education = await _context.Educations.FindAsync(id);

        if (education == null)
            return false;

        ApplyDto(education, dto);

        await _context.SaveChangesAsync();

        return true;
    }

    public async Task<bool> DeleteEducationAsync(int id)
    {
        var education = await _context.Educations.FindAsync(id);

        if (education == null)
            return false;

        _context.Educations.Remove(education);
        await _context.SaveChangesAsync();

        return true;
    }
}
