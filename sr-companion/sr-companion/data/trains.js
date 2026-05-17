const TRAINS = [
  { id: 1,  name: "Pandian Express",    num: "12637 / 12638", route: "Chennai Central ↔ Madurai Jn",        km: "498 km",  freq: "Daily",   dur: "8h 15m",  r: { c: 3.8, p: 3.4, s: 4.0 }, cnt: 1247, pop: true  },
  { id: 2,  name: "Vaigai Express",     num: "12635 / 12636", route: "Chennai Egmore ↔ Madurai Jn",         km: "498 km",  freq: "Daily",   dur: "7h 30m",  r: { c: 3.5, p: 3.2, s: 4.1 }, cnt: 987,  pop: false },
  { id: 3,  name: "Cape Express",       num: "12093 / 12094", route: "Chennai Egmore ↔ Nagercoil Jn",       km: "680 km",  freq: "Daily",   dur: "12h 30m", r: { c: 3.3, p: 3.0, s: 3.7 }, cnt: 765,  pop: false },
  { id: 4,  name: "Nellai Express",     num: "12631 / 12632", route: "Chennai Egmore ↔ Tirunelveli Jn",     km: "630 km",  freq: "Daily",   dur: "11h 55m", r: { c: 3.4, p: 3.1, s: 3.8 }, cnt: 892,  pop: false },
  { id: 5,  name: "Cheran Express",     num: "12673 / 12674", route: "Chennai Egmore ↔ Coimbatore Jn",      km: "494 km",  freq: "Daily",   dur: "8h 20m",  r: { c: 3.6, p: 3.3, s: 3.9 }, cnt: 1102, pop: false },
  { id: 6,  name: "Kovai Express",      num: "12243 / 12244", route: "Chennai Central ↔ Coimbatore Jn",     km: "494 km",  freq: "Daily",   dur: "7h 15m",  r: { c: 4.2, p: 4.0, s: 4.3 }, cnt: 2341, pop: true  },
  { id: 7,  name: "Nilgiri Express",    num: "11013 / 11014", route: "Chennai Egmore ↔ Mettupalayam",       km: "528 km",  freq: "Daily",   dur: "11h 10m", r: { c: 3.7, p: 2.9, s: 3.5 }, cnt: 643,  pop: false },
  { id: 8,  name: "Rockfort Express",   num: "12677 / 12678", route: "Chennai Egmore ↔ Trichy Jn",          km: "326 km",  freq: "Daily",   dur: "5h 45m",  r: { c: 3.9, p: 3.6, s: 4.1 }, cnt: 1456, pop: false },
  { id: 9,  name: "Island Express",     num: "16041 / 16042", route: "Chennai Egmore ↔ Thiruvananthapuram", km: "944 km",  freq: "Daily",   dur: "17h 25m", r: { c: 3.2, p: 2.8, s: 3.6 }, cnt: 1876, pop: true  },
  { id: 10, name: "Shatabdi Express",   num: "12027 / 12028", route: "Chennai Central ↔ Coimbatore Jn",     km: "494 km",  freq: "Mon–Sat", dur: "7h 30m",  r: { c: 4.5, p: 4.3, s: 4.4 }, cnt: 3102, pop: true  },
  { id: 11, name: "Sethu Express",      num: "16723 / 16724", route: "Chennai Egmore ↔ Rameswaram",         km: "662 km",  freq: "Daily",   dur: "12h 25m", r: { c: 3.1, p: 2.7, s: 3.4 }, cnt: 542,  pop: false },
  { id: 12, name: "Coromandel Express", num: "12841 / 12842", route: "Chennai Central ↔ Howrah Jn",         km: "1662 km", freq: "Daily",   dur: "26h 30m", r: { c: 3.9, p: 3.5, s: 4.2 }, cnt: 4231, pop: true  },
];

const FESTIVAL_SEASONS = [
  { name: "Pongal season",              months: [0],    days: [[10, 18]] },
  { name: "Summer vacation season",     months: [3,4,5], days: null       },
  { name: "Diwali season",              months: [9,10],  days: null       },
  { name: "Christmas & New Year",       months: [11],    days: [[20, 31]] },
  { name: "Onam season",               months: [7,8],   days: null       },
];

const CLASS_BASE_PROBABILITY = {
  "1A": 52, "2A": 44, "3A": 34, "SL": 27, "CC": 62, "2S": 72,
};
