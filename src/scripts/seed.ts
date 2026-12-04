import bcrypt from "bcryptjs";
import mongoose from "mongoose";
import { User } from "@/models/User";
import { ClassModel } from "@/models/Class";
import { Subject } from "@/models/Subject";
import { Chapter } from "@/models/Chapter";
import { Enrollment } from "@/models/Enrollment";
import { Video } from "@/models/Video";
import { Note } from "@/models/Note";
import { Question } from "@/models/Question";
import { Test } from "@/models/Test";
import { Notification } from "@/models/Notification";
import {
  DIFFICULTY_LEVELS,
  ENROLLMENT_STATUS,
  ENTITY_STATUS,
  NOTE_TYPES,
  NOTIFICATION_TYPES,
  QUESTION_TYPES,
  ROLES,
  TEST_STATUS,
  USER_STATUS,
} from "@/constants/roles";

async function seed() {
  const uri = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/lms_mvp";
  await mongoose.connect(uri);
  console.log("Connected to MongoDB:", uri);

  const teacherPasswordHash = await bcrypt.hash("Teacher@123", 12);
  const adminPasswordHash = await bcrypt.hash("Admin@123", 12);
  const studentPasswordHash = await bcrypt.hash("Student@123", 12);

  await User.findOneAndUpdate(
    { email: "admin@edupulse.local" },
    {
      name: "Portal Admin",
      email: "admin@edupulse.local",
      passwordHash: adminPasswordHash,
      role: ROLES.ADMIN,
      status: USER_STATUS.ACTIVE,
    },
    { upsert: true, returnDocument: "after" }
  );

  const teacher = await User.findOneAndUpdate(
    { email: "teacher@edupulse.local" },
    {
      name: "Dr. Meera Nair",
      email: "teacher@edupulse.local",
      passwordHash: teacherPasswordHash,
      role: ROLES.TEACHER,
      status: USER_STATUS.ACTIVE,
    },
    { upsert: true, returnDocument: "after" }
  );

  const student = await User.findOneAndUpdate(
    { email: "student@edupulse.local" },
    {
      name: "Aarav Verma",
      email: "student@edupulse.local",
      passwordHash: studentPasswordHash,
      role: ROLES.STUDENT,
      status: USER_STATUS.ACTIVE,
      enrollmentNumber: "STU260001",
      phone: "+91 9876543210",
    },
    { upsert: true, returnDocument: "after" }
  );

  const class10 = await ClassModel.findOneAndUpdate(
    { slug: "class-10" },
    {
      name: "Class 10",
      slug: "class-10",
      description:
        "Complete Class 10 board exam curriculum covering Mathematics, Science, and English with chapter-wise notes and test series.",
      status: ENTITY_STATUS.ACTIVE,
      order: 1,
      createdBy: teacher._id,
    },
    { upsert: true, returnDocument: "after" }
  );

  const class12 = await ClassModel.findOneAndUpdate(
    { slug: "class-12" },
    {
      name: "Class 12",
      slug: "class-12",
      description:
        "Senior secondary preparation with in-depth Physics, Chemistry, and Mathematics modules.",
      status: ENTITY_STATUS.ACTIVE,
      order: 2,
      createdBy: teacher._id,
    },
    { upsert: true, returnDocument: "after" }
  );

  const math = await Subject.findOneAndUpdate(
    { classId: class10._id, slug: "mathematics" },
    {
      name: "Mathematics",
      slug: "mathematics",
      description: "Algebra, Geometry, Trigonometry, and Coordinate Geometry.",
      classId: class10._id,
      status: ENTITY_STATUS.ACTIVE,
      order: 1,
      createdBy: teacher._id,
    },
    { upsert: true, returnDocument: "after" }
  );

  const science = await Subject.findOneAndUpdate(
    { classId: class10._id, slug: "science" },
    {
      name: "Science",
      slug: "science",
      description: "Physics, Chemistry, and Biology fundamentals.",
      classId: class10._id,
      status: ENTITY_STATUS.ACTIVE,
      order: 2,
      createdBy: teacher._id,
    },
    { upsert: true, returnDocument: "after" }
  );

  await Subject.findOneAndUpdate(
    { classId: class12._id, slug: "physics" },
    {
      name: "Physics",
      slug: "physics",
      description: "Electrostatics, Optics, and Modern Physics.",
      classId: class12._id,
      status: ENTITY_STATUS.ACTIVE,
      order: 1,
      createdBy: teacher._id,
    },
    { upsert: true, returnDocument: "after" }
  );

  const chapter1 = await Chapter.findOneAndUpdate(
    { subjectId: math._id, title: "Real Numbers" },
    {
      title: "Real Numbers",
      description: "Euclid's division lemma, Fundamental Theorem of Arithmetic, and irrational numbers.",
      order: 1,
      classId: class10._id,
      subjectId: math._id,
      isPublished: true,
      createdBy: teacher._id,
    },
    { upsert: true, returnDocument: "after" }
  );

  const chapter2 = await Chapter.findOneAndUpdate(
    { subjectId: math._id, title: "Polynomials" },
    {
      title: "Polynomials",
      description: "Zeroes of a polynomial and relationship between zeroes and coefficients.",
      order: 2,
      classId: class10._id,
      subjectId: math._id,
      isPublished: true,
      createdBy: teacher._id,
    },
    { upsert: true, returnDocument: "after" }
  );

  await Chapter.findOneAndUpdate(
    { subjectId: science._id, title: "Chemical Reactions and Equations" },
    {
      title: "Chemical Reactions and Equations",
      description: "Types of chemical reactions, balancing equations, and oxidation-reduction.",
      order: 1,
      classId: class10._id,
      subjectId: science._id,
      isPublished: true,
      createdBy: teacher._id,
    },
    { upsert: true, returnDocument: "after" }
  );

  await Enrollment.findOneAndUpdate(
    { studentId: student._id, classId: class10._id },
    {
      studentId: student._id,
      classId: class10._id,
      status: ENROLLMENT_STATUS.ACTIVE,
      enrolledBy: teacher._id,
    },
    { upsert: true, returnDocument: "after" }
  );

  await Note.findOneAndUpdate(
    { chapterId: chapter1._id, title: "Real Numbers — Quick Revision Notes" },
    {
      title: "Real Numbers — Quick Revision Notes",
      description: "Key theorems, prime factorization examples, and HCF/LCM formulas.",
      type: NOTE_TYPES.HTML,
      htmlContent:
        "<h2>Fundamental Theorem of Arithmetic</h2><p>Every composite number can be expressed as a product of primes, and this factorization is unique apart from the order of prime factors.</p><ul><li>HCF(a, b) × LCM(a, b) = a × b</li><li>If p divides a<sup>2</sup> (where p is prime), then p divides a.</li></ul>",
      classId: class10._id,
      subjectId: math._id,
      chapterId: chapter1._id,
      isPublished: true,
      allowDownload: true,
      createdBy: teacher._id,
    },
    { upsert: true, returnDocument: "after" }
  );

  await Video.findOneAndUpdate(
    { chapterId: chapter1._id, title: "Introduction to Real Numbers" },
    {
      title: "Introduction to Real Numbers",
      description: "Conceptual overview of rational and irrational numbers with examples.",
      youtubeUrl: "https://www.youtube.com/watch?v=3v9w79N6cSM",
      youtubeVideoId: "3v9w79N6cSM",
      thumbnail: "https://img.youtube.com/vi/3v9w79N6cSM/hqdefault.jpg",
      sequence: 1,
      duration: "12:30",
      classId: class10._id,
      subjectId: math._id,
      chapterId: chapter1._id,
      isPublished: true,
      createdBy: teacher._id,
    },
    { upsert: true, returnDocument: "after" }
  );

  const existingQCount = await Question.countDocuments({ subjectId: math._id });
  if (existingQCount === 0) {
    const q1 = await Question.create({
      questionText: "What is the HCF of 26 and 91?",
      type: QUESTION_TYPES.MCQ,
      options: [
        { id: "a", text: "7" },
        { id: "b", text: "13" },
        { id: "c", text: "26" },
        { id: "d", text: "182" },
      ],
      correctAnswers: ["b"],
      marks: 2,
      negativeMarks: 0.5,
      explanation: "26 = 2 × 13 and 91 = 7 × 13, so HCF = 13.",
      difficulty: DIFFICULTY_LEVELS.EASY,
      classId: class10._id,
      subjectId: math._id,
      chapterId: chapter1._id,
      createdBy: teacher._id,
    });

    const q2 = await Question.create({
      questionText: "Every rational number is a real number.",
      type: QUESTION_TYPES.TRUE_FALSE,
      options: [
        { id: "true", text: "True" },
        { id: "false", text: "False" },
      ],
      correctAnswers: ["true"],
      marks: 2,
      negativeMarks: 0,
      explanation: "Real numbers consist of both rational and irrational numbers.",
      difficulty: DIFFICULTY_LEVELS.EASY,
      classId: class10._id,
      subjectId: math._id,
      chapterId: chapter1._id,
      createdBy: teacher._id,
    });

    const q3 = await Question.create({
      questionText: "What is the maximum number of zeroes a quadratic polynomial can have?",
      type: QUESTION_TYPES.MCQ,
      options: [
        { id: "a", text: "1" },
        { id: "b", text: "2" },
        { id: "c", text: "3" },
        { id: "d", text: "Infinite" },
      ],
      correctAnswers: ["b"],
      marks: 2,
      negativeMarks: 0.5,
      explanation: "A polynomial of degree n has at most n zeroes; for degree 2, at most 2.",
      difficulty: DIFFICULTY_LEVELS.MEDIUM,
      classId: class10._id,
      subjectId: math._id,
      chapterId: chapter2._id,
      createdBy: teacher._id,
    });

    const now = new Date();
    const nextMonth = new Date(now.getTime() + 30 * 24 * 60 * 60 * 1000);

    await Test.create({
      title: "Class 10 Mathematics — Unit Test 1",
      description: "Covers Real Numbers and Polynomials fundamentals.",
      instructions:
        "Answer all 3 questions within 15 minutes. Negative marking applies to MCQs.",
      classId: class10._id,
      subjectId: math._id,
      chapterIds: [chapter1._id, chapter2._id],
      questionIds: [q1._id, q2._id, q3._id],
      totalMarks: 6,
      passingMarks: 3,
      durationMinutes: 15,
      startDate: new Date(now.getTime() - 60 * 60 * 1000),
      endDate: nextMonth,
      maxAttempts: 2,
      enableNegativeMarking: true,
      shuffleQuestions: false,
      showResultsImmediately: true,
      allowAnswerReview: true,
      status: TEST_STATUS.PUBLISHED,
      createdBy: teacher._id,
    });

    await Notification.create({
      classId: class10._id,
      type: NOTIFICATION_TYPES.TEST,
      title: "New Test Published: Class 10 Mathematics — Unit Test 1",
      message: "You have 2 attempts available. Total marks: 6.",
      link: "/student/tests",
      createdBy: teacher._id,
    });
  }

  console.log("Seed completed successfully!");
  console.log("Demo accounts:");
  console.log("  Teacher: teacher@edupulse.local / Teacher@123");
  console.log("  Admin:   admin@edupulse.local   / Admin@123");
  console.log("  Student: student@edupulse.local / Student@123");

  await mongoose.disconnect();
}

seed().catch((err) => {
  console.error("Seed failed:", err);
  process.exit(1);
});
