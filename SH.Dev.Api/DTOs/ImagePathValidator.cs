using System.Text.RegularExpressions;

namespace SH.Dev.Api.DTOs;

public static class ImagePathValidator
{
    public static bool IsValid(string? value, string category)
    {
        if (string.IsNullOrWhiteSpace(value))
            return false;

        if (Regex.IsMatch(
            value,
            $@"\A/uploads/{Regex.Escape(category)}/[a-fA-F0-9]{{32}}\.(jpg|jpeg|png|webp)\z",
            RegexOptions.IgnoreCase))
        {
            return true;
        }

        return Uri.TryCreate(
            value, UriKind.Absolute, out var uri)
            && (uri.Scheme == Uri.UriSchemeHttp
                || uri.Scheme == Uri.UriSchemeHttps);
    }
}