# Clone do Funil de Vendas - Oración Miguel Arcángel

Este repositório contém a reconstrução completa e funcional do funil de vendas **Oración Miguel Arcángel**, originalmente hospedado em `oracionmiguel.online`. O funil foi clonado e estruturado para funcionar de forma totalmente independente e local.

---

## 🗺️ Estrutura do Funil Mapeada

O funil de vendas é composto por **16 etapas (steps)** organizadas em uma sequência lógica projetada para maximizar a conversão por meio de engajamento emocional, prova social e urgência.

| Etapa | ID Original | Tipo | Descrição / Elementos | Destino / Navegação |
| :--- | :--- | :--- | :--- | :--- |
| **1** | `cp5BqD` | Intro | Página de entrada com alerta de nome mencionado, imagem do Arcángel Miguel e CTA principal. | Botão -> Etapa 2 (`HSMuSb`) |
| **2** | `HSMuSb` | Quiz Imagens | Pergunta: *¿En qué área sería?* com 4 opções ilustradas com depoimentos visuais de milagres. | Opções -> Etapa 4 (`iVME1p`) |
| **3** | `rxdkxo` | Vídeo Intro | *[Etapa Alternativa / Teste A/B]* Vídeo introdutório do ConverteAI com CTA. | Botão -> Etapa 4 (`iVME1p`) |
| **4** | `iVME1p` | Quiz | Pergunta: *¿Cómo está tu relación con el dinero hoy?* (4 opções com emojis). | Opções -> Etapa 5 (`I0HYn1`) |
| **5** | `I0HYn1` | Quiz | Pergunta: *¿Sientes que las cosas no mejoran?* (4 opções com emojis). | Opções -> Etapa 6 (`D7XtyD`) |
| **6** | `D7XtyD` | Quiz | Pergunta: *¿Temes por la seguridad de alguien que amas?* (4 opções com emojis). | Opções -> Etapa 7 (`jDg5Sc`) |
| **7** | `jDg5Sc` | Quiz | Pergunta: *Señales espirituales nos últimos días* (4 opções com emojis). | Opções -> Etapa 8 (`rM5OMj`) |
| **8** | `rM5OMj` | Audio Testimonial | Áudio com depoimento de milagre em espanhol gerado por IA (ElevenLabs) + CTA. | Botão -> Etapa 9 (`T74MVr`) |
| **9** | `T74MVr` | Texto Motivacional | Cópia de engajamento e conexão divina: *Tú no llegaste hasta aquí por casualidad.* | Botão -> Etapa 10 (`SxXXn2`) |
| **10** | `SxXXn2` | Quiz | Pergunta: *¿Estás dispuesto a seguir las orientaciones?* (4 opções com emojis). | Opções -> Etapa 11 (`qNaFkE`) |
| **11** | `qNaFkE` | Quiz | Pergunta: *¿Te comprometes a hacerla con fe?* (3 opções com emojis). | Opções -> Etapa 12 (`VZlXP3`) |
| **12** | `VZlXP3` | Quiz | Pergunta: *¿Estás listo para recibir tus bendiciones AHORA?* (2 opções com emojis). | Opções -> Etapa 13 (`61TZlo`) |
| **13** | `61TZlo` | Vídeos Prova Social | Dois players de vídeo ConverteAI mostrando depoimentos reais de pessoas que receberam a graça. | Botão -> Etapa 14 (`T6lGcB`) |
| **14** | `T6lGcB` | Loading Dinâmico | 3 telas de carregamento sequenciais simulando análise espiritual (Conectando, Analisando, Recebendo). | Automático -> Etapa 15 (`9Zq7zJ`) |
| **15** | `9Zq7zJ` | VSL + Checkout | Página de vendas com VSL (ConverteAI), depoimentos em imagem e CTA oculto que revela após delay. | Checkout Hotmart |

---

## 🛠️ Detalhes Técnicos & Integrações

### 📹 Player de Vídeo (VSL)
O funil utiliza a tecnologia de streaming da **ConverteAI (VTurb)** para a VSL e os depoimentos em vídeo.
- **Conta ConverteAI:** `22bdc0a2-17dd-4b3c-9fd4-e5131aaad44b`
- **IDs dos Players Identificados:**
  - Vídeo de depoimento 1 (Etapa 13): `69a2fee14c54c72e8c75001b`
  - Vídeo de depoimento 2 (Etapa 13): `69a300d36d8aeabb2b1fe8ce`
  - Vídeo de introdução alternativa (Etapa 3): `6999fca91619114c9714c93c`
  - Vídeo principal da VSL (Etapa 15): `69df9378d951d4c0af5c28eb`

### 🎙️ Áudio Condicional / Depoimentos
Na etapa 8, há um player de áudio integrado com um depoimento em espanhol realista gerado através da plataforma **ElevenLabs**:
- **Arquivo:** `assets/audio/depoimento-arcangel.mp3`
- **URL Original:** `https://media.inlead.cloud/uploads/9755/2026-02-28/MW77q-elevenlabs-2026-02-28t15-13-24-voz-menina-depoimento-espanhol-arcanjo-miguel-ivc-sp100-s50-sb75-v3.mp3`

