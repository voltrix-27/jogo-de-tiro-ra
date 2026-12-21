# Jogo de Tiro RA — Multiplayer (código de sala)

Versão multiplayer do Jogo de Tiro RA, pronta para publicar fora do Muse
nos planos grátis. É a versão atual do jogo: SCAR 3D com red dot
(55 tiros, reserva infinita), pistola antiga 3D com textura de verdade e
mãos de luva no mesmo estilo da SCAR (8 tiros), mira aberta da pistola
corrigida (arma desce pro canto e o "+" fica livre no centro), botão
⇄ TROCAR ARMA, MIRAR, ATIRAR, RECARREGAR, menu de pausa, câmera do
celular e som real da SCAR.

## Como funciona a partida

1. Um jogador toca em **👥 MULTIPLAYER → CRIAR SALA** e recebe um
   **código de 6 letras/números** (sem I, L, O, 0 e 1, pra não confundir).
2. O amigo abre o mesmo link no celular dele, digita o código e toca em
   **ENTRAR**. Sem login, sem cadastro.
3. Quando o segundo entra, a partida começa sozinha nos dois celulares:
   o amigo aparece na frente como oponente, balançando conforme a mira
   dele. Tiros, acertos, dano, vida, arma e mira sincronizam em tempo
   real pelo **Supabase Realtime** (canal `sala-{código}`, presença +
   broadcast — não precisa criar tabela nenhuma no banco).
4. Quem zerar a vida do outro vence; **JOGAR DE NOVO** vira revanche
   pros dois ao mesmo tempo. Sala cheia (já tem 2) recusa o terceiro.

## O que já está pronto

- Projeto Supabase Free criado: **jogo-de-tiro-ra**, região
  South America (São Paulo) `sa-east-1`.
- URL do projeto: `https://atfnlfakloctglqvarvo.supabase.co`
- Painel: https://supabase.com/dashboard/project/atfnlfakloctglqvarvo
- **Chave pública `anon public` já obtida do painel e já ligada no
  `config.js`** — esse passo já foi feito, não precisa mexer.
  (É a chave pública, feita pra ficar no site. Nunca colocar a
  `service_role`, que é secreta.)
- Este pacote: `index.html` + `config.js` + `assets/` (modelos 3D da
  SCAR, da red dot e da pistola, sons e three.js). É site estático:
  roda em GitHub Pages ou Vercel Free.

## O único passo que falta: entrar no GitHub e publicar

A conta GitHub **voltrix-27** não aceita senha (pede entrar com
**Google, Apple ou passkey**). Falta só o Krissilva confirmar qual
desses métodos é o dele e entrar uma vez. Depois disso:

**GitHub Pages (conta voltrix-27):**

1. Criar um repositório novo chamado `jogo-de-tiro-ra`.
2. Subir **todos os arquivos deste pacote** (index.html, config.js,
   assets/, .nojekyll, vercel.json, README.md) — subir os arquivos
   prontos, não colar código pelo celular (o editor corta arquivo
   grande).
3. No repositório: **Settings → Pages → Branch: main → Save**.
4. Em ~1 minuto o link fica `https://voltrix-27.github.io/jogo-de-tiro-ra/`

**Alternativa — Vercel Free:** entrar na Vercel com a conta do GitHub,
**Add New → Project**, importar o repositório `jogo-de-tiro-ra`,
Framework **Other** (site estático, sem build), **Deploy**.

## Testar com 2 celulares (depois de publicar)

1. Abra o link publicado nos dois celulares (deitado, horizontal).
2. Num deles: **MULTIPLAYER → CRIAR SALA** e anote o código.
3. No outro: **MULTIPLAYER**, digite o código, **ENTRAR**.
4. A partida começa sozinha. Teste: atirar no amigo, trocar pra
   pistola antiga 3D, mirar com a red dot e a revanche no fim.

## Limites do plano grátis (pra saber)

- Supabase Free: Realtime tem limite de conexões/mensagens mensais
  generoso pra jogar com amigos; projeto grátis pode pausar após
  ~1 semana sem uso (é só abrir o painel e retomar, sem custo).
- GitHub Pages/Vercel Free: site estático sem custo; os assets somam
  ~5,9 MB, bem dentro dos limites.
- Nada aqui pede cartão nem gera cobrança.

## Créditos (mantidos do protótipo)

- Modelo 3D SCAR-L de Hitansh_3DArtist, braços FPS de DJMaesen
  (rig de ccransh) e M1911 de egorbelous, CC BY 4.0, via projeto
  aberto cktang88/3d-fps.
- Som real de tiro FN SCAR-H: areniporgen/Freesound (CC0).
- Som real de recarga: Bunny_Clark/Freesound (CC BY 3.0).
- Efeito da bala desenhado no próprio jogo.
