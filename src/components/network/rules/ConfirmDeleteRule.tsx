// The one question asked before any rule is deleted, wherever the delete sits,
// so the same action never warns in one place and goes straight through in
// another. Deleting cannot be undone, and it frees whatever the rule had paused.

import { useTranslation } from "react-i18next";
import { Button } from "../../ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "../../ui/dialog";

export function ConfirmDeleteRule({
  open,
  name,
  onOpenChange,
  onConfirm,
}: {
  open: boolean;
  /** The rule's name, when it has one to show. */
  name?: string;
  onOpenChange: (open: boolean) => void;
  onConfirm: () => void;
}) {
  const { t } = useTranslation();
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        showCloseButton={false}
        className='glass-panel gap-3 sm:max-w-md'
        overlayClassName='bg-black/30 backdrop-blur-[2px]'
      >
        <DialogHeader>
          <DialogTitle className='text-[19px] leading-snug'>
            {name ? t("rules.deleteConfirmTitle", { name }) : t("rules.deleteConfirmTitleUnnamed")}
          </DialogTitle>
          <DialogDescription className='text-[13.5px] leading-relaxed'>
            {t("rules.deleteConfirmBody")}
          </DialogDescription>
        </DialogHeader>
        <DialogFooter className='mt-2 gap-2'>
          <Button
            variant='outline'
            className='cursor-pointer sm:min-w-28'
            onClick={() => onOpenChange(false)}
          >
            {t("common.cancel")}
          </Button>
          <Button
            variant='destructive'
            className='cursor-pointer sm:min-w-28'
            onClick={() => {
              onOpenChange(false);
              onConfirm();
            }}
          >
            {t("rules.deleteRule")}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
