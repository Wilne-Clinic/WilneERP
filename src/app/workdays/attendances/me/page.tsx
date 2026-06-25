import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { RequestAttendance } from "@/features/workdays/components/RequestAttendance";
import { resolveUser } from "@/lib/identities/resolveUser";

const AttendancesPage = async () => {
  const user = await resolveUser();

  const today = new Date().toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
  });

  return (
    <main className="flex min-h-svh items-center justify-center p-4">
      <Card className="w-full max-w-sm">
        <CardHeader>
          <p className="text-xs font-medium tracking-widest text-muted-foreground uppercase">
            Workdays
          </p>
          <CardTitle className="text-3xl font-bold tracking-tight text-balance">
            Attendance
          </CardTitle>
          <CardDescription>{today}</CardDescription>
          {user && (
            <div className="mt-2 flex flex-col gap-0.5">
              <p className="font-medium text-foreground">{user.name}</p>
              <p className="text-sm text-muted-foreground">{user.email}</p>
            </div>
          )}
        </CardHeader>
        <CardContent>
          <RequestAttendance />
        </CardContent>
      </Card>
    </main>
  );
};

export default AttendancesPage;
