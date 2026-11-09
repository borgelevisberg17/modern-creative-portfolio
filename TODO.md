# TODO

## Página inicial Cachilúvia conforme referência visual
- [x] Clonar e manter o repositório `git@github.com:borgelevisberg17/modern-creative-portfolio.git` como base do projeto.
- [x] Adaptar o cabeçalho com o logotipo da Cachilúvia Soluções e navegação para Início, Sobre Nós, Serviços, Projetos e Contacto; substituir os botões de sessão por um único CTA “Book a Call”.
- [x] Criar a secção hero com fundo azul muito claro, detalhe gráfico de circuito, título “Tecnologia, Gestão e Inovação para o seu futuro.” e texto institucional em português.
- [x] Incluir no hero os botões de acesso a Projetos e Contacto, respeitando hierarquia, proporções e estados visuais da referência.
- [x] Apresentar quatro itens de serviços na página inicial, com conteúdo e organização visual coerentes com a referência fornecida.
- [x] Reproduzir fielmente layout, cores, tipografia, espaçamentos, proporções e conteúdo da captura de referência, com comportamento responsivo.

## Imagens reais e detalhe do portfólio
- [x] Visitar cada um dos seis sites oficiais ligados aos projetos e usar imagens reais dos respetivos produtos/sites, sem imagens genéricas de stock.
- [x] Substituir todas as referências de imagem `/__l5e/assets-v1/...` por ficheiros de imagem versionados e servidos pela aplicação, para que também apareçam fora do armazenamento interno do Manus.
- [x] Reutilizar a captura do Vendora já existente no projeto.
- [x] Enriquecer os detalhes dos projetos com funcionalidades e contexto confirmados nos respetivos sites, sem inventar métricas, resultados, clientes ou tecnologias.
- [x] No projeto Fernanda, usar somente screenshots reais do site nos cartões e capítulos, sem retratos avulsos.

## Verificações e publicação do main
- [ ] Executar automaticamente testes, TypeScript e build em cada push para `main` e em cada pull request.
- [ ] Confirmar que o deploy Vercel publica a versão mais recente de `main` em `https://cachiluvia.com/`; na última verificação, a página ainda referenciava os retratos antigos e os novos screenshots devolviam 404.

## Foto da equipa na página Sobre Nós
- [x] Remover o fundo da imagem enviada, recortar bem as duas pessoas com transparência e adicionar essa foto à página Sobre Nós; reutilizar `cachiluvia-hero-cutout-natural.png` e preservar o enquadramento sem cortar os rostos.

## CTA Book a Call
- [x] Remover os botões de sessão do cabeçalho e substituí-los por um único botão “Book a Call” nos cabeçalhos desktop e móvel.

- [x] Preservar as páginas, rotas, componentes e estrutura existentes que não precisem ser alterados para a nova página inicial.
- [x] Usar a mesma imagem que o usuário enviou como referência visual da página inicial.

## Movimento consistente no Edge
- [x] Corrigir a animação acelerada do carrossel no Edge sem criar movimento instantâneo quando o sistema pede movimento reduzido.
- [x] Permitir ativar as animações neste dispositivo para que a transição entre páginas, o efeito do cursor e as animações do hero também possam ser vistos no Edge.
- [x] Preservar o comportamento atual nos outros computadores e em dispositivos móveis, incluindo a preferência por movimento reduzido e a ausência do cursor personalizado em ecrãs táteis.

## Fluidez das animações e transições
- [x] Melhorar as transições entre páginas e o movimento dos componentes, textos e hero para parecerem contínuos e suaves no uso normal, sem exigir uma alteração da preferência do sistema.
- [x] Evitar filtros de blur e deslocamentos grandes nos textos; manter uma alternativa de fades curtos e sem movimento espacial para quem prefere movimento reduzido.
