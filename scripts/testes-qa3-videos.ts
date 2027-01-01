/**
 * QA3 — frente de vídeos (player/playlist). Rodar direto:
 *   npx esbuild scripts/testes-qa3-videos.ts --bundle --platform=node \
 *     --outfile=node_modules/.cache/testes-qa3-videos.cjs && \
 *     node node_modules/.cache/testes-qa3-videos.cjs
 * (o coordenador integra em scripts/testes.ts)
 *
 * Bugs cobertos:
 * 1. CC remontava o iframe (key/src com captionsOn) e reiniciava o vídeo.
 * 2. Digitar na busca da playlist trocava/parava a aula em reprodução.
 * 3. "Sem Fone" prometia resumo da aula e mostrava artigo genérico.
 * 4. durationHint invisível na playlist.
 */
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { describe, test } from 'node:test';

import {
  buildYouTubeEmbedUrl,
  captionsCommands,
  companionNote,
  displayDurationHint,
  isYouTubeMessageOrigin,
  listeningMessage,
  parsePlayerEvent,
  resolveActiveOnFilter,
  selectCompanionArticles,
} from '../src/components/videoPlayer';
import { FOCUSED_VIDEO_LESSONS } from '../src/data/focusedStudyAdditions';
import { INITIAL_VIDEOS, STUDY_ARTICLES } from '../src/data/studyLibrary';
import type { StudyArticle, VideoLesson } from '../src/types';

const videosView = readFileSync('src/components/VideosView.tsx', 'utf8');
const appCss = readFileSync('src/styles/app.css', 'utf8');

function video(partial: Partial<VideoLesson>): VideoLesson {
  return {
    id: 'v1',
    youtubeId: 'abc123XYZ_-',
    subjectId: 'portugues',
    title: 'Aula',
    channel: 'Canal',
    topicTag: 'Tema',
    durationHint: 'Aula completa',
    ...partial,
  };
}

function article(partial: Partial<StudyArticle>): StudyArticle {
  return {
    id: 'a1',
    subjectId: 'portugues',
    title: 'Capítulo',
    subtitle: '',
    readTimeMin: 5,
    tags: [],
    sections: [{ heading: 'H', body: 'B' }],
    ...partial,
  };
}

describe('QA3 vídeos — CC sem reiniciar o player', () => {
  test('URL do embed é fixa por vídeo e habilita a IFrame API', () => {
    const url = buildYouTubeEmbedUrl('abc123XYZ_-', 'https://exemplo.github.io');
    assert.ok(url.startsWith('https://www.youtube-nocookie.com/embed/abc123XYZ_-?'));
    assert.ok(url.includes('enablejsapi=1'));
    assert.ok(url.includes('cc_load_policy=1'), 'estado inicial: legenda ligada');
    assert.ok(url.includes('origin=https%3A%2F%2Fexemplo.github.io'));
    // Sem origem http(s) (ex.: file://) não inventa parâmetro inválido.
    assert.ok(!buildYouTubeEmbedUrl('abc123XYZ_-', 'null').includes('origin='));
    assert.ok(!buildYouTubeEmbedUrl('abc123XYZ_-').includes('origin='));
  });

  test('ligar/desligar legenda são comandos no player vivo, não reload', () => {
    assert.deepEqual(captionsCommands(true), [
      { event: 'command', func: 'loadModule', args: ['captions'] },
      { event: 'command', func: 'setOption', args: ['captions', 'track', { languageCode: 'pt' }] },
    ]);
    assert.deepEqual(captionsCommands(false), [
      { event: 'command', func: 'unloadModule', args: ['captions'] },
    ]);
    assert.deepEqual(listeningMessage('abc'), { event: 'listening', id: 'abc' });
  });

  test('só aceita eventos do player do YouTube e parseia com segurança', () => {
    assert.ok(isYouTubeMessageOrigin('https://www.youtube-nocookie.com'));
    assert.ok(isYouTubeMessageOrigin('https://www.youtube.com'));
    assert.ok(!isYouTubeMessageOrigin('https://www.youtube.com.evil.example'));
    assert.ok(!isYouTubeMessageOrigin('https://exemplo.github.io'));
    assert.equal(parsePlayerEvent('{"event":"onReady"}'), 'onReady');
    assert.equal(parsePlayerEvent({ event: 'onStateChange' }), 'onStateChange');
    assert.equal(parsePlayerEvent('não é json'), null);
    assert.equal(parsePlayerEvent(null), null);
    assert.equal(parsePlayerEvent({ event: 42 }), null);
  });

  test('VideosView: key/src do iframe não dependem de captionsOn', () => {
    assert.ok(!/key=\{`[^`]*captionsOn/.test(videosView), 'key com captionsOn remonta o iframe');
    assert.ok(!videosView.includes('cc_load_policy=${'), 'src dinâmico por CC recarrega o vídeo');
    assert.ok(videosView.includes('key={activeVideo.youtubeId}'));
    assert.ok(videosView.includes('buildYouTubeEmbedUrl(activeVideo.youtubeId'));
    assert.ok(videosView.includes('captionsCommands(captionsOn)'));
  });

  test('sem fone pausa e mantém o player só quando ele já respondeu', () => {
    assert.ok(videosView.includes("playerCommand('pauseVideo')"));
    assert.ok(videosView.includes("studyMode === 'silent_read' && playerReady"));
    assert.ok(appCss.includes('/* qa3-videos */'));
    assert.ok(/\.video-frame-wrap\[hidden\]/.test(appCss));
  });
});

