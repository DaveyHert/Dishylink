// One editable address for a LAN box, shared by the router and dish rows.
//
// Nothing here may sit behind a reachability check: a wrong address is the most
// likely reason the box does not answer, and that is when this row is needed.

import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import type { TranslationKey } from "@core/i18n/resources";
import { SettingRow } from "./settingsChrome";
import { normalizeIpAddress } from "@core/ipAddress";
import { addressSavable, saveArgument } from "./routerAddressDraft";

export type AddressRefusal = "invalid" | "denied" | "unsupported";

export type AddressSaveResult = { ok: true } | { ok: false; reason: AddressRefusal };

export interface AddressRowCopy {
  title: TranslationKey;
  tip: TranslationKey;
  defaultIs: TranslationKey;
  refused: Record<AddressRefusal, TranslationKey>;
}

export function AddressRow({
  stored,
  fallback,
  copy,
  save,
}: {
  stored: string | null;
  fallback: string;
  copy: AddressRowCopy;
  /** Null clears the setting back to the default. */
  save: (address: string | null) => Promise<AddressSaveResult>;
}) {
  const { t } = useTranslation();
  const [draft, setDraft] = useState(stored ?? "");
  const [saving, setSaving] = useState(false);
  const [refused, setRefused] = useState<AddressRefusal | null>(null);

  // The field follows what the host confirmed it stored, so a save that was
  // normalised on the way in shows the value actually in use.
  const [shownStored, setShownStored] = useState(stored);
  if (shownStored !== stored) {
    setShownStored(stored);
    setDraft(stored ?? "");
    setRefused(null);
  }

  const trimmed = draft.trim();

  const send = (address: string | null) => {
    setSaving(true);
    setRefused(null);
    void save(address)
      .then((result) => {
        if (!result.ok) setRefused(result.reason);
      })
      .finally(() => setSaving(false));
  };

  const commit = () => {
    if (addressSavable(draft, stored)) send(saveArgument(draft));
  };

  return (
    <>
      <SettingRow
        title={t(copy.title)}
        info={t(copy.tip, { fallback })}
        infoSeverity='warn'
        caption={t(copy.defaultIs, { fallback })}
        note={
          refused ? <span className='text-destructive'>{t(copy.refused[refused])}</span> : undefined
        }
      >
        <Input
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter") commit();
          }}
          placeholder={fallback}
          spellCheck={false}
          autoComplete='off'
          inputMode='numeric'
          aria-label={t(copy.title)}
          aria-invalid={trimmed !== "" && normalizeIpAddress(trimmed) === null}
          className='h-8 w-[168px] font-mono text-[12px] tabular-nums'
        />
        <Button
          size='sm'
          variant='secondary'
          className='cursor-pointer'
          disabled={!addressSavable(draft, stored) || saving}
          onClick={commit}
        >
          {saving ? t("common.savingEllipsis") : t("common.save")}
        </Button>
        {stored && (
          <Button
            size='sm'
            variant='ghost'
            className='cursor-pointer'
            disabled={saving}
            onClick={() => send(null)}
          >
            {t("common.reset")}
          </Button>
        )}
      </SettingRow>
    </>
  );
}
