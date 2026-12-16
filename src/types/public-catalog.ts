export interface PublicClassSampleNote {
  title: string;
  description: string;
  type: "PDF" | "HTML";
  excerptHtml?: string;
  isExcerpt: boolean;
}

export interface PublicClassSampleVideo {
  title: string;
  description: string;
  youtubeVideoId: string;
  duration?: string;
}

export interface PublicClassSamplePreview {
  chapterTitle: string;
  chapterDescription?: string;
  subjectName?: string;
  note?: PublicClassSampleNote;
  video?: PublicClassSampleVideo;
}

export interface PublicClassItem {
  _id: string;
  name: string;
  description: string;
  thumbnail?: string;
  subjects: Array<{ _id: string; name: string; chapterCount: number }>;
  chapterCount: number;
  noteCount: number;
  videoCount: number;
  bookCount: number;
  testCount: number;
  samplePreview?: PublicClassSamplePreview;
}
