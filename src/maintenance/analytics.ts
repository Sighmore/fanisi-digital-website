// No analytics provider or storage is enabled. An owner-configured adapter may
// listen for fanisi:analytics. Only fixed event names and categories are emitted.
export type AnalyticsEvent='cta_click'|'whatsapp_click'|'telephone_click'|'email_click'|'form_start'|'form_validation_error'|'whatsapp_handoff'|'maintenance_quote_click'|'service_page_view';
export function recordEvent(name:AnalyticsEvent,category='general'){
 const safeCategory=['general','repair','maintenance','assessment','service'].includes(category)?category:'general';
 document.dispatchEvent(new CustomEvent('fanisi:analytics',{detail:{name,category:safeCategory}}));
}
