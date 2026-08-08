import { LeadFormData } from '../types';

const APPS_SCRIPT_URL =
  'https://script.google.com/macros/s/AKfycbzqLq7ELuw8l2aidSldNWVFfxWU72SGhslMCaH-MZRK-uLWLILg0hoB_H68d3D7zIM/exec';

const STORAGE_KEY = 'nexo_digital_leads';

const BUSINESS_TYPE_LABELS: Record<LeadFormData['businessType'], string> = {
  restaurante: 'Restaurante / Bar / Café',
  industria: 'Industria / Fabricación',
  servicios: 'Servicios Técnicos / Mantenimiento',
  profesional: 'Profesional Independiente',
  otro: 'Otro Comercio / Negocio',
};

/**
 * Envía el lead al Web App de Google Apps Script.
 * Apps Script recibe estos valores en e.parameter y los registra en Google Sheets.
 */
export async function submitLead(
  data: LeadFormData,
): Promise<{ success: boolean; id: string }> {
  const localId =
    'lead_' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);

  const details = [
    data.businessDescription?.trim()
      ? `Descripción del negocio: ${data.businessDescription.trim()}`
      : '',
    data.desiredOutcome?.trim()
      ? `Qué desea lograr: ${data.desiredOutcome.trim()}`
      : '',
    data.message?.trim()
      ? `Comentario adicional: ${data.message.trim()}`
      : '',
  ]
    .filter(Boolean)
    .join('\n\n');

  const payload = new URLSearchParams({
    nombreCompleto: data.fullName.trim(),
    empresa: data.companyName.trim(),
    tipoNegocio: BUSINESS_TYPE_LABELS[data.businessType],
    correo: data.email.trim(),
    whatsapp: data.phone.trim(),
    tienePaginaWeb:
      data.hasWebsite === 'si'
        ? 'Sí, tengo página web'
        : 'No tengo página web',
    necesidadPrincipal: data.needs.join(' | '),
    mensaje: details || 'Sin comentarios adicionales.',
  });

  try {
    /*
     * Google Apps Script ContentService responde mediante una redirección.
     * no-cors permite enviar el formulario desde localhost y, posteriormente,
     * desde el dominio público sin bloquear el POST por CORS.
     */
    await fetch(APPS_SCRIPT_URL, {
      method: 'POST',
      mode: 'no-cors',
      body: payload,
    });

    // Copia local de respaldo. No reemplaza Google Sheets.
    saveLocalBackup(data, localId);

    return { success: true, id: localId };
  } catch (error) {
    console.error('[Nexo Digital] Error enviando lead a Apps Script:', error);
    throw new Error('No se pudo enviar la solicitud.');
  }
}

function saveLocalBackup(data: LeadFormData, id: string) {
  try {
    const leadEntry = {
      ...data,
      id,
      submittedAt: new Date().toISOString(),
    };

    const existing = localStorage.getItem(STORAGE_KEY);
    const leads = existing ? JSON.parse(existing) : [];
    leads.unshift(leadEntry);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(leads));
  } catch (error) {
    console.warn('[Nexo Digital] No se pudo guardar respaldo local:', error);
  }
}

export function getStoredLeads(): (LeadFormData & { id: string })[] {
  try {
    const existing = localStorage.getItem(STORAGE_KEY);
    return existing ? JSON.parse(existing) : [];
  } catch {
    return [];
  }
}
