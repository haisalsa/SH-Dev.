using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace SH.Dev.Api.Migrations
{
    /// <inheritdoc />
    public partial class AddAboutImageUrl : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<string>(
                name: "AboutImageUrl",
                table: "Profiles",
                type: "text",
                nullable: true);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "AboutImageUrl",
                table: "Profiles");
        }
    }
}
