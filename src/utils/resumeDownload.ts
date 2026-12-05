import type { ResumeRow } from "@/services/resumeService";

const CV_LANG = "vi";
const CV_FILE_NAME = "Trinh_Phuong_Thao_Frontend_Developer.pdf";

/**
 * Direct download URL for the CV, or null when none is uploaded.
 * Supabase Storage's `download` query param makes the file download
 * instead of opening, even though the bucket is on another origin.
 */
export function getCvDownloadUrl(resumes: ResumeRow[]): string | null {
  const link = resumes.find((resume) => resume.name === CV_LANG)?.link;
  if (!link) return null;

  const url = new URL(link);
  url.searchParams.set("download", CV_FILE_NAME);
  return url.toString();
}
