import { useEffect, useState } from "react";
import { Trans, useTranslation } from "react-i18next";
import { SparklesIcon } from "lucide-react";
import type { TranslationKey } from "@core/i18n/resources";
import { Button } from "../ui/button";
import { PromptDialog } from "./PromptDialog";
import { SUPPORT_LINKS } from "./supportLinks";
import { HeartIcon } from "../../assets/icons/HeartIcon";
import { HandHeartIcon } from "../../assets/icons/HandHeartIcon";
import { StarIcon } from "../../assets/icons/StarIcon";
import { CoffeeIcon } from "../../assets/icons/CoffeeIcon";
import { PatreonIcon } from "../../assets/icons/PatreonIcon";
import { promptDue, retirePrompt, snoozePrompt, type PromptId } from "@/lib/promptSchedule";
import { reviewStore, reviewUrl } from "@/lib/storeReview";
import {
  highlightsSince,
  markWhatsNewSeen,
  WHATS_NEW_RELEASE,
  whatsNewDue,
  whatsNewLastSeen,
} from "@/lib/whatsNew";

function open(url: string): void {
  // The desktop renderer has no shell access, so it crosses the preload bridge.
  if (window.dishlink?.openExternal) window.dishlink.openExternal(url);
  else window.open(url, "_blank", "noopener,noreferrer");
}

type Showing = PromptId | "whatsNew";

const NEXT_ASK_GAP_MS = 3 * 60 * 60 * 1000;

function choose(canRate: boolean): Showing | null {
  if (whatsNewDue()) return "whatsNew";
  if (canRate && promptDue("rating")) return "rating";
  if (promptDue("donation")) return "donation";
  return null;
}

const FUNDING: {
  href: string;
  icon: typeof CoffeeIcon;
  label: TranslationKey;
  iconClassName?: string;
}[] = [
  { href: SUPPORT_LINKS.buyMeACoffee, icon: CoffeeIcon, label: "support.buyMeACoffee" },
  {
    href: SUPPORT_LINKS.githubSponsors,
    icon: HeartIcon,
    label: "support.githubSponsor",
    iconClassName: "text-[#ea4aaa]",
  },
  { href: SUPPORT_LINKS.patreon, icon: PatreonIcon, label: "support.patreon" },
];

function WhatsNew({ onDone }: { onDone: () => void }) {
  const { t } = useTranslation();

  return (
    <PromptDialog
      icon={<SparklesIcon />}
      title={t("whatsNew.title", { version: WHATS_NEW_RELEASE })}
      onDismiss={onDone}
    >
      <ul className='mt-7 list-disc space-y-2.5 pl-5 text-left text-[14px] leading-relaxed text-ink-secondary marker:text-ink-muted'>
        {highlightsSince(whatsNewLastSeen()).map(({ title, body }) => (
          <li key={body}>
            {title && <strong className='font-semibold text-ink'>{t(title)} </strong>}
            {t(body)}
          </li>
        ))}
      </ul>

      <button
        type='button'
        onClick={() => open(SUPPORT_LINKS.releaseNotes)}
        className='mt-5 cursor-pointer border-0 bg-transparent text-[13px] text-ink-secondary transition-colors hover:text-ink'
      >
        {t("whatsNew.releaseNotes")} →
      </button>

      <div className='mt-7 flex flex-col items-center'>
        <button
          type='button'
          onClick={onDone}
          className='cursor-pointer border-0 bg-transparent text-[13px] text-ink-secondary/80 transition-colors hover:text-ink'
        >
          {t("whatsNew.gotIt")}
        </button>
      </div>
    </PromptDialog>
  );
}

export function AppPrompts() {
  const { t } = useTranslation();
  const store = reviewStore();
  const canRate = store !== null;
  const [showing, setShowing] = useState(() => choose(canRate));

  useEffect(() => {
    if (showing !== null) return;
    const quietSinceMs = Date.now();
    const askIfDue = (): void => {
      if (document.visibilityState !== "visible") return;
      if (Date.now() - quietSinceMs < NEXT_ASK_GAP_MS) return;
      const next = choose(canRate);
      if (next !== null) setShowing(next);
    };
    document.addEventListener("visibilitychange", askIfDue);
    window.addEventListener("focus", askIfDue);
    return () => {
      document.removeEventListener("visibilitychange", askIfDue);
      window.removeEventListener("focus", askIfDue);
    };
  }, [showing, canRate]);

  if (showing === null) return null;

  const close = (): void => setShowing(null);

  if (showing === "whatsNew") {
    return (
      <WhatsNew
        onDone={() => {
          markWhatsNewSeen();
          close();
        }}
      />
    );
  }

  const later = (): void => {
    snoozePrompt(showing);
    close();
  };
  const never = (): void => {
    retirePrompt(showing);
    close();
  };
  const acted = (url: string): void => {
    open(url);
    retirePrompt(showing);
    close();
  };

  if (showing === "rating" && store !== null) {
    return (
      <PromptDialog
        icon={<StarIcon />}
        title={t("prompts.ratingTitle")}
        body={t("prompts.ratingBody")}
        onDismiss={later}
        deferral={{ onLater: later, onNever: never }}
        actions={
          <Button
            size='lg'
            className='w-full cursor-pointer'
            onClick={() => acted(reviewUrl(store))}
          >
            {t("prompts.leaveReview")}
          </Button>
        }
      >
        {/* Edge's listing can't be linked to its review box, so say where it is.
            The labels quote Edge's own UI text in each language. */}
        {store === "edge" && (
          <p className='mx-auto mt-3 max-w-[440px] text-[13px] leading-relaxed text-ink-secondary'>
            <Trans
              i18nKey='prompts.edgeReviewHint'
              components={{ b: <strong className='font-semibold text-ink' /> }}
            />
          </p>
        )}
      </PromptDialog>
    );
  }

  return (
    <PromptDialog
      icon={<HandHeartIcon />}
      title={t("prompts.donationTitle")}
      body={t("prompts.donationBody")}
      onDismiss={later}
      deferral={{ onLater: later, onNever: never }}
      actions={FUNDING.map(({ href, icon: Icon, label, iconClassName }, i) => (
        <Button
          key={href}
          variant={i === 0 ? "default" : "outline"}
          size='lg'
          className={
            i === 0
              ? "w-full cursor-pointer bg-[color-mix(in_srgb,var(--ink)_86%,transparent)] text-page hover:bg-ink"
              : "w-full cursor-pointer"
          }
          onClick={() => acted(href)}
        >
          <Icon className={iconClassName} />
          {t(label)}
        </Button>
      ))}
    />
  );
}
