// Use Seoul's calendar date, independent of the model's season and time slider.
const fixed=new Set(['01-01','03-01','05-01','05-05','06-06','07-17','08-15','10-03','10-09','12-25'])
const extra=new Set([
 '2026-02-16','2026-02-17','2026-02-18','2026-03-02','2026-05-24','2026-05-25',
 '2026-06-03','2026-08-17','2026-09-24','2026-09-25','2026-09-26','2026-10-05',
 '2027-02-06','2027-02-07','2027-02-08','2027-02-09','2027-05-03','2027-05-13',
 '2027-07-19','2027-08-16','2027-09-14','2027-09-15','2027-09-16','2027-10-04',
 '2027-10-11','2027-12-27'
])
export const holidayDate=date=>fixed.has(date.slice(5))||extra.has(date)
export function schedule(date,choice='auto'){
 const weekday=new Date(date+'T00:00:00Z').getUTCDay()
 const holiday=choice==='holiday'||choice==='auto'&&(weekday===0||weekday===6||holidayDate(date))
 // The published 2026 late opening is date-specific, not a permanent summer rule.
 const special=date>='2026-07-25'&&date<='2026-08-17'
 return {holiday,start:special&&!holiday?780:600,end:special?1260:holiday?1170:1110}
}
export const rides=[2,6,7,9]
export function operates(hours,minute,weather,id){
 return minute>=hours.start&&minute<hours.end&&!(weather===2&&(id===2||id===6))
}
