
using Microsoft.EntityFrameworkCore;
using SH.Dev.Api.Data;
using SH.Dev.Api.Models;
using SH.Dev.Api.DTOs;

namespace SH.Dev.Api.Services;

public class ResumeService
{
    private readonly AppDbContext _context;

    public ResumeService(AppDbContext context)
    {
        _context = context;
    }

    private static ResumeDto MapToDto(Resume resume)
    {
        return new ResumeDto
        {
            Id = resume.Id,
            FileName = resume.FileName,
            FileUrl = resume.FileUrl,
            IsActive = resume.IsActive,
            UploadedAt = resume.UploadedAt
        };
    }

    private async Task DeactivateResumesAsync()
    {
        await _context.Resumes
            .Where(r => r.IsActive)
            .ExecuteUpdateAsync(setters => setters
                .SetProperty(r => r.IsActive, false));
    }

    public async Task<List<ResumeDto>> GetResumesAsync()
    {
        var resumes = await _context.Resumes
            .OrderByDescending(r => r.UploadedAt)
            .ToListAsync();

        return resumes.Select(MapToDto).ToList();
    }

    public async Task<ResumeDto?> GetResumeAsync(int id)
    {
        var resume = await _context.Resumes.FindAsync(id);

        return resume == null ? null : MapToDto(resume);
    }

    public async Task<ResumeDto?> GetActiveResumeAsync()
    {
        var resume = await _context.Resumes
            .FirstOrDefaultAsync(r => r.IsActive);

        return resume == null ? null : MapToDto(resume);
    }

    public async Task<ResumeDto> AddResumeAsync(
        SaveResumeDto dto)
    {
        await using var transaction =
            await _context.Database.BeginTransactionAsync();

        if (dto.IsActive)
            await DeactivateResumesAsync();

        var resume = new Resume
        {
            FileName = dto.FileName.Trim(),
            FileUrl = dto.FileUrl,
            IsActive = dto.IsActive,
            UploadedAt = DateTime.UtcNow
        };

        _context.Resumes.Add(resume);

        await _context.SaveChangesAsync();
        await transaction.CommitAsync();

        return MapToDto(resume);
    }

    public async Task<bool> UpdateResumeAsync(
        int id, SaveResumeDto dto)
    {
        await using var transaction =
            await _context.Database.BeginTransactionAsync();

        var resume = await _context.Resumes.FindAsync(id);

        if (resume == null)
            return false;

        if (dto.IsActive)
        {
            await DeactivateResumesAsync();
            await _context.Entry(resume).ReloadAsync();
        }

        resume.FileName = dto.FileName.Trim();
        resume.FileUrl = dto.FileUrl;
        resume.IsActive = dto.IsActive;

        await _context.SaveChangesAsync();
        await transaction.CommitAsync();

        return true;
    }

    public async Task<bool> DeleteResumeAsync(int id)
    {
        var resume = await _context.Resumes.FindAsync(id);

        if (resume == null)
            return false;

        _context.Resumes.Remove(resume);

        await _context.SaveChangesAsync();

        return true;
    }
}