describe('QA3 vídeos — busca na playlist não interrompe a reprodução', () => {
  const atual = video({ id: 'atual' });
  const outra = video({ id: 'outra' });

  test('digitar e excluir a aula atual do filtro mantém o player', () => {
    assert.equal(resolveActiveOnFilter(atual, [outra]), atual);
  });

  test('busca sem resultado não anula o player', () => {
    assert.equal(resolveActiveOnFilter(atual, []), atual);
  });

  test('só preenche quando ainda não há aula ativa', () => {
    assert.equal(resolveActiveOnFilter(null, [outra]), outra);
    assert.equal(resolveActiveOnFilter(null, []), null);
  });

  test('VideosView não tem mais o efeito que trocava pela 1ª do filtro', () => {
    assert.ok(!videosView.includes('setActiveVideo(filtered[0])'));
    assert.ok(!videosView.includes('setActiveVideo(null)'));
    assert.ok(videosView.includes('resolveActiveOnFilter(current, filtered)'));
    // Playlist vazia avisa em vez de ficar muda.
    assert.ok(videosView.includes('video-playlist-empty'));
    assert.ok(videosView.includes('A aula em reprodução não foi interrompida'));
  });
});

describe('QA3 vídeos — sem fone honesto (apostila, não resumo do vídeo)', () => {
  const articles = [
    article({ id: 'topico', topicId: 'pt-1' }),
    article({ id: 'geral-pt' }),
    article({ id: 'geral-rlm', subjectId: 'rlm' }),
  ];

  test('classifica o vínculo real: tópico, disciplina ou nenhum', () => {
    const byTopic = selectCompanionArticles(video({ topicId: 'pt-1' }), articles);
    assert.equal(byTopic.kind, 'topic');
    assert.deepEqual(byTopic.articles.map((a) => a.id), ['topico']);

    const bySubject = selectCompanionArticles(video({}), articles);
    assert.equal(bySubject.kind, 'subject');
    assert.deepEqual(bySubject.articles.map((a) => a.id), ['topico', 'geral-pt']);

    // Tópico sem capítulo próprio cai para a disciplina (antes: vazio).
    const fallback = selectCompanionArticles(video({ topicId: 'pt-sem-capitulo' }), articles);
    assert.equal(fallback.kind, 'subject');
    assert.ok(fallback.articles.length > 0);

    const none = selectCompanionArticles(video({ subjectId: 'tecnologia' }), articles);
    assert.deepEqual(none, { articles: [], kind: 'none' });
  });

  test('nota diz explicitamente que não é resumo nem transcrição', () => {
    for (const kind of ['topic', 'subject'] as const) {
      assert.ok(companionNote(kind).includes('Não é resumo nem transcrição do vídeo'));
    }
    assert.ok(companionNote('subject').includes('não tem capítulo vinculado'));
    assert.ok(companionNote('none').includes('Não há capítulo'));
  });

  test('catálogo real: toda aula tem leitura e o vínculo é o declarado', () => {
    const catalog = [...INITIAL_VIDEOS, ...FOCUSED_VIDEO_LESSONS];
    let topic = 0;
    let subject = 0;
    for (const v of catalog) {
      const sel = selectCompanionArticles(v, STUDY_ARTICLES);
      assert.notEqual(sel.kind, 'none', `${v.id} sem capítulo para leitura silenciosa`);
      if (sel.kind === 'topic') {
        topic += 1;
        assert.ok(sel.articles.every((a) => a.topicId === v.topicId), v.id);
      } else {
        subject += 1;
        assert.ok(sel.articles.every((a) => a.subjectId === v.subjectId), v.id);
      }
    }
    assert.ok(topic > 0 && subject > 0, `topic=${topic} subject=${subject}`);
  });

  test('VideosView não promete mais "Resumo Offline" da aula', () => {
    assert.ok(!/Resumo Offline|resumo offline/.test(videosView));
    assert.ok(!videosView.includes('100% Offline'));
    assert.ok(videosView.includes('Sem fone (ler apostila)'));
    assert.ok(videosView.includes('companionNote(companion.kind)'));
  });
});

describe('QA3 vídeos — durationHint visível na playlist', () => {
  test('exibe o hint real e omite o placeholder de aula personalizada', () => {
    assert.equal(displayDurationHint('Aula completa'), 'Aula completa');
    assert.equal(displayDurationHint('  Aulão  '), 'Aulão');
    assert.equal(displayDurationHint('YouTube'), null);
    assert.equal(displayDurationHint(' youtube '), null);
    assert.equal(displayDurationHint(''), null);
    assert.equal(displayDurationHint(undefined), null);
  });

  test('catálogo real: hint exibível em praticamente todas as aulas', () => {
    const catalog = [...INITIAL_VIDEOS, ...FOCUSED_VIDEO_LESSONS];
    const shown = catalog.filter((v) => displayDurationHint(v.durationHint));
    assert.equal(shown.length, catalog.length);
  });

  test('VideosView renderiza o hint na meta, no aria-label e na busca', () => {
    assert.ok(videosView.includes('video-item-duration'));
    assert.ok(videosView.includes('displayDurationHint(vid.durationHint)'));
    assert.ok(videosView.includes('${durationHint ? `, ${durationHint}` : \'\'}'));
    assert.ok(videosView.includes('${v.durationHint ?? \'\'}'), 'texto visível também é buscável');
  });
});
