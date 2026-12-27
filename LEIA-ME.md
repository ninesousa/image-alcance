# Imagem Alcance — site

Site da Imagem Alcance (telerradiologia veterinária da Dra. Yulle Gabrielle), no ar em **https://www.imagemalcance.com.br**.

É um site estático em HTML, CSS e JavaScript puro, sem bibliotecas. Para ver no computador, abra o `index.html` no navegador.

## Arquivos

| Arquivo | O que tem |
|---|---|
| `index.html` | Estrutura e textos, organizados por seção (procure os comentários `<!-- ========== -->`) |
| `css/estilo.css` | Visual: fontes, cores, componentes, seções, animações e ajustes de celular |
| `js/main.js` | **Número do WhatsApp (no topo do arquivo)**, menu do celular, régua e varredura ligadas à rolagem, e entrada suave das seções |
| `fonts/` | Lexend e JetBrains Mono (arquivos locais, sem depender do Google) |
| `img/` | Logos em SVG e `og-imagem.jpg` (imagem que aparece quando o link é compartilhado) |
| `CNAME` | Liga o GitHub Pages ao domínio `www.imagemalcance.com.br`. Não apague |
| `.nojekyll` | Desliga o Jekyll no GitHub Pages. Não apague |

## Seções da página

1. **Cabeçalho:** menu e botão "Entrar em contato" (WhatsApp). No celular, vira menu de três linhas + ícone do WhatsApp.
2. **Topo:** título, texto e o efeito do raio-X (a linha azul revela a radiografia sozinha, em repetição).
3. **Pilares:** Precisão, Confiança e Transparência.
4. **Sobre:** apresentação e formação da Dra. Yulle (linha do tempo). **Oculta por enquanto:** para mostrar, tire o `hidden` da seção `#sobre`, da divisória logo abaixo e dos dois links "Sobre" do menu.
5. **Serviços**
6. **Como funciona:** os três passos.
7. **Faixa de exames:** tipos de exame passando na tela.
8. **Instagram:** escondida por enquanto (ver abaixo).
9. **Perguntas frequentes**
10. **Contato:** WhatsApp, e-mail, Instagram e LinkedIn.
11. **Rodapé**

## WhatsApp: mude em um lugar só

O número do WhatsApp do site inteiro fica no começo do `js/main.js`:

```js
const WHATSAPP = {
  numero: '551100000000',        // DDI 55 + DDD + número, só os dígitos
  exibicao: '(11) 0000-0000',    // como o número aparece escrito no site
  mensagem: 'Olá! Vim pelo site e gostaria de enviar um exame.',
};
```

Trocou ali, troca em todos os botões (topo, menu, contato e rodapé) e no número escrito. No `index.html`, os botões só têm a marcação `data-whatsapp`, sem o número.

## Cores

As cores ficam em variáveis no início do `css/estilo.css`, no bloco `:root`. Trocou ali, troca no site todo. As principais:

| Cor | Hex |
|---|---|
| Azul da marca | `#00AFEF` |
| Azul-marinho | `#0C2341` |
| Azul para textos | `#0077B6` |
| Texto corrido | `#3A4F68` |

## O que ainda falta

Procure por `TROCAR` e por textos entre colchetes `[ ]` no `index.html`:

- [ ] **Número do CRMV:** procure `CRMV-SP [00000]` (aparece no Sobre e no rodapé).
- [ ] **Respostas das perguntas frequentes:** prazo do laudo, formatos aceitos, como enviar, urgência e valores. Procure `PERGUNTAS FREQUENTES`.
- [ ] **Foto e radiografia do cachorro:** dentro de `<figure class="raiox ...">`. Use a foto e a radiografia do mesmo cachorro, na mesma posição. Depois de trocar, tire a classe `raiox--provisorio`.
- [ ] **Posts do Instagram:** dentro de `.posts`. Depois, tire o atributo `hidden` da seção do Instagram para ela aparecer.

## Comportamento

- **Raio-X do topo:** anima sozinho, sem depender da rolagem.
- **Régua e varredura** (faixas azul-marinho): acompanham a rolagem.
- **Reduzir movimento:** quem ativou essa opção no sistema vê o site sem animações.
- **Tema:** o site é sempre claro, mesmo com o aparelho no modo escuro.

## Publicar uma alteração

```bash
git pull --rebase origin main
git add -A
git commit -m "Descreva a mudança"
git push
```

O GitHub Pages atualiza o site em 1 ou 2 minutos. Para ver a versão nova, abra o site com **Ctrl + Shift + R**.

