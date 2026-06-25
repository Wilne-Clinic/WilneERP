import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { AttendanceStation } from "@/features/workdays/components/AttendanceStation";

const AttendancesStationPage = () => {
  return (
    <main className="flex min-h-svh items-center justify-center p-4">
      <Card className="w-full max-w-sm">
        <CardHeader>
          <p className="text-xs font-medium tracking-widest text-muted-foreground uppercase">
            Workdays
          </p>
          <CardTitle className="text-2xl font-semibold tracking-tight text-balance">
            Attendance Station
          </CardTitle>
          <CardDescription>
            Enter the employee&apos;s Process ID to issue a verification code.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <AttendanceStation />
        </CardContent>
      </Card>
    </main>
  );
};

export default AttendancesStationPage;
