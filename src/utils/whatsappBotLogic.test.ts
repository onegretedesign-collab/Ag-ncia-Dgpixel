import test from 'node:test';
import assert from 'node:assert/strict';
import {
  BOT_TYPING_DELAY_MS,
  BOT_WHATSAPP_NUMBER,
  INITIAL_BOT_ANSWERS,
  advanceBotConversation,
  buildBotWhatsAppMessage,
  buildBotWhatsAppUrl,
  getQuickRepliesForStep,
  getWelcomeMessage,
} from './whatsappBotLogic';

test('welcome message and typing delay match specification without mentioning prices', () => {
  assert.equal(BOT_TYPING_DELAY_MS, 600);
  assert.equal(BOT_WHATSAPP_NUMBER, '5564984530700');
  const welcome = getWelcomeMessage();
  assert.equal(
    welcome,
    'Olá! 👋 Bem-vindo(a) à Agência DGPIXEL! Eu te ajudo a pedir seu orçamento rapidinho. Qual é o seu nome?'
  );
  assert.equal(/R\$|preço|preco|valor/i.test(welcome), false);
});

test('full 6-step conversation flow produces exact bot replies, quick replies, and WhatsApp URL', () => {
  assert.deepEqual(getQuickRepliesForStep('ask_name'), []);

  // Step 1 -> Step 2 (name)
  const s1 = advanceBotConversation('ask_name', INITIAL_BOT_ANSWERS, '  Camila  ');
  assert.ok(s1);
  assert.equal(s1.nextStep, 'ask_type');
  assert.equal(s1.nextAnswers.name, 'Camila');
  assert.equal(
    s1.botMessage,
    'Prazer, Camila! 😊 Você precisa de um SITE completo ou de uma LANDING PAGE (página única focada em vender/agendar)?'
  );
  assert.deepEqual(getQuickRepliesForStep(s1.nextStep), ['Site completo', 'Landing page']);

  // Step 2 -> Step 3 (type)
  const s2 = advanceBotConversation(s1.nextStep, s1.nextAnswers, 'Landing page');
  assert.ok(s2);
  assert.equal(s2.nextStep, 'ask_niche');
  assert.equal(
    s2.botMessage,
    'Perfeito! E qual é o seu negócio / nicho? (ex.: salão, delivery, clínica, loja...)'
  );
  assert.deepEqual(getQuickRepliesForStep(s2.nextStep), []);

  // Step 3 -> Step 4 (niche)
  const s3 = advanceBotConversation(s2.nextStep, s2.nextAnswers, 'Clínica de estética');
  assert.ok(s3);
  assert.equal(s3.nextStep, 'ask_has_site');
  assert.equal(s3.botMessage, 'Você já tem um site hoje ou seria do zero?');
  assert.deepEqual(getQuickRepliesForStep(s3.nextStep), ['Já tenho', 'Do zero']);

  // Step 4 -> Step 5 (hasSite)
  const s4 = advanceBotConversation(s3.nextStep, s3.nextAnswers, 'Do zero');
  assert.ok(s4);
  assert.equal(s4.nextStep, 'ask_goal');
  assert.equal(
    s4.botMessage,
    'E qual é o objetivo principal: vender mais, agendar clientes ou mostrar seu trabalho?'
  );
  assert.deepEqual(getQuickRepliesForStep(s4.nextStep), [
    'Vender mais',
    'Agendar clientes',
    'Mostrar meu trabalho',
  ]);

  // Step 5 -> Step 6 (goal -> done)
  const s5 = advanceBotConversation(s4.nextStep, s4.nextAnswers, 'Agendar clientes');
  assert.ok(s5);
  assert.equal(s5.nextStep, 'done');
  assert.equal(
    s5.botMessage,
    'Show, Camila! Já juntei tudo. Clique no botão abaixo para falar direto comigo no WhatsApp e receber seu orçamento. 🚀'
  );
  assert.deepEqual(getQuickRepliesForStep(s5.nextStep), []);

  // No prices mentioned in any bot message
  for (const msg of [s1.botMessage, s2.botMessage, s3.botMessage, s4.botMessage, s5.botMessage]) {
    assert.equal(/R\$|preço|preco|valor/i.test(msg), false);
  }

  // Exact structured WhatsApp message and URL
  const expectedMessage = [
    'Olá, *Agência DGPIXEL*! 👋',
    'Vim pelo site e gostaria de solicitar um orçamento.',
    '',
    '*Nome:* Camila',
    '',
    '*Detalhes do projeto:*',
    '• *Tipo de projeto:* Landing page',
    '• *Negócio / Nicho:* Clínica de estética',
    '• *Situação atual:* Seria do zero',
    '• *Objetivo principal:* Agendar clientes',
    '',
    'Pode me passar um orçamento? 🚀',
  ].join('\n');
  assert.equal(buildBotWhatsAppMessage(s5.nextAnswers), expectedMessage);

  const url = buildBotWhatsAppUrl(s5.nextAnswers);
  assert.ok(url.startsWith('https://wa.me/5564984530700?text='));
  assert.equal(decodeURIComponent(url.split('?text=')[1]), expectedMessage);
});

test('handles "Site completo" + "Já tenho", custom free text, and ignores empty/done inputs', () => {
  assert.equal(advanceBotConversation('ask_name', INITIAL_BOT_ANSWERS, '   '), null);
  assert.equal(
    advanceBotConversation('done', INITIAL_BOT_ANSWERS, 'mais uma mensagem'),
    null
  );

  const msg = buildBotWhatsAppMessage({
    name: 'Lucas',
    projectType: 'Site completo',
    niche: 'Escritório de arquitetura',
    hasSite: 'Já tenho',
    goal: 'Mostrar meu trabalho',
  });
  assert.equal(
    msg,
    [
      'Olá, *Agência DGPIXEL*! 👋',
      'Vim pelo site e gostaria de solicitar um orçamento.',
      '',
      '*Nome:* Lucas',
      '',
      '*Detalhes do projeto:*',
      '• *Tipo de projeto:* Site completo',
      '• *Negócio / Nicho:* Escritório de arquitetura',
      '• *Situação atual:* Já tenho um site',
      '• *Objetivo principal:* Mostrar meu trabalho',
      '',
      'Pode me passar um orçamento? 🚀',
    ].join('\n')
  );

  const customMsg = buildBotWhatsAppMessage({
    name: 'Ana',
    projectType: 'um catálogo com WhatsApp',
    niche: 'Loja de roupas',
    hasSite: 'tenho um site antigo no Wix',
    goal: 'aumentar pedidos no delivery',
  });
  assert.equal(
    customMsg,
    [
      'Olá, *Agência DGPIXEL*! 👋',
      'Vim pelo site e gostaria de solicitar um orçamento.',
      '',
      '*Nome:* Ana',
      '',
      '*Detalhes do projeto:*',
      '• *Tipo de projeto:* Um catálogo com WhatsApp',
      '• *Negócio / Nicho:* Loja de roupas',
      '• *Situação atual:* Tenho um site antigo no Wix',
      '• *Objetivo principal:* Aumentar pedidos no delivery',
      '',
      'Pode me passar um orçamento? 🚀',
    ].join('\n')
  );
});
