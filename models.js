/* BMW lineup data.
 * Figures are entered from BMW's published specs as best known and vary by market,
 * model year and option package. Verify each entry at bmw.com before going live.
 * body: s = sedan/saloon, c = coupe/convertible, u = SUV/crossover
 */
window.FAMILY_NAMES = {
  M: "M Performance",
  Series: "Series",
  X: "X Sports Activity",
  Z: "Z Roadster",
  i: "i Electric & Advanced"
};

window.MODELS = [
  /* M */
  { name:"M2",                       fam:"M",      body:"c", accent:"#ff3b3b", eng:"3.0L twin-turbo inline-6 (S58)",            hp:453, nm:406, trans:"8-speed M Steptronic (6-speed manual also offered)", drive:"Rear-wheel drive" },
  { name:"M3 Competition xDrive",    fam:"M",      body:"s", accent:"#ff3b3b", eng:"3.0L twin-turbo inline-6 (S58)",            hp:503, nm:479, trans:"8-speed M Steptronic",                             drive:"M xDrive all-wheel drive" },
  { name:"M4 Competition xDrive",    fam:"M",      body:"c", accent:"#ff3b3b", eng:"3.0L twin-turbo inline-6 (S58)",            hp:503, nm:479, trans:"8-speed M Steptronic",                             drive:"M xDrive all-wheel drive" },
  { name:"M5 Competition",           fam:"M",      body:"s", accent:"#ff3b3b", eng:"4.4L twin-turbo V8 (S68)",                 hp:627, nm:553, trans:"8-speed M Steptronic",                             drive:"M xDrive all-wheel drive" },
  { name:"M8 Competition Coupe",     fam:"M",      body:"c", accent:"#ff3b3b", eng:"4.4L twin-turbo V8",                       hp:617, nm:553, trans:"8-speed M Steptronic",                             drive:"M xDrive all-wheel drive" },
  { name:"X3 M Competition",         fam:"M",      body:"u", accent:"#ff3b3b", eng:"3.0L twin-turbo inline-6 (S58)",            hp:503, nm:479, trans:"8-speed M Steptronic",                             drive:"M xDrive all-wheel drive" },
  { name:"X5 M Competition",         fam:"M",      body:"u", accent:"#ff3b3b", eng:"4.4L twin-turbo V8",                       hp:617, nm:553, trans:"8-speed M Steptronic",                             drive:"M xDrive all-wheel drive" },
  { name:"XM",                       fam:"M",      body:"u", accent:"#ff3b3b", eng:"4.4L twin-turbo V8 plug-in hybrid",        hp:644, nm:590, trans:"8-speed M Steptronic",                             drive:"M xDrive all-wheel drive" },

  /* Series */
  { name:"1 Series M135i xDrive",    fam:"Series", body:"s", accent:"#3aa0ff", eng:"2.0L turbo inline-4",                       hp:302, nm:332, trans:"8-speed Steptronic",                               drive:"xDrive all-wheel drive" },
  { name:"2 Series Gran Coupe 228i", fam:"Series", body:"c", accent:"#3aa0ff", eng:"2.0L turbo inline-4",                       hp:255, nm:295, trans:"8-speed Steptronic",                               drive:"xDrive all-wheel drive" },
  { name:"3 Series 330i",            fam:"Series", body:"s", accent:"#3aa0ff", eng:"2.0L turbo inline-4",                       hp:255, nm:295, trans:"8-speed Steptronic",                               drive:"Rear-wheel drive" },
  { name:"3 Series M340i xDrive",    fam:"Series", body:"s", accent:"#3aa0ff", eng:"3.0L turbo inline-6",                       hp:382, nm:369, trans:"8-speed Steptronic",                               drive:"xDrive all-wheel drive" },
  { name:"4 Series 430i Coupe",      fam:"Series", body:"c", accent:"#3aa0ff", eng:"2.0L turbo inline-4",                       hp:255, nm:295, trans:"8-speed Steptronic",                               drive:"Rear-wheel drive" },
  { name:"5 Series 540i xDrive",     fam:"Series", body:"s", accent:"#3aa0ff", eng:"3.0L turbo inline-6 mild hybrid",          hp:375, nm:383, trans:"8-speed Steptronic",                               drive:"xDrive all-wheel drive" },
  { name:"7 Series 740i",            fam:"Series", body:"s", accent:"#3aa0ff", eng:"3.0L turbo inline-6 mild hybrid",          hp:375, nm:383, trans:"8-speed Steptronic",                               drive:"Rear-wheel drive" },
  { name:"8 Series M850i xDrive",    fam:"Series", body:"c", accent:"#3aa0ff", eng:"4.4L twin-turbo V8 mild hybrid",           hp:523, nm:553, trans:"8-speed Steptronic",                               drive:"xDrive all-wheel drive" },

  /* X */
  { name:"X1 xDrive28i",             fam:"X",      body:"u", accent:"#2fd08c", eng:"2.0L turbo inline-4",                       hp:228, nm:258, trans:"8-speed Steptronic",                               drive:"xDrive all-wheel drive" },
  { name:"X3 xDrive30i",             fam:"X",      body:"u", accent:"#2fd08c", eng:"2.0L turbo inline-4",                       hp:255, nm:295, trans:"8-speed Steptronic",                               drive:"xDrive all-wheel drive" },
  { name:"X5 xDrive40i",             fam:"X",      body:"u", accent:"#2fd08c", eng:"3.0L turbo inline-6 mild hybrid",          hp:375, nm:383, trans:"8-speed Steptronic",                               drive:"xDrive all-wheel drive" },
  { name:"X7 M60i",                  fam:"X",      body:"u", accent:"#2fd08c", eng:"4.4L twin-turbo V8 mild hybrid",           hp:523, nm:553, trans:"8-speed Steptronic",                               drive:"xDrive all-wheel drive" },

  /* Z */
  { name:"Z4 M40i",                  fam:"Z",      body:"c", accent:"#f5b400", eng:"3.0L turbo inline-6",                       hp:382, nm:369, trans:"8-speed Steptronic",                               drive:"Rear-wheel drive" },

  /* i (electric / advanced) */
  { name:"i4 eDrive40",              fam:"i",      body:"s", accent:"#00d0c8", eng:"Electric motor, single drive unit",        hp:335, nm:295, trans:"Single-speed reduction gear",                      drive:"Rear-wheel drive" },
  { name:"i4 M50 xDrive",            fam:"i",      body:"s", accent:"#00d0c8", eng:"Dual electric motors",                     hp:536, nm:586, trans:"Single-speed reduction gear",                      drive:"xDrive all-wheel drive" },
  { name:"i5 eDrive40",              fam:"i",      body:"s", accent:"#00d0c8", eng:"Electric motor, single drive unit",        hp:335, nm:295, trans:"Single-speed reduction gear",                      drive:"Rear-wheel drive" },
  { name:"i7 xDrive60",              fam:"i",      body:"s", accent:"#00d0c8", eng:"Dual electric motors",                     hp:536, nm:549, trans:"Single-speed reduction gear",                      drive:"xDrive all-wheel drive" },
  { name:"iX xDrive50",              fam:"i",      body:"u", accent:"#00d0c8", eng:"Dual electric motors",                     hp:516, nm:564, trans:"Single-speed reduction gear",                      drive:"xDrive all-wheel drive" },
  { name:"iX1 xDrive30",             fam:"i",      body:"u", accent:"#00d0c8", eng:"Electric motor, dual drive unit",          hp:309, nm:295, trans:"Single-speed reduction gear",                      drive:"xDrive all-wheel drive" }
];
