// All user-facing text lives here (Bulgarian).
// Texts marked "from docx" are verbatim from TCG_Anniversary.docx.

export const copy = {
  // from docx
  titleTop: 'TCG Anniversary',
  titleBottom: 'Christmas Edition',
  intro: [
    'Благодарим ТИ за това, че си част от голямото семейство на Чекпойнт!',
    'Като играч в една от общностите, за нас е чест да видим, че именно ти си отворил текущия сайт и си дошъл, за да празнуваме заедно!',
    'Всеки 3 изпълнени мисии ти носят награда от бара!',
    'Готов ли си да започваме? Избери своята игра:',
  ],

  backToGames: 'Всички игри',
  missionDone: 'Изпълнена',
  uncheckQuestion: 'Да махна ли отметката?',
  uncheckYes: 'Махни',
  uncheckNo: 'Остави',
  resetGame: 'Започни тази игра отначало',
  resetConfirm: 'Сигурен ли си? Целият прогрес за тази игра ще се изчисти.',

  bar: {
    progress: (done, total) => `${done} от ${total} мисии`,
    toNext: (left) => (left === 1 ? 'Още 1 мисия до награда' : `Още ${left} мисии до награда`),
    ready: 'Наградата те чака, докосни!',
    allClaimed: 'Всички награди са взети',
    tierLabel: (n) => `Награда ${['I', 'II', 'III'][n]}`,
  },

  // TODO(organiser): confirm wording for the 3- and 6-mission rewards.
  reward: {
    eyebrow: (tierIndex) => `Награда ${['I', 'II', 'III'][tierIndex]}`,
    smallTitle: (count) => `${count} изпълнени мисии!`,
    smallText: 'Покажи този екран на бара и вземи своята награда. Продължавай, най-хубавото е накрая!',
    claim: 'Взех я',
    claimed: 'Тази награда вече е взета',
    back: 'Към мисиите',
  },

  // from docx
  final: {
    title: 'You, the biggest fan and supporter',
    text: [
      'В края на годината и именно на подобно юбилейно събиране, важния си ТИ.',
      'Благодарим, че беше до нас през всичкото изминало време досега!',
      'И в знак на благодарност искаме да ти дадем нещо, с което да направим твоята поява днес още по-забележителна!',
      'Попитай и избери своята финална награда от бара!',
    ],
  },

  club: 'Checkpoint Ruse',
}
