// The film sets, fetched when someone walks onto one. A new file is one line here: its address, and the films in it.
const FILES={
 './pilot.js':['joker','ghostbusters','when-harry-met-sally'],
 './classics.js':['king-kong','seven-year-itch','breakfast-at-tiffanys','midnight-cowboy','french-connection','the-godfather'],
 './seventies.js':['taxi-driver','saturday-night-fever','the-warriors'],
 './eighties.js':['moonstruck','wall-street','big','coming-to-america','working-girl'],
 './nineties.js':['do-the-right-thing','home-alone-2','a-bronx-tale','men-in-black','youve-got-mail'],
 './recent.js':['royal-tenenbaums','in-the-heights'],
 './more.js':['rear-window','spider-man','uncut-gems','west-side-story'],
};
// sets already fetched. Ask need(id) first: it hands back the set, and fails when there is no connection and no kept copy
export const SETS={};
export const IDS=Object.values(FILES).flat();
export async function need(id){if(!SETS[id])Object.assign(SETS,(await import(Object.keys(FILES).find(f=>FILES[f].includes(id)))).default);return SETS[id]}
export const all=()=>Promise.all(IDS.map(need)).then(()=>SETS);
