
import { useTranslations } from "next-intl";
import { UserCircleIcon } from "lucide-react";
import { Button } from "@/components/ui/button";

interface IUserNavigationProps {
}

export const UserNavigation = ({ }: IUserNavigationProps) => {
  const tCommon = useTranslations("common");

  return (
    <div className="px-2">
      <Button
        variant="ghost"
        size="sm"
        aria-label={tCommon("userNavs")}
        className="size-8 rounded-full p-0"
      >
        <UserCircleIcon className="size-5" />
      </Button>
    </div>
  );
}
