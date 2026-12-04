import { Suspense } from "react";
import { RegisterForm } from "@/components/forms/register-form";
import { Skeleton } from "@/components/ui/skeleton";
import { connectDB } from "@/lib/db/connect";
import { ClassModel } from "@/models/Class";
import { ENTITY_STATUS } from "@/constants/roles";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Student Registration",
};

export default async function RegisterPage() {
  let classes: Array<{ _id: string; name: string }> = [];

  try {
    await connectDB();
    const docs = await ClassModel.find({ status: ENTITY_STATUS.ACTIVE })
      .sort({ order: 1, name: 1 })
      .select("name")
      .lean();
    classes = docs.map((d) => ({ _id: d._id.toString(), name: d.name }));
  } catch {
    classes = [];
  }

  return (
    <Suspense fallback={<Skeleton className="h-[520px] w-full max-w-md rounded-xl" />}>
      <RegisterForm classes={classes} />
    </Suspense>
  );
}
