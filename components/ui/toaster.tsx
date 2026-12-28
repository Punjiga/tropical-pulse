'use client'

import { useLanguage } from '@/components/language'
import { useToast } from '@/hooks/use-toast'
import {
  Toast,
  ToastClose,
  ToastDescription,
  ToastProvider,
  ToastTitle,
  ToastViewport,
} from '@/components/ui/toast'

export function Toaster() {
  const { t } = useLanguage()
  const { toasts } = useToast()

  return (
    <ToastProvider duration={3000} label={t("Notificación")}>
      {toasts.map(function ({ id, title, description, action, ...props }) {
        return (
          <Toast key={id} {...props}>
            <div className="grid gap-1">
              {title && <ToastTitle>{title}</ToastTitle>}
              {description && (
                <ToastDescription>{description}</ToastDescription>
              )}
            </div>
            {action}
            <ToastClose aria-label={t("Cerrar notificación")} />
          </Toast>
        )
      })}
      <ToastViewport />
    </ToastProvider>
  )
}
