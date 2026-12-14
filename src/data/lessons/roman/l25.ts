import type { Lesson } from '@/types/content';

export const l25Lesson: Lesson = {
  id: 'l25',
  label: 'Les 25',
  title: 'Romeinen in de Lage Landen',
  pages: 'blz. 53-55',
  icon: 'arch',
  period: 'roman',
  supporting: true,
  cards: [
    {
      title: 'Het dobbelspel (samenvatting)',
      text: '<b>Livia</b> en <b>Noud</b> zijn beste vrienden. Ze wonen in een dorp in de <b>Lage Landen</b>, vlak bij een groot <b>Romeins fort</b> aan de <b>Rijn</b>. Livia is de dochter van een <b>Romeinse handelaar</b>. Noud is de zoon van een <b>Keltische boer</b>. Ze dobbelen: wie verliest, moet een zware <b>amfoor</b> naar het fort brengen.',
    },
    {
      title: 'Wat is er veranderd door de Romeinen?',
      text: 'Sinds de Romeinen er zijn, is er in het dorp veel veranderd:',
      blocks: [
        {
          kind: 'list',
          items: [
            '<b>winkels</b> en <b>werkplaatsen</b> van <b>ambachtslieden</b>',
            'een <b>tempel</b> en een groot <b>badhuis</b>',
            'schepen brengen <b>nieuwe producten</b>: perziken, kippen, walnoten, olijven en wijn',
            'mensen betalen met <b>munten</b> van koper of zilver',
            '<b>stevige huizen</b>, <b>brede wegen</b> (heirbanen), <b>stromend water</b>, <b>riolen</b> en <b>toiletten</b>',
            '<b>forten</b> en <b>wachttorens</b> langs de <b>limes</b> (de Rijn)',
            'eerst was er oorlog, nu leeft iedereen in <b>vrede</b> samen',
          ],
        },
      ],
    },
  ],
  questions: [
    {
      type: 'cause',
      question: 'Oorzaak en gevolg',
      pairs: [
        [
          'De Romeinen willen de grenzen van hun rijk bewaken.',
          'Ze bouwen forten en wachttorens aan de grenzen.',
        ],
        [
          'De Romeinen leggen brede heirbanen aan.',
          'Handelaars, soldaten en reizigers kunnen zich snel verplaatsen.',
        ],
      ],
      explanation: 'Zo blijft het rijk veilig en verbonden.',
      goal: 'R20.6',
    },
    {
      type: 'match',
      question: 'Stel de juiste vraag bij de uitleg: wat is het?',
      pairs: [
        ['een grote kruik met twee oren, van aardewerk, voor wijn, olie of water', 'de amfoor'],
        ['iemand die producten koopt en verkoopt', 'de handelaar'],
        ['mensen die met hun handen dingen maken, zoals potten of kleding', 'de ambachtslieden'],
        ['stukjes metaal om mee te betalen', 'de munten'],
        ['brede, stevige wegen van de Romeinen', 'de heirbanen'],
      ],
      explanation: 'Die woorden staan in het verhaal van Livia en Noud.',
      goal: 'R20.7',
    },
    {
      type: 'sort',
      question: 'Wat brengen de Romeinen naar het dorp van Livia en Noud?',
      bins: ['door de Romeinen', 'niet door de Romeinen'],
      items: [
        ['stromend water en riolen', 0],
        ['munten van koper of zilver', 0],
        ['een badhuis', 0],
        ['nieuwe producten, zoals perziken en wijn', 0],
        ['elektrisch licht', 1],
        ['een gsm', 1],
      ],
      explanation: 'De Romeinen veranderen het leven in de Lage Landen.',
      goal: 'R20.7',
    },
    {
      type: 'mc',
      question:
        'Livia is de dochter van een Romeinse handelaar, Noud de zoon van een Keltische boer. Wat toont dat?',
      answers: [
        'Romeinen en Kelten leven samen en worden zelfs vrienden.',
        'Romeinen en Kelten mogen elkaar niet zien.',
        'Er wonen geen Kelten meer.',
        'Iedereen spreekt Grieks.',
      ],
      explanation: 'Na de oorlog leeft iedereen in vrede samen.',
      goal: 'R20.7',
    },
  ],
};
