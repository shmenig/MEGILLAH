/* App configuration — every tunable value lives here. */
'use strict';

const CONFIG = Object.freeze({
  APP_VERSION: '1.0',

  // localStorage keys unique to Masechet Megillah.
  STORAGE: Object.freeze({
    STATE: 'masechet_megillah_v1',
    DARK: 'megillah_dark_v1'
  }),

  // Spaced repetition: days until next review, by bucket (0 = new … 6 = top level).
  INTERVALS: Object.freeze([0, 1, 3, 7, 14, 30, 60]),
  MAX_BUCKET: 6,
  BUCKET_ALMOST: 3,          // bucket >= 3  -> "כמעט יודע"
  BUCKET_MASTERED: 5,        // bucket >= 5  -> "יודע היטב"
  BUCKET_CUSTOM_INTERVAL: 5, // this bucket ("יודע היטב") uses the user's "masteredDays" setting

  DEFAULTS: Object.freeze({
    goal: 5,
    masteredDays: 30,
    font: 1,
    last: Object.freeze({ ch: '1', id: '1-1' })
  }),

  LIMITS: Object.freeze({
    fontMin: 0.85,
    fontMax: 1.25,
    fontStep: 0.1,
    masteredDaysMin: 1,
    masteredDaysMax: 60
  }),

  OPTIONS: Object.freeze({
    goals: Object.freeze([3, 5, 8, 10, 15]),
    masteredDays: Object.freeze([7, 14, 21, 30, 45, 60]),
    quizCounts: Object.freeze([5, 10, 15, 20]),
    quizDefaultCount: 10
  }),

  UI: Object.freeze({
    toastMs: 2500,
    swipeMinPx: 68,
    chartBarMaxPx: 56,
    chartDays: 7
  }),

  BACKUP: Object.freeze({
    app: 'masechet-megillah',
    version: 1,
    filePrefix: 'masechet-megillah-backup-'
  })
});
