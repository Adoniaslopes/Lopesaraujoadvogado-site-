# Seção Busca e Apreensão: como publicar

Esta pasta é a seção `https://lopesaraujoadvogado.com/busca-e-apreensao/`.
Para publicar, envie o conteúdo desta pasta para a mesma pasta na hospedagem, substituindo os arquivos.

## Conversão do Google Ads própria da seção (separada da área trabalhista)

O arquivo `assets/conversao.js` envia a conversão desta seção e **não usa a conversão trabalhista**.
Enquanto o rótulo não for colado, **nenhuma conversão é enviada**.

1. Google Ads → Metas → Conversões → **Nova ação de conversão** → Site.
2. Nome: `Contato WhatsApp – Busca e apreensão`. Categoria: Contato. Contagem: Uma.
3. Escolha "Configurar manualmente com código" e copie o **rótulo**
   (o trecho depois da barra em `send_to: 'AW-18446976384/ROTULO'`).
4. Em `assets/conversao.js`, troque `COLE_AQUI_O_ROTULO` pelo rótulo e publique o arquivo.
5. Nas campanhas de busca e apreensão, use só essa ação como meta.

A conversão é registrada quando a pessoa clica em qualquer botão de WhatsApp da seção
ou envia o formulário de triagem.

## Formulário de triagem

Fica na página principal da seção (`#triagem`) e tem link em todos os guias.
Monta uma mensagem com as respostas e abre o WhatsApp do escritório.
Nada é gravado no site. O código está em `assets/triagem.js`.
