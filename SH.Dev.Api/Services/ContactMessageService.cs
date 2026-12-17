
using Microsoft.EntityFrameworkCore;
using SH.Dev.Api.Data;
using SH.Dev.Api.Models;
using SH.Dev.Api.DTOs;

namespace SH.Dev.Api.Services;

public class ContactMessageService
{
    private readonly AppDbContext _context;

    public ContactMessageService(AppDbContext context)
    {
        _context = context;
    }

    private static ContactMessageDto MapToDto(
        ContactMessage message)
    {
        return new ContactMessageDto
        {
            Id = message.Id,
            SenderName = message.SenderName,
            SenderEmail = message.SenderEmail,
            Subject = message.Subject,
            Message = message.Message,
            IsRead = message.IsRead,
            CreatedAt = message.CreatedAt
        };
    }

    public async Task<List<ContactMessageDto>> GetMessagesAsync()
    {
        var messages = await _context.ContactMessages
            .OrderByDescending(m => m.CreatedAt)
            .ToListAsync();

        return messages.Select(MapToDto).ToList();
    }

    public async Task<ContactMessageDto?> GetMessageAsync(int id)
    {
        var message = await _context.ContactMessages.FindAsync(id);

        return message == null ? null : MapToDto(message);
    }

    public async Task AddMessageAsync(
        CreateContactMessageDto dto)
    {
        var message = new ContactMessage
        {
            SenderName = dto.SenderName.Trim(),
            SenderEmail = dto.SenderEmail.Trim(),
            Subject = dto.Subject.Trim(),
            Message = dto.Message.Trim(),
            IsRead = false,
            CreatedAt = DateTime.UtcNow
        };

        _context.ContactMessages.Add(message);

        await _context.SaveChangesAsync();
    }

    public async Task<bool> UpdateStatusAsync(
        int id, UpdateMessageStatusDto dto)
    {
        var message = await _context.ContactMessages.FindAsync(id);

        if (message == null)
            return false;

        message.IsRead = dto.IsRead!.Value;

        await _context.SaveChangesAsync();

        return true;
    }

    public async Task<bool> DeleteMessageAsync(int id)
    {
        var message = await _context.ContactMessages.FindAsync(id);

        if (message == null)
            return false;

        _context.ContactMessages.Remove(message);

        await _context.SaveChangesAsync();

        return true;
    }

    public async Task<int> GetUnreadCountAsync()
    {
        return await _context.ContactMessages
            .CountAsync(m => !m.IsRead);
    }
}
