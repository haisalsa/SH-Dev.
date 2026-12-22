using System.ComponentModel.DataAnnotations;
using System.Text.RegularExpressions;

namespace SH.Dev.Api.DTOs;

public class SaveResumeDto : IValidatableObject
{
    [Required]
    [MaxLength(150)]
    public string FileName { get; set; } = string.Empty;

    [Required]
    public string FileUrl { get; set; } = string.Empty;

    public bool IsActive { get; set; } = true;

    public IEnumerable<ValidationResult> Validate(
        ValidationContext validationContext)
    {
        if (string.IsNullOrWhiteSpace(FileUrl))
            yield break;

        bool isUploadedPdf = Regex.IsMatch(
            FileUrl,
            @"\A/uploads/resumes/[a-fA-F0-9]{32}\.pdf\z",
            RegexOptions.IgnoreCase
        );

        bool isExternalPdf =
            Uri.TryCreate(
                FileUrl,
                UriKind.Absolute,
                out var uri
            ) &&
            (uri.Scheme == Uri.UriSchemeHttp ||
             uri.Scheme == Uri.UriSchemeHttps) &&
            uri.AbsolutePath.EndsWith(
                ".pdf",
                StringComparison.OrdinalIgnoreCase
            );

        if (!isUploadedPdf && !isExternalPdf)
        {
            yield return new ValidationResult(
                "Please provide a valid PDF file path.",
                new[] { nameof(FileUrl) }
            );
        }
    }
}