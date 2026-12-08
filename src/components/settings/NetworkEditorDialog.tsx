// One network's settings, or a new network, as the official app offers them.
// Every save resends every network the router keeps, each with its real
// password: the router reports them masked, stores the mask if it is sent back,
// and discards the whole write if a password is left out.

import { useState } from "react";
import { useTranslation } from "react-i18next";
import { CircleHelpIcon, EyeIcon, EyeOffIcon } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Callout } from "@/components/ui/callout";
import { Switch } from "@/components/ui/switch";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { WifiLanNetworkJson } from "@core/dishClient";
import type { TranslationKey } from "@core/i18n/resources";
import {
  currentPasswordRefusal,
  newPasswordRefusal,
  modeChangeAllowed,
  passwordsNeeded,
  splitSsidRefusal,
  ssidRefusal,
  subnetsAvailableTo,
  NETWORK_MODES,
  type NetworkChange,
  type NetworkMode,
  type NetworkSummary,
  type NetworksUpdate,
} from "@core/routerNetworks";
import { errorText } from "../../lib/errorText";
import { SpinLoader } from "../loaders/SpinLoader";
import { CloseButton } from "./settingsChrome";

type Step = "form" | "confirmSave" | "confirmRemove";

const passwordKey = (domain: string, ssid: string) => `${domain}\u0000${ssid}`;
const currentPasswordId = (entry: { domain: string; ssid: string }) =>
  `current-password-${entry.domain}-${entry.ssid}`;

function PasswordField({
  id,
  label,
  value,
  placeholder,
  disabled,
  invalid,
  onChange,
}: {
  id: string;
  label: string;
  value: string;
  placeholder?: string;
  disabled: boolean;
  invalid: boolean;
  onChange: (value: string) => void;
}) {
  const { t } = useTranslation();
  // Shown by default: the whole risk here is a typo nobody can see.
  const [visible, setVisible] = useState(true);
  return (
    <div className='flex flex-col gap-1.5'>
      <label htmlFor={id} className='text-[12px] text-muted-foreground'>
        {label}
      </label>
      <div className='relative'>
        <Input
          id={id}
          type={visible ? "text" : "password"}
          value={value}
          disabled={disabled}
          placeholder={placeholder}
          aria-invalid={invalid || undefined}
          spellCheck={false}
          autoComplete='off'
          onChange={(event) => onChange(event.target.value)}
          className='h-9 pr-9 text-[13px]'
        />
        <button
          type='button'
          aria-label={visible ? t("networks.hidePassword") : t("networks.showPassword")}
          onClick={() => setVisible(!visible)}
          className='absolute top-1/2 right-1.5 -translate-y-1/2 cursor-pointer rounded-sm border-0 bg-transparent p-1 text-muted-foreground transition-colors hover:text-foreground'
        >
          {visible ? <EyeOffIcon className='size-3.5' /> : <EyeIcon className='size-3.5' />}
        </button>
      </div>
    </div>
  );
}

function ToggleRow({
  id,
  label,
  caption,
  checked,
  disabled,
  onChange,
}: {
  id: string;
  label: string;
  caption: string;
  checked: boolean;
  disabled: boolean;
  onChange: (checked: boolean) => void;
}) {
  return (
    <div className='flex flex-col gap-1'>
      <div className='flex items-center justify-between gap-4'>
        <label htmlFor={id} className='text-[13px] text-foreground'>
          {label}
        </label>
        <Switch id={id} checked={checked} disabled={disabled} onCheckedChange={onChange} />
      </div>
      <span className='text-[11.5px] leading-snug text-muted-foreground'>{caption}</span>
    </div>
  );
}

const MODE_COPY: Record<
  NetworkMode,
  { title: TranslationKey; body: TranslationKey; help: TranslationKey }
> = {
  default: {
    title: "networks.modeDefault",
    body: "networks.modeDefaultBody",
    help: "networks.modeDefaultHelp",
  },
  guest: {
    title: "networks.modeGuest",
    body: "networks.modeGuestBody",
    help: "networks.modeGuestHelp",
  },
  auto: {
    title: "networks.modeAuto",
    body: "networks.modeAutoBody",
    help: "networks.modeAutoHelp",
  },
};

