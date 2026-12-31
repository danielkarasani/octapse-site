// Russian text of the optional-modules sandbox (src/i18n/strings/modules.ts), same shape as English.
// Drafted by Claude. Address: polite "вы" (lower case), plural imperative.
// Terms: octapse-translations glossary/ru.md first, then src/i18n/GLOSSARY.md.
import type { Modules } from '../strings/modules';

export const modules: Modules = {
  titleSimple: 'Выберите дополнения',
  hintSimple: 'Нажмите на переключатель и посмотрите, как меняется меню ниже',
  core: 'Заметки и задачи',
  coreBadge: 'Основа',
  mods: ['Планировщик дня', 'Канбан и Эйзенхауэр', 'Рукописный ввод', 'Белая доска', 'Карты мыслей', 'Граф ссылок'],
  previewAria: 'Имитация пунктов боковой панели активной рабочей области',
  previewLabel: 'На боковой панели:',
  notes: 'Заметки',
  tasks: 'Задачи',
  explainAria: 'Что делает каждое дополнение',
  explain: [
    'задачи на сегодня на шкале времени, с таймером.',
    'задачи в виде карточек, которые перемещаются между колонками, или с сортировкой по срочности и важности.',
    'письмо от руки и рисование пером для планшета.',
    'свободное пространство, чтобы рисовать блоки и стрелки.',
    'заголовки заметки в виде карты.',
    'картина того, как связаны ваши заметки.',
  ],
  statusSimple: 'Сейчас включены только заметки и списки дел. Выключенные дополнения не появляются в меню.',
  active: 'Активно: {list}.',
  none: 'Активно: только «Заметки и задачи».',
};
