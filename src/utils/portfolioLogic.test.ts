import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildAdminOutreachWhatsAppUrl,
  buildConsultoriaWhatsAppUrl,
  buildDirectWhatsAppUrl,
  buildLeadWhatsAppUrl,
  computeParallaxProgress,
  extractHostname,
  formatBrazilianPhone,
  getCircularOffset,
  getUniqueCategories,
  isValidHttpUrl,
  isValidImageSource,
  normalizeProjectUrl,
  reorderPartners,
  reorderProjects,
  stepCircularIndex,
  validateConsultoriaWaitlist,
  validateLeadForm,
  validatePartnerInput,
} from './portfolioLogic';
import {
  AGENCY_CONTACT,
  DEFAULT_AGENCY_WHATSAPP,
  SEED_PARTNERS,
  SEED_PROJECTS,
} from '../data/seedProjects';
import {
  PROFESSOR_FULL_NAME,
  TRAINING_CONSIDERATIONS,
  TRAINING_TRACKS,
  countTrackPeopleTopics,
} from '../data/consultoriaTrainings';

test('formatBrazilianPhone masks 10 and 11 digit numbers cleanly', () => {
  assert.equal(formatBrazilianPhone(''), '');
  assert.equal(formatBrazilianPhone('64'), '(64');
  assert.equal(formatBrazilianPhone('643651'), '(64) 3651');
  assert.equal(formatBrazilianPhone('6436511234'), '(64) 3651-1234');
  assert.equal(formatBrazilianPhone('64999887766'), '(64) 99988-7766');
  assert.equal(formatBrazilianPhone('(64) 99988-7766999'), '(64) 99988-7766');
});

test('normalizeProjectUrl and isValidHttpUrl handle bare domains and protocols', () => {
  assert.equal(normalizeProjectUrl('performance360.ai.studio/'), 'https://performance360.ai.studio/');
  assert.equal(normalizeProjectUrl('https://oreades.netlify.app/'), 'https://oreades.netlify.app/');
  assert.equal(isValidHttpUrl('performance360.ai.studio/'), true);
  assert.equal(isValidHttpUrl('not-a-domain'), false);
  assert.equal(extractHostname('https://www.milenacolin.com.br/'), 'milenacolin.com.br');
});

test('validateLeadForm rejects incomplete input and accepts valid lead', () => {
  const invalid = validateLeadForm({
    name: 'A',
    phone: '1234',
    email: 'invalido',
    sector: 'Outro',
    customSector: '',
    projectType: '',
    description: 'curto',
  });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.name);
  assert.ok(invalid.errors.phone);
  assert.ok(invalid.errors.email);
  assert.ok(invalid.errors.customSector);
  assert.ok(invalid.errors.projectType);
  assert.ok(invalid.errors.description);

  const valid = validateLeadForm({
    name: 'Clínica Vida Nova',
    phone: '(64) 99988-7766',
    email: 'contato@vidanova.com.br',
    sector: 'Saúde / Clínica',
    projectType: 'Site Institucional',
    description: 'Precisamos de um site moderno com agendamento online.',
  });
  assert.equal(valid.valid, true);
  assert.deepEqual(valid.errors, {});
});

test('reorderProjects swaps adjacent elements safely and updates order indices', () => {
  const sample = SEED_PROJECTS.slice(0, 3);
  const movedDown = reorderProjects(sample, sample[0].id, 'down');
  assert.equal(movedDown[0].id, sample[1].id);
  assert.equal(movedDown[1].id, sample[0].id);
  assert.equal(movedDown[1].order, 1);

  // Boundary check: moving first item up is a no-op
  const unchanged = reorderProjects(sample, sample[0].id, 'up');
  assert.equal(unchanged[0].id, sample[0].id);
});

