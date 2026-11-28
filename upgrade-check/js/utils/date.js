// ========================================
// 日付関連
// date.js
// ========================================


// ========================================
// 今日 YYYY-MM-DD
// ========================================

export function getTodayString() {

  const today =
    new Date();


  const year =
    today.getFullYear();


  const month =
    String(
      today.getMonth() + 1
    ).padStart(
      2,
      "0"
    );


  const day =
    String(
      today.getDate()
    ).padStart(
      2,
      "0"
    );


  return `${year}-${month}-${day}`;

}



// ========================================
// ○日後 YYYY-MM-DD
// ========================================

export function getFutureDateString(
  days
) {

  const date =
    new Date();


  date.setDate(
    date.getDate() +
    days
  );


  const year =
    date.getFullYear();


  const month =
    String(
      date.getMonth() + 1
    ).padStart(
      2,
      "0"
    );


  const day =
    String(
      date.getDate()
    ).padStart(
      2,
      "0"
    );


  return `${year}-${month}-${day}`;

}



// ========================================
// 何日前か
// ========================================

export function getDaysSince(
  dateString
) {

  if (!dateString) {

    return null;

  }


  const today =
    new Date();


  today.setHours(
    0,
    0,
    0,
    0
  );


  const target =
    new Date(
      dateString
    );


  target.setHours(
    0,
    0,
    0,
    0
  );


  const difference =
    today -
    target;


  const oneDay =
    1000 *
    60 *
    60 *
    24;


  return Math.floor(
    difference /
    oneDay
  );

}