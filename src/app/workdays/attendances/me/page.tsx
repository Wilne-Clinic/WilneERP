import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { AttendanceProcess } from "@/features/workdays/components/AttendanceProcess";

const AttendancesPage = async () => {
  const today = new Date().toLocaleDateString("en-US", {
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
          <AttendanceProcess />
        </CardContent>
      </Card>
    </main>
  );
};

export default AttendancesPage;
