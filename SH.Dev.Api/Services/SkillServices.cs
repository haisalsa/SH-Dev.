
using Microsoft.EntityFrameworkCore;
using SH.Dev.Api.Data;
using SH.Dev.Api.Models;
using SH.Dev.Api.DTOs;

namespace SH.Dev.Api.Services;

public class SkillService
{
    private readonly AppDbContext _context;

    public SkillService(AppDbContext context)
    {
        _context = context;
    }

    private static SkillDto MapToDto(Skill skill)
    {
        return new SkillDto
        {
            Id = skill.Id,
            Name = skill.Name,
            Category = skill.Category,
            IconUrl = skill.IconUrl,
            DisplayOrder = skill.DisplayOrder,
            IsPublished = skill.IsPublished
        };
    }

    public async Task<List<SkillDto>> GetSkillsAsync()
    {
        var skills = await _context.Skills
            .OrderBy(s => s.DisplayOrder)
            .ThenBy(s => s.Id)
            .ToListAsync();

        return skills.Select(MapToDto).ToList();
    }

    public async Task<SkillDto?> GetSkillAsync(int id)
    {
        var skill = await _context.Skills.FindAsync(id);

        return skill == null ? null : MapToDto(skill);
    }

    public async Task<SkillDto> AddSkillAsync(CreateSkillDto dto)
    {
        var skill = new Skill
        {
            Name = dto.Name.Trim(),
            Category = dto.Category.Trim(),
            IconUrl = dto.IconUrl,
            DisplayOrder = dto.DisplayOrder,
            IsPublished = dto.IsPublished
        };

        _context.Skills.Add(skill);
        await _context.SaveChangesAsync();

        return MapToDto(skill);
    }

    public async Task<bool> UpdateSkillAsync(int id, UpdateSkillDto dto)
    {
        var skill = await _context.Skills.FindAsync(id);

        if (skill == null)
            return false;

        skill.Name = dto.Name.Trim();
        skill.Category = dto.Category.Trim();
        skill.IconUrl = dto.IconUrl;
        skill.DisplayOrder = dto.DisplayOrder;
        skill.IsPublished = dto.IsPublished;

        await _context.SaveChangesAsync();

        return true;
    }

    public async Task<bool> DeleteSkillAsync(int id)
    {
        var skill = await _context.Skills.FindAsync(id);

        if (skill == null)
            return false;

        _context.Skills.Remove(skill);
        await _context.SaveChangesAsync();

        return true;
    }
}
