using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using SH.Dev.Api.Services;

namespace SH.Dev.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
[Authorize(Roles = "Admin")]
[AutoValidateAntiforgeryToken]
[ResponseCache(
    NoStore = true,
    Location = ResponseCacheLocation.None)]
public class UploadsController : ControllerBase
{
    private readonly FileUploadService _fileUploadService;

    public UploadsController(
        FileUploadService fileUploadService)
    {
        _fileUploadService = fileUploadService;
    }

    [HttpPost("{category}")]
    [Consumes("multipart/form-data")]
    [RequestSizeLimit(12 * 1024 * 1024)]
    [RequestFormLimits(
        MultipartBodyLengthLimit = 12 * 1024 * 1024)]
    public async Task<IActionResult> UploadFile(
        string category,
        [FromForm] IFormFile file,
        CancellationToken cancellationToken)
    {
        try
        {
            var fileUrl = await _fileUploadService.UploadAsync(
                file,
                category,
                cancellationToken);

            return Ok(new
            {
                message = "File uploaded successfully.",
                fileUrl
            });
        }
        catch (ArgumentException ex)
        {
            return BadRequest(new
            {
                message = ex.Message
            });
        }
    }
}