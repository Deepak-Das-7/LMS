import { notFound } from "next/navigation";
import { TestAttemptRunner } from "@/components/test/test-attempt-runner";
import { ROLES } from "@/constants/roles";
import { requirePageRole } from "@/lib/auth/rbac";
import { isValidObjectId } from "@/lib/utils/sanitize";

export const metadata = {
  title: "Attempt Test",
};

export default async function StudentTestAttemptPage(props: {
  params: Promise<{ testId: string }>;
}) {
  await requirePageRole([ROLES.STUDENT]);
  const { testId } = await props.params;
  if (!isValidObjectId(testId)) notFound();

  return <TestAttemptRunner testId={testId} />;
}
