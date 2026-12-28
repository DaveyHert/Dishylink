// A popup, not only a row in the bell: what the recorder holds in memory still draws
// every chart, so the loss is invisible until the app is reopened.

import { useState } from "react";
import { Trans, useTranslation } from "react-i18next";
import { TriangleAlertIcon } from "lucide-react";
import type { UnsavedHistory } from "../../hooks/useDeviceAlerts";
import { PromptDialog } from "../shared/PromptDialog";
import { Button } from "../ui/button";

/** Mounted only while history is not being saved, so closing it lasts until saving
 *  has worked again. */
export function UnsavedHistoryDialog({ unsaved }: { unsaved: UnsavedHistory }) {
  const { t } = useTranslation();
  const [closed, setClosed] = useState(false);
  if (closed) return null;

  const close = () => setClosed(true);
  const refused = unsaved.reason === "refused";
  const showFile = window.dishlink?.showUnsavedFile;
  // With nothing here to open it, the whole path is what finds the file.
  const file = showFile ? unsaved.filePath.split(/[\\/]/).at(-1) : unsaved.filePath;
  const offersFile = refused && showFile !== undefined;

  return (
    <PromptDialog
      icon={<TriangleAlertIcon />}
      title={t("alerts.system.historyNotSaved.firing")}
      body={
        refused ? (
          <Trans
            i18nKey='alerts.system.historyNotSaved.refused'
            values={{ file }}
            components={{ file: <code className='font-mono break-all text-ink' /> }}
          />
        ) : (
          t("alerts.system.historyNotSaved.diskFull")
        )
      }
      onDismiss={close}
      actions={
        <>
          {offersFile && (
            <Button size='lg' className='w-full cursor-pointer' onClick={() => showFile()}>
              {t("alerts.system.historyNotSaved.showFile")}
            </Button>
          )}
          <Button
            size='lg'
            variant={offersFile ? "outline" : "default"}
            className='w-full cursor-pointer'
            onClick={close}
          >
            {t("whatsNew.gotIt")}
          </Button>
        </>
      }
    />
  );
}
