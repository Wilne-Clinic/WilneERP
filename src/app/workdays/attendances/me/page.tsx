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

  const today = new Date().toLocaleDateString("th-TH", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  return (
    <main className="flex min-h-svh items-center justify-center p-4">
      <Card className="w-full max-w-sm">
        <CardHeader>
          <p className="text-xs font-medium tracking-widest text-muted-foreground uppercase">
            Workdays
          </p>
          <CardTitle className="text-2xl font-semibold tracking-tight text-balance">
            Attendance
          </CardTitle>
          <CardDescription>{today}</CardDescription>
        </CardHeader>
        <CardContent>
          <RequestAttendance />
        </CardContent>
      </Card>
    </main>
  );
};

export default AttendancesPage;
