/* Configuração pública do multiplayer — Complexo Voltrix
   A sala usa três caminhos ao mesmo tempo (quem estiver de pé carrega):
   1) broker MQTT público gratuito (EMQX) via WebSocket seguro;
   2) segundo broker MQTT público gratuito (HiveMQ), reserva;
   3) Supabase Realtime do projeto jogo-de-tiro-ra (sa-east-1) — se o
      projeto Free estiver pausado por inatividade, os brokers MQTT
      seguram a sala sozinhos; quando ele acordar, volta a ajudar.
   A chave "anon public" abaixo é a chave pública de cliente,
   feita pra ficar no site. NUNCA troque por "service_role" (secreta). */
window.MP_CONFIG = {
  MQTT_BROKERS: [
    { url: 'wss://broker.emqx.io:8084/mqtt',   label: 'MQTT' },
    { url: 'wss://broker.hivemq.com:8884/mqtt', label: 'MQTT reserva' }
  ],
  SUPABASE_URL: 'https://atfnlfakloctglqvarvo.supabase.co',
  SUPABASE_ANON_KEY: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImF0Zm5sZmFrbG9jdGdscXZhcnZvIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTc3OTkwNTEsImV4cCI6MjExMzM3NTA1MX0.fPyWSaL-ML8sr_fkFfKPF1i5hlzxSFkXshg1qq5A5Hw'
};
