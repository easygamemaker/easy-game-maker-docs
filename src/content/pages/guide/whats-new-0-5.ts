import { t, type DocPage } from '../../types'

const page: DocPage = {
  slug: '/guide/whats-new-0-5',
  title: t('What is new in 0.5 (3D)', 'Novidades da 0.5 (3D)'),
  description: t(
    'The 3D engine of Easy Game Maker 0.5 gets a realistic sky, a film finish, automatic quality and the time of the graphics card. What to use, and what changed for existing code.',
    'A engine 3D do Easy Game Maker 0.5 ganha um céu realista, um acabamento de cinema, qualidade automática e o tempo da placa de vídeo. O que usar e o que mudou para o código existente.',
  ),
  badge: 'NEW',
  related: ['/3d/lights', '/3d/postfx', '/3d/engine', '/3d/debug', '/3d/models', '/guide/recipes-3d'],
  sections: [
    {
      id: 'summary',
      title: t('The release in one page', 'A versão em uma página'),
      blocks: [
        {
          type: 'image',
          src: '/images/3d-sky-presets.webp',
          alt: t('The same scene with the day, golden and night skies', 'A mesma cena com os céus day, golden e night'),
          caption: t('The same scene under the three skies.', 'A mesma cena sob os três céus.'),
        },
        {
          type: 'table',
          head: [t('Area', 'Área'), t('What is new', 'O que há de novo'), t('Read', 'Leia')],
          rows: [
            [t('Light', 'Luz'), t('`lights.sky`: one sky for background, ambient light, reflections, fog colour and sun', '`lights.sky`: um céu para o fundo, a luz ambiente, os reflexos, a cor da névoa e o sol'), t('[lights](/3d/lights)', '[lights](/3d/lights)')],
            [t('Finish', 'Acabamento'), t('`createFilmLook`: glow, colour grade, vignette and grain in one pass', '`createFilmLook`: brilho, correção de cor, vinheta e grão num só passe'), t('[postfx](/3d/postfx)', '[postfx](/3d/postfx)')],
            [t('Performance', 'Desempenho'), t('`createGame({ quality })` with `low`, `medium`, `high` or `auto`; `powerPreference`', '`createGame({ quality })` com `low`, `medium`, `high` ou `auto`; `powerPreference`'), t('[engine](/3d/engine)', '[engine](/3d/engine)')],
            [t('Measuring', 'Medição'), t('The `ms gpu` line in `debug.showStats`', 'A linha `ms gpu` no `debug.showStats`'), t('[debug](/3d/debug)', '[debug](/3d/debug)')],
            [t('Models', 'Modelos'), t('`loadModel` reports lost textures in `missing`, or rejects with `strict`', 'O `loadModel` informa as texturas perdidas em `missing`, ou rejeita com `strict`'), t('[models](/3d/models)', '[models](/3d/models)')],
          ],
        },
      ],
    },
    {
      id: 'recipe',
      title: t('A realistic scene to start from', 'Uma cena realista para começar'),
      blocks: [
        {
          type: 'code',
          lang: 'ts',
          filename: 'src/main.ts',
          code: `import { createGame, createFilmLook, debug, lights, materials, models } from 'easy-game-maker/3d'

const game = createGame({
  quality: 'auto',
  cameraPosition: [0, 1.6, 7],
  lookAt: [0, 1, 0],
  fog: { near: 20, far: 90 },
})

lights.sky(game.engine, { preset: 'golden', area: 14 })
createFilmLook(game.engine)

game.add(models.ground(120, { color: '#8a8272' }))
game.add(models.sphere(1, { position: [0, 1, 0], material: materials.metal('#ffffff', { roughness: 0.05 }) }))
game.add(models.sphere(1, { position: [-2.6, 1, 0], material: materials.standard({ color: '#b9472f' }) }))

// While building only: watch the ms gpu line, then remove this.
debug.showStats(game.engine)`,
        },
        {
          type: 'p',
          text: t(
            'Use the `standard`, `matte`, `metal` and `glass` materials with the sky. For a cartoon look, `daylight` with `materials.toon` is still the better pair.',
            'Use os materiais `standard`, `matte`, `metal` e `glass` com o céu. Para um visual de desenho, `daylight` com `materials.toon` continua sendo a melhor dupla.',
          ),
        },
      ],
    },
    {
      id: 'changes',
      title: t('What changed for existing code', 'O que mudou para o código existente'),
      blocks: [
        {
          type: 'p',
          text: t(
            'The new features are opt-in. Three fixes reach every game:',
            'Os recursos novos só agem quando você os pede. Três correções chegam a todo jogo:',
          ),
        },
        {
          type: 'list',
          items: [
            t('**Embedded textures show up in published games.** They are the ones packed inside the `.glb`. The security policy of EGM Play refused the address three.js gave them, and the model came out white.', '**Texturas embutidas aparecem nos jogos publicados.** São as que vêm dentro do `.glb`. A política de segurança do EGM Play recusava o endereço que o three.js dava a elas, e o modelo saía branco.'),
            t('**Draw calls of the whole frame.** With post-processing, `debug.showStats` showed only those of the last pass, so expect a higher number.', '**Draw calls do quadro inteiro.** Com pós-processamento, o `debug.showStats` mostrava só as do último passe, então espere um número maior.'),
            t('**The engine version is right.** `ENGINE3D_VERSION` now follows the version of the package. It had stopped at `0.2.0`.', '**A versão da engine está certa.** O `ENGINE3D_VERSION` agora acompanha a versão do pacote. Ele tinha parado em `0.2.0`.'),
          ],
        },
        {
          type: 'code',
          lang: 'bash',
          check: 'skip',
          code: 'npm install easy-game-maker@latest three@0.185.1',
        },
      ],
    },
  ],
}

export default page