export function NetworkEditorDialog({
  network,
  networks,
  onClose,
  onApply,
}: {
  /** The network being edited, or null to add one. */
  network: NetworkSummary | null;
  networks: readonly WifiLanNetworkJson[];
  onClose: () => void;
  onApply: (update: NetworksUpdate) => Promise<void>;
}) {
  const { t } = useTranslation();
  const adding = network === null;
  const [ssid, setSsid] = useState(network?.ssid ?? "");
  const [password, setPassword] = useState("");
  const [split, setSplit] = useState(network?.splitSsid != null);
  const [splitSsid, setSplitSsid] = useState(network?.splitSsid ?? "");
  const [hidden, setHidden] = useState(network?.hidden ?? false);
  const [mode, setMode] = useState<NetworkMode>(network?.mode ?? "default");
  const [subnet, setSubnet] = useState(network?.subnet ?? "");
  const [currentPasswords, setCurrentPasswords] = useState<Record<string, string>>({});
  const [step, setStep] = useState<Step>("form");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  // Which button was pressed with something still missing, so every field it
  // needs shows what is wrong rather than leaving a dead button to guess at.
  const [attempted, setAttempted] = useState<"save" | "remove" | null>(null);
  const [modeHelpOpen, setModeHelpOpen] = useState(false);
  const canLeaveDefault = modeChangeAllowed(networks, adding ? null : network.domain);

  const options = { ssid, splitSsid: split ? splitSsid : null, hidden, mode };
  const saveChange: NetworkChange = adding
    ? { action: "add", ...options, password }
    : {
        action: "edit",
        domain: network.domain,
        ...options,
        password,
        subnet: subnet === "" || subnet === network.subnet ? undefined : subnet,
      };
  const needed = passwordsNeeded(networks, saveChange);
  const presets: string[] = adding ? [] : subnetsAvailableTo(networks, network.domain);
  // A subnet set outside the presets stays selectable, so keeping it is not a change.
  const subnets =
    !adding && network.subnet && !presets.includes(network.subnet)
      ? [network.subnet, ...presets]
      : presets;

  const supplied = (entries: { domain: string; ssid: string }[]) =>
    entries.map((entry) => ({
      ...entry,
      password: currentPasswords[passwordKey(entry.domain, entry.ssid)] ?? "",
    }));

  const nameRefusal = ssidRefusal(ssid);
  const splitRefusal = split ? splitSsidRefusal(ssid, splitSsid) : null;
  const passwordRefusal = newPasswordRefusal(password);
  const currentRefusal = (entry: { domain: string; ssid: string }) =>
    currentPasswordRefusal(currentPasswords[passwordKey(entry.domain, entry.ssid)] ?? "");

  const removeNeeded = adding
    ? []
    : passwordsNeeded(networks, { action: "remove", domain: network.domain });

  /** The ids of the fields still standing between a button and its action, in order. */
  const blockingFields = (action: "save" | "remove"): string[] =>
    [
      ...(action === "save"
        ? [
            nameRefusal && "network-name",
            passwordRefusal && "network-password",
            splitRefusal && "network-split-name",
          ]
        : []),
      ...(action === "save" ? needed : removeNeeded)
        .filter((entry) => currentRefusal(entry))
        .map((entry) => currentPasswordId(entry)),
    ].filter((id): id is string => Boolean(id));

  const attempt = (action: "save" | "remove") => {
    const blocking = blockingFields(action);
    if (blocking.length === 0) {
      setAttempted(null);
      setStep(action === "save" ? "confirmSave" : "confirmRemove");
      return;
    }
    setAttempted(action);
    const first = document.getElementById(blocking[0]);
    first?.scrollIntoView({ block: "center", behavior: "smooth" });
    first?.focus({ preventScroll: true });
  };

  const apply = async (change: NetworkChange, entries: { domain: string; ssid: string }[]) => {
    setSaving(true);
    setError(null);
    try {
      await onApply({ kind: "networks", change, currentPasswords: supplied(entries) });
    } catch (applyError) {
      setError(errorText(applyError));
      setStep("form");
    } finally {
      setSaving(false);
    }
  };

  /** A field's problem, shown once it has been typed in or a button needing it was pressed. */
  const shown = (refusal: TranslationKey | null, value: string, neededBy: "save" | "remove") =>
    refusal !== null && (value !== "" || attempted === neededBy || attempted === "save")
      ? value === ""
        ? t("networks.required")
        : t(refusal)
      : null;

  const nameMessage = shown(nameRefusal, ssid, "save");
  const passwordMessage = shown(passwordRefusal, password, "save");
  const splitMessage = shown(splitRefusal, splitSsid, "save");

  const fieldError = (message: string | null) =>
    message ? <span className='text-[11.5px] text-destructive'>{message}</span> : null;

  const title = adding ? t("networks.addTitle") : network.ssid;

  return (
    <Dialog open onOpenChange={(open) => !open && !saving && onClose()}>
      <DialogContent
        showCloseButton={false}
        className='glass-panel thin-scroll max-h-[calc(100vh-4rem)] gap-4 overflow-y-auto sm:max-w-md'
        overlayClassName='bg-black/30 backdrop-blur-[2px]'
        {...(adding && step === "form" ? { "aria-describedby": undefined } : {})}
      >
        {step === "form" ? (
          <>
            <DialogHeader>
              <div className='flex items-center justify-between gap-3'>
                <DialogTitle className='text-[19px] leading-snug'>{title}</DialogTitle>
                {!saving && <CloseButton onClick={onClose} />}
              </div>
              {!adding && (
                <DialogDescription className='text-[13px] leading-relaxed'>
                  {t("networks.editDescription")}
                </DialogDescription>
              )}
            </DialogHeader>

            <div className='flex flex-col gap-1.5'>
              <label htmlFor='network-name' className='text-[12px] text-muted-foreground'>
                {t("networks.name")}
              </label>
              <Input
                id='network-name'
                value={ssid}
                disabled={saving}
                spellCheck={false}
                autoComplete='off'
                aria-invalid={nameMessage ? true : undefined}
                onChange={(event) => setSsid(event.target.value)}
                className='h-9 text-[13px]'
              />
              {fieldError(nameMessage)}
            </div>

            <div className='flex flex-col gap-1.5'>
              <PasswordField
                id='network-password'
                label={t("networks.password")}
                value={password}
                placeholder={t("networks.passwordPlaceholder")}
                disabled={saving}
                invalid={passwordMessage !== null}
                onChange={setPassword}
              />
              {fieldError(passwordMessage)}
            </div>

            <ToggleRow
              id='network-split'
              label={t("networks.split")}
              caption={t("networks.splitCaption")}
              checked={split}
              disabled={saving}
              onChange={(checked) => {
                setSplit(checked);
                if (checked && splitSsid === "") setSplitSsid(`${ssid.trim()} 2.4`);
              }}
            />
            {split && (
              <div className='flex flex-col gap-1.5'>
                <label htmlFor='network-split-name' className='text-[12px] text-muted-foreground'>
                  {t("networks.splitName")}
                </label>
                <Input
                  id='network-split-name'
                  value={splitSsid}
                  disabled={saving}
                  spellCheck={false}
                  autoComplete='off'
                  aria-invalid={splitMessage ? true : undefined}
                  onChange={(event) => setSplitSsid(event.target.value)}
                  className='h-9 text-[13px]'
                />
                {fieldError(splitMessage)}
              </div>
            )}

            <ToggleRow
              id='network-hidden'
              label={t("networks.hidden")}
              caption={t("networks.hiddenCaption")}
              checked={hidden}
              disabled={saving}
              onChange={setHidden}
            />
            {hidden && (
              <Callout iconSeverity='warn' icon='warning'>
                {t("networks.hiddenWarning")}
              </Callout>
            )}

            <div className='flex flex-col gap-1.5'>
              <span className='flex items-center gap-1.5 text-[12px] text-muted-foreground'>
                {t("networks.mode")}
                <button
                  type='button'
                  aria-label={t("networks.modeHelpTitle")}
                  onClick={() => setModeHelpOpen(true)}
                  className='cursor-pointer rounded-full border-0 bg-transparent p-0 text-muted-foreground transition-colors hover:text-foreground'
                >
                  <CircleHelpIcon className='size-3.5' />
                </button>
              </span>
              <Select
                value={mode}
                disabled={saving}
                onValueChange={(next) => setMode(next as NetworkMode)}
              >
                <SelectTrigger
                  size='sm'
                  aria-label={t("networks.mode")}
                  className='h-9 w-full text-[13px]'
                >
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className='w-(--radix-select-trigger-width)'>
                  {NETWORK_MODES.map((option) => (
                    <SelectItem
                      key={option}
                      value={option}
                      disabled={option !== "default" && !canLeaveDefault}
                      description={t(MODE_COPY[option].body)}
                      className='items-start py-2.5 text-[13px] font-medium'
                    >
                      {t(MODE_COPY[option].title)}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {!canLeaveDefault && (
                <span className='text-[11.5px] leading-snug text-muted-foreground'>
                  {t("networks.modeNeedsDefault")}
                </span>
              )}
            </div>

            <Dialog open={modeHelpOpen} onOpenChange={setModeHelpOpen}>
              <DialogContent
                showCloseButton={false}
                className='glass-panel thin-scroll max-h-[calc(100vh-4rem)] gap-3 overflow-y-auto sm:max-w-md'
                overlayClassName='bg-black/30 backdrop-blur-[2px]'
              >
                <DialogHeader>
                  <div className='flex items-center justify-between gap-3'>
                    <DialogTitle className='text-[19px] leading-snug'>
                      {t("networks.modeHelpTitle")}
                    </DialogTitle>
                    <CloseButton onClick={() => setModeHelpOpen(false)} />
                  </div>
                  <DialogDescription className='text-[13.5px] leading-relaxed'>
                    {t("networks.modeHelpIntro")}
                  </DialogDescription>
                </DialogHeader>
                {NETWORK_MODES.map((option) => (
                  <div key={option} className='flex flex-col gap-1'>
                    <span className='text-[13.5px] font-semibold text-foreground'>
                      {t(MODE_COPY[option].title)}
                    </span>
                    <p className='text-[13px] leading-relaxed text-ink-secondary'>
                      {t(MODE_COPY[option].help)}
                    </p>
                  </div>
                ))}
              </DialogContent>
            </Dialog>

            {!adding && (
              <div className='flex flex-col gap-1.5'>
                <span className='text-[12px] text-muted-foreground'>{t("networks.subnet")}</span>
                <Select value={subnet} disabled={saving} onValueChange={setSubnet}>
                  <SelectTrigger
                    size='sm'
                    aria-label={t("networks.subnet")}
                    className='h-9 w-full font-mono text-[12.5px] tabular-nums'
                  >
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {subnets.map((preset) => (
                      <SelectItem
                        key={preset}
                        value={preset}
                        className='font-mono text-[12px] [&_[data-slot=select-item-indicator]]:hidden'
                      >
                        {preset}
                        {preset === network.subnet && (
                          <span className='ml-2 font-sans text-[11px] text-muted-foreground'>
                            {t("networks.current")}
                          </span>
                        )}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <span className='text-[11.5px] leading-snug text-muted-foreground'>
                  {t("networks.subnetCaption")}
                </span>
              </div>
            )}

            {needed.length > 0 && (
              <div className='flex flex-col gap-3 rounded-lg border border-hairline p-3'>
                <div>
                  <span className='text-[12.5px] font-semibold text-foreground'>
                    {t("networks.otherNetworks")}
                  </span>
                  <p className='mt-0.5 text-[11.5px] leading-snug text-muted-foreground'>
                    {t("networks.otherNetworksCaption")}
                  </p>
                </div>
                {needed.map((entry) => {
                  const key = passwordKey(entry.domain, entry.ssid);
                  const value = currentPasswords[key] ?? "";
                  const message = shown(currentRefusal(entry), value, "remove");
                  return (
                    <div key={key} className='flex flex-col gap-1.5'>
                      <PasswordField
                        id={currentPasswordId(entry)}
                        label={t("networks.currentPasswordFor", { ssid: entry.ssid })}
                        value={value}
                        disabled={saving}
                        invalid={message !== null}
                        onChange={(next) =>
                          setCurrentPasswords((previous) => ({ ...previous, [key]: next }))
                        }
                      />
                      {fieldError(message)}
                    </div>
                  );
                })}
              </div>
            )}

            {error && <Callout tone='error'>{error}</Callout>}

            <DialogFooter className='mt-1 gap-2 sm:justify-between'>
              {!adding && !network.main ? (
                <Button
                  variant='outline'
                  className='cursor-pointer text-destructive hover:text-destructive'
                  disabled={saving}
                  onClick={() => attempt("remove")}
                >
                  {t("networks.remove")}
                </Button>
              ) : (
                <span />
              )}
              <Button
                className='cursor-pointer sm:min-w-28'
                disabled={saving}
                onClick={() => attempt("save")}
              >
                {t("common.save")}
              </Button>
            </DialogFooter>
          </>
        ) : (
          <>
            <DialogHeader>
              <DialogTitle className='text-[19px] leading-snug'>
                {step === "confirmRemove"
                  ? t("networks.confirmRemoveTitle", { ssid: network?.ssid })
                  : adding
                    ? t("networks.confirmAddTitle", { ssid: ssid.trim() })
                    : t("networks.confirmSaveTitle")}
              </DialogTitle>
              <DialogDescription className='text-[13.5px] leading-relaxed'>
                {step === "confirmRemove"
                  ? t("networks.confirmRemoveBody")
                  : t("networks.confirmSaveBody")}
              </DialogDescription>
            </DialogHeader>
            <DialogFooter className='mt-2 gap-2'>
              <Button
                variant='outline'
                className='cursor-pointer sm:min-w-28'
                disabled={saving}
                onClick={() => setStep("form")}
              >
                {t("networks.back")}
              </Button>
              <Button
                variant='destructive'
                className='cursor-pointer sm:min-w-28'
                disabled={saving}
                onClick={() =>
                  void (step === "confirmRemove"
                    ? apply({ action: "remove", domain: network!.domain }, removeNeeded)
                    : apply(saveChange, needed))
                }
              >
                {saving ? (
                  <SpinLoader variant='segment' size={16} label={t("common.sending")} />
                ) : step === "confirmRemove" ? (
                  t("networks.remove")
                ) : (
                  t("networks.apply")
                )}
              </Button>
            </DialogFooter>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
