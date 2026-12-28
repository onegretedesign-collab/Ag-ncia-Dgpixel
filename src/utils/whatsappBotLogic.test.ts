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

  // Exact WhatsApp message and URL
  const expectedMessage =
    'Olá! Meu nome é Camila. Vim pelo site da Agência DGPIXEL. Preciso de landing page para meu negócio (Clínica de estética). Seria do zero. Meu objetivo é agendar clientes. Pode me passar um orçamento?';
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
    'Olá! Meu nome é Lucas. Vim pelo site da Agência DGPIXEL. Preciso de site completo para meu negócio (Escritório de arquitetura). Já tenho um site. Meu objetivo é mostrar meu trabalho. Pode me passar um orçamento?'
  );

  const customMsg = buildBotWhatsAppMessage({
    name: 'Ana',
    projectType: 'Um catálogo com WhatsApp',
    niche: 'Loja de roupas',
    hasSite: 'Tenho um site antigo no Wix',
    goal: 'Aumentar pedidos no delivery',
  });
  assert.equal(
    customMsg,
    'Olá! Meu nome é Ana. Vim pelo site da Agência DGPIXEL. Preciso de um catálogo com WhatsApp para meu negócio (Loja de roupas). Tenho um site antigo no Wix. Meu objetivo é aumentar pedidos no delivery. Pode me passar um orçamento?'
  );
});
