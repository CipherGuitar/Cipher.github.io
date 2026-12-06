# Como publicar cifras no Cipher

O Cipher tem um **catálogo**: as cifras que você publica aparecem para quem abrir o seu site, e cada pessoa salva na própria biblioteca com um toque. Não precisa de servidor.

## Como funciona

- As cifras publicadas ficam num arquivo chamado **`catalogo.json`**, na raiz do seu repositório do GitHub (a mesma pasta do `index.html`).
- O app envia esse arquivo para o GitHub por você, com um token que fica **só no seu aparelho**.
- Em cerca de 1 minuto o GitHub Pages atualiza o site e o catálogo aparece para todos.
- Quem visita toca em **Catálogo**, vê as cifras, toca no nome para ver a prévia e em **Salvar**. Quando você republica uma cifra, quem já salvou vê **Atualizar**.

## Configurar (uma única vez)

1. No GitHub, abra **Settings** (da sua conta) > **Developer settings** > **Personal access tokens** > **Fine-grained tokens** > **Generate new token**.
2. Dê um nome (ex.: "Cipher publicar") e escolha a validade (ex.: 1 ano).
3. Em **Repository access**, marque **Only select repositories** e escolha o repositório do site (ex.: `cipherguitar.github.io`).
4. Em **Permissions > Repository permissions**, coloque **Contents** em **Read and write**. Nenhuma outra permissão é necessária.
5. Clique em **Generate token** e copie o valor (começa com `github_pat_`).
6. No app: **Catálogo** > **Sou o autor: publicar cifras** > **Conexão com o GitHub**. Confira o repositório (formato `usuario/repositorio`), cole o token e toque em **Salvar conexão**.

## Publicar

1. Abra **Catálogo > Sou o autor: publicar cifras**.
2. Marque as cifras que devem estar no catálogo. Desmarque para tirar do ar.
3. Toque em **Publicar agora**.

Cada linha mostra o estado: **Publicada**, **Alterada, republicar** (você mudou a cifra depois de publicar), **Será publicada**, **Será removida** ou **Não publicada**. Ao republicar, só as cifras que mudaram ganham data nova.

O botão **Copiar link do catálogo** gera um link que abre o catálogo direto. Para apontar uma cifra específica, use o mesmo link com `#cat=` e o código da cifra.

## Sem token (alternativa manual)

Toque em **Baixar catalogo.json** e envie o arquivo para a raiz do repositório no GitHub (**Add file > Upload files**), substituindo o anterior.

## Cuidados

- **Tudo que você publica é público.** Qualquer pessoa consegue ler o `catalogo.json`.
- O token dá permissão de escrever no repositório. Guarde como uma senha, use validade curta e, se perder o aparelho, revogue em **Settings > Developer settings > Fine-grained tokens**.
- A cifra salva por outra pessoa vira uma **cópia dela**: ela pode editar à vontade, e a sua continua separada.

## Problemas comuns

| O que aparece | O que fazer |
| --- | --- |
| "O GitHub recusou o token" | O token expirou ou foi colado errado. Gere outro e salve a conexão de novo. |
| "Sem permissão" | O token precisa de **Contents: Read and write** e acesso ao repositório certo. |
| "Repositório não encontrado" | Confira `usuario/repositorio` e se o token inclui esse repositório. |
| Publiquei e não apareceu | Espere cerca de 1 minuto pelo GitHub Pages e feche e abra o catálogo. |
| O catálogo mostra "Ainda não há cifras publicadas" | Ninguém publicou ainda, ou o `catalogo.json` não está na mesma pasta do `index.html`. |
