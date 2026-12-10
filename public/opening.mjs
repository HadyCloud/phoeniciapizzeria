const minutes = clock => {
  const [hour, minute] = clock.split(':').map(Number);
  return hour * 60 + minute;
};

export function openingAt(now, hours, timeZone) {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone, weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23',
  }).formatToParts(now);
  const local = Object.fromEntries(parts.map(({type,value}) => [type,value]));
  const day = ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].indexOf(local.weekday);
  const minute = Number(local.hour) * 60 + Number(local.minute);

  // Check yesterday's overnight service before checking today's windows.
  for (const [start,end] of hours[(day + 6) % 7]) {
    if (minutes(end) < minutes(start) && minute < minutes(end)) {
      return {day, open:true, time:end, offset:0};
    }
  }
  for (const [start,end] of hours[day]) {
    const stop = minutes(end) < minutes(start) ? 1440 + minutes(end) : minutes(end);
    if (minute < minutes(start)) return {day, open:false, time:start, offset:0};
    if (minute < stop) return {day, open:true, time:end, offset:0};
  }
  for (let offset = 1; offset <= 7; offset++) {
    const next = hours[(day + offset) % 7][0];
    if (next) return {day, open:false, time:next[0], offset};
  }
  return {day, open:false, time:null, offset:0};
}
