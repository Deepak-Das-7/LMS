import { Organization } from "./Organization";
import { User } from "./User";
import { ClassModel } from "./Class";
import { Subject } from "./Subject";
import { Chapter } from "./Chapter";
import { Enrollment } from "./Enrollment";
import { Note } from "./Note";
import { Video } from "./Video";
import { Book } from "./Book";
import { Question } from "./Question";
import { Test } from "./Test";
import { TestAttempt } from "./TestAttempt";
import { Notification } from "./Notification";
import { Bookmark } from "./Bookmark";
import { TutorSession } from "./TutorSession";
import { Flashcard } from "./Flashcard";
import { LiveQuizSession } from "./LiveQuizSession";
import { NoteAnnotation } from "./NoteAnnotation";
import { AIContentJob } from "./AIContentJob";
import { AIQuotaUsage } from "./AIQuotaUsage";
import { AICache } from "./AICache";
import { AIAuditLog } from "./AIAuditLog";
import { BlogPost } from "./BlogPost";
import { NewsletterSubscriber } from "./NewsletterSubscriber";
import { GuardianLink } from "./GuardianLink";
import { WebhookEndpoint } from "./WebhookEndpoint";
import { OrgApiKey } from "./OrgApiKey";

export {
  Organization,
  ORG_DEFAULT_SETTINGS,
  type IOrganization,
  type IOrganizationSettings,
} from "./Organization";
export { User, type IUser } from "./User";
export { ClassModel, type IClass } from "./Class";
export { Subject, type ISubject } from "./Subject";
export { Chapter, type IChapter } from "./Chapter";
export { Enrollment, type IEnrollment } from "./Enrollment";
export { Note, type INote } from "./Note";
export { Video, type IVideo } from "./Video";
export { Book, type IBook } from "./Book";
export { Question, type IQuestion, type IQuestionOption } from "./Question";
export { Test, type ITest } from "./Test";
export { TestAttempt, type ITestAttempt, type IAttemptAnswer } from "./TestAttempt";
export { Notification, type INotification } from "./Notification";
export { Bookmark, type IBookmark, BOOKMARK_ITEM_TYPES, type BookmarkItemType } from "./Bookmark";
export { TutorSession, type ITutorSession, type ITutorCitation, type ITutorMessage } from "./TutorSession";
export { Flashcard, type IFlashcard, FLASHCARD_SOURCES, type FlashcardSource } from "./Flashcard";
export {
  LiveQuizSession,
  type ILiveQuizSession,
  type ILiveQuizParticipant,
  type ILiveQuizAnswer,
  LIVE_QUIZ_STATUSES,
  type LiveQuizStatus,
} from "./LiveQuizSession";
export {
  NoteAnnotation,
  type INoteAnnotation,
  ANNOTATION_COLORS,
  type AnnotationColor,
  ANNOTATION_VISIBILITIES,
  type AnnotationVisibility,
} from "./NoteAnnotation";
export {
  AIContentJob,
  type IAiContentJob,
  type IAiJobInput,
  type IAiGeneratedPayload,
  type IAiGeneratedOutline,
  type IAiGeneratedQuestionDraft,
  type IAiGeneratedVideoDraft,
  AI_JOB_STATUSES,
  type AiJobStatus,
} from "./AIContentJob";
export {
  AIQuotaUsage,
  type IAiQuotaUsage,
  type IProviderUsageCounter,
} from "./AIQuotaUsage";
export { AICache, type IAiCache } from "./AICache";
export { AIAuditLog, type IAiAuditLog } from "./AIAuditLog";
export {
  BlogPost,
  type IBlogPost,
  BLOG_POST_STATUSES,
  type BlogPostStatus,
} from "./BlogPost";
export {
  NewsletterSubscriber,
  type INewsletterSubscriber,
} from "./NewsletterSubscriber";
export { GuardianLink, type IGuardianLink } from "./GuardianLink";
export {
  WebhookEndpoint,
  type IWebhookEndpoint,
  WEBHOOK_EVENTS,
  type WebhookEventName,
} from "./WebhookEndpoint";
export {
  OrgApiKey,
  type IOrgApiKey,
  API_KEY_SCOPES,
  type ApiKeyScope,
} from "./OrgApiKey";

/** Ensures all Mongoose schemas are registered in the current server bundle before .populate() runs. */
export function ensureModelsRegistered() {
  return {
    Organization,
    User,
    ClassModel,
    Subject,
    Chapter,
    Enrollment,
    Note,
    Video,
    Book,
    Question,
    Test,
    TestAttempt,
    Notification,
    Bookmark,
    TutorSession,
    Flashcard,
    LiveQuizSession,
    NoteAnnotation,
    AIContentJob,
    AIQuotaUsage,
    AICache,
    AIAuditLog,
    BlogPost,
    NewsletterSubscriber,
    GuardianLink,
    WebhookEndpoint,
    OrgApiKey,
  };
}
