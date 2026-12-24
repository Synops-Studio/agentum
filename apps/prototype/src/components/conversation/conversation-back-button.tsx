import { ArrowLeftIcon } from "lucide-react";
import { Button } from "glisse";

import { cn } from "cn";

export type ConversationBackButtonProps = {
  onBack?: () => void;
  className?: string;
};

export function ConversationBackButton({
  onBack,
  className,
}: ConversationBackButtonProps) {
  return (
    <Button
      type="button"
      variant="glass"
      size="lg"
      icon={<ArrowLeftIcon />}
      aria-label="Go back"
      onClick={onBack}
      className={cn(
        "!absolute left-6 top-2 z-20 !size-10 pointer-coarse:top-1.5 pointer-coarse:!size-11 [&>svg]:!size-[18px]",
        className,
      )}
    />
  );
}
