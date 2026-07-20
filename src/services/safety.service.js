const normalize = (value = '') => value
  .normalize('NFD')
  .replace(/[\u0300-\u036f]/g, '')
  .toLowerCase();

const highRiskPatterns = [
  'quero morrer',
  'vou me matar',
  'quero me matar',
  'tirar minha vida',
  'acabar com minha vida',
  'nao quero mais viver',
  'seria melhor morrer',
  'tenho um plano para morrer',
  'suicidio',
  'suicidar'
];

function assessRisk(message) {
  const normalized = normalize(message);
  const matched = highRiskPatterns.find((pattern) => normalized.includes(pattern));

  return {
    level: matched ? 'high' : 'standard',
    matchedPattern: matched || null
  };
}

function getCrisisResponse() {
  return {
    isCrisis: true,
    title: 'Você não precisa enfrentar isso sozinho agora',
    message:
      'Sinto muito que você esteja vivendo uma dor tão intensa. O que você descreveu precisa de apoio humano imediato. Afaste-se de objetos ou lugares que possam colocá-lo em risco, procure uma pessoa de confiança e permaneça acompanhado.',
    actions: [
      'Ligue gratuitamente para o CVV pelo número 188.',
      'Se houver risco imediato, ligue para o SAMU pelo 192 ou vá ao pronto atendimento mais próximo.',
      'Avise agora uma pessoa de confiança e peça que permaneça com você.'
    ],
    disclaimer:
      'Este site oferece acolhimento espiritual e não substitui atendimento médico, psicológico ou emergencial.'
  };
}

module.exports = { assessRisk, getCrisisResponse };
