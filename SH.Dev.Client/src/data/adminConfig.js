export const skillConfig = {
  endpoint: "/skills",
  title: "Manage Skills",
  singular: "Skill",
  columns: [
    { key: "name", label: "Name" },
    { key: "category", label: "Category" },
    { key: "isPublished", label: "Published" },
  ],
  fields: [
    {
      name: "name",
      label: "Skill Name",
      required: true,
      maxLength: 100,
    },
    {
      name: "category",
      label: "Category",
      required: true,
      maxLength: 50,
    },
    {
      name: "iconUrl",
      label: "Skill Icon",
      type: "upload",
      category: "skills",
      maxSizeMB: 2,
      previewShape: "square",
      description: "Upload a logo representing this skill.",
    },
    {
      name: "displayOrder",
      label: "Display Order",
      type: "number",
    },
    {
      name: "isPublished",
      label: "Published",
      type: "checkbox",
    },
  ],
};

export const educationConfig = {
  endpoint: "/educations",
  title: "Manage Education",
  singular: "Education",
  columns: [
    { key: "institution", label: "Institution" },
    { key: "startYear", label: "Start Year" },
    { key: "endYear", label: "End Year" },
  ],
  fields: [
    {
      name: "institution",
      label: "Institution",
      required: true,
      maxLength: 150,
    },
    {
      name: "startYear",
      label: "Start Year",
      type: "year",
      required: true,
    },
    {
      name: "endYear",
      label: "End Year",
      type: "year",
    },
    {
      name: "description",
      label: "Description",
      type: "textarea",
    },
    {
      name: "displayOrder",
      label: "Display Order",
      type: "number",
    },
    {
      name: "isPublished",
      label: "Published",
      type: "checkbox",
    },
  ],
};

export const experienceConfig = {
  endpoint: "/experiences",
  title: "Manage Experience",
  singular: "Experience",
  columns: [
    { key: "company", label: "Company" },
    { key: "position", label: "Position" },
    { key: "startYear", label: "Start Year" },
    { key: "endYear", label: "End Year" },
  ],
  fields: [
    {
      name: "company",
      label: "Company",
      required: true,
      maxLength: 150,
    },
    {
      name: "position",
      label: "Position",
      required: true,
      maxLength: 100,
    },
    {
      name: "employmentType",
      label: "Employment Type",
      required: true,
      maxLength: 50,
    },
    {
      name: "location",
      label: "Location",
      maxLength: 150,
    },
    {
      name: "startYear",
      label: "Start Year",
      type: "year",
      required: true,
    },
    {
      name: "endYear",
      label: "End Year",
      type: "year",
    },
    {
      name: "description",
      label: "Description",
      type: "textarea",
    },
    {
      name: "displayOrder",
      label: "Display Order",
      type: "number",
    },
    {
      name: "isPublished",
      label: "Published",
      type: "checkbox",
    },
  ],
};

export const projectConfig = {
  endpoint: "/projects",
  title: "Manage Projects",
  singular: "Project",

  columns: [
    { key: "title", label: "Title" },
    { key: "category", label: "Category" },
    { key: "year", label: "Year" },
    { key: "isFeatured", label: "Featured" },
    { key: "isPublished", label: "Published" },
  ],

  fields: [
    {
      name: "title",
      label: "Project Title",
      required: true,
      maxLength: 150,
    },
    {
      name: "slug",
      label: "Slug",
      required: true,
      maxLength: 150,
      pattern: "[a-z0-9]+(-[a-z0-9]+)*",
    },
    {
      name: "category",
      label: "Category",
      required: true,
      maxLength: 100,
    },
    {
      name: "year",
      label: "Project Year",
      type: "year",
      required: true,
    },
    {
      name: "shortDescription",
      label: "Short Description",
      type: "textarea",
      required: true,
      maxLength: 300,
    },
    {
      name: "description",
      label: "Description",
      type: "textarea",
    },
    {
      name: "thumbnailUrl",
      label: "Project Thumbnail",
      type: "upload",
      category: "thumbnails",
      maxSizeMB: 5,
      previewShape: "rectangle",
      description: "Displayed on project cards and the project details page.",
    },
    {
      name: "githubUrl",
      label: "GitHub URL",
      type: "url",
    },
    {
      name: "demoUrl",
      label: "Demo URL",
      type: "url",
    },
    {
      name: "videoUrl",
      label: "Video URL",
      type: "url",
    },
    {
      name: "displayOrder",
      label: "Display Order",
      type: "number",
    },
    {
      name: "isFeatured",
      label: "Featured Project",
      type: "checkbox",
    },
    {
      name: "isPublished",
      label: "Published",
      type: "checkbox",
    },
  ],
};

export const profileConfig = {
  endpoint: "/profile",
  title: "Manage Profile",
  singular: "Profile",
  single: true,
  columns: [
    { key: "fullName", label: "Full Name" },
    { key: "headline", label: "Headline" },
  ],
  fields: [
    {
      name: "fullName",
      label: "Full Name",
      required: true,
      maxLength: 100,
    },
    {
      name: "headline",
      label: "Headline",
      required: true,
      maxLength: 150,
    },
    {
      name: "shortBio",
      label: "Short Bio",
      type: "textarea",
    },
    {
      name: "aboutMe",
      label: "About Me",
      type: "textarea",
    },
    {
      name: "profileImageUrl",
      label: "Profile Picture",
      type: "upload",
      category: "profile",
      maxSizeMB: 5,
      previewShape: "circle",
      description: "Displayed in your Home hero section.",
    },
    {
      name: "aboutImageUrl",
      label: "About Me Picture",
      type: "upload",
      category: "about",
      maxSizeMB: 5,
      previewShape: "square",
      description: "Displayed in your Hello World card.",
    },
    {
      name: "email",
      label: "Email",
      type: "email",
      required: true,
    },
    {
      name: "location",
      label: "Location",
    },
    {
      name: "githubUrl",
      label: "GitHub URL",
      type: "url",
    },
    {
      name: "linkedinUrl",
      label: "LinkedIn URL",
      type: "url",
    },
  ],
};

export const resumeConfig = {
  endpoint: "/resumes",
  title: "Manage Resume",
  singular: "Resume",

  columns: [
    { key: "fileName", label: "File Name" },
    { key: "isActive", label: "Active" },
  ],

  fields: [
    {
      name: "fileName",
      label: "File Name",
      required: true,
      maxLength: 150,
    },
    {
      name: "fileUrl",
      label: "Upload Resume PDF",
      type: "upload",
      category: "resumes",
      fileType: "pdf",
      maxSizeMB: 10,
      previewShape: "rectangle",
      required: true,
      description:
        "Upload the PDF document displayed on your public Resume page.",
    },
    {
      name: "isActive",
      label: "Active Resume",
      type: "checkbox",
    },
  ],
};