test('seed data contains all 25 active projects with valid URLs, static covers, and unique categories', () => {
  assert.equal(SEED_PROJECTS.length, 25);
  assert.equal(
    SEED_PROJECTS.some((proj) => proj.id === 'proj-fisioterapy-protocolos'),
    false
  );
  assert.equal(
    SEED_PROJECTS.some(
      (proj) =>
        proj.id === 'proj-tuliao-refrigeracao' &&
        proj.url === 'https://tuliaorefrigeracao.ai.studio/'
    ),
    true
  );
  assert.equal(
    SEED_PROJECTS.some(
      (proj) =>
        proj.id === 'proj-uwond-academy' &&
        proj.url === 'https://uwondacademy.ai.studio/'
    ),
    true
  );
  assert.equal(
    SEED_PROJECTS.some(
      (proj) =>
        proj.id === 'proj-dr-hallys-martins' &&
        proj.url === 'https://drhallysmartinsadvogado.ai.studio/'
    ),
    true
  );
  assert.equal(
    SEED_PROJECTS.some(
      (proj) =>
        proj.id === 'proj-studio-physiofit' &&
        proj.url === 'https://studiophysiofit.ai.studio/'
    ),
    true
  );
  assert.equal(
    SEED_PROJECTS.some(
      (proj) =>
        proj.id === 'proj-ronaldo-zebra' &&
        proj.url === 'https://ronaldozebrameuportfolio.ai.studio/'
    ),
    true
  );
  assert.equal(
    SEED_PROJECTS.some(
      (proj) =>
        proj.id === 'proj-kipeixe-piscicultura' &&
        proj.url === 'https://kipeixepiscicultura.ai.studio/'
    ),
    true
  );
  assert.equal(
    SEED_PROJECTS.some(
      (proj) =>
        proj.id === 'proj-kisom-sonorizacao' &&
        proj.url === 'https://kisomsonorizacao.ai.studio/'
    ),
    true
  );
  assert.equal(
    SEED_PROJECTS.some(
      (proj) =>
        proj.id === 'proj-rifa-show-gpn' &&
        proj.url === 'https://rifashowgpn.com.br/'
    ),
    true
  );
  assert.equal(
    SEED_PROJECTS.some(
      (proj) =>
        proj.id === 'proj-masterfrio-ar-condicionado' &&
        proj.url === 'https://masterfrioarcondicionado.ai.studio/'
    ),
    true
  );
  assert.equal(
    SEED_PROJECTS.some(
      (proj) =>
        proj.id === 'proj-rameo-arquitetura-urbanismo' &&
        proj.url === 'https://rameoarquiteturaeurbanismo.ai.studio/' &&
        proj.coverImage === '/assets/portfolio/rameo-arquitetura-urbanismo.jpg'
    ),
    true
  );
  assert.equal(
    SEED_PROJECTS.some(
      (proj) =>
        proj.id === 'proj-ligando-os-pontos-tecendo-as-culturas' &&
        proj.url === 'https://ligandoospontostecendoasculturas.ai.studio/' &&
        proj.coverImage === '/assets/portfolio/ligando-os-pontos-tecendo-as-culturas.jpg'
    ),
    true
  );
  for (const proj of SEED_PROJECTS) {
    assert.equal(isValidHttpUrl(proj.url), true, `Invalid URL for ${proj.name}: ${proj.url}`);
    assert.ok(proj.coverImage?.startsWith('/assets/portfolio/'), `Missing static cover for ${proj.name}`);
  }
  const cats = getUniqueCategories(SEED_PROJECTS);
  assert.ok(cats.length >= 6);
});

test('WhatsApp URL builders encode agency and client details accurately', () => {
  const leadUrl = buildLeadWhatsAppUrl(
    {
      name: 'Studio Alfa',
      phone: '(64) 99911-2233',
      email: 'alfa@studio.com',
      sector: 'Comércio / Varejo',
      projectType: 'Landing Page',
      description: 'Quero uma página para lançamentos.',
    },
    '5564988887777'
  );
  assert.ok(leadUrl.startsWith('https://wa.me/5564988887777?text='));
  assert.ok(decodeURIComponent(leadUrl).includes('Studio Alfa'));

  const outreach = buildAdminOutreachWhatsAppUrl({
    id: '1',
    name: 'Maria',
    phone: '(64) 99911-2233',
    email: 'maria@exemplo.com',
    sector: 'Saúde / Clínica',
    projectType: 'Site Institucional',
    description: 'Site para consultório',
    createdAt: new Date().toISOString(),
  });
  assert.ok(outreach.startsWith('https://wa.me/5564999112233?text='));

  assert.equal(DEFAULT_AGENCY_WHATSAPP, '5564984530700');
  assert.equal(AGENCY_CONTACT.name, 'Rogério Negrete');
  assert.equal(AGENCY_CONTACT.phoneDisplay, '(64) 98453-0700');
  const direct = buildDirectWhatsAppUrl(DEFAULT_AGENCY_WHATSAPP);
  assert.ok(direct.startsWith('https://wa.me/5564984530700?text='));
});

test('partner validation and reordering handle URLs, uploaded images, and order swaps', () => {
  assert.equal(isValidImageSource('https://exemplo.com/logo.png'), true);
  assert.equal(isValidImageSource('/assets/logo-dgpixel-light.png'), true);
  assert.equal(isValidImageSource('data:image/png;base64,iVBORw0KGgo='), true);
  assert.equal(isValidImageSource('invalido'), false);

  assert.equal(
    validatePartnerInput({ name: 'A', logoUrl: '/a.png', url: 'https://a.com' }).valid,
    false
  );
  assert.equal(
    validatePartnerInput({ name: 'Marca X', logoUrl: '', url: 'https://a.com' }).valid,
    false
  );
  assert.equal(
    validatePartnerInput({ name: 'Marca X', logoUrl: '/a.png', url: 'not-a-url' }).valid,
    false
  );
  assert.equal(
    validatePartnerInput({
      name: 'Marca X',
      logoUrl: 'data:image/png;base64,abc',
      url: 'marcax.com.br',
    }).valid,
    true
  );

  const sample = [
    { id: 'p1', name: 'Um', logoUrl: '/1.png', url: 'https://1.com', order: 0 },
    { id: 'p2', name: 'Dois', logoUrl: '/2.png', url: 'https://2.com', order: 1 },
  ];
  const moved = reorderPartners(sample, 'p2', 'up');
  assert.equal(moved[0].id, 'p2');
  assert.equal(moved[0].order, 0);
  assert.equal(moved[1].id, 'p1');
  assert.equal(moved[1].order, 1);

  assert.equal(SEED_PARTNERS.length, 4);
  assert.equal(
    SEED_PARTNERS.some(
      (partner) =>
        partner.id === 'partner-mega-energia-solar' &&
        partner.url === 'https://megaenergiasolar.ai.studio/' &&
        partner.logoUrl === '/assets/partners/mega-energia-solar.png'
    ),
    true
  );
  for (const partner of SEED_PARTNERS) {
    assert.equal(isValidHttpUrl(partner.url), true);
    assert.ok(partner.logoUrl.startsWith('/assets/partners/'));
  }
});

