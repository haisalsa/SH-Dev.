
using Microsoft.AspNetCore.Identity;
using SH.Dev.Api.Models;

namespace SH.Dev.Api.Data;

public static class AdminSeeder
{
    public static async Task SeedAsync(
        IServiceProvider services,
        IConfiguration configuration)
    {
        var userManager =
            services.GetRequiredService<UserManager<ApplicationUser>>();

        var roleManager =
            services.GetRequiredService<RoleManager<IdentityRole>>();

        const string roleName = "Admin";

        var email = configuration["AdminAccount:Email"];
        var password = configuration["AdminAccount:Password"];
        var fullName = configuration["AdminAccount:FullName"];

        if (string.IsNullOrWhiteSpace(email) ||
            string.IsNullOrWhiteSpace(password))
        {
            throw new InvalidOperationException(
                "Admin account credentials are missing.");
        }

        if (!await roleManager.RoleExistsAsync(roleName))
        {
            var roleResult = await roleManager.CreateAsync(
                new IdentityRole(roleName));

            EnsureSuccess(roleResult);
        }

        var admin = await userManager.FindByEmailAsync(email);

        if (admin == null)
        {
            admin = new ApplicationUser
            {
                FullName = fullName ?? "Administrator",
                UserName = email,
                Email = email,
                LockoutEnabled = true
            };

            var result = await userManager.CreateAsync(
                admin, password);

            EnsureSuccess(result);
        }

        if (!await userManager.IsInRoleAsync(admin, roleName))
        {
            var result = await userManager.AddToRoleAsync(
                admin, roleName);

            EnsureSuccess(result);
        }
    }

    private static void EnsureSuccess(IdentityResult result)
    {
        if (!result.Succeeded)
        {
            throw new InvalidOperationException(
                string.Join("; ",
                    result.Errors.Select(e => e.Description)));
        }
    }
}
