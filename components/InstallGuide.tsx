'use client'

import { useEffect, useState, type ReactNode } from 'react'

/*
 * Guide d'installation de l'app (écran d'accueil) : étapes adaptées à l'appareil et au navigateur.
 * Le visiteur peut aussi changer d'appareil à la main (iPhone / Android / Ordinateur).
 */

type Device = 'iphone' | 'android' | 'ordinateur'
type Browser = 'safari' | 'chrome' | 'samsung' | 'firefox' | 'other-ios' | 'in-app' | 'unknown'

type Detected = { device: Device; browser: Browser; standalone: boolean; inApp: string | null }

function detect(): Detected {
  const ua = navigator.userAgent
  const iPadOs = navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1
  const device: Device = /iPhone|iPad|iPod/i.test(ua) || iPadOs ? 'iphone' : /Android/i.test(ua) ? 'android' : 'ordinateur'
  const standalone = window.matchMedia('(display-mode: standalone)').matches
    || Boolean((navigator as Navigator & { standalone?: boolean }).standalone)
  const inAppName = /Instagram/i.test(ua) ? 'Instagram'
    : /FBAN|FBAV|FB_IAB/i.test(ua) ? 'Facebook'
    : /TikTok|musical_ly|BytedanceWebview/i.test(ua) ? 'TikTok'
    : /Snapchat/i.test(ua) ? 'Snapchat'
    : /Line\//i.test(ua) ? 'Line'
    : /Twitter/i.test(ua) ? 'X'
    : /; wv\)/i.test(ua) ? 'une application' : null
  let browser: Browser = 'unknown'
  if (inAppName) browser = 'in-app'
  else if (device === 'iphone') browser = /CriOS|FxiOS|EdgiOS|OPiOS/i.test(ua) ? 'other-ios' : 'safari'
  else if (device === 'android') browser = /SamsungBrowser/i.test(ua) ? 'samsung' : /Firefox/i.test(ua) ? 'firefox' : 'chrome'
  else browser = /Safari/i.test(ua) && !/Chrome|Chromium|Edg/i.test(ua) ? 'safari' : 'chrome'
  return { device, browser, standalone, inApp: inAppName }
}

function ShareIcon() {
  return <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="inline size-5 align-[-5px] text-brand">
    <path d="M12 3v12M8 7l4-4 4 4M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
}

function DotsIcon() {
  return <svg aria-hidden="true" viewBox="0 0 24 24" className="inline size-5 align-[-5px] text-brand" fill="currentColor">
    <circle cx="12" cy="5" r="2" /><circle cx="12" cy="12" r="2" /><circle cx="12" cy="19" r="2" />
  </svg>
}

function Steps({ items }: { items: ReactNode[] }) {
  return <ol className="mt-3 space-y-3">
    {items.map((item, index) => <li key={index} className="flex gap-3 text-[15px] leading-snug text-foreground">
      <span aria-hidden="true" className="grid size-7 shrink-0 place-items-center rounded-full bg-gold/20 text-sm font-bold text-gold-deep">{index + 1}</span>
      <span className="pt-0.5">{item}</span>
    </li>)}
  </ol>
}

function stepsFor(device: Device, browser: Browser): { title: string; steps: ReactNode[]; note?: ReactNode } {
  if (device === 'iphone') {
    if (browser === 'other-ios' || browser === 'in-app') return {
      title: 'Sur iPhone, il faut passer par Safari',
      steps: [
        <>Ouvre ce site dans <b>Safari</b> (l’icône boussole bleue). Copie le lien avec le bouton ci-dessous, colle-le dans Safari.</>,
        <>Dans Safari, touche <b>Partager</b> <ShareIcon /> (en bas de l’écran).</>,
        <>Fais défiler le menu vers le bas et touche <b>« Sur l’écran d’accueil »</b>.</>,
        <>Touche <b>« Ajouter »</b> en haut à droite.</>,
        <>Ouvre l’app <b>ESI</b> depuis ton écran d’accueil (pas depuis Safari).</>,
      ],
    }
    return {
      title: 'Sur iPhone (Safari)',
      steps: [
        <>Touche <b>Partager</b> <ShareIcon /> : le carré avec une flèche vers le haut, en bas de l’écran (en haut sur iPad).</>,
        <>Fais défiler le menu vers le bas et touche <b>« Sur l’écran d’accueil »</b>.</>,
        <>Touche <b>« Ajouter »</b> en haut à droite.</>,
        <>Ferme Safari, puis ouvre l’app <b>ESI</b> depuis ton écran d’accueil.</>,
        <>Dans l’app : <b>Réglages</b> › <b>Activer les notifications</b> › <b>Autoriser</b>.</>,
      ],
      note: 'Les notifications sur iPhone ne marchent que depuis l’app installée (iOS 16.4 ou plus récent).',
    }
  }
  if (device === 'android') {
    if (browser === 'in-app') return {
      title: 'Ouvre d’abord le site dans Chrome',
      steps: [
        <>Touche <DotsIcon /> (ou « … ») en haut ou en bas de l’écran.</>,
        <>Choisis <b>« Ouvrir dans Chrome »</b> (ou « Ouvrir dans le navigateur »).</>,
        <>Dans Chrome, touche <DotsIcon /> en haut à droite, puis <b>« Installer l’application »</b>.</>,
        <>Touche <b>« Installer »</b> pour confirmer.</>,
      ],
    }
    if (browser === 'samsung') return {
      title: 'Sur Android (Samsung Internet)',
      steps: [
        <>Touche le menu <b>☰</b> en bas à droite.</>,
        <>Touche <b>« Ajouter la page à »</b>, puis <b>« Écran d’accueil »</b>.</>,
        <>Confirme avec <b>« Ajouter »</b>.</>,
      ],
    }
    if (browser === 'firefox') return {
      title: 'Sur Android (Firefox)',
      steps: [
        <>Touche <DotsIcon /> en haut à droite.</>,
        <>Touche <b>« Installer »</b>.</>,
        <>Confirme avec <b>« Ajouter à l’écran d’accueil »</b>.</>,
      ],
    }
    return {
      title: 'Sur Android (Chrome)',
      steps: [
        <>Touche <DotsIcon /> (les trois points) en haut à droite de Chrome.</>,
        <>Touche <b>« Installer l’application »</b> (parfois « Ajouter à l’écran d’accueil »).</>,
        <>Touche <b>« Installer »</b> pour confirmer.</>,
        <>L’icône <b>ESI</b> apparaît sur ton écran d’accueil : ouvre l’app, puis <b>Réglages</b> › <b>Activer les notifications</b>.</>,
      ],
      note: 'Si tu as ouvert le lien depuis WhatsApp, Facebook ou Instagram : touche d’abord « … » puis « Ouvrir dans Chrome ».',
    }
  }
  if (browser === 'safari') return {
    title: 'Sur Mac (Safari)',
    steps: [
      <>Dans le menu <b>Fichier</b>, choisis <b>« Ajouter au Dock »</b>.</>,
      <>Confirme avec <b>« Ajouter »</b>.</>,
    ],
  }
  return {
    title: 'Sur ordinateur (Chrome ou Edge)',
    steps: [
      <>Clique sur l’icône <b>d’installation</b> à droite de la barre d’adresse (un petit écran avec une flèche).</>,
      <>Ou ouvre le menu <DotsIcon />, puis <b>« Installer ESI BASKETBALL »</b>.</>,
      <>Clique sur <b>« Installer »</b>.</>,
    ],
  }
}

