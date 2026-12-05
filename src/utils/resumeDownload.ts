import type { ResumeRow } from "@/services/resumeService";

// Order here is the order shown in the download menu.
const CV_VARIANTS = [
  {
    lang: "vi",
    labelKey: "resume.vietnameseVersion",
    fileName: "Trinh_Phuong_Thao_Frontend_Developer_VI.pdf",
  },
  {
    lang: "en",
    labelKey: "resume.englishVersion",
    fileName: "Trinh_Phuong_Thao_Frontend_Developer_EN.pdf",
  },
] as const;

export interface CvOption {
  lang: string;
  labelKey: string;
  url: string;
}

/**
 * Direct download options for each uploaded CV language.
 * Supabase Storage's `download` query param makes the file download
 * instead of opening, even though the bucket is on another origin.
 */
export function getCvOptions(resumes: ResumeRow[]): CvOption[] {
  return CV_VARIANTS.flatMap(({ lang, labelKey, fileName }) => {
    const link = resumes.find((resume) => resume.name === lang)?.link;
    if (!link) return [];

    const url = new URL(link);
    url.searchParams.set("download", fileName);
    return [{ lang, labelKey, url: url.toString() }];
  });
}