test('consultoria waitlist validation and WhatsApp URL builder work cleanly', () => {
  const invalid = validateConsultoriaWaitlist({
    name: 'A',
    phone: '123',
    email: 'invalido',
    profile: '',
    interest: '',
    goal: '',
  });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.name);
  assert.ok(invalid.errors.phone);
  assert.ok(invalid.errors.email);
  assert.ok(invalid.errors.profile);
  assert.ok(invalid.errors.interest);

  const validInput = {
    name: 'Marcos Oliveira · Grupo Alfa',
    phone: '(64) 98453-0700',
    email: 'marcos@grupoalfa.com.br',
    profile: 'Empresário / Empresa',
    interest: 'Mentoria Online',
    goal: 'Estruturar fluxo de caixa e margem de lucro.',
  };
  const valid = validateConsultoriaWaitlist(validInput);
  assert.equal(valid.valid, true);
  assert.deepEqual(valid.errors, {});

  const url = buildConsultoriaWhatsAppUrl(validInput, DEFAULT_AGENCY_WHATSAPP);
  assert.ok(url.startsWith('https://wa.me/5564984530700?text='));
  const decoded = decodeURIComponent(url);
  assert.ok(decoded.includes('José Florêncio da Silva Neto'));
  assert.ok(decoded.includes('Mentoria Online'));
  assert.ok(decoded.includes('Marcos Oliveira'));
});

test('consultoria training catalog includes all 3 audience tracks, topics, and considerations', () => {
  assert.equal(PROFESSOR_FULL_NAME, 'José Florêncio da Silva Neto');
  assert.equal(TRAINING_TRACKS.length, 3);
  assert.equal(TRAINING_CONSIDERATIONS.length, 3);

  const byId = Object.fromEntries(TRAINING_TRACKS.map((t) => [t.id, t]));
  assert.equal(countTrackPeopleTopics(byId.gestores), 25);
  assert.equal(byId.gestores.techTopics.length, 7);
  assert.equal(countTrackPeopleTopics(byId.lideres), 11);
  assert.equal(byId.lideres.techTopics.length, 13);
  assert.equal(countTrackPeopleTopics(byId.colaboradores), 13);
  assert.equal(byId.colaboradores.techTopics.length, 10);

  for (const track of TRAINING_TRACKS) {
    assert.ok(
      track.techTopics.some((item) => item.includes('Inteligência Artificial')),
      `Track ${track.id} should include IA module`
    );
  }
});

test('coverflow circular index stepping and shortest signed offsets wrap cleanly', () => {
  assert.equal(stepCircularIndex(0, 1, 23), 1);
  assert.equal(stepCircularIndex(22, 1, 23), 0);
  assert.equal(stepCircularIndex(0, -1, 23), 22);
  assert.equal(stepCircularIndex(3, -5, 4), 2);
  assert.equal(stepCircularIndex(0, 1, 0), 0);

  // Full 23-project ring centered at index 0
  assert.equal(getCircularOffset(0, 0, 23), 0);
  assert.equal(getCircularOffset(1, 0, 23), 1);
  assert.equal(getCircularOffset(2, 0, 23), 2);
  assert.equal(getCircularOffset(22, 0, 23), -1);
  assert.equal(getCircularOffset(21, 0, 23), -2);

  // Small filtered categories never collide on the same visual slot
  assert.deepEqual(
    [0, 1].map((i) => getCircularOffset(i, 0, 2)),
    [0, 1]
  );
  assert.deepEqual(
    [0, 1, 2].map((i) => getCircularOffset(i, 0, 3)),
    [0, 1, -1]
  );
  assert.deepEqual(
    [0, 1, 2, 3].map((i) => getCircularOffset(i, 0, 4)),
    [0, 1, 2, -1]
  );

  // Scroll parallax progress bounds: entering (-1), centered (0), leaving (+1)
  assert.equal(computeParallaxProgress(900, 700, 900), -1);
  assert.equal(computeParallaxProgress(100, 700, 900), 0);
  assert.equal(computeParallaxProgress(-700, 700, 900), 1);
  assert.equal(computeParallaxProgress(2500, 700, 900), -1);
  assert.equal(computeParallaxProgress(-2500, 700, 900), 1);
});