const DEVICES: { key: Device; label: string }[] = [
  { key: 'iphone', label: 'iPhone' },
  { key: 'android', label: 'Android' },
  { key: 'ordinateur', label: 'Ordinateur' },
]

export default function InstallGuide({ canInstallNow = false, onInstall }: { canInstallNow?: boolean; onInstall?: () => void }) {
  const [info, setInfo] = useState<Detected | null>(null)
  const [device, setDevice] = useState<Device>('android')
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    const detected = detect()
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setInfo(detected)
    setDevice(detected.device)
  }, [])

  async function copyLink() {
    try { await navigator.clipboard.writeText(window.location.origin) } catch { /* Copie impossible : le lien reste visible dans la barre d'adresse. */ }
    setCopied(true)
    window.setTimeout(() => setCopied(false), 2500)
  }

  if (!info) return <p className="mt-3 text-sm text-muted-foreground">Chargement du guide…</p>
  if (info.standalone) return <p role="status" className="mt-3 rounded-lg bg-muted p-3 text-sm font-semibold text-foreground">✓ L’application est déjà installée sur cet appareil.</p>

  const browser: Browser = device === info.device ? info.browser : device === 'iphone' ? 'safari' : device === 'android' ? 'chrome' : 'chrome'
  const guide = stepsFor(device, browser)
  const needsOtherBrowser = device === info.device && (info.browser === 'in-app' || info.browser === 'other-ios')

  return (
    <div className="mt-3">
      {info.browser === 'in-app' && device === info.device && (
        <p className="mb-3 rounded-lg border border-gold/50 bg-gold/10 p-3 text-sm leading-snug text-foreground">
          Tu as ouvert l’app depuis <b>{info.inApp}</b> : ce navigateur ne permet pas l’installation. Suis les étapes ci-dessous.
        </p>
      )}

      <div role="tablist" aria-label="Choisir ton appareil" className="inline-flex rounded-lg border border-border bg-muted p-1">
        {DEVICES.map((item) => (
          <button key={item.key} type="button" role="tab" aria-selected={device === item.key} onClick={() => setDevice(item.key)}
            className={`min-h-9 rounded-md px-3 text-sm font-semibold transition ${device === item.key ? 'bg-primary text-primary-foreground shadow-sm' : 'text-muted-foreground hover:text-foreground'}`}>
            {item.label}
          </button>
        ))}
      </div>

      {canInstallNow && device === info.device && (
        <button type="button" onClick={onInstall} className="mt-3 flex min-h-12 w-full items-center justify-center rounded-xl bg-primary px-4 text-base font-bold text-primary-foreground shadow-sm sm:w-auto">
          Installer maintenant
        </button>
      )}

      <h3 className="mt-4 font-semibold text-foreground">{guide.title}</h3>
      <Steps items={guide.steps} />
      {guide.note && <p className="mt-3 rounded-lg bg-muted p-3 text-sm leading-snug text-muted-foreground">{guide.note}</p>}

      {needsOtherBrowser && (
        <button type="button" onClick={() => void copyLink()} className="mt-3 inline-flex min-h-10 items-center rounded-lg border border-border bg-card px-4 text-sm font-semibold text-foreground hover:bg-muted">
          {copied ? 'Lien copié ✓' : 'Copier le lien du site'}
        </button>
      )}
    </div>
  )
}
