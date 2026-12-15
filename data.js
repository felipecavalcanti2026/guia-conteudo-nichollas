/* Guia de conteúdo · Dr. Nichollas Mourão · Medicina, esporte e performance
   Conceito central: PERFORMANCE É CONSTRUÇÃO.
   Formatos: R Reels · C Carrossel · S Stories · P Post estático · A Anúncio em vídeo · I Anúncio estático
   CTA de fundo: A = "Clique e agende a sua consulta" · E = "Clique e fale com a minha equipe"
   RT = roteiros prontos da linha editorial: [nº, título, capa, cenário, duração, roteiro, [[story, texto], ...]] */

const FMT = { R:'Reels', C:'Carrossel', S:'Stories', P:'Post', A:'Anúncio em vídeo', I:'Anúncio estático' };
const CTAS = { A:'Clique e agende a sua consulta', E:'Clique e fale com a minha equipe' };

const TOPICS = {
hyrox: {
 n:'HYROX', s:'HYROX', slug:'hyrox', c:'#C98A45',
 p:'Seu corpo precisa estar preparado para o que você exige dele.',
 d:'Força e resistência no mesmo treino. Disponibilidade de energia, recuperação muscular e o que o exame mostra antes da prova.',
 RT:[
  ['01','Seu cansaço é normal?','Além do condicionamento.','Academia ou ambiente de treinamento.','25s',
   'Você que pratica HYROX e sente que perde muito rendimento no decorrer do treino, já parou pra pensar que isso pode não ser só falta de condicionamento? Alterações nos níveis de ferro, vitaminas, alimentação inadequada e até uma recuperação ruim podem interferir nisso. Por isso, entender como tá funcionando o seu organismo também faz parte da preparação.',
   [['Story 1 · Topo: Fadiga muscular','Quem pratica HYROX sabe o quanto essa modalidade exige do corpo. Agora, uma coisa é terminar um treino cansado. Outra coisa é perceber que você não tá conseguindo evoluir.'],
    ['Story 2 · Enquete','Você sente que recupera bem entre os treinos? · Sim, recupero bem. · Demoro muito pra recuperar.'],
    ['Story 3 · Bastidores da coleta de sangue','Uma das coisas que a gente faz aqui na clínica é justamente investigar essas possíveis alterações através dos exames de sangue, que inclusive são coletados aqui mesmo.']]],
  ['02','Composição corporal e rendimento','Muito além do peso.','Ao lado da bioimpedância.','25s',
   'Pra quem pratica HYROX, nem sempre pesar menos significa render mais. Você precisa ter resistência pra correr, mas também precisa de força pra executar os exercícios. Por isso, aqui na clínica, a gente avalia a composição corporal, acompanha a massa muscular, o percentual de gordura e trabalha pra adequar tudo isso ao objetivo de cada paciente.',
   [['Story 1 · Topo: Peso x Performance','Olha só, duas pessoas podem ter exatamente o mesmo peso e apresentar composições corporais completamente diferentes.'],
    ['Story 2 · Mostrar bioimpedância e antropometria','É por isso que a gente utiliza a bioimpedância e as medidas antropométricas. Eu quero entender o que tá mudando no corpo desse paciente, e não simplesmente o número na balança.'],
    ['Story 3 · Enquete','Você sabe qual é o seu percentual de gordura? · Sim! · Não faço ideia.']]],
  ['03','Suplementação estratégica','Suplementar com propósito.','Consultório ou academia.','25s',
   'Creatina, beta-alanina, cafeína, carboidratos… Será que quem pratica HYROX precisa tomar tudo isso? Depende! Cada um desses suplementos tem uma aplicabilidade diferente. A gente precisa entender o seu tipo de treino, sua alimentação, seus exames e o seu objetivo pra definir o que realmente faz sentido pra você.',
   [['Story 1 · Topo: Suplementação inteligente','Uma coisa que eu vejo bastante é o paciente chegar aqui tomando um monte de suplemento, mas sem saber exatamente por que tá tomando cada um deles.'],
    ['Story 2 · Mostrar prescrição no computador, sem dados do paciente','Aqui, a gente individualiza essa suplementação. Às vezes, inclusive, o paciente tá tomando muito mais coisa do que realmente precisa.'],
    ['Story 3 · Enquete','Sua suplementação foi individualizada? · Sim, tenho acompanhamento. · Tomo por conta própria.']]],
  ['04','Energia e função mitocondrial','A origem da energia.','Consultório, com uma imagem ilustrativa de mitocôndria na tela.','25s',
   'Já parou pra pensar de onde vem a energia que você utiliza durante o treino? Grande parte desse processo acontece dentro das nossas mitocôndrias. Substâncias como a coenzima Q10 e o NADH participam desse metabolismo. Mas participar da produção de energia não significa que suplementar essas substâncias necessariamente vai melhorar sua performance. É por isso que a avaliação individual é tão importante.',
   [['Story 1 · Topo: Energia celular','Hoje eu queria falar rapidinho sobre uma coisa que tem tudo a ver com performance: a produção de energia dentro das nossas células.'],
    ['Story 2 · Topo: Coenzima Q10','A coenzima Q10 participa desse processo de produção de energia. Agora, a necessidade de suplementar e os possíveis benefícios precisam ser avaliados individualmente.'],
    ['Story 3 · Fechamento','Antes de pensar em qualquer suplementação, a gente precisa entender por que esse paciente tá se sentindo cansado e o que realmente precisa ser corrigido.']]]
 ],
 T:[
  ['R','Você trava nos wall balls ou trava antes deles?','Os 100 wall balls chegam no fim da prova, depois de 8 km de corrida e sete estações. Explique que a queda ali costuma ser de energia acumulada, não de técnica.'],
  ['R','Terminar o treino destruído não é sinal de treino bom.','A diferença entre o cansaço esperado e o cansaço que não passa de um dia para o outro.'],
  ['R','Uma prova de HYROX é longa demais para largar sem combustível.','Mostre o percurso (oito corridas e oito estações) e explique por que largar em jejum ou mal alimentado cobra o preço no final.'],
  ['R','Você treina como atleta e come como quem está de dieta.','Disponibilidade de energia baixa: treino pesado com pouca comida trava a evolução, o sono e a recuperação.'],
  ['C','Sete sinais de que a sua recuperação não acompanha o seu treino','Sono ruim, dor que não passa, carga que não sobe, irritação, resfriados repetidos, fome desregulada e frequência cardíaca de repouso mais alta.'],
  ['R','Por que as suas pernas somem no sled push.','Força depois de correr: o que pesa é a reserva de energia e a massa muscular, não só a vontade.'],
  ['R','Treinar todo dia não é o mesmo que evoluir todo dia.','Volume sem recuperação. A evolução acontece no descanso, não no treino.'],
  ['R','Café antes do treino: ajuda ou atrapalha?','A cafeína tem evidência para desempenho, mas dose, horário e sono mudam tudo. Ninguém deveria copiar a dose do colega.'],
  ['R','Creatina não é só para quem quer ficar grande.','O que a creatina faz e por que ela aparece em esportes de força e de resistência. Sem prometer resultado.'],
  ['R','Dormir seis horas e treinar às seis da manhã: a conta não fecha.','O sono como parte do treino, com exemplos da rotina de quem trabalha e treina.'],
  ['S','Enquete: em que parte da prova você mais sofre?','Opções: corrida, sled, burpee e wall ball. Abre conversa e dá pauta para as próximas semanas.'],
  ['R','Ciclo irregular em quem treina pesado não é "efeito do treino".','Disponibilidade de energia baixa em mulheres que treinam forte: um sinal que merece investigação.'],
  ['R','Prova em pavilhão fechado: o calor que ninguém vê.','Muita gente, pouco vento e muito suor. Sódio, hidratação e por que só água às vezes não basta.'],
  ['P','Seu corpo precisa estar preparado para o que você exige dele.','Post de posicionamento da modalidade, com uma foto sua treinando.']
 ],
 M:[
  ['R','Os exames que eu peço para quem vai fazer HYROX.','Hemograma, ferritina, vitamina D, B12, tireoide e marcadores musculares. Um por um, explicando por quê.'],
  ['R','Exame na tela: ferritina baixa com hemoglobina normal.','Exame real, sem nome. Mostre que a reserva de ferro pode cair antes de a anemia aparecer.'],
  ['C','O que comer na semana da prova','Guia salvável: carboidrato nos dias anteriores, refeição da véspera, café da manhã do dia e o que levar para a arena.'],
  ['R','Como eu leio a bioimpedância de quem faz HYROX.','Massa muscular, gordura e água. O objetivo não é o menor peso possível.'],
  ['R','Suplemento por conta própria: o que eu mais tiro da lista do paciente.','Mostre, sem marca, a pilha de suplementos que chega ao consultório e o que costuma sobrar.'],
  ['C','Creatina, cafeína, beta-alanina e bicarbonato: o que cada um faz','Um slide para cada, sempre com a ressalva de que a indicação é individual.'],
  ['R','Por que a mesma dieta não serve para você e para o seu parceiro de dupla.','HYROX Doubles: duas pessoas, o mesmo treino e necessidades diferentes.'],
  ['R','Recuperação entre treinos: o que eu ajusto primeiro.','Sono, proteína distribuída no dia e carboidrato depois do treino, antes de pensar em suplemento.'],
  ['R','Bastidor: a coleta de sangue aqui na clínica.','Mostre a coleta e explique que o exame é feito no mesmo lugar do acompanhamento.'],
  ['R','Quanta proteína quem faz HYROX precisa.','Por que a faixa é individual e como dividir a proteína ao longo do dia.'],
  ['S','Caixinha: qual a sua maior dúvida sobre alimentação no treino?','As melhores perguntas viram Reels na semana seguinte.'],
  ['R','O que eu reavalio depois da prova.','O retorno pós-prova: exames, composição corporal e o ajuste para o próximo ciclo.']
 ],
 F:[
  ['A','Vai correr o HYROX? Prepare o corpo antes da largada.','Você na academia, convidando para a avaliação pré-prova: exames, composição corporal e plano alimentar.','A'],
  ['A','Você evolui no treino e trava na prova?','Convite para investigar o que está por trás da queda de rendimento.','A'],
  ['I','Medicina e nutrição para quem faz HYROX. Consultório em Americana.','Sua foto treinando, a frase e o botão de agendamento.','A'],
  ['A','Exame de sangue coletado aqui mesmo, na clínica.','Mostre a estrutura e elimine a objeção de ter que ir a outro laboratório.','A'],
  ['A','Não precisa ser atleta de elite para ter acompanhamento.','Fale com quem treina por conta própria e quer fazer a primeira prova.','E'],
  ['A','O seu box tem prova marcada? Fale com a minha equipe.','Para grupos de treino que vão competir juntos.','E'],
  ['A','Quer saber como funciona o acompanhamento antes de marcar?','Para quem ainda tem dúvida. A equipe explica as etapas, os exames e os retornos.','E'],
  ['S','Stories: horários desta semana para avaliação de quem treina.','Sequência curta com o link de agendamento.','A'],
  ['A','Atendo Nova Odessa, Sumaré e Santa Bárbara no consultório de Americana.','Mostre o caminho e diga que fica perto.','A'],
  ['A','Você assistiu sobre recuperação. Que tal investigar a sua?','Remarketing para quem viu os Reels de meio. Convite direto.','A']
 ],
 CX:[
  ['Preciso fazer exame antes da minha primeira prova de HYROX?','Não é obrigatório, mas é a forma de saber se ferro, vitaminas e outros marcadores estão em ordem antes de exigir tanto do corpo.'],
  ['Creatina retém líquido e engorda?','Pode aumentar um pouco a água dentro do músculo, o que mexe na balança. Isso não é gordura.'],
  ['Posso treinar em jejum?','Treino leve, até pode. Treino longo e intenso costuma render menos e recuperar pior sem combustível.'],
  ['O que comer antes da prova?','Algo que você já conhece, com carboidrato de fácil digestão, de duas a três horas antes. Dia de prova não é dia de testar comida nova.'],
  ['Whey é obrigatório?','Não. É uma forma prática de chegar à proteína do dia. Se a comida já resolve, não precisa.'],
  ['Dor muscular que dura quatro dias é normal?','Depois de um treino novo ou muito intenso, pode acontecer. Se acontece toda semana, o treino ou a recuperação precisam de ajuste.'],
  ['Gel de carboidrato serve no HYROX?','Em provas mais longas, pode ajudar. O ideal é testar no treino antes.'],
  ['Treino forte e não consigo dormir. Por quê?','Treino tarde, cafeína e pouca comida estão entre as causas mais comuns. Vale olhar a rotina inteira.']
 ]
},

tenis: {
 n:'Tênis', s:'Tênis', slug:'tenis', c:'#A9B86A',
 p:'Performance dentro e fora da quadra.',
 d:'Explosão, concentração, hidratação e rendimento até o último game. O seu lifestyle na quadra conectado à medicina.',
 RT:[
  ['05','Cãibras durante o jogo','Seu corpo dá sinais.','Quadra de tênis, após uma partida.','25s',
   'Quem joga tênis, principalmente nesse calorão, provavelmente já teve algum episódio de cãibra durante uma partida. E nem sempre isso é falta de magnésio, tá? A fadiga muscular, a hidratação e a perda de eletrólitos também podem estar envolvidas. Então, se isso acontece com frequência, vale a pena investigar antes de simplesmente sair suplementando.',
   [['Story 1 · Topo: Performance na quadra','Vim jogar um tênis hoje e, com esse calorão, uma coisa que muita gente acaba se queixando aqui é de cãibra e fadiga muscular.'],
    ['Story 2 · Enquete','Você já teve cãibras durante uma partida? · Várias vezes. · Raramente.'],
    ['Story 3 · Conexão com a clínica','É importante avaliar como tá a hidratação, a necessidade de reposição de eletrólitos e, quando necessário, os exames pra investigar alguma deficiência.']]],
  ['06','Vitaminas e recuperação muscular','Recuperar também é evoluir.','Clube ou consultório.','25s',
   'Você joga tênis duas, três vezes por semana, mas parece que o seu corpo nunca tá completamente recuperado? Além da alimentação, do sono e da intensidade dos treinos, vale investigar possíveis deficiências nutricionais. A vitamina D, por exemplo, tem uma relação importante com a saúde muscular e óssea. Já a B12 participa do metabolismo energético. Quando existe uma deficiência, corrigir isso pode fazer diferença.',
   [['Story 1 · Topo: Recuperação muscular','Não adianta você querer jogar cada vez mais se o seu corpo não tá conseguindo se recuperar adequadamente entre uma partida e outra.'],
    ['Story 2 · Bastidores da clínica','Aqui na clínica, a gente consegue investigar os níveis de vitaminas e, quando existe indicação, realizar as reposições e acompanhar essa evolução.'],
    ['Story 3 · Enquete','Como você se sente no dia seguinte ao jogo? · Pronto pra outra partida. · Completamente acabado.']]],
  ['07','Perda de rendimento no segundo set','O combustível do jogo.','Sentado na quadra, com a raquete ao lado.','25s',
   'Você começa o primeiro set jogando super bem, mas no segundo parece que suas pernas já não respondem da mesma forma? Uma das coisas que a gente precisa avaliar é a disponibilidade de energia. O que você come antes, durante e depois da partida pode interferir bastante no seu rendimento. E é justamente por isso que o planejamento alimentar precisa conversar com o seu esporte.',
   [['Story 1 · Topo: Energia durante o jogo','Uma pergunta pra quem joga tênis: vocês costumam comer alguma coisa durante as partidas mais longas?'],
    ['Story 2 · Enquete','Você se alimenta durante o jogo? · Sim, tenho uma estratégia. · Só tomo água.'],
    ['Story 3 · Mostrar nutricionista na clínica','Aqui, a gente tem o suporte da nutricionista justamente pra definir essas estratégias, de acordo com a duração das partidas, a intensidade e a rotina de cada paciente.']]],
  ['08','Manipulados individualizados','Precisão em cada detalhe.','Consultório, prescrevendo.','25s',
   'Uma coisa que eu sempre explico pros meus pacientes que praticam esporte é que não existe uma fórmula pronta que funcione pra todo mundo. Às vezes, dois pacientes jogam tênis juntos, têm praticamente a mesma idade, mas apresentam necessidades completamente diferentes. Por isso, quando existe indicação de uma formulação manipulada, a gente individualiza essa prescrição.',
   [['Story 1 · Topo: Individualidade','Dois pacientes, o mesmo esporte, a mesma idade e, muitas vezes, necessidades completamente diferentes.'],
    ['Story 2 · Mostrar elaboração de uma prescrição','É por isso que eu gosto de avaliar os exames, entender a rotina e, a partir daí, definir a necessidade de suplementação ou de uma formulação específica.'],
    ['Story 3 · CTA','Quer melhorar sua performance dentro e fora da quadra? Converse com a minha equipe e conheça nosso acompanhamento.']]]
 ],
 T:[
  ['R','O terceiro set se ganha no café da manhã.','A energia de uma partida longa e por que o que você come horas antes aparece no fim do jogo.'],
  ['R','Jogar no calor de Americana pede estratégia, não só garrafinha.','Suor, sódio e por que beber só quando dá sede pode não bastar num jogo longo.'],
  ['R','Perdeu a concentração no tie-break? Pode não ser só a cabeça.','Hidratação e energia também pesam na atenção e na tomada de decisão. Fale com cautela, sem prometer.'],
  ['R','Banana no intervalo funciona? E o que mais funciona.','O que comer entre os games de uma partida longa.'],
  ['C','O que levar na raqueteira além da raquete','Água, eletrólito, carboidrato fácil, toalha e protetor solar. Guia para salvar.'],
  ['R','Por que você joga bem no sábado e mal no domingo.','Recuperação entre jogos seguidos: o sono, a comida e a hidratação do dia anterior.'],
  ['R','Tenista de fim de semana também é atleta.','Quem joga torneio de clube tem demanda de atleta e, muitas vezes, cuidado de sedentário.'],
  ['R','Café antes do jogo melhora o rendimento?','Cafeína e foco: dose, horário e o impacto no sono.'],
  ['R','Joga ao sol todo dia e a vitamina D está baixa? Acontece.','Exposição ao sol não garante nível adequado. Só o exame responde.'],
  ['R','A alimentação da semana do torneio.','O que muda quando você tem vários jogos em sequência.'],
  ['S','Enquete: você joga mais de manhã ou à noite?','Abre pauta sobre alimentação e sono conforme o horário do jogo.'],
  ['R','Tênis depois dos 40: o que muda no corpo e no jogo.','Perda de massa muscular, recuperação mais lenta e por que medir faz diferença.'],
  ['R','Sede é um sinal atrasado.','Como checar a hidratação de forma simples: a cor da urina e o peso antes e depois do jogo.'],
  ['P','Performance dentro e fora da quadra.','Post de posicionamento da modalidade, com uma foto sua na quadra.']
 ],
 M:[
  ['R','Teste caseiro: quanto líquido você perde num jogo.','Pese-se antes e depois da partida e explique o que a diferença indica.'],
  ['R','Exame na tela: vitamina D baixa em quem vive na quadra.','Exame real, sem nome. Leia o resultado e explique o que muda na conduta.'],
  ['C','Plano de hidratação para partidas longas','Antes, durante, entre os sets e depois. Guia para salvar.'],
  ['R','O que a nutricionista da clínica monta para quem joga tênis.','Mostre a nutricionista e explique como o plano considera o horário e a duração dos jogos.'],
  ['R','Magnésio para cãibra: quando faz sentido e quando não faz.','O que a evidência mostra e por que investigar antes de suplementar.'],
  ['R','Como eu decido se um manipulado faz sentido.','Exame, rotina e objetivo antes de qualquer fórmula.'],
  ['R','Bastidor: um dia meu entre a quadra e o consultório.','Lifestyle: jogo cedo, café depois e consultório à tarde.'],
  ['C','Os exames que eu olho em quem joga tênis com frequência','Hemograma, ferritina, vitamina D, B12 e o que mais a queixa pedir.'],
  ['R','Torneio no fim de semana: como eu organizo a alimentação de sexta a domingo.','Refeições, lanches entre jogos e recuperação de um dia para o outro.'],
  ['R','Por que eu meço a composição corporal de quem joga tênis.','Explosão e força de perna dependem de massa muscular, não do peso.'],
  ['S','Caixinha: o que você come antes de jogar?','Responda as melhores em vídeo curto.'],
  ['R','Conversa na quadra: a dúvida que os outros jogadores mais me trazem.','Grave com um parceiro de jogo, com autorização de imagem.']
 ],
 F:[
  ['A','Joga tênis e sente o rendimento cair no segundo set?','Você na quadra, convidando para a avaliação.','A'],
  ['A','Acompanhamento médico e nutricional para quem joga tênis.','Mostre a estrutura: exames, composição corporal e nutricionista.','A'],
  ['I','Performance dentro e fora da quadra. Consultório em Americana.','Sua foto na quadra, a frase e o botão.','A'],
  ['A','O seu clube tem torneio marcado? Fale com a minha equipe.','Para grupos e turmas que vão competir.','E'],
  ['A','Cãibra toda vez que o jogo aperta? Vale investigar.','Convite direto, gravado na quadra.','A'],
  ['A','Quer entender como funciona antes de marcar?','Para quem ainda tem dúvida. A equipe explica o acompanhamento.','E'],
  ['S','Stories pós-jogo: tenho horários nesta semana.','Sequência curta com o link de agendamento.','A'],
  ['A','Você viu o vídeo sobre hidratação. Que tal um plano para o seu jogo?','Remarketing para quem assistiu aos Reels de meio.','A'],
  ['A','Joga em Americana, Sumaré, Nova Odessa ou Santa Bárbara? O consultório fica perto.','Mostre o caminho até a clínica.','A'],
  ['A','Joga tênis depois dos 40? Preserve o que te mantém na quadra.','Convite para avaliar força, composição corporal e exames.','A']
 ],
 CX:[
  ['Isotônico ou água durante o jogo?','Em jogos curtos, água costuma bastar. Em jogos longos e no calor, repor sódio e carboidrato pode fazer diferença.'],
  ['Comer durante a partida atrapalha?','Pequenas porções de carboidrato fácil ajudam em jogos longos. Teste no treino primeiro.'],
  ['Cãibra é falta de potássio?','Raramente é só isso. Fadiga muscular e hidratação costumam pesar mais.'],
  ['Posso jogar em jejum de manhã?','Um jogo leve, talvez. Um jogo competitivo, melhor comer algo leve antes.'],
  ['Quanta água devo tomar num jogo?','Depende de quanto você sua. Pesar-se antes e depois do jogo dá uma boa ideia.'],
  ['Tênis emagrece?','Pode ajudar, mas o objetivo aqui é jogar melhor e recuperar bem. O peso vem como consequência da rotina.'],
  ['Cerveja depois do jogo atrapalha a recuperação?','O álcool atrapalha a reidratação e o sono. Se for beber, reponha água e coma antes.'],
  ['Tenho 50 anos. Ainda dá para evoluir no tênis?','Dá. Força e massa muscular respondem a treino e alimentação em qualquer idade.']
 ]
},

ciclismo: {
 n:'Ciclismo', s:'Ciclismo', slug:'ciclismo', c:'#7FA8BE',
 p:'A performance começa muito antes do pedal.',
 d:'Endurance, eficiência energética e composição corporal. Para quem já mede tudo na bike e ainda não mediu o próprio corpo.',
 RT:[
  ['09','Ferro e resistência','Oxigênio é performance.','Consultório ou ao lado de uma bicicleta.','25s',
   'Você que pedala e sente que tá fazendo muito mais esforço pra manter o mesmo ritmo, já avaliou seus níveis de ferro? O ferro participa do transporte de oxigênio e tem uma importância enorme nos esportes de resistência. Uma deficiência pode comprometer seu rendimento. Aqui na clínica, a gente investiga esses marcadores e, quando necessário, realiza a reposição e acompanha a evolução.',
   [['Story 1 · Topo: Ferro e endurance','Pra quem pratica ciclismo, uma das coisas que merece atenção nos exames é o metabolismo do ferro, principalmente quando existe uma queixa de fadiga.'],
    ['Story 2 · Mostrar exames na tela','E não é simplesmente olhar o ferro sérico, tá? A gente avalia também ferritina, saturação de transferrina, hemograma e interpreta tudo isso dentro do contexto do paciente.'],
    ['Story 3 · Enquete','Já investigou seus níveis de ferro? · Sim, acompanho. · Nunca avaliei direito.']]],
  ['10','Calorimetria indireta','Conheça seu metabolismo.','Ao lado do equipamento de calorimetria.','30s',
   'Você que pedala sabe exatamente quantos quilômetros percorreu, sua velocidade média e, muitas vezes, até a potência que produziu. Mas você sabe quanto de energia o seu corpo gasta em repouso? Através da calorimetria indireta, a gente consegue medir esse gasto e estimar a utilização de gordura e carboidrato nas condições do exame. Essas informações ajudam a construir um planejamento alimentar mais individualizado.',
   [['Story 1 · Topo: Precisão metabólica','Olha que interessante esse exame que a gente realiza aqui na clínica. Ele se chama calorimetria indireta.'],
    ['Story 2 · Mostrar equipamento e resultado','Além de medir o gasto energético de repouso, ele permite estimar quanto o organismo tá utilizando de gordura e carboidrato naquele momento.'],
    ['Story 3 · Topo: Gordura ou carboidrato?','E pra um atleta, o ideal não é necessariamente utilizar mais gordura o tempo todo. Dependendo da intensidade do exercício, o carboidrato tem um papel fundamental. O importante é ter energia disponível de acordo com a demanda.'],
    ['Story 4 · CTA','São informações que a gente utiliza junto com o planejamento alimentar e as características do treino de cada paciente.']]],
  ['11','Emagrecimento sem perder potência','Menos peso. Mais estratégia.','Bioimpedância ou ambiente de ciclismo.','25s',
   'Muita gente que pedala quer perder peso justamente pra melhorar a relação entre potência e peso corporal. Só que existe um problema: se nesse processo você perder massa muscular, força e comprometer sua recuperação, pode acabar prejudicando sua performance. Por isso, a gente acompanha não só o peso, mas a composição corporal e o rendimento desse paciente.',
   [['Story 1 · Topo: Peso x Potência','Pra quem pedala, principalmente quem gosta de subida, o peso corporal pode fazer diferença. Mas emagrecer de qualquer jeito não é a solução.'],
    ['Story 2 · Mostrar avaliação corporal','A gente precisa acompanhar o percentual de gordura, a massa muscular e também entender como esse paciente tá rendendo nos treinos.'],
    ['Story 3 · Enquete','Qual é seu principal objetivo na bike? · Melhorar meu rendimento. · Emagrecer sem perder força.']]],
  ['12','Acompanhamento completo do ciclista','Performance é construção.','Vídeo editorial, intercalando falas com imagens de toda a clínica.','30s',
   'Se você investe numa boa bike, em equipamentos, acompanha sua potência e organiza seus treinos, por que não ter esse mesmo cuidado com o seu organismo? Aqui na clínica, a gente realiza exames de sangue, avaliações metabólicas e de composição corporal, planejamento alimentar, suplementação individualizada e acompanha a evolução de cada paciente. Porque cuidar do seu corpo também faz parte da preparação.',
   [['Story 1 · Mostrar coleta de sangue','Tudo começa entendendo como tá funcionando o organismo desse paciente.'],
    ['Story 2 · Mostrar calorimetria e bioimpedância','Depois, a gente consegue avaliar o metabolismo, a composição corporal e reunir essas informações com os exames.'],
    ['Story 3 · Mostrar nutricionista e consultório','A partir daí, a gente define o planejamento alimentar, a necessidade de suplementação, possíveis reposições e acompanha a evolução.'],
    ['Story 4 · CTA','Quer melhorar seu rendimento e ter um acompanhamento direcionado ao esporte que você pratica? Clique no link e converse com minha equipe.']]]
 ],
 T:[
  ['R','Você sabe a sua potência. Sabe a sua ferritina?','O ciclista mede tudo na bike e quase nada no próprio corpo.'],
  ['R','Quebrar no quilômetro 80 tem nome: acabou o combustível.','O "apagão" do pedal longo e como a alimentação durante o treino evita.'],
  ['R','Pedal longo em jejum: o que acontece no corpo.','Quando pode fazer sentido e quando só derruba o rendimento.'],
  ['R','Quanto carboidrato por hora num pedal longo?','Explique que a faixa depende da duração e da intensidade, e que o intestino também se treina. Sem prescrever dose.'],
  ['C','O que levar no bolso da camisa num pedal de quatro horas','Água, eletrólito, carboidrato e comida de verdade. Guia para salvar.'],
  ['R','Subida e peso: a conta que muito ciclista faz errado.','Perder peso perdendo músculo derruba a potência. A relação potência/peso tem dois lados.'],
  ['R','Ciclista com osso fraco? Acontece.','Esporte sem impacto e alimentação restrita: por que vale olhar a saúde óssea.'],
  ['R','Cansaço que não passa nem com descanso.','Quando a fadiga vem do corpo, e não da planilha de treino.'],
  ['S','Enquete: você come durante o pedal ou só bebe água?','Abre a pauta de alimentação no treino.'],
  ['R','O pedal de domingo com o grupo e o erro de alimentação mais comum.','Sair sem café, não comer nada no caminho e compensar tudo no almoço.'],
  ['R','Pedal de verão: hidratação nas saídas da manhã.','Suor, sódio e sinais de alerta no calor.'],
  ['R','Ciclista acima dos 40: o que muda.','Recuperação, massa muscular e por que só pedalar não preserva a força.'],
  ['R','Café antes do pedal ajuda?','A cafeína tem evidência em endurance, mas dose e tolerância são individuais.'],
  ['P','A performance começa muito antes do pedal.','Post de posicionamento da modalidade, com uma foto sua com a bike.']
 ],
 M:[
  ['R','Exame na tela: ferritina, saturação e hemograma de um ciclista.','Exame real, sem nome, lido em voz alta.'],
  ['R','Bastidor: um paciente fazendo a calorimetria.','Mostre o preparo, o equipamento e quanto tempo o exame leva.'],
  ['C','Gasto em repouso, gordura e carboidrato: como ler a calorimetria','Explique o resultado sem prometer "acelerar o metabolismo".'],
  ['R','Ferritina "normal" para quem? A referência e a sua rotina.','Por que o mesmo número pode ter leituras diferentes em quem treina muito.'],
  ['C','A alimentação para cada tipo de pedal','Regenerativo, intervalado, longo e prova. Um slide para cada.'],
  ['R','Como eu acompanho a composição corporal de um ciclista mês a mês.','Massa muscular, gordura e o que fazer quando o peso cai e a potência cai junto.'],
  ['R','Suplemento de endurance: o que tem evidência e o que é marketing.','Cafeína, carboidrato, nitrato e bicarbonato de um lado; promessas vagas do outro.'],
  ['R','Bastidor: pedal de sábado e consultório de segunda.','O lifestyle conectado à clínica.'],
  ['R','O que a nutricionista ajusta para quem pedala.','O plano muda conforme a fase do treino e o volume da semana.'],
  ['R','Quanto tempo leva para corrigir uma deficiência de ferro.','Sem prometer prazo: semanas a meses, e é a reavaliação que mostra a evolução.'],
  ['S','Caixinha: me pergunte sobre alimentação no pedal.','As melhores perguntas viram Reels.'],
  ['R','A planilha de treino e o plano alimentar precisam conversar.','Se o treino muda de fase, a comida também muda.']
 ],
 F:[
  ['A','Você investe na bike. Já investiu no seu organismo?','Você ao lado da bike, convidando para a avaliação.','A'],
  ['A','Calorimetria, exames e composição corporal no mesmo lugar.','Mostre a estrutura da clínica em sequência.','A'],
  ['I','A performance começa muito antes do pedal. Consultório em Americana.','Sua foto com a bike, a frase e o botão.','A'],
  ['A','O seu grupo de pedal tem prova marcada? Fale com a minha equipe.','Para grupos e assessorias que vão competir juntos.','E'],
  ['A','Pedala muito e rende pouco? Vale investigar.','Convite direto, curto.','A'],
  ['A','Quer saber como funciona a calorimetria antes de marcar?','Para quem ainda tem dúvida sobre o exame.','E'],
  ['S','Stories: horários de avaliação nesta semana.','Sequência curta com o link de agendamento.','A'],
  ['A','Você viu o vídeo sobre ferro. Já avaliou o seu?','Remarketing para quem assistiu ao Reel 09.','A'],
  ['A','Pedala em Americana, Nova Odessa, Sumaré ou Santa Bárbara? O consultório fica no caminho.','Mostre o caminho até a clínica.','A'],
  ['A','Prova de ciclismo no calendário? Comece a preparação pelo exame.','Convite para a avaliação pré-prova.','A']
 ],
 CX:[
  ['Quantas horas antes do pedal devo comer?','Uma refeição maior, de duas a três horas antes. Algo leve, até uma hora antes.'],
  ['Gel ou comida de verdade no pedal?','Os dois funcionam. O importante é ter carboidrato disponível e testar no treino.'],
  ['Por que tenho dor de barriga no pedal longo?','Muitas vezes é excesso de fibra ou de gordura antes, ou carboidrato demais sem o intestino estar treinado.'],
  ['Ciclista precisa de whey?','Não necessariamente. Precisa chegar à proteína do dia, e a comida pode resolver.'],
  ['Beterraba melhora o rendimento?','O nitrato tem alguma evidência em endurance, mas a resposta varia de pessoa para pessoa.'],
  ['Dá para perder peso na fase de base?','Pode ser o melhor momento, desde que sem perder músculo e sem comprometer a recuperação.'],
  ['Ferro baixo pode deixar o pedal mais pesado?','Pode contribuir para cansaço e queda de rendimento. Só o exame confirma.'],
  ['A calorimetria precisa de preparo?','Sim, existe um preparo padrão, com jejum e repouso. A equipe orienta ao agendar.']
 ]
},

clinica: {
 n:'Clínica e método', s:'Clínica', slug:'clinica', c:'#D9C49A',
 p:'Performance é construção.',
 d:'Para quem simplesmente treina e quer evoluir. A estrutura da clínica e o método explicados sem virar catálogo de procedimentos.',
 RT:[
  ['13','Você não precisa ser atleta profissional','Medicina para quem se desafia.','Institucional · orgânico ou anúncio.','',
   'Você não precisa ser um atleta profissional pra ter um acompanhamento direcionado à performance. Se você joga tênis, pedala, pratica HYROX ou simplesmente gosta de treinar e quer evoluir, faz sentido entender como tá funcionando o seu organismo. E é justamente esse acompanhamento que a gente realiza aqui na clínica.',[]],
  ['14','A estrutura da clínica','Cuidado em cada detalhe.','Institucional · orgânico ou anúncio.','',
   'Aqui na clínica, a gente consegue reunir várias etapas do acompanhamento em um único lugar. Desde a coleta dos exames de sangue, avaliação da composição corporal e calorimetria indireta, até o planejamento alimentar, a suplementação individualizada e as reposições, quando indicadas. Tudo isso com acompanhamento médico e nutricional.',[]],
  ['15','O investimento no próprio corpo','Seu principal equipamento.','Institucional · orgânico ou anúncio.','',
   'Quem pratica esporte geralmente investe bastante em equipamento. Uma boa bike, uma boa raquete, um bom tênis. E tá tudo certo! Mas existe uma coisa que, muitas vezes, acaba ficando em segundo plano: o próprio organismo. Como estão seus exames? Sua alimentação? Sua recuperação? Tudo isso também merece atenção.',[]]
 ],
 T:[
  ['R','Cansaço de quem treina: quatro coisas que eu investigo antes de culpar o treino.','Ferro, vitamina D, B12 e sono.'],
  ['R','Vitamina D: por que tanta gente que treina está com ela baixa.','O que ela tem a ver com músculo e osso, e por que só o exame responde.'],
  ['R','B12 e energia: quem tem mais risco de deficiência.','Vegetarianos, quem usa certos remédios de uso contínuo e quem tem dificuldade de absorção.'],
  ['C','Balança, bioimpedância e fita métrica: o que cada uma mede','Um slide para cada ferramenta e para o que ela não mostra.'],
  ['R','O suplemento que todo mundo toma e quase ninguém precisa.','Sem citar marca: o "kit academia" que se compra sem exame.'],
  ['R','Coenzima Q10: o que a ciência mostra até agora.','O papel no metabolismo energético e por que a evidência para desempenho ainda é limitada.'],
  ['R','NADH: o que é e o que ainda não se sabe.','Conteúdo educativo sobre produção de energia. Sem divulgar implante e sem prometer benefício.'],
  ['R','Por que dois pacientes com o mesmo treino precisam de planos diferentes.','A individualização explicada com um exemplo simples.'],
  ['S','Enquete: quando foi o seu último exame de sangue?','Opções: este ano, ano passado, nem lembro.'],
  ['R','Proteína: quem treina costuma comer menos do que imagina.','Mostre um dia comum e faça a conta na tela.'],
  ['R','Academia três vezes por semana depois dos 40: o que eu olharia primeiro.','Exames, massa muscular e sono.'],
  ['P','Performance é construção.','Post-manifesto da linha editorial, com a sua foto.']
 ],
 M:[
  ['R','Tour pela clínica: da coleta ao retorno.','Um vídeo único passando por cada etapa do acompanhamento.'],
  ['R','Como é a primeira consulta, passo a passo.','O que o paciente vive do momento em que chega até sair com o plano.'],
  ['C','O caminho do acompanhamento','Avaliação, exames, composição corporal e calorimetria, plano alimentar, suplementação quando indicada e reavaliação.'],
  ['R','Por que médico e nutricionista na mesma equipe.','O médico investiga e conduz; a nutricionista transforma isso em rotina alimentar.'],
  ['R','Exame na tela: o que eu olho primeiro no check-up de quem treina.','Exame real, sem nome, com o raciocínio em voz alta.'],
  ['R','Manipulado não é fórmula mágica: como eu decido a composição.','Exame, rotina e objetivo antes de qualquer fórmula.'],
  ['R','Antropometria: por que eu ainda uso a fita métrica.','Medida simples, barata e ótima para acompanhar a evolução.'],
  ['R','O que eu faço no retorno.','Comparo exames, composição corporal e rendimento, e ajusto a conduta.'],
  ['S','Caixinha: pergunte sobre exames e suplementação.','Responda as melhores em vídeo curto.'],
  ['C','O que trazer na primeira consulta','Exames anteriores, os suplementos que você usa, a planilha de treino e a sua rotina de sono.']
 ],
 F:[
  ['A','Treina e quer evoluir? Comece entendendo o seu corpo.','Convite direto, gravado na clínica.','A'],
  ['A','Exames, composição corporal, calorimetria e nutricionista no mesmo lugar.','Sequência rápida da estrutura.','A'],
  ['I','Medicina e esporte. Performance é construção.','Foto institucional, a frase e o botão.','A'],
  ['A','Ainda tem dúvida se o seu caso é para consulta? Fale com a minha equipe.','Para quem ainda não decidiu.','E'],
  ['A','Toma suplemento por conta própria? Traga a lista na consulta.','Convite para revisar o que faz sentido manter.','A'],
  ['A','Consultório em Americana, perto de Sumaré, Nova Odessa e Santa Bárbara.','Mostre o caminho até a clínica.','A'],
  ['S','Stories: como funciona o agendamento.','Passo a passo do primeiro contato até a consulta.','E'],
  ['A','Você assistiu sobre exames. Hora de fazer os seus.','Remarketing para quem viu os Reels de meio.','A'],
  ['A','O seu filho treina pesado? Marque a avaliação dele.','Para pais e mães de jovens atletas.','E'],
  ['A','Acompanhamento com retorno e reavaliação, não consulta avulsa.','Explique a lógica do acompanhamento e convide.','A']
 ],
 CX:[
  ['Com que frequência devo fazer exames se treino?','Depende da queixa e do histórico. Quem está corrigindo uma deficiência reavalia antes; para muita gente, uma avaliação por ano já ajuda.'],
  ['Bioimpedância é precisa?','É uma estimativa e depende de preparo padronizado. Serve muito bem para acompanhar a evolução da mesma pessoa.'],
  ['Manipulado é melhor que suplemento de farmácia?','Não é melhor por si só. Vale quando é preciso individualizar a dose ou a combinação.'],
  ['Posso tomar vitamina D sem exame?','Não é o ideal. A dose depende do nível que o exame mostrar.'],
  ['Coenzima Q10 melhora o treino?','A evidência para desempenho ainda é limitada. Vale avaliar caso a caso.'],
  ['Preciso de nutricionista se já tenho médico?','São papéis diferentes. O médico investiga e trata; a nutricionista transforma isso num plano alimentar para a sua rotina.'],
  ['Quanto tempo dura o acompanhamento?','Depende do objetivo. Quem define é a reavaliação, não um pacote fechado.'],
  ['Posso usar hormônio para render mais?','Não. Hormônio com finalidade de desempenho é vedado e traz riscos. Hormônio só se trata quando há diagnóstico.']
 ]
}
};
