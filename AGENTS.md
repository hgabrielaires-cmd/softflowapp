# Architecture rules

- Contract PDF and acceptance-message plan bases use the shared order-price helper, including negotiated surcharges and excluding additional modules; catalog prices are only a fallback because they are not the agreed order price.

- Use the opt-in `AppLayout` chat layout for viewport-bound messaging screens; this keeps conversation scrolling independent of the app shell without changing other pages.
- On mobile, the WhatsApp chat displays either its conversation list or the selected conversation, with a local back action; desktop keeps the multi-column layout.- WhatsApp Meta credentials live one row per number in whatsapp_meta_numeros (token readable only server-side); edges resolve by phone_number_id/conversa and fall back to the default number, then integracoes_config, so several numbers can coexist.
- Chat edge functions (whatsapp-meta, whatsapp-meta-webhook): run `deno check` before every deploy, and wrap auxiliary steps (profile names, logs, enrichments) in try/catch so they never block the bot or the reply to the customer.
- RLS: shared catalog/config reads use public.has_any_role(auth.uid()); sensitive data (costs, suppliers, billing logs, bots, Meta numbers, contract templates, boletos) uses public.is_admin_or_financeiro; collaboration writes bind to the author with public.is_admin_or_gestor override — never plain auth.uid() IS NOT NULL or true.
