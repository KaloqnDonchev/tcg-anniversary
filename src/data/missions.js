// Mission texts are copied VERBATIM from TCG_Anniversary.docx.
// Do not "fix" wording unless the organiser asks for it.
//
// Every game has 9 missions. Most are shared; a game overrides a slot by
// listing a different mission for it in `slotsByGame`.

const m = (id, title, text) => ({ id, title, text })

const recruiter = m(
  'recruiter',
  'You, the battlefield Recruiter',
  'Запознай се с нов играч за теб или седни да играеш на маса с поне още 2ма човека или убеди някой външен да пробва да играе една игра от твоето ТСГ.',
)
const recruiterFab = m(
  'recruiter',
  'You, the battlefield Recruiter',
  'Запознай се с нов играч за теб или убеди някой външен да пробва да играе една игра от твоето ТСГ или направи подарък на някой външен, за да го зарибиш да пробва.',
)
const recruiterOnePiece = m(
  'recruiter',
  'You, the battlefield Recruiter',
  'Убеди някой външен да пробва да играе една игра от твоето ТСГ или направи подарък на някой външен, за да го зарибиш да пробва или опитай най-малко да му обясниш колко е яка играта и защо да опита.',
)

const adventurer = m(
  'adventurer',
  'You, the Adventurer beyond journey’s end',
  'Пробвай поне 2 тестета, които не са твой в рамките на цялата вечер.',
)

const holiday = m(
  'holiday',
  'You, the holiday Enjoyer',
  'Задължително включи една карта в твое или чуждо тесте, което има зимна или коледна или фестивална тематика. Нямаш такава - успех!',
)
const riftEnjoyer = m(
  'holiday',
  'You, the rift Enjoyer',
  'Задължително включи герой в едно твое тесте или една игра, който ти е бил любим докато си играл League of Legends, а след това разкажи на опонент или на масата епична или смешна случка от времето ти в лигата.',
)

const nobleV1 = m(
  'noble-v1',
  'You, the charity Nobleman v1',
  'Подари карта на един играч от колекцията ти.',
)
const nobleV2 = m(
  'noble-v2',
  'You, the charity Nobleman v2',
  'Почерпи друг играч с нещо, по твой избор, като ако решиш да е тсг продукт, получаваш екстра -10%.',
)

const teamPlayer = m(
  'social',
  'You, the team Player',
  'Играй една игра, в която сте 2vs2, и изтегли отборите на произвола.',
)
const storytellerFab = m(
  'social',
  'You, the bardic Storyteller',
  'Разкажи история на опонента си или на хората на масата, свързани с любим твой момент, началото на твоето приключение в играта или епична турнирна игра. А може и какво си мечтаеш да постигнеш в предстоящите големи турнири.',
)
const storytellerOnePiece = m(
  'social',
  'You, the bardic Storyteller',
  'Разкажи история на опонента си или на хората на масата, свързани с любим твой момент, началото на твоето приключение в играта или твоя любима част от сериала. Може и твой много на сърце герой и защо ти е такъв - дали от филма, дали от тсг-то',
)
const movieFan = m(
  'social',
  'You, the biggest movie Fan',
  'Разкажи на опонент или на масата кое ти е любимото филмче от Disney, любима твоя карта или любим твой дек? А защо не и всичките?',
)

const coreMemory = m(
  'core-memory',
  'You, the core memory Expert',
  'Направи селфи, с когото и колкото човека поискаш, а след това го пусни в Messenger групата на прилежащото ТСГ. Не се брои ако някой друг е качил снимка с теб.',
)
const graciousWinner = m(
  'gracious-winner',
  'You, the gracious Winner (even in defeat)',
  'Спечели много близка игра, но признай усилията на другия/другите или загуби игра, но поздрави победителя и му стисни ръката или му забий.',
)
const lgsLover = m(
  'lgs',
  'You, the Lover of your Local Game Store',
  'Остави отзив в Google на Checkpoint Ruse или вдъхнови някой твой познат да го направи и след това по желание само - качи Story с каквото пожелаеш от вечерта, и тагни клуба!',
)

const base = [recruiter, adventurer, holiday, nobleV1, nobleV2, teamPlayer, coreMemory, graciousWinner, lgsLover]

const withSlots = (overrides) => base.map((mission, i) => overrides[i] ?? mission)

export const missionsByGame = {
  riftbound: withSlots({ 2: riftEnjoyer }),
  mtg: withSlots({}),
  fab: withSlots({ 0: recruiterFab, 5: storytellerFab }),
  onepiece: withSlots({ 0: recruiterOnePiece, 5: storytellerOnePiece }),
  lorcana: withSlots({ 5: movieFan }),
}

export const MISSIONS_PER_GAME = 9
export const REWARD_TIERS = [3, 6, 9]
