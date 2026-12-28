# Complexo Voltrix — Multiplayer Online

Versão jogável com **sala por código**: policial contra bandido, cada um no seu
celular. O modo solo (Invadir Favela / Dominar Bandeira contra a IA) continua
igual, no mesmo menu — o multiplayer é um modo separado.

## Como jogar

1. No menu, toca **🌐 MULTIPLAYER ONLINE**.
2. Escreve teu nome, escolhe o lado (**🔵 Policial** ou **🔴 Bandido**).
3. Um cria a sala (**CRIAR SALA**) e manda o **código de 6 letras/números**
   pros amigos (tem botão Copiar). Os outros digitam o código e tocam **ENTRAR**.
4. A lista mostra quem está em cada lado. Quando tiver pelo menos 1 policial
   e 1 bandido, o **dono da sala** toca **INICIAR PARTIDA** e todo mundo entra junto.
5. Policial nasce na rua invadindo; bandido nasce na laje do topo defendendo.
   Primeiro lado a **15 abates** vence. Quem cai volta em 3s no ponto do seu
   lado, com vida/munição cheias e 2s de proteção.

Regras que valem na partida:

- **Sem fogo amigo** (tiro e granada não machucam o próprio lado).
- Granada continua sendo só do policial, igual ao solo.
- A arma é a escolhida no menu principal (fuzil/pistola/doze/sniper) e dá pra
  trocar no botão ARMA durante a partida.
- Placar dos dois lados no topo da tela; nome e barra de vida sobre cada jogador;
  companheiros aparecem no minimapa com contorno branco.
- Pausar pausa só o teu celular — teu boneco fica parado pros outros.
- Quem entra com a partida já rolando entra direto no jogo. Se o dono sair,
  o jogador mais antigo vira dono e pode reiniciar.
- Sala aguenta até **12 jogadores** (6 de cada lado, na prática o celular
  agradece salas menores).

## Como funciona (técnico)

- Mesmo padrão do Jogo de Tiro RA: **Supabase Free** (projeto `jogo-de-tiro-ra`
  reaproveitado), Realtime **presence** (lista da sala) + **broadcast**
  (estado/tiro/dano), canal `complexo-voltrix-<CÓDIGO>`.
- `config.js` guarda a URL e a chave **anon pública** (feita pra ficar no site).
  Nunca colocar `service_role` aqui.
- Sem servidor de jogo: cada celular manda posição/rotação/vida/lado/arma
  **~10x por segundo**; os outros desenham o boneco (policial azul de capacete,
  bandido urbano) com interpolação, animação de andar e arma na mão.
- Tiro: quem atira detecta o acerto no boneco remoto (mesmo raycast do solo,
  com dano por arma/headshot/distância) e manda o dano; **quem foi atingido
  confirma no próprio aparelho** (valida lado, proteção de respawn e teto de
  dano) e devolve a confirmação — abate e placar só contam com confirmação.
  Morte é anunciada pra sala toda (com trava contra duplicata) e o placar do
  dono sincroniza quem entrou atrasado.
- Tiros e granadas dos outros aparecem (traçante, clarão, som perto, explosão).
- Leve pro realme Note 70: sem fullscreen automático, a tela gira sozinha
  igual ao solo, qualidade automática mantida, sem IA na partida online.

## Arquivos

- `index.html` — jogo completo (solo + multiplayer), visual realista tático
  atual (modos Invadir/Dominar, sniper segurar = luneta 4× e soltar = tiro,
  granada policial, equipe policial, voltar pro lobby inclusive na tela
  "Favela Invadida") com o multiplayer fundido nos mesmos hooks de
  tiro/dano/morte/granada/spawn/placar.
- `assets/three.min.js` — Three.js (arquivo separado, cache do navegador).
- `config.js` — configuração pública do Supabase.

Pra publicar: subir `index.html`, `config.js` e `assets/three.min.js` no
GitHub Pages (ou qualquer hospedagem estática) e mandar o link. Precisa de
internet nos celulares (o Supabase e a biblioteca dele vêm da rede).

## Limites honestos

- É **confiança entre amigos**: sem servidor autoritativo, um jogador
  adulterando o próprio aparelho poderia trapacear (o dano tem teto e
  validação de lado, mas não há anti-cheat de verdade).
- A posição dos outros chega ~10x/s com interpolação — em internet ruim o
  boneco pode dar umas escorregadas; tiro é confirmado pelo alvo, então
  latência alta pode fazer um acerto "não contar" se o alvo já morreu/saiu.
- Plano grátis do Supabase tem cota mensal de mensagens do Realtime: partida
  de 4 jogadores usa na casa de dezenas de milhares de mensagens por
  10 minutos. Pra jogar com amigos tá tranquilo; se virar febre, revisar.
- Testado: sintaxe de todo o JS e lógica completa da partida com dois
  clientes simulados contra o código real fundido (sala por código, início
  sincronizado, boneco remoto, posição, dano confirmado pelo alvo, sem fogo
  amigo, proteção de respawn, morte/placar/respawn 3s, tiro e granada
  sincronizados, fim aos 15).
  **Não testado ainda**: dois celulares reais na rede (o ambiente de
  construção não alcançou o Supabase) — primeiro teste é com o Krissilva e
  um amigo, de preferência um de cada lado.
