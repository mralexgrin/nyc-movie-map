// Builds js/films.js from the original film list, the sourced facts and the corrections found while checking them.
// node tools/films.mjs   (inputs: sketch/films.js, docs/films-more.json, docs/facts.json)
// New films go in docs/films-more.json and docs/facts.json. sketch/ is an archive: leave it as it is.
import fs from 'fs';
const F=Function(fs.readFileSync('sketch/films.js','utf8')+';return FILMS')(),facts=JSON.parse(fs.readFileSync('docs/facts.json','utf8')),more=JSON.parse(fs.readFileSync('docs/films-more.json','utf8')),isNew=f=>more.includes(f);
const fix={
 'seven-year-itch':{a:'586 Lexington Ave at 52nd St, Manhattan',ll:[-73.97155,40.75744],q:'Oh, do you feel the breeze from the subway? Isn’t it delicious?'},
 'midnight-cowboy':{a:'Sixth Ave at 58th St, Manhattan'},
 'french-connection':{q:'I’m gonna nail you for picking your feet in Poughkeepsie.',a:'New Utrecht Ave at 62nd St, Brooklyn',line:'The chase ends at the station’s 60th Street exit.'},
 'the-godfather':{line:'Only the outside is here. The rooms were filmed elsewhere.'},
 'taxi-driver':{p:'East 13th Street',a:'226 E. 13th St, Manhattan',ll:[-73.98673,40.73197],line:'The mirror speech was filmed in a condemned building on the Upper West Side.'},
 'saturday-night-fever':{p:'The former Lenny’s Pizza',q:'Would ya just watch the hair?'},
 'the-warriors':{q:'Warriors, come out to play-i-ay!',alt:{p:'Fort Tilden',a:'Fort Tilden beach, Queens',ll:[-73.8893,40.5594],k:'Reportedly the last beach scene'}},
 'moonstruck':{line:'She says the line in Ronny’s apartment, not at this house.'},
 'wall-street':{a:'18 Broad St, Manhattan',alt:{p:'The Roosevelt Hotel',a:'45 E. 45th St, Manhattan',ll:[-73.97735,40.75465],k:'Where “greed is good” was filmed'},line:'The speech itself was filmed uptown, in the Roosevelt Hotel ballroom.'},
 'big':{p:'The former FAO Schwarz',line:'He makes the wish at a carnival machine, before he ever sees the piano.'},
 'working-girl':{line:'She says it in a bar, not on the boat.'},
 'do-the-right-thing':{a:'170 Stuyvesant Ave at Lexington Ave, Brooklyn'},
 'home-alone-2':{line:'The lobby is the Plaza. The family’s suite was filmed in Chicago.'},
 'men-in-black':{ll:[-73.84442,40.74403],k:'Set here',line:'At least part of the ending was filmed on a studio set in California.'},
 'royal-tenenbaums':{a:'339 Convent Ave, Manhattan',ll:[-73.94656,40.82379]},
 'in-the-heights':{a:'196 Audubon Ave at 175th St, Manhattan',line:'The street is real. The inside of the shop was built in Brooklyn.'},
};
const words={
 'a-bronx-tale':{story:'By Chazz Palminteri’s account, De Niro cast the real Eddie Mush, the neighborhood jinx, as himself. Palminteri joked that it rained on his very first day.',2:'At the track, the jinx Eddie Mush bets on the same horse as our heroes, Kryptonite, and dooms them all.'},
 'midnight-cowboy':{0:'Did the cab really surprise them? Dustin Hoffman said it jumped the light. Director John Schlesinger said its arrival was planned.'},
 'the-godfather':{story:'People disagree about which garden held the wedding. Location guides say next door, at number 120. Local accounts say behind the main house.'},
};
const boro=f=>/Staten|Harbor/.test(f.a)?'Staten Island':/Brooklyn/.test(f.a)?'Brooklyn':/Queens|Elmhurst/.test(f.a)?'Queens':/Bronx/.test(f.a)?'The Bronx':'Manhattan';
const nice=s=>s.replace(/(\w)'(\w|\b)/g,'$1’$2').replace(/(\w)'/g,'$1’');
// sentence case, keeping names
const NAMES=/^(Golden|Arcs|Soul|Glo|Radio|Raheem’s|Love|Hate|Chez|Bippy|Ecto-1|TV|Talkboy|Wonder|Wheel|Atlas|Variety|Checker|Danish|Pontiac|Flyer)$/,title=s=>nice(s).split(" ").map((w,i)=>!i||NAMES.test(w)||/’s$/.test(w)?w:w.toLowerCase()).join(" ").replace("Two-Tone","Two-tone").replace("Love Hate","LOVE and HATE");
const g=f=>f&&{text:nice(f.text),src:f.src};
const out=[...F,...more].sort((a,b)=>a.y-b.y).map(f=>{const x=facts[f.id];if(!x||x.details.length!=3)throw Error('no facts: '+f.id);const o={...f,...fix[f.id]},w=words[f.id]||{};delete o.n;o.b=boro(o);
 o.why=g(x.why);o.story={...g(x.story),...(w.story?{text:w.story}:{})};o.now=g(x.now);o.details=x.details.map((d,i)=>({title:isNew(f)?nice(d.title):title(d.title),text:w[i]||nice(d.text),src:d.src}));return o});
fs.writeFileSync('js/films.js','// Made by tools/films.mjs. Edit the inputs, not this file.\nexport const FILMS='+JSON.stringify(out,null,1)+';\n');
console.log(out.length,'films');for(const f of out)console.log(f.b,'|',f.id,'|',f.details.map(d=>d.title).join(' / '));