### 🛒 Checkout & Monetização
O botão de compra final redireciona o usuário para a página de checkout da **Hotmart**:
- **Link de Checkout:** `https://pay.hotmart.com/F106040604N?checkoutMode=10`
- **Delay de Revelação (CTA):** O botão de checkout permanece oculto por **180 segundos** (3 minutos) após a entrada na página da VSL, aparecendo de forma sincronizada com o momento da oferta no vídeo.

### 🔔 Sistema de Notificações Toast
Para aumentar a prova social e o gatilho de escassez, um sistema de notificações dinâmico é iniciado **230 segundos** após a abertura da VSL, exibindo popups periódicos (a cada 6 segundos) informando compras recentes de outros usuários.

---

## 📂 Estrutura de Pastas do Projeto

O projeto foi organizado de forma limpa e modular para facilitar a manutenção e hospedagem:

```bash
├── assets/
│   ├── audio/
│   │   └── depoimento-arcangel.mp3     # Áudio de depoimento gerado por IA
│   └── img/
│       ├── logo.jpg                    # Logo premium do topo
│       ├── angel-step1.png             # Imagem principal do Arcángel Miguel
│       ├── angel-quiz.jpg              # Imagem alternativa do quiz
│       ├── testimonial1.jpg            # Depoimento em imagem
│       ├── result1.png                 # Print de prova social 1
│       ├── result2.png                 # Print de prova social 2 (loading)
│       ├── result3.png                 # Print de prova social 3
│       └── result4.png                 # Print de prova social 4
├── css/
│   └── style.css                       # Estilização completa, responsiva e baseada em Tailwind
├── js/
│   └── funnel.js                       # Lógica de transição, quiz, loading e notificações
├── index.html                          # Estrutura HTML contendo todos os 16 steps
└── README.md                           # Documentação do projeto clonado
```

---

## 🚀 Como Executar Localmente

Como o projeto foi reconstruído em HTML, CSS e JS puros, você não precisa de nenhum servidor backend complexo para executá-lo.

1. Baixe ou clone este repositório.
2. Abra o arquivo `index.html` diretamente em qualquer navegador web de sua preferência (recomenda-se simular a visualização mobile para a experiência exata do funil original).
3. Alternativamente, você pode rodar um servidor estático local simples com Python ou Node.js:
   ```bash
   # Com Python 3
   python -m http.server 8080
   
   # Com Node.js (instalando live-server)
   npx live-server
   ```
   Depois acesse `http://localhost:8080` no seu navegador.

---

## ⚠️ Nota sobre a VSL (Video Sales Letter)

Os vídeos do funil são hospedados na plataforma **ConverteAI (VTurb)** e possuem proteção de domínio. Isso significa que os embeds só funcionam quando carregados a partir de domínios autorizados (como `oracionmiguel.online`).

### Como configurar os vídeos para funcionar no seu domínio:

1. **Acesse sua conta ConverteAI** em [https://converteai.net](https://converteai.net)
2. Vá até as configurações de cada player e adicione o seu domínio na lista de domínios autorizados.
3. Os IDs dos players que precisam ser configurados são:
   - `69df9378d951d4c0af5c28eb` (VSL principal)
   - `69a2fee14c54c72e8c75001b` (Depoimento 1)
   - `69a300d36d8aeabb2b1fe8ce` (Depoimento 2)
   - `6999fca91619114c9714c93c` (Vídeo introdutório)
4. Caso não tenha acesso à conta ConverteAI original, substitua os IDs nos iframes do `index.html` pelos IDs dos seus próprios players.

### Placeholder atual:
No clone local, os iframes apontam para os embeds originais da ConverteAI. Se abertos fora do domínio autorizado, exibirão uma tela preta ou mensagem de erro. Isso é comportamento esperado da proteção anti-pirataria da plataforma.

---

## 🔐 Plataforma Original

O funil foi construído originalmente na plataforma **InLead Digital** (inlead.digital), que utiliza:
- **Next.js** como framework de renderização
- **CryptoJS AES** para criptografia dos dados do funil (proteção anti-clone)
- **ConverteAI/VTurb** para hospedagem de vídeos com proteção de domínio
- **Hotmart** como plataforma de checkout e pagamento

---

## 📊 Métricas do Funil

| Métrica | Valor |
| :--- | :--- |
| Total de Steps | 16 |
| Perguntas do Quiz | 8 |
| Vídeos (ConverteAI) | 4 |
| Áudios | 1 |
| Imagens | 8 |
| Delay do CTA (VSL) | 180s (3 min) |
| Delay das Notificações | 230s |
| Intervalo entre Notificações | 6s |
| Checkout | Hotmart |

---

*Clone realizado em Maio/2026 para fins de estudo e análise de funis de vendas.*
