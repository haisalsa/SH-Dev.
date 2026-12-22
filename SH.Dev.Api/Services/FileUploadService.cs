using Microsoft.AspNetCore.Hosting;
using Microsoft.AspNetCore.Http;

namespace SH.Dev.Api.Services;

public class FileUploadService
{
    private readonly IWebHostEnvironment _environment;
    private readonly IConfiguration _configuration;
    private readonly IServiceProvider _serviceProvider;

    private const long OneMB = 1024 * 1024;

    private static readonly string[] ImageExtensions =
    {
        ".jpg",
        ".jpeg",
        ".png",
        ".webp"
    };

    public FileUploadService(
    IWebHostEnvironment environment,
    IConfiguration configuration,
    IServiceProvider serviceProvider)
    {
        _environment = environment;
        _configuration = configuration;
        _serviceProvider = serviceProvider;
    }

    public async Task<string> UploadAsync(
        IFormFile file,
        string category,
        CancellationToken cancellationToken = default)
    {
        // 1. Check upload category

        var maxSize = category switch
        {
            "profile" => 5 * OneMB,
            "about" => 5 * OneMB,
            "skills" => 2 * OneMB,
            "thumbnails" => 5 * OneMB,
            "gallery" => 5 * OneMB,
            "resumes" => 10 * OneMB,

            _ => throw new ArgumentException(
                "Invalid upload category.")
        };

        // 2. Validate file

        if (file == null || file.Length == 0)
        {
            throw new ArgumentException(
                "Please select a file.");
        }

        if (file.Length > maxSize)
        {
            throw new ArgumentException(
                $"File size cannot exceed {maxSize / OneMB} MB.");
        }

        // 3. Validate extension

        var extension = Path
            .GetExtension(file.FileName)
            .ToLowerInvariant();

        var allowedExtensions = category == "resumes"
            ? new[] { ".pdf" }
            : ImageExtensions;

        if (!allowedExtensions.Contains(extension))
        {
            throw new ArgumentException(
                "File format is not supported.");
        }

        // 4. Check file signature

        if (!await HasValidSignatureAsync(
            file,
            extension,
            cancellationToken))
        {
            throw new ArgumentException(
                "The file content does not match its format.");
        }

        // 5. Generate unique filename

        var fileName = $"{Guid.NewGuid():N}{extension}";

        // 6. Check storage configuration

        var useCloudStorage = _configuration
            .GetValue<bool>("CloudStorage:Enabled");

        // 7. Upload to cloud storage

        if (useCloudStorage)
        {
            var cloudStorage = _serviceProvider
                .GetRequiredService<CloudStorageService>();

            var contentType = extension switch
            {
                ".jpg" or ".jpeg" => "image/jpeg",
                ".png" => "image/png",
                ".webp" => "image/webp",
                ".pdf" => "application/pdf",
                _ => "application/octet-stream"
            };

            var objectKey = $"{category}/{fileName}";

            await using var stream = file.OpenReadStream();

            await cloudStorage.UploadAsync(
                stream,
                objectKey,
                contentType,
                cancellationToken);

            return $"/uploads/{category}/{fileName}";
        }

        // 8. Find local wwwroot

        var webRoot = _environment.WebRootPath
            ?? Path.Combine(
                _environment.ContentRootPath,
                "wwwroot");

        // 9. Create local upload directory

        var uploadFolder = Path.Combine(
            webRoot,
            "uploads",
            category);

        Directory.CreateDirectory(uploadFolder);

        var filePath = Path.Combine(
            uploadFolder,
            fileName);

        // 10. Save file locally

        try
        {
            await using var stream = new FileStream(
                filePath,
                FileMode.CreateNew);

            await file.CopyToAsync(
                stream,
                cancellationToken);
        }
        catch
        {
            if (File.Exists(filePath))
            {
                File.Delete(filePath);
            }

            throw;
        }

        // 11. Return relative URL

        return $"/uploads/{category}/{fileName}";
    }

    private static async Task<bool> HasValidSignatureAsync(
        IFormFile file,
        string extension,
        CancellationToken cancellationToken)
    {
        var header = new byte[12];

        await using var stream = file.OpenReadStream();

        var bytesRead = await stream.ReadAtLeastAsync(
    header,
    header.Length,
    false,
    cancellationToken);

        return extension switch
        {
            ".jpg" or ".jpeg" =>
                bytesRead >= 3 &&
                header[0] == 0xFF &&
                header[1] == 0xD8 &&
                header[2] == 0xFF,

            ".png" =>
                bytesRead >= 8 &&
                header[0] == 0x89 &&
                header[1] == 0x50 &&
                header[2] == 0x4E &&
                header[3] == 0x47 &&
                header[4] == 0x0D &&
                header[5] == 0x0A &&
                header[6] == 0x1A &&
                header[7] == 0x0A,

            ".webp" =>
                bytesRead >= 12 &&
                header[0] == 0x52 &&
                header[1] == 0x49 &&
                header[2] == 0x46 &&
                header[3] == 0x46 &&
                header[8] == 0x57 &&
                header[9] == 0x45 &&
                header[10] == 0x42 &&
                header[11] == 0x50,

            ".pdf" =>
                bytesRead >= 5 &&
                header[0] == 0x25 &&
                header[1] == 0x50 &&
                header[2] == 0x44 &&
                header[3] == 0x46 &&
                header[4] == 0x2D,

            _ => false
        };
    }
}