# Como ligar o backup com Google no Cipher

Você faz isso **uma única vez**. Depois, qualquer pessoa que abrir o seu site entra com a própria conta Google e faz o backup das cifras dela. Você não paga nada e não precisa de servidor.

## O que o app faz

- A pessoa toca em **Backup**, é levada para a página de login do Google e volta para o app.
- As cifras ficam numa **área privada do Cipher** dentro do Google Drive dela. Não aparece nos arquivos e só o Cipher consegue ler.
- O app mostra o último backup, a quantidade de cifras e o tamanho. Tem backup automático, como no WhatsApp.
- Ao entrar numa conta que já tem backup (celular novo, por exemplo), o app oferece **restaurar**.

A permissão usada é só `drive.appdata`, que o Google classifica como **não sensível**. Por isso o app **não precisa passar por verificação do Google**.

## Passo a passo

1. Acesse https://console.cloud.google.com e crie um **projeto** (qualquer nome, por exemplo "Cipher").
2. No menu, vá em **APIs e serviços > Biblioteca**, procure **Google Drive API** e clique em **Ativar**.
   Sem isso o backup falha com a mensagem "A Google Drive API não está ativada".
3. Vá em **APIs e serviços > Tela de permissão OAuth** (ou "Google Auth Platform").
   - Tipo de usuário: **Externo**.
   - Preencha o nome do app (ex.: Cipher) e o seu e-mail.
   - Em **Escopos**, adicione `.../auth/drive.appdata` (além de `openid`, `email` e `profile`).
   - Em **Status de publicação**, clique em **Publicar app** (Em produção). Se deixar em "Teste", só os e-mails que você cadastrar como usuários de teste conseguem entrar.
4. Vá em **APIs e serviços > Credenciais > Criar credenciais > ID do cliente OAuth**.
   - Tipo de aplicativo: **Aplicativo da Web**.
   - **Origens JavaScript autorizadas**: o endereço do seu site, sem barra no final.
     Exemplo: `https://seunome.github.io`
   - **URIs de redirecionamento autorizados**: o endereço do app, **com barra no final**.
     Exemplo: `https://seunome.github.io/cipher/`
   - Dica: no app, toque em **Backup** antes de configurar. A tela mostra os dois endereços certos, com botão de copiar.
5. Copie o **ID do cliente** (termina em `.apps.googleusercontent.com`).
6. Abra o arquivo **`config.js`**, cole o ID entre as aspas e publique os arquivos de novo.

Pronto. Abra o app, toque em **Backup** e em **Continuar com o Google**.

## Problemas comuns

| O que aparece | O que fazer |
| --- | --- |
| Página do Google com `redirect_uri_mismatch` | O endereço do passo 4 não bate com o do site. Copie de novo na tela de Backup do app (a barra final conta). |
| Página do Google com "Acesso bloqueado" | O app está em modo Teste e o e-mail não está na lista. Publique o app (passo 3). |
| "A Google Drive API não está ativada" | Faça o passo 2 no mesmo projeto do ID do cliente. |
| O app diz que falta configuração | O `config.js` está vazio ou não foi publicado junto com o `index.html`. |
| Aparece "Reconectar" | A sessão do Google dura 1 hora. O app renova sozinho ao abrir; se o Google pedir, é só tocar em Reconectar. |

## Se você trocar de endereço

Cadastre o novo endereço nos passos 4 e, se quiser, mantenha o antigo. O backup fica na conta Google da pessoa e acompanha quem entrar com ela, em qualquer endereço do app que use o mesmo ID de cliente.
