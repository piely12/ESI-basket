'use client'

import { useEffect, useState } from 'react'
import InstallGuide from '@/components/InstallGuide'

type InstallPromptEvent = Event & {
  prompt: () => Promise<void>
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>
}

export default function PwaSettings() {
  const [promptEvent, setPromptEvent] = useState<InstallPromptEvent | null>(null)
  const [message, setMessage] = useState('')

  useEffect(() => {
    const onInstall = (event: Event) => {
      event.preventDefault()
      setPromptEvent(event as InstallPromptEvent)
    }
    const onInstalled = () => {
      setPromptEvent(null)
      setMessage('L’application est installée sur cet appareil.')
    }
    window.addEventListener('beforeinstallprompt', onInstall)
    window.addEventListener('appinstalled', onInstalled)
    return () => {
      window.removeEventListener('beforeinstallprompt', onInstall)
      window.removeEventListener('appinstalled', onInstalled)
    }
  }, [])

  async function install() {
    if (!promptEvent) return
    await promptEvent.prompt()
    const result = await promptEvent.userChoice
    setPromptEvent(null)
    setMessage(result.outcome === 'accepted'
      ? 'L’application est installée sur cet appareil.'
      : 'Tu peux l’ajouter plus tard depuis le menu de ton navigateur.')
  }

  return (
    <section id="installer" className="theme-card scroll-mt-24 rounded-xl border border-border bg-card p-4 sm:p-5">
      <h2 className="font-semibold text-foreground">Ajouter à l’écran d’accueil</h2>
      <p className="mt-1 text-sm text-muted-foreground">Retrouve l’application comme une vraie app, en un geste, depuis ton téléphone.</p>

      <InstallGuide canInstallNow={Boolean(promptEvent)} onInstall={() => void install()} />
      {message && <p role="status" className="mt-3 text-sm text-muted-foreground">{message}</p>}
    </section>
  )
}
