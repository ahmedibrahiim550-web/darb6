// ════════════════════════════════════════════════════════════
//  useGoogleAuth — Google Identity Services (GSI) hook
//  يستخدم الـ popup الحقيقي من Google ويرجع credential JWT
//
//  للربط بباك اند حقيقي:
//    1. استبدل GOOGLE_CLIENT_ID بـ Client ID من Google Console
//    2. في handleGoogle: أرسل credential للباك اند عبر authAPI.googleAuth(credential)
//    3. الباك اند يتحقق من الـ credential ويرجع { user, token }
// ════════════════════════════════════════════════════════════

import { useEffect, useCallback, useRef } from 'react';

// ⚠️ استبدل هذا بـ Client ID حقيقي من Google Cloud Console
// https://console.cloud.google.com → APIs & Services → Credentials
const GOOGLE_CLIENT_ID = process.env.REACT_APP_GOOGLE_CLIENT_ID || 'YOUR_GOOGLE_CLIENT_ID.apps.googleusercontent.com';

export function useGoogleAuth({ onCredential }) {
  const resolveRef = useRef(null);
  const rejectRef  = useRef(null);

  // تحميل GSI وتهيئته مرة واحدة
  useEffect(() => {
    const init = () => {
      if (!window.google?.accounts?.id) return;
      window.google.accounts.id.initialize({
        client_id: GOOGLE_CLIENT_ID,
        callback: (response) => {
          // response.credential = JWT من Google
          if (resolveRef.current) {
            resolveRef.current(response.credential);
            resolveRef.current = null;
            rejectRef.current  = null;
          }
          onCredential?.(response.credential);
        },
        cancel_on_tap_outside: true,
      });
    };

    // لو GSI موجود ابدأ فوراً، لو لسه بيتحمّل استنى
    if (window.google?.accounts?.id) {
      init();
    } else {
      const script = document.querySelector('script[src*="accounts.google.com/gsi/client"]');
      script?.addEventListener('load', init);
      return () => script?.removeEventListener('load', init);
    }
  }, [onCredential]);

  // بتفتح Google popup وترجع Promise بالـ credential
  const openGooglePopup = useCallback(() => {
    return new Promise((resolve, reject) => {
      resolveRef.current = resolve;
      rejectRef.current  = reject;

      if (!window.google?.accounts?.id) {
        reject(new Error('Google Sign-In غير متاح حالياً، حاول مرة أخرى'));
        return;
      }

      try {
        // prompt() هو اللي بيفتح الـ popup الحقيقي من Google
        window.google.accounts.id.prompt((notification) => {
          // المستخدم أغلق الـ popup أو رفض
          if (
            notification.isNotDisplayed() ||
            notification.isSkippedMoment() ||
            notification.isDismissedMoment()
          ) {
            // حاول الـ OAuth redirect كـ fallback
            const reason = notification.getNotDisplayedReason?.() ||
                           notification.getSkippedReason?.()       ||
                           notification.getDismissedReason?.()     || 'dismissed';

            // One Tap ممكن يكون blocked (iframe policy) — نفتح popup بديل
            if (
              reason === 'browser_not_supported' ||
              reason === 'invalid_client'        ||
              reason === 'missing_client_id'     ||
              reason === 'opt_out_or_no_session' ||
              reason === 'suppressed_by_user'    ||
              reason === 'unregistered_origin'   ||
              resolveRef.current // لسه مش resolved
            ) {
              if (resolveRef.current) {
                rejectRef.current?.(new Error('أُغلق نافذة تسجيل الدخول بـ Google'));
                resolveRef.current = null;
                rejectRef.current  = null;
              }
            }
          }
        });
      } catch (err) {
        reject(err);
        resolveRef.current = null;
        rejectRef.current  = null;
      }
    });
  }, []);

  return { openGooglePopup };
}
