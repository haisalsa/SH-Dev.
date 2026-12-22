using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace SH.Dev.Api.Migrations
{
    public partial class SimplifyEducationAndExperience : Migration
    {
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            // 1. Add new year columns to Experiences

            migrationBuilder.AddColumn<int>(
                name: "StartYear",
                table: "Experiences",
                type: "integer",
                nullable: false,
                defaultValue: 0);

            migrationBuilder.AddColumn<int>(
                name: "EndYear",
                table: "Experiences",
                type: "integer",
                nullable: true);

            // 2. Add new year columns to Educations

            migrationBuilder.AddColumn<int>(
                name: "StartYear",
                table: "Educations",
                type: "integer",
                nullable: false,
                defaultValue: 0);

            migrationBuilder.AddColumn<int>(
                name: "EndYear",
                table: "Educations",
                type: "integer",
                nullable: true);

            // 3. Transfer existing Experience dates

            migrationBuilder.Sql(@"
                UPDATE ""Experiences""
                SET
                    ""StartYear"" =
                        EXTRACT(YEAR FROM ""StartDate"")::integer,
                    ""EndYear"" =
                        EXTRACT(YEAR FROM ""EndDate"")::integer;
            ");

            // 4. Transfer existing Education dates

            migrationBuilder.Sql(@"
                UPDATE ""Educations""
                SET
                    ""StartYear"" =
                        EXTRACT(YEAR FROM ""StartDate"")::integer,
                    ""EndYear"" =
                        EXTRACT(YEAR FROM ""EndDate"")::integer;
            ");

            // 5. Remove old Experience date columns

            migrationBuilder.DropColumn(
                name: "StartDate",
                table: "Experiences");

            migrationBuilder.DropColumn(
                name: "EndDate",
                table: "Experiences");

            // 6. Remove old Education columns

            migrationBuilder.DropColumn(
                name: "StartDate",
                table: "Educations");

            migrationBuilder.DropColumn(
                name: "EndDate",
                table: "Educations");

            migrationBuilder.DropColumn(
                name: "Qualification",
                table: "Educations");

            migrationBuilder.DropColumn(
                name: "FieldOfStudy",
                table: "Educations");
        }

        protected override void Down(MigrationBuilder migrationBuilder)
        {
            // 1. Restore Experience date columns

            migrationBuilder.AddColumn<DateOnly>(
                name: "StartDate",
                table: "Experiences",
                type: "date",
                nullable: false,
                defaultValue: new DateOnly(1, 1, 1));

            migrationBuilder.AddColumn<DateOnly>(
                name: "EndDate",
                table: "Experiences",
                type: "date",
                nullable: true);

            // 2. Restore Education columns

            migrationBuilder.AddColumn<DateOnly>(
                name: "StartDate",
                table: "Educations",
                type: "date",
                nullable: false,
                defaultValue: new DateOnly(1, 1, 1));

            migrationBuilder.AddColumn<DateOnly>(
                name: "EndDate",
                table: "Educations",
                type: "date",
                nullable: true);

            migrationBuilder.AddColumn<string>(
                name: "Qualification",
                table: "Educations",
                type: "character varying(150)",
                maxLength: 150,
                nullable: false,
                defaultValue: "");

            migrationBuilder.AddColumn<string>(
                name: "FieldOfStudy",
                table: "Educations",
                type: "character varying(150)",
                maxLength: 150,
                nullable: false,
                defaultValue: "");

            // 3. Convert Experience years back to dates

            migrationBuilder.Sql(@"
                UPDATE ""Experiences""
                SET
                    ""StartDate"" =
                        MAKE_DATE(""StartYear"", 1, 1),
                    ""EndDate"" =
                        CASE
                            WHEN ""EndYear"" IS NULL THEN NULL
                            ELSE MAKE_DATE(""EndYear"", 12, 31)
                        END;
            ");

            // 4. Convert Education years back to dates

            migrationBuilder.Sql(@"
                UPDATE ""Educations""
                SET
                    ""StartDate"" =
                        MAKE_DATE(""StartYear"", 1, 1),
                    ""EndDate"" =
                        CASE
                            WHEN ""EndYear"" IS NULL THEN NULL
                            ELSE MAKE_DATE(""EndYear"", 12, 31)
                        END;
            ");

            // 5. Remove year columns

            migrationBuilder.DropColumn(
                name: "StartYear",
                table: "Experiences");

            migrationBuilder.DropColumn(
                name: "EndYear",
                table: "Experiences");

            migrationBuilder.DropColumn(
                name: "StartYear",
                table: "Educations");

            migrationBuilder.DropColumn(
                name: "EndYear",
                table: "Educations");
        }
    }
}