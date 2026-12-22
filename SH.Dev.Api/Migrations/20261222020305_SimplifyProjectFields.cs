using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace SH.Dev.Api.Migrations
{
    /// <inheritdoc />
    public partial class SimplifyProjectFields : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            // 1. Create the new Year column.
            migrationBuilder.AddColumn<int>(
                name: "Year",
                table: "Projects",
                type: "integer",
                nullable: true);

            // 2. Preserve existing project years.
            migrationBuilder.Sql(@"
                UPDATE ""Projects""
                SET ""Year"" = EXTRACT(
                    YEAR FROM COALESCE(
                        ""EndDate"", ""StartDate""
                    )
                )::integer;
            ");

            // 3. Remove unnecessary columns.
            migrationBuilder.DropColumn(
                name: "EndDate",
                table: "Projects");

            migrationBuilder.DropColumn(
                name: "Role",
                table: "Projects");

            migrationBuilder.DropColumn(
                name: "StartDate",
                table: "Projects");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            // 1. Restore previous columns.
            migrationBuilder.AddColumn<DateOnly>(
                name: "EndDate",
                table: "Projects",
                type: "date",
                nullable: true);

            migrationBuilder.AddColumn<string>(
                name: "Role",
                table: "Projects",
                type: "character varying(100)",
                maxLength: 100,
                nullable: false,
                defaultValue: "");

            migrationBuilder.AddColumn<DateOnly>(
                name: "StartDate",
                table: "Projects",
                type: "date",
                nullable: true);

            // 2. Reconstruct approximate dates.
            migrationBuilder.Sql(@"
                UPDATE ""Projects""
                SET
                    ""StartDate"" = CASE
                        WHEN ""Year"" IS NOT NULL
                        THEN MAKE_DATE(""Year"", 1, 1)
                        ELSE NULL
                    END,
                    ""EndDate"" = CASE
                        WHEN ""Year"" IS NOT NULL
                        THEN MAKE_DATE(""Year"", 12, 31)
                        ELSE NULL
                    END;
            ");

            // 3. Remove the Year column.
            migrationBuilder.DropColumn(
                name: "Year",
                table: "Projects");
        }
    }
}