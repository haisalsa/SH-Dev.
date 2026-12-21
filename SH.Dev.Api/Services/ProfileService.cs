using Microsoft.EntityFrameworkCore;
using SH.Dev.Api.Data;
using SH.Dev.Api.Models;
using SH.Dev.Api.DTOs;

namespace SH.Dev.Api.Services;

public class ProfileService
{
    private readonly AppDbContext _context;

    public ProfileService(AppDbContext context)
    {
        _context = context;
    }

    private static ProfileDto MapToDto(Profile profile)
    {
        return new ProfileDto
        {
            Id = profile.Id,
            FullName = profile.FullName,
            Headline = profile.Headline,
            ShortBio = profile.ShortBio,
            AboutMe = profile.AboutMe,
            ProfileImageUrl = profile.ProfileImageUrl,
            AboutImageUrl = profile.AboutImageUrl,
            Email = profile.Email,
            Location = profile.Location,
            GithubUrl = profile.GithubUrl,
            LinkedinUrl = profile.LinkedinUrl,
            UpdatedAt = profile.UpdatedAt
        };
    }

    private static void ApplyDto(
        Profile profile,
        SaveProfileDto dto)
    {
        profile.FullName = dto.FullName.Trim();
        profile.Headline = dto.Headline.Trim();
        profile.ShortBio = dto.ShortBio;
        profile.AboutMe = dto.AboutMe;
        profile.ProfileImageUrl = dto.ProfileImageUrl;
        profile.AboutImageUrl = dto.AboutImageUrl;
        profile.Email = dto.Email.Trim();
        profile.Location = dto.Location;
        profile.GithubUrl = dto.GithubUrl;
        profile.LinkedinUrl = dto.LinkedinUrl;
        profile.UpdatedAt = DateTime.UtcNow;
    }

    public async Task<ProfileDto?> GetProfileAsync()
    {
        var profile = await _context.Profiles.FindAsync(1);

        return profile == null
            ? null
            : MapToDto(profile);
    }

    public async Task<ProfileDto?> CreateProfileAsync(
        SaveProfileDto dto)
    {
        if (await _context.Profiles.AnyAsync())
            return null;

        var profile = new Profile { Id = 1 };

        ApplyDto(profile, dto);

        _context.Profiles.Add(profile);

        await _context.SaveChangesAsync();

        return MapToDto(profile);
    }

    public async Task<bool> UpdateProfileAsync(
        SaveProfileDto dto)
    {
        var profile = await _context.Profiles.FindAsync(1);

        if (profile == null)
            return false;

        ApplyDto(profile, dto);

        await _context.SaveChangesAsync();

        return true;
    }
}