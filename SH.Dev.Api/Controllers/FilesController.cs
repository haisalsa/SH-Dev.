using Amazon.S3;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using SH.Dev.Api.Services;
using System.Text.RegularExpressions;

namespace SH.Dev.Api.Controllers;

[ApiController]
[Route("uploads")]
[AllowAnonymous]
public class FilesController : ControllerBase
{
    private readonly IConfiguration _configuration;
    private readonly IServiceProvider _serviceProvider;

    private static readonly string[] AllowedCategories =
    {
        "profile",
        "about",
        "skills",
        "thumbnails",
        "gallery",
        "resumes"
    };

    public FilesController(
        IConfiguration configuration,
        IServiceProvider serviceProvider)
    {
        _configuration = configuration;
        _serviceProvider = serviceProvider;
    }

    [HttpGet("{category}/{fileName}")]
    public async Task<IActionResult> GetFile(
        string category,
        string fileName,
        CancellationToken cancellationToken)
    {
        // 1. Check whether cloud storage is enabled

        if (!_configuration.GetValue<bool>(
            "CloudStorage:Enabled"))
        {
            return NotFound();
        }

        // 2. Validate category

        if (!AllowedCategories.Contains(category))
        {
            return NotFound();
        }

        // 3. Validate filename

        if (!Regex.IsMatch(
            fileName,
            @"\A[a-fA-F0-9]{32}\.(jpg|jpeg|png|webp|pdf)\z"))
        {
            return NotFound();
        }

        // 4. Determine file type

        var extension = Path.GetExtension(fileName);

        if ((category == "resumes") != (extension == ".pdf"))
        {
            return NotFound();
        }

        var contentType = extension switch
        {
            ".jpg" or ".jpeg" => "image/jpeg",
            ".png" => "image/png",
            ".webp" => "image/webp",
            ".pdf" => "application/pdf",
            _ => "application/octet-stream"
        };

        // 5. Retrieve file from cloud storage

        var cloudStorage = _serviceProvider
            .GetRequiredService<CloudStorageService>();

        var objectKey = $"{category}/{fileName}";

        try
        {
            using var response = await cloudStorage.GetFileAsync(
                objectKey,
                cancellationToken);

            var maxSize = category switch
            {
                "resumes" => 10L * 1024 * 1024,
                "skills" => 2L * 1024 * 1024,
                _ => 5L * 1024 * 1024
            };

            if (response.ContentLength > maxSize)
            {
                return NotFound();
            }

            var stream = new MemoryStream();

            try
            {
                await response.ResponseStream.CopyToAsync(
                    stream,
                    cancellationToken);

                stream.Position = 0;

                Response.Headers["X-Content-Type-Options"] =
                    "nosniff";

                Response.Headers["Cache-Control"] =
                    "no-cache";

                return File(
                    stream,
                    contentType,
                    enableRangeProcessing: true);
            }
            catch
            {
                stream.Dispose();
                throw;
            }
        }
        catch (AmazonS3Exception ex)
            when (ex.StatusCode ==
                System.Net.HttpStatusCode.NotFound)
        {
            return NotFound();
        }
    }
}