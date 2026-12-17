using Microsoft.AspNetCore.RateLimiting;
using Microsoft.AspNetCore.Authorization;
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
public class ContactMessagesController : ControllerBase
{
    private readonly ContactMessageService _contactMessageService;

    public ContactMessagesController(
        ContactMessageService contactMessageService)
    {
        _contactMessageService = contactMessageService;
    }

    [HttpGet]
    public async Task<IActionResult> GetMessages()
    {
        return Ok(await _contactMessageService.GetMessagesAsync());
    }

    [HttpGet("{id:int}")]
    public async Task<IActionResult> GetMessage(int id)
    {
        var message = await _contactMessageService
            .GetMessageAsync(id);

        return message == null ? NotFound() : Ok(message);
    }

    [HttpGet("unread-count")]
    public async Task<IActionResult> GetUnreadCount()
    {
        var count = await _contactMessageService
            .GetUnreadCountAsync();

        return Ok(new { count });
    }

    [HttpPost]
    [AllowAnonymous]
    [IgnoreAntiforgeryToken]
    [EnableRateLimiting("ContactForm")]
    public async Task<IActionResult> AddMessage(
        CreateContactMessageDto dto)
    {
        await _contactMessageService.AddMessageAsync(dto);

        return StatusCode(201, new
        {
            message = "Your message has been sent successfully."
        });
    }

    [HttpPatch("{id:int}/status")]
    public async Task<IActionResult> UpdateStatus(
        int id, UpdateMessageStatusDto dto)
    {
        if (!await _contactMessageService.UpdateStatusAsync(id, dto))
            return NotFound();

        return NoContent();
    }

    [HttpDelete("{id:int}")]
    public async Task<IActionResult> DeleteMessage(int id)
    {
        if (!await _contactMessageService.DeleteMessageAsync(id))
            return NotFound();

        return NoContent();
    }
}
