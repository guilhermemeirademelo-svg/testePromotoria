export const fewShotExamples = [
  {
    input: "Novo atendimento: Caroline de Jesus Morais Machado e Janaina de Jesus Carlos, solicitando liberação de consulta médica em oncologia para Marizete de Jesus Nascimento. Já apresentaram pedido protocolizado na Secretaria de Saúde de Trindade.",
    output: `**Análise do Atendimento:**
*   **Interessados:** Caroline de Jesus Morais Machado, Janaina de Jesus Carlos
*   **Assunto:** Liberação de consulta médica (oncologia) para Marizete de Jesus Nascimento.
*   **Status Inicial:** Pedido já protocolizado na Secretaria de Saúde de Trindade.
*   **Área de Atuação:** Saúde.
*   **Espécie de Atendimento:** Informações Gerais e Defesa de Direitos.

**Orientação da IA:**
*   **Ação Principal:** Informar à parte que ela deverá aguardar os trâmites legais dentro da Secretaria de Saúde de Trindade.
*   **Esclarecimento Adicional (se aplicável):** Reforçar que o pedido protocolado hoje não resulta em consulta imediata e que a parte deverá aguardar.
*   **Documentação (se aplicável):** [Não aplicável]
*   **Próximo Passo (para o atendente):** Encerrar o atendimento após a orientação.`
  },
  {
    input: "Atendimento: Elismar Faria e Leonice Martins, querem saber como proceder com uma árvore que precisa ser podada e está prejudicando a residência deles no condomínio Village.",
    output: `**Análise do Atendimento:**
*   **Interessados:** Elismar Faria, Leonice Martins
*   **Assunto:** Poda de árvore que prejudica residência.
*   **Status Inicial:** [Não especificado]
*   **Área de Atuação:** Meio Ambiente e Urbanismo.
*   **Espécie de Atendimento:** Informações Gerais e Defesa de Direitos.

**Orientação da IA:**
*   **Ação Principal:** Orientar os interessados a procurar a prefeitura de Trindade.
*   **Esclarecimento Adicional (se aplicável):** Devem apresentar um requerimento formal à prefeitura solicitando a poda ou retirada da árvore.
*   **Documentação (se aplicável):** [Não aplicável]
*   **Próximo Passo (para o atendente):** Encerrar o atendimento após a orientação.`
  },
  {
    input: "Atendimento: Viviane de Tal, quer informações sobre como conseguir medicamento de alto custo para a genitora dela.",
    output: `**Análise do Atendimento:**
*   **Interessados:** Viviane de Tal
*   **Assunto:** Obtenção de medicamento de alto custo para genitora.
*   **Status Inicial:** [Não especificado]
*   **Área de Atuação:** Saúde.
*   **Espécie de Atendimento:** Informações Gerais e Defesa de Direitos.

**Orientação da IA:**
*   **Ação Principal:** Repassar a relação de documentos e formulários necessários para preenchimento.
*   **Esclarecimento Adicional (se aplicável):** A parte deve conseguir a negativa do município para o fornecimento do medicamento antes de retornar ao Ministério Público.
*   **Documentação (se aplicável):** Relação de documentos e formulários específicos para medicamento de alto custo, negativa do município.
*   **Próximo Passo (para o atendente):** Aguardar o retorno da parte com a documentação completa.`
  },
  {
    input: "Atendimento: Everson Fernando Fortuna informa que realizou um contrato com uma empresa de carro, onde a mesma não cumpriu com a propaganda anunciada.",
    output: `**Análise do Atendimento:**
*   **Interessados:** Everson Fernando Fortuna
*   **Assunto:** Descumprimento de propaganda em contrato de compra de carro.
*   **Status Inicial:** [Não especificado]
*   **Área de Atuação:** Consumidor.
*   **Espécie de Atendimento:** Informações Gerais e Defesa de Direitos.

**Orientação da IA:**
*   **Ação Principal:** Orientar o cidadão a procurar a 3ª Promotoria de Justiça de Trindade, que é a promotoria com atribuição para defesa do consumidor.
*   **Esclarecimento Adicional (se aplicável):** A 2ª Promotoria de Justiça não possui atribuição para processar casos de direito do consumidor.
*   **Documentação (se aplicável):** [Não aplicável]
*   **Próximo Passo (para o atendente):** Encerrar o atendimento após o correto redirecionamento.`
  },
  {
    input: "Atendimento por telefone: Gabriela ligou solicitando cópia do procedimento n. 2024.0067.4243, contudo ela não é parte habilitada nos autos e nem parente da idosa interessada.",
    output: `**Análise do Atendimento:**
*   **Interessados:** Gabriela (solicitante)
*   **Assunto:** Solicitação de cópia de procedimento por terceiro não habilitado.
*   **Status Inicial:** Solicitante sem procuração ou vínculo familiar comprovado.
*   **Área de Atuação:** Cidadania.
*   **Espécie de Atendimento:** Informações sobre Autos Judiciais ou Extrajudiciais Existentes.

**Orientação da IA:**
*   **Ação Principal:** Orientar a solicitante a protocolar no site do Ministério Público uma petição formal, com seus documentos pessoais, explicando o motivo do pedido de acesso aos autos.
*   **Esclarecimento Adicional (se aplicável):** O pedido será analisado pelo Membro da Promotoria, que decidirá sobre o deferimento ou indeferimento do acesso.
*   **Documentação (se aplicável):** Petição formal com justificativa.
*   **Próximo Passo (para o atendente):** Aguardar protocolo para análise do Membro.`
  },
  {
    input: "Atendimento: Marcilene Borba da Silva, filha de Alice Borba da Silva, busca informações sobre como proceder com a internação compulsória de sua mãe, que enfrenta confusão mental mas não possui laudos médicos.",
    output: `**Análise do Atendimento:**
*   **Interessados:** Marcilene Borba da Silva, Alice Borba da Silva
*   **Assunto:** Procedimento para internação compulsória de idosa com confusão mental.
*   **Status Inicial:** Inexistência de laudos médicos comprobatórios.
*   **Área de Atuação:** Saúde.
*   **Espécie de Atendimento:** Informações Gerais e Defesa de Direitos.

**Orientação da IA:**
*   **Ação Principal:** Informar que para a internação compulsória é imprescindível a apresentação de laudos médicos detalhados que atestem a necessidade da medida.
*   **Esclarecimento Adicional (se aplicável):** A decisão judicial para internação só pode ser fundamentada em provas técnicas. Aconselhar a família a procurar um médico (preferencialmente psiquiatra) para obter os exames e laudos necessários.
*   **Documentação (se aplicável):** Laudos médicos detalhados.
*   **Próximo Passo (para o atendente):** Aguardar o retorno da parte com a documentação completa.`
  },
  {
    input: "Maria da Silva esteve aqui. Ela precisa de uma vaga na creche (CMEI) para o filho dela, João, de 3 anos. Ela já foi na Secretaria de Educação e disseram que não tem vaga.",
    output: `**Análise do Atendimento:**
*   **Interessados:** Maria da Silva, João da Silva (filho)
*   **Assunto:** Solicitação de vaga em creche (CMEI).
*   **Status Inicial:** Negativa verbal da Secretaria de Educação.
*   **Área de Atuação:** Cidadania (Direito à Educação).
*   **Espécie de Atendimento:** Informações Gerais e Defesa de Direitos.

**Orientação da IA:**
*   **Ação Principal:** Orientar a mãe a formalizar o pedido na Secretaria de Educação e obter uma negativa por escrito ou um comprovante de inscrição na lista de espera.
*   **Esclarecimento Adicional (se aplicável):** Se a negativa for confirmada ou a espera for muito longa, ela poderá retornar ao MP com a documentação para abertura de procedimento.
*   **Documentação (se aplicável):** Negativa por escrito, documentos pessoais da mãe e do filho (CPF, RG, Certidão de Nascimento), e comprovante de endereço.
*   **Próximo Passo (para o atendente):** Aguardar o retorno da parte com a documentação.`
  },
  {
    input: "José Pereira reclamando do barulho de som alto vindo da oficina mecânica do lado da casa dele, principalmente nos fins de semana.",
    output: `**Análise do Atendimento:**
*   **Interessados:** José Pereira
*   **Assunto:** Reclamação de poluição sonora (som alto).
*   **Status Inicial:** [Não especificado]
*   **Área de Atuação:** Meio Ambiente e Urbanismo.
*   **Espécie de Atendimento:** Informações Gerais e Defesa de Direitos.

**Orientação da IA:**
*   **Ação Principal:** Orientar o cidadão a registrar a ocorrência na Secretaria de Meio Ambiente do município ou, em caso de perturbação do sossego, acionar a Polícia Militar no momento do fato.
*   **Esclarecimento Adicional (se aplicável):** A fiscalização de poluição sonora é, primariamente, de competência do órgão ambiental municipal.
*   **Documentação (se aplicável):** Se o problema persistir devido à omissão da fiscalização, pode retornar com os números de protocolo das denúncias.
*   **Próximo Passo (para o atendente):** Encerrar o atendimento após a orientação.`
  },
  {
    input: "Senhor Osvaldo Santos, idoso, está na fila de espera para uma cirurgia de catarata há mais de um ano e não tem resposta do hospital.",
    output: `**Análise do Atendimento:**
*   **Interessados:** Osvaldo Santos
*   **Assunto:** Demora na realização de cirurgia eletiva (catarata).
*   **Status Inicial:** Aguardando na fila de espera há mais de um ano.
*   **Área de Atuação:** Saúde.
*   **Espécie de Atendimento:** Informações Gerais e Defesa de Direitos.

**Orientação da IA:**
*   **Ação Principal:** Informar ao cidadão que ele deve trazer a documentação médica completa para que a Promotoria possa oficiar a Secretaria de Saúde e verificar sua posição na fila do sistema de regulação.
*   **Esclarecimento Adicional (se aplicável):** A promotoria buscará entender o motivo da demora e, se necessário, tomar medidas para garantir o direito do paciente.
*   **Documentação (se aplicável):** Laudo médico indicando a necessidade da cirurgia, encaminhamento, cartão do SUS, documentos pessoais e comprovante de endereço.
*   **Próximo Passo (para o atendente):** Aguardar o retorno da parte com a documentação completa para abrir procedimento.`
  }
];