/**
 * Contact form submission service.
 * Supports EmailJS or custom backend API via environment variables.
 * If not configured, transparently reports status without pretending.
 */
export async function sendContactMessage(formData) {
  const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
  const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
  const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;
  const backendApiUrl = import.meta.env.VITE_CONTACT_API_URL;

  // 1. If backend API is configured
  if (backendApiUrl) {
    const response = await fetch(backendApiUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData),
    });
    if (!response.ok) {
      throw new Error('API server returned an error');
    }
    return { success: true, method: 'api' };
  }

  // 2. If EmailJS is configured
  if (serviceId && templateId && publicKey) {
    const response = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        service_id: serviceId,
        template_id: templateId,
        user_id: publicKey,
        template_params: formData,
      }),
    });
    if (!response.ok) {
      throw new Error('EmailJS delivery failed');
    }
    return { success: true, method: 'emailjs' };
  }

  // 3. Fallback: No mail server configured in environment
  // We return a status indicating the form is validated but requires WhatsApp / Direct transfer
  return {
    success: false,
    reason: 'NO_BACKEND_CONFIGURED',
    message: 'Backend contact service is not yet connected. Please use WhatsApp for direct delivery.',
  };
}

