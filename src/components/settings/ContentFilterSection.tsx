import { useState } from "react";
import { useTranslation } from "react-i18next";
import { AnimatePresence } from "motion/react";
import { ChevronRightIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Callout } from "@/components/ui/callout";
import { DialogFooter } from "@/components/ui/dialog";
import { CONTENT_FILTER_SERVERS, contentFilterFor, type ContentFilter } from "@core/contentFilter";
import type { WifiNetworkConfigJson } from "@core/dishClient";
import type { TranslationKey } from "../../i18n";
import { errorText } from "../../lib/errorText";
import { SpinLoader } from "../loaders/SpinLoader";
import { SettingsPage } from "./SettingsDialog";

type CurrentFilter = ContentFilter | "custom";

const LABEL: Record<CurrentFilter, TranslationKey> = {
  off: "contentFilter.off",
  malware: "contentFilter.malware",
  malwareAndAdult: "contentFilter.malwareAndAdult",
  custom: "dns.title",
};
const OPTIONS: { filter: ContentFilter; body?: TranslationKey }[] = [
  { filter: "off" },
  { filter: "malware", body: "contentFilter.malwareBody" },
  { filter: "malwareAndAdult", body: "contentFilter.malwareAndAdultBody" },
];

function ContentFilterPage({
  current,
  onClose,
  onSave,
}: {
  current: CurrentFilter;
  onClose: () => void;
  onSave: (filter: ContentFilter) => Promise<void>;
}) {
  const { t } = useTranslation();
  const [choice, setChoice] = useState<CurrentFilter>(current);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const save = async () => {
    if (choice === "custom") return;
    setSaving(true);
    setError(null);
    try {
      await onSave(choice);
      onClose();
    } catch (saveError) {
      setError(errorText(saveError));
      setSaving(false);
    }
  };

  return (
    <SettingsPage title={t("contentFilter.title")} busy={saving} onBack={onClose}>
      <p className='text-[13px] leading-relaxed text-muted-foreground'>
        {t("contentFilter.description")}
      </p>

      <div role='radiogroup' aria-label={t("contentFilter.title")} className='flex flex-col'>
        {OPTIONS.map(({ filter, body }) => (
          <label
            key={filter}
            className='-mx-2 flex cursor-pointer items-center gap-3.5 rounded-lg px-2 py-2.5 transition-colors hover:bg-ink/[0.04] has-disabled:cursor-default'
          >
            <input
              type='radio'
              name='content-filter'
              value={filter}
              checked={choice === filter}
              disabled={saving}
              onChange={() => setChoice(filter)}
              className='size-[18px] shrink-0 cursor-[inherit] appearance-none rounded-full border-[1.5px] border-muted-foreground text-foreground outline-none checked:border-foreground checked:bg-[radial-gradient(circle,currentColor_45%,transparent_50%)] focus-visible:ring-2 focus-visible:ring-ring/50'
            />
            <span className='min-w-0'>
              <span className='block text-[13.5px] font-semibold text-foreground'>
                {t(LABEL[filter])}
              </span>
              {body && (
                <span className='mt-px block text-[12px] text-muted-foreground'>{t(body)}</span>
              )}
            </span>
          </label>
        ))}
      </div>

      {current === "custom" && choice !== "custom" && (
        <Callout iconSeverity='warn' icon='warning'>
          {t("contentFilter.replaces")}
        </Callout>
      )}
      {error && <Callout tone='error'>{error}</Callout>}

      <DialogFooter className='mt-1'>
        <Button
          className='cursor-pointer sm:min-w-28'
          disabled={saving || choice === current}
          onClick={() => void save()}
        >
          {saving ? (
            <SpinLoader variant='segment' size={16} label={t("common.sending")} />
          ) : (
            t("common.save")
          )}
        </Button>
      </DialogFooter>
    </SettingsPage>
  );
}

export function ContentFilterSection({
  config,
  disabled,
  onSave,
}: {
  config: WifiNetworkConfigJson | null;
  disabled: boolean;
  onSave: (nameservers: string[]) => Promise<void>;
}) {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);

  // Dropped on the next read: the router can accept a write and discard it.
  const [saved, setSaved] = useState<ContentFilter | null>(null);
  const [seenConfig, setSeenConfig] = useState(config);
  if (seenConfig !== config) {
    setSeenConfig(config);
    setSaved(null);
  }
  const current = saved ?? contentFilterFor(config?.nameservers ?? []) ?? "custom";

  return (
    <>
      <button
        type='button'
        data-settings-row
        disabled={disabled}
        onClick={() => setOpen(true)}
        className='mt-2 flex w-full items-center justify-between gap-5 rounded-lg px-1 py-[11px] text-left transition-colors enabled:cursor-pointer enabled:hover:bg-ink/[0.04] disabled:cursor-default'
      >
        <span className='min-w-0'>
          <span className='block text-[13.5px] font-semibold text-foreground'>
            {t("contentFilter.title")}
          </span>
          <span className='mt-px block text-[12px] text-muted-foreground'>
            {disabled ? t("advanced.connectAccountToUse") : t(LABEL[current])}
          </span>
        </span>
        {!disabled && (
          <ChevronRightIcon className='size-4 shrink-0 text-muted-foreground' aria-hidden />
        )}
      </button>

      <AnimatePresence>
        {open && (
          <ContentFilterPage
            current={current}
            onClose={() => setOpen(false)}
            onSave={async (filter) => {
              await onSave([...CONTENT_FILTER_SERVERS[filter]]);
              setSaved(filter);
            }}
          />
        )}
      </AnimatePresence>
    </>
  );
}
