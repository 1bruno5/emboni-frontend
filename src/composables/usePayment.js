import { ref } from 'vue'

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:4000'

const POLL_INTERVAL_MS = 3000
const POLL_TIMEOUT_MS = 120000 // give up after 2 minutes

/**
 * usePayment
 * -----------
 * Talks to the imboni-backend service. Two possible flows, depending on which
 * processor the backend is configured to use (frontend doesn't need to know
 * or care which):
 *
 *   1. Push-based (MTN MoMo / Airtel direct, or Flutterwave): submit the
 *      request, then poll for status while the customer approves on their phone.
 *   2. Redirect-based (Pesapal): the backend returns a redirectUrl -- the
 *      caller must navigate the browser there. Status is then resolved on the
 *      /payment-callback page after Pesapal sends the customer back.
 */
export function usePayment() {
  const status = ref('idle') // idle | pending | confirmed | failed | timeout | redirecting
  const error = ref(null)

  async function requestPayment({ provider, phone, amount, orderId }) {
    status.value = 'pending'
    error.value = null

    try {
      const callbackUrl = `${window.location.origin}/payment-callback`

      const res = await fetch(`${API_BASE_URL}/api/payments/request-to-pay`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ provider, phone, amount, orderId, callbackUrl }),
      })

      if (!res.ok) {
        const body = await res.json().catch(() => ({}))
        throw new Error(body.error || 'Payment request failed. Please try again.')
      }

      const data = await res.json()

      if (data.status === 'REDIRECT' && data.redirectUrl) {
        status.value = 'redirecting'
        return { orderId, redirectUrl: data.redirectUrl }
      }

      // Push-based: poll until the customer approves/declines on their phone.
      const finalStatus = await pollStatus(orderId)

      if (finalStatus === 'SUCCESSFUL') {
        status.value = 'confirmed'
      } else if (finalStatus === 'FAILED') {
        status.value = 'failed'
        error.value = 'Payment was not completed. Please try again.'
      } else {
        status.value = 'timeout'
        error.value = "We haven't received confirmation yet. Check your phone, or contact us if you already paid."
      }

      return { orderId, status: finalStatus }
    } catch (e) {
      status.value = 'failed'
      error.value = e.message || 'Something went wrong requesting payment.'
      throw e
    }
  }

  async function pollStatus(orderId) {
    const start = Date.now()

    while (Date.now() - start < POLL_TIMEOUT_MS) {
      const res = await fetch(`${API_BASE_URL}/api/payments/status/${orderId}`)
      if (res.ok) {
        const data = await res.json()
        if (data.status === 'SUCCESSFUL' || data.status === 'FAILED') {
          return data.status
        }
      }
      await new Promise((resolve) => setTimeout(resolve, POLL_INTERVAL_MS))
    }

    return 'PENDING' // timed out still pending
  }

  return { status, error, requestPayment, pollStatus }
}
