/* Tudo o que o painel troca mora aqui. "parede": 1 = Conteúdos, 2 = Mais. "exemplo": true = ainda não é conteúdo dele. */
window.PAGINA={
 versao:2,
 zap:'5561981560099',
 contato:'Olá, Gustavo! Vim pela sua página e quero conversar sobre a mentoria.',
 mentorias:[
  {titulo:'Para quem vende',texto:'Rotina e energia de quem atende todo dia, o “não” que vem logo cedo e o caminho do primeiro contato à proposta.',frase:'Constância não é fazer tudo perfeito. É não parar.',botao:'Quero vender com método',mensagem:'Olá, Gustavo! Vim pela sua página e quero conhecer a mentoria para vendedores.'},
  {titulo:'Para quem lidera',texto:'Escuta e feedback ao liderado, indicadores acompanhados de perto e a rota corrigida na hora certa.',frase:'Equipe fraca nem sempre é problema de vendedor. Às vezes, é falta de liderança.',botao:'Quero cuidar do meu time',mensagem:'Olá, Gustavo! Vim pela sua página e quero conhecer a mentoria para líderes comerciais.'}
 ],
 quadros:[
  {id:'reel',tipo:'video',parede:1,tamanho:'inteiro',visivel:true,titulo:'Gestão não é cobrar meta no fim do mês.',texto:'Ouvir o Gustavo, 47 segundos',video:'funil.mp4',foto:'funil-capa.webp',prop:'9/16'},
  {id:'arte',tipo:'foto',parede:1,tamanho:'metade',visivel:true,titulo:'2027 vai ser o ano de quem vende bem',texto:'Carrossel no Instagram',link:'https://www.instagram.com/p/DhGczmOE8Wv/',foto:'fotos/arte-2027.webp',prop:'4/5'},
  {id:'lideranca',tipo:'foto',parede:1,tamanho:'metade',visivel:true,titulo:'Antes de cobrar, avalie a liderança',texto:'Post no Instagram',link:'https://www.instagram.com/p/DgdW8tYsRx8/',foto:'fotos/post-lideranca.webp',prop:'4/5'},
  {id:'funil',tipo:'funil',parede:1,tamanho:'inteiro',visivel:true,titulo:'Meça o seu funil',texto:'Arraste cada luz até o seu número da semana.'},
  {id:'cultura',tipo:'texto',parede:1,tamanho:'metade',visivel:true,titulo:'“Cultura é o que você tolera.',texto:'Aprendi isso com o Bernardinho e carrego para o meu time.”'},
  {id:'livros',tipo:'numero',parede:1,tamanho:'metade',visivel:true,titulo:'24',texto:'livros lidos no primeiro semestre. A meta de leitura foi batida.'},
  {id:'trajeto',tipo:'foto',parede:1,tamanho:'inteiro',visivel:true,titulo:'“Em 19 anos vendendo, aprendi que técnica sem energia não fecha, e energia sem resiliência não dura.”',texto:'',link:'',foto:'fotos/ensaio-6.webp',prop:'4/5'},
  {id:'agenda',tipo:'agenda',parede:1,tamanho:'inteiro',visivel:true,titulo:'Com o time',texto:'Outubro de 2026 | Clube dos Campeões: os melhores do trimestre, no Estádio Mané Garrincha\nOutubro de 2026 | Encontro de Líderes\nToda sexta | Role play: o time treina atendimento e negociação'},

  {id:'aulas',tipo:'desenho',desenho:'aulas',exemplo:true,parede:2,tamanho:'inteiro',visivel:true,titulo:'Aulas gravadas',texto:'Vídeos abertos ou só para alunos, um quadro por aula.',lista:['Como medir o funil da semana','O “não” das nove da manhã','A reunião de sexta com o time']},
  {id:'podcast',tipo:'desenho',desenho:'podcast',exemplo:true,parede:2,tamanho:'metade',visivel:true,titulo:'Podcast',texto:'O episódio novo toca aqui mesmo, sem sair da página.',lista:['Episódio com um vendedor do time','Episódio com um convidado']},
  {id:'planilha',tipo:'desenho',desenho:'planilha',exemplo:true,parede:2,tamanho:'metade',visivel:true,titulo:'Planilha do funil',texto:'Material para baixar. A pessoa pode deixar o contato antes, se o Gustavo quiser.',lista:['Planilha do funil semanal','Roteiro de role play','Lista dos livros do semestre']},
  {id:'palestra',tipo:'foto',exemplo:true,parede:2,tamanho:'metade',visivel:true,titulo:'Palestras',texto:'Convite para eventos e treinamentos em empresas, com os temas dele e o pedido de data.',lista:['Tema para times de vendas','Tema para líderes comerciais'],foto:'fotos/estudio-banqueta.webp',prop:'4/5'},
  {id:'depoimentos',tipo:'desenho',desenho:'depoimentos',exemplo:true,parede:2,tamanho:'metade',visivel:true,titulo:'Quem já fez',texto:'Relatos reais de alunos, com nome, foto e autorização. Nenhum entra antes disso.',lista:['Relato de um vendedor','Relato de um líder']},
  {id:'turma',tipo:'desenho',desenho:'turma',exemplo:true,parede:2,tamanho:'inteiro',visivel:true,titulo:'Próxima turma',texto:'Datas, vagas e o botão de inscrição. Quando a turma fecha, o quadro vira lista de espera.',lista:['Data e horário','Vagas abertas','Inscrição ou lista de espera']}
 ]
};
