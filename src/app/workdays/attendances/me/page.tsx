import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { RequestAttendance } from "@/features/workdays/components/RequestAttendance";

const AttendancesPage = () => {
  return (
    <main className="flex min-h-svh items-center justify-center p-4">
      <Card className="w-full max-w-sm">
        <CardHeader className="text-center">
          <CardTitle>Clock in</CardTitle>
          <CardDescription>
            Request a one-time code to start your attendance at a station.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <RequestAttendance />
        </CardContent>
      </Card>
    </main>
  );
};

export default AttendancesPage;
