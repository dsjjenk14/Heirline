'use strict';
const HEADLESS=typeof document==='undefined';
const sleep=ms=>HEADLESS?null:new Promise(r=>setTimeout(r,ms*(typeof window!=='undefined'&&window.HL_SPEED||1)));
const rnd=n=>Math.floor(Math.random()*n),pickR=a=>a[rnd(a.length)];
const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};
const rm=(a,x)=>{const i=a.indexOf(x);if(i>=0)a.splice(i,1);return i>=0};
let G=null;
let UI={tiles:async o=>o.tiles[0],log(){},render(){},flash(){},ask:async()=>true,pick:async(t,o)=>o[0].v,cards:async(t,c)=>c[0],number:async()=>0,info:async()=>{},name:async(t,l)=>l[0].id,respond:async(c,o)=>o[0],council:async()=>null,turn:async()=>{}};
const BL={Nyra:'#9669eb',Obsidian:'#d67c42',Velo:'#28cdbe',Concord:'#d62c46',Any:'#e2b85c',Shared:'#e2b85c'};
const C={};
function def(bl,type,s){s.trim().split('\n').forEach(r=>{const[id,name,cost,pres,leg,sig]=r.trim().split(';');C[id]={id,name,bl,type,cost:+cost||0,pres:+pres||0,leg:+leg||0,sig:+sig||0}})}
def('Nyra','Heir',`ixa-archive-mind;Ixa, the Archive Mind;0;3;1;0
dela-voss-whisper-broker;Dela Voss, the Whisper Broker;0;2;2;0
kaiden-rue-the-listener;Kaiden Rue, the Listener;0;3;1;0
the-marr-sisters;The Marr Sisters;0;4;2;1
soren-vale-the-cartographer;Soren Vale, the Cartographer;0;3;1;0
marisol-hart-the-architect;Marisol Hart, the Architect;0;4;2;0
odessa-vane-the-whisper;Odessa Vane, the Whisper;0;5;2;1
beatrice-sloane-the-collector;Beatrice Sloane, the Collector;0;2;2;0
tamsin-reed-the-analyst;Tamsin Reed, the Analyst;0;3;1;0
desmond-price-silent-partner;Desmond Price, the Silent Partner;0;4;2;0
kendra-cole-rooftop-eye;Kendra Cole, the Rooftop Eye;0;3;1;0
micah-stone-pattern-reader;Micah Stone, the Pattern Reader;0;3;1;0`);
def('Nyra','Move',`open-book;Open Book;2;0;2;0
pull-the-thread;Pull the Thread;3;0;2;1
old-favors;Old Favors;1;0;1;0
long-game;Long Game;1;0;1;0
web-of-names;Web of Names;2;0;1;0
dossier;Dossier;1;0;1;0
blacklist;Blacklist;3;0;2;0`);
def('Nyra','Glitch',`false-echo;False Echo;2;0;2;0
mirror-route;Mirror Route;2;0;2;0
overload;Overload;2;0;2;0
wiretap;Wiretap;2;0;2;0`);
def('Nyra','Cover-Up',`redacted;Redacted;1;0;1;0
double-back;Double Back;2;0;1;0`);
def('Obsidian','Heir',`obanor-iron-crown;Obanor, the Iron Crown;0;5;2;0
ondine-graves-the-matriarch;Ondine Graves, the Matriarch;0;5;3;1
brick-tower-warden;Brick, the Tower Warden;0;5;1;0
junie-kade-spark-smith;Junie Kade, the Spark Smith;0;2;1;0
cyrus-bell-steelwright;Cyrus Bell, the Steelwright;0;5;1;0
garrison-pike-the-old-guard;Garrison Pike, the Old Guard;0;5;2;0
reva-stone-shield-captain;Reva Stone, the Shield Captain;0;4;1;0
thaddeus-gray-the-foreman;Thaddeus Gray, the Foreman;0;4;1;0
calvin-rhodes-the-landlord;Calvin Rhodes, the Landlord;0;4;1;0
amos-tate-the-welder;Amos Tate, the Welder;0;5;1;0
naomi-pierce-the-inheritor;Naomi Pierce, the Inheritor;0;4;1;0
isaiah-cole-heir-apparent;Isaiah Cole, the Heir Apparent;0;3;1;0`);
def('Obsidian','Move',`ironveil-plating;Ironveil Plating;3;0;2;0
stronghold;Stronghold;2;0;1;0
hold-the-line;Hold the Line;2;0;1;0
burning-bridge;Burning Bridge;1;0;2;1`);
def('Obsidian','Glitch',`molten-floor;Molten Floor;2;0;2;1`);
def('Obsidian','Cover-Up',`iron-curtain;Iron Curtain;2;0;1;0
gilded-wall;Gilded Wall;2;0;1;0`);
def('Velo','Heir',`seyo-ghost-runner;Seyo, the Ghost Runner;0;4;1;0
pace-the-blur;Pace, the Blur;0;3;1;0
jace-monroe-wallrunner;Jace Monroe, the Wallrunner;0;4;1;0
rook-ellis-night-courier;Rook Ellis, the Night Courier;0;3;1;0
zara-quill-signal-thief;Zara Quill, the Signal Thief;0;3;2;0
lyric-shaw-skyline-racer;Lyric Shaw, the Skyline Racer;0;3;1;0
dex-calloway-the-fixer;Dex Calloway, the Fixer;0;3;1;0
nova-banks-code-runner;Nova Banks, the Code Runner;0;2;1;0
sable-knight-the-navigator;Sable Knight, the Navigator;0;3;1;0
imara-fox-the-runners-voice;Imara Fox, the Runner's Voice;0;4;2;0
silas-moon-the-lookout;Silas Moon, the Lookout;0;3;1;0
tia-brooks-the-dispatcher;Tia Brooks, the Dispatcher;0;2;1;0
quinn-archer-the-shade;Quinn Archer, the Shade;0;3;1;0`);
def('Velo','Move',`back-alley-route;Back Alley Route;1;0;1;-1
phase-shift;Phase Shift;1;0;1;-1
ghost-protocol;Ghost Protocol;2;0;1;0
back-door;Back Door;2;0;2;1
reroute;Reroute;2;0;1;-1
breach;Breach;2;0;1;1
slipstream;Slipstream;2;0;1;0`);
def('Velo','Glitch',`dead-drop;Dead Drop;1;0;2;1
snap-trap;Snap Trap;1;0;2;1
sleight-of-hand;Sleight of Hand;1;0;2;1
ghost-trail;Ghost Trail;1;0;2;1
decoys;Decoys;1;0;2;1
hologram-hall;Hologram Hall;1;0;2;1
scrambler;Scrambler;2;0;2;1`);
def('Velo','Cover-Up',`go-dark;Go Dark;2;0;1;-2`);
def('Concord','Heir',`amare-unbroken-vote;Amaré, the Unbroken Vote;0;3;1;0
mother-celestine;Mother Celestine, the Founder;0;3;2;0
royce-hale-the-dealmaker;Royce Hale, the Dealmaker;0;3;1;0
ama-lowe-floor-leader;Ama Lowe, the Floor Leader;0;4;1;0
laurent-hayes-the-broker;Laurent Hayes, the Broker;0;4;2;0
josette-wren-the-whip;Josette Wren, the Whip;0;3;1;0
augustin-crane-the-strategist;Augustin Crane, the Strategist;0;4;2;0
ophelia-grant-the-chair;Ophelia Grant, the Chair;0;5;2;0
theo-marsh-the-treasurer;Theo Marsh, the Treasurer;0;3;1;0
vivienne-sterling-the-closer;Vivienne Sterling, the Closer;0;3;2;0
celeste-moreau-the-envoy;Celeste Moreau, the Envoy;0;3;1;0
regina-wells-the-judge;Regina Wells, the Judge;0;4;2;0
delphine-ross-the-patron;Delphine Ross, the Patron;0;3;1;0`);
def('Concord','Move',`unanimous;Unanimous;3;0;3;1
resonance;Resonance;2;0;1;0
back-room-deal;Back Room Deal;1;0;1;0
the-offer;The Offer;1;0;1;0
truce;Truce;0;0;2;0
hush-money;Hush Money;3;0;2;1`);
def('Concord','Glitch',`side-deal;Side Deal;2;0;2;1`);
def('Concord','Cover-Up',`closed-session;Closed Session;2;0;1;0
the-sit-down;The Sit-Down;2;0;1;0`);
def('Any','Heir',`vesper-laine-heart-of-halcyon;Vesper Laine, the Heart of Elarion;3;7;3;2
lena-cross-the-free-agent;Lena Cross, the Free Agent;2;4;1;0
sloane-avery-the-defector;Sloane Avery, the Defector;2;3;1;0`);
def('Any','Move',`payoff;Payoff;0;0;1;0
alliance;Alliance;1;0;1;0
target-lock;Target Lock;2;0;1;1
open-the-vault;Open the Vault;0;0;1;2
data-bleed;Data Bleed;3;0;2;1
erasure-protocol;Erasure Protocol;4;0;3;3`);
def('Any','Cover-Up',`sealed-file;Sealed File;1;0;1;0
override;Override;1;0;1;0`);
def('Shared','Event',`the-hollow;The Hollow
celebration;Celebration
drone-sweep;Drone Sweep
the-address;The Address
public-broadcast;Public Broadcast
lockdown;Lockdown
detained;Detained
last-train;Last Train
skip-town;Skip Town
the-summit;The Summit
clear-skies;Clear Skies`);
def('Shared','Trial',`sealed-bid;Sealed Bid
the-ante;The Ante
closed-vote;Closed Vote
judgment;Judgment
the-tribunal;The Tribunal
the-oath;The Oath
the-pot;The Pot`);
def('Concord','Heir',`clarence-tolliver-the-gatekeeper;Clarence Tolliver, the Gatekeeper;0;4;0;0
bernadette-hughes-the-organizer;Bernadette Hughes, the Organizer;0;3;1;0`);
def('Concord','Glitch',`recall-vote;Recall Vote;2;0;2;1`);
def('Velo','Heir',`kendrick-lane-rail-rider;Kendrick Lane, the Rail Rider;0;3;1;0
nia-holloway-drone-tapper;Nia Holloway, the Drone Tapper;0;3;0;0`);
def('Velo','Glitch',`tail-light;Tail Light;1;0;1;1`);
def('Velo','Cover-Up',`static;Static;2;0;1;0
body-double;Body Double;2;0;1;0`);
def('Obsidian','Heir',`earl-mabry-the-ironworker;Earl Mabry, the Ironworker;0;4;1;0`);
def('Obsidian','Move',`cornerstone;Cornerstone;2;0;2;1`);
def('Obsidian','Glitch',`load-bearing;Load-Bearing;2;0;2;0
cave-in;Cave-In;3;0;2;1`);
def('Obsidian','Cover-Up',`reinforced;Reinforced;2;0;1;0`);
def('Obsidian','Heir',`ruben-tate-the-night-pour;Ruben Tate, the Night Pour;0;4;1;1`);
def('Obsidian','Move',`iron-wager;Iron Wager;1;0;1;1
forge-ahead;Forge Ahead;2;0;1;1`);
def('Obsidian','Cover-Up',`slag-wall;Slag Wall;1;0;1;0`);
def('Obsidian','Glitch',`heat-check;Heat Check;0;0;1;1`);
def('Nyra','Move',`read-the-room;Read the Room;1;0;1;1
ledger-of-wagers;Ledger of Wagers;2;0;1;0`);
def('Nyra','Glitch',`misfiled;Misfiled;1;0;1;1`);
def('Nyra','Cover-Up',`sealed-testimony;Sealed Testimony;1;0;1;0`);
def('Concord','Move',`escrow;Escrow;1;0;1;1`);
def('Nyra','Heir',`abraham-fields-the-last-keeper;Abraham Fields, the Last Keeper;0;2;2;1
julien-vane-the-card-reader;Julien Vane, the Card Reader;0;3;1;1`);
def('Nyra','Glitch',`the-tell;The Tell;1;0;1;1`);
def('Nyra','Move',`nightshade-draught;Nightshade Draught;2;0;1;1
running-out-the-clock;Running Out the Clock;1;0;1;1
the-lineup;The Lineup;1;0;1;1`);
def('Concord','Heir',`leonard-pratt-the-registry-clerk;Leonard Pratt, the Registry Clerk;0;2;1;0`);
def('Concord','Move',`side-bet;Side Bet;0;0;0;1
motion-to-recess;Motion to Recess;1;0;1;0`);
def('Concord','Cover-Up',`injunction;Injunction;1;0;1;0`);
def('Concord','Glitch',`arbitration;Arbitration;1;0;1;0`);
def('Velo','Glitch',`rope-burn;Rope Burn;1;0;1;1
snapback;Snapback;1;0;1;0`);
def('Velo','Cover-Up',`slip-the-line;Slip the Line;1;0;1;0`);
def('Velo','Heir',`sela-mercer-the-rope-splicer;Sela Mercer, the Rope Splicer;0;3;1;0`);
def('Velo','Move',`double-line;Double Line;1;0;1;1`);
def('Obsidian','Glitch',`overpour;Overpour;0;0;1;0`);
def('Any','Heir',`hollis-grant-the-baker;Hollis Grant, the Baker;0;2;1;0`);
def('Any','Move',`honey-candy;Honey Candy;1;0;1;0
the-cedar;The Cedar;3;0;2;-1
the-man-with-the-keys;The Man With the Keys;2;0;1;1`);
def('Velo','Move',`the-peach;The Peach;1;0;2;0
rooftop-glass;Rooftop Glass;1;0;1;0`);
def('Velo','Glitch',`lantern-signal;Lantern Signal;1;0;1;0`);
def('Any','Cover-Up',`blue-lunch-tin;The Blue Lunch Tin;1;0;1;0
odiles-locket;Odile's Locket;1;0;1;0
the-gray-slip;The Gray Slip;1;0;2;0`);
def('Concord','Glitch',`lemon-cake;Lemon Cake;2;0;1;1`);
def('Nyra','Glitch',`the-margin;The Margin;1;0;1;0
the-red-notebook;The Red Notebook;1;0;1;0
phase-two;Phase Two;2;0;1;1`);
def('Nyra','Cover-Up',`the-founding-record;The Founding Record;2;0;1;0
mabels-tin;Mabel's Tin;1;0;1;0
the-keepers-lamp;The Keeper's Lamp;1;0;1;0
sixty-years-of-ink;Sixty Years of Ink;2;0;1;0`);
def('Velo','Glitch',`the-widow;The Widow;1;0;1;0
two-full-turns;Two Full Turns;1;0;1;0
mustache-on-the-poster;Mustache on the Poster;1;0;1;0`);
def('Velo','Cover-Up',`fish-soup-on-the-stove;Fish Soup on the Stove;1;0;1;0
the-line-knife;The Line Knife;1;0;1;0
dark-screen;Dark Screen;2;0;1;0
coming-home;Coming Home;1;0;1;0`);
def('Obsidian','Glitch',`the-sleeping-dragon;The Sleeping Dragon;2;0;1;0
cinder-row;Cinder Row;1;0;1;0
the-night-pour;The Night Pour;2;0;1;0`);
def('Obsidian','Cover-Up',`bandaged-hands;Bandaged Hands;2;0;1;0
two-hundred-and-forty-steps;Two Hundred and Forty Steps;1;0;1;0`);
def('Concord','Cover-Up',`the-crimson-cap;The Crimson Cap;1;0;1;0`);
def('Concord','Glitch',`white-roses;White Roses;1;0;1;0
three-steps-up;Three Steps Up;1;0;1;0
champagne-on-the-marble;Champagne on the Marble;1;0;1;0`);
def('Concord','Cover-Up',`the-blue-coat;The Blue Coat;2;0;1;0
linen-storage;Linen Storage;2;0;1;0`);
def('Any','Cover-Up',`the-note-in-her-hand;The Note in Her Hand;1;0;1;0
the-tether;The Tether;1;0;1;0
the-old-key;The Old Key;2;0;1;0`);
def('Any','Glitch',`hortense;Hortense;1;0;1;0`);
def('Any','Glitch',`dessas-blanket;Dessa's Blanket;2;0;2;1`);
def('Shared','Event',`the-white-room;The White Room
the-seven-wheels;The Seven Wheels
the-old-road-gate;The Old Road Gate
the-registry-lab;The Registry Lab
the-broken-crown;The Broken Crown`);
def('Concord','Move',`the-fitting;The Fitting;2;0;2;1`);
def('Nyra','Cover-Up',`the-spilled-vial;The Spilled Vial;1;0;1;0`);
def('Nyra','Heir',`simone-darrow-the-mirror;Simone Darrow, the Mirror;0;3;1;0`);
def('Nyra','Move',`cold-read;Cold Read;1;0;1;0
the-leak;The Leak;2;0;2;1`);
def('Nyra','Cover-Up',`need-to-know;Need to Know;2;0;1;0`);
def('Concord','Cover-Up',`point-of-order;Point of Order;1;0;1;0`);
def('Concord','Glitch',`fine-print;Fine Print;2;0;2;0`);
def('Any','Cover-Up',`clean-record;Clean Record;2;0;1;0`);
def('Nyra','Heir',`langston-moore-the-mapmaker;Langston Moore, the Mapmaker;0;3;1;0
darius-vance-the-route-maker;Darius Vance, the Route Maker;0;3;1;0
sienna-park-the-insider;Sienna Park, the Insider;0;3;1;0
jade-vane-the-grandmaster;Jade Vane, the Grandmaster;0;3;0;0
noelle-grier-the-archivist;Noelle Grier, the Archivist;0;3;1;0`);
def('Velo','Heir',`rio-daniels-the-getaway-driver;Rio Daniels, the Getaway Driver;0;3;1;0
bree-coleman-the-courier;Bree Coleman, the Courier;0;2;1;0
cal-whitaker-the-climber;Cal Whitaker, the Climber;0;3;1;0
tasha-toles-the-drone-dodger;Tasha Toles, the Drone Dodger;0;3;1;0`);
def('Velo','Move',`back-channel;Back Channel;2;0;2;0`);
def('Velo','Cover-Up',`afterimage;Afterimage;2;0;1;0`);
def('Obsidian','Cover-Up',`push-back;Push Back;2;0;1;0
bolted-door;Bolted Door;2;0;1;0`);
def('Obsidian','Move',`steel-frame;Steel Frame;1;0;1;0
close-ranks;Close Ranks;2;0;2;0
heavy-lifting;Heavy Lifting;3;0;3;1`);
def('Obsidian','Heir',`vernon-toles-the-rigger;Vernon Toles, the Rigger;0;5;1;0`);
def('Nyra','Move',`second-look;Second Look;1;0;1;0
paper-trail;Paper Trail;2;0;2;1`);
def('Nyra','Heir',`ezra-knox-the-ghostwriter;Ezra Knox, the Ghostwriter;0;3;1;0
celia-dupree-the-banker;Celia Dupree, the Banker;0;3;1;0
lionel-tolliver-the-watcher;Lionel Tolliver, the Watcher;0;3;1;0`);
def('Velo','Heir',`jasmine-reyes-the-slip;Jasmine Reyes, the Slip;0;3;1;0
andre-vaughn-the-smuggler;Andre Vaughn, the Smuggler;0;3;1;0
gloria-ames-the-city-planner;Gloria Ames, the City Planner;0;3;1;0
keisha-rowe-the-router;Keisha Rowe, the Router;0;3;1;0
ruby-fields-the-pathfinder;Ruby Fields, the Pathfinder;0;2;1;0
terrence-odom-the-tail;Terrence Odom, the Tail;0;3;1;0`);
def('Velo','Move',`hot-swap;Hot Swap;1;0;1;0
under-the-bridge;Under the Bridge;1;0;1;0
footprints;Footprints;1;0;1;0
lift;Lift;1;0;1;1`);
def('Velo','Glitch',`grid-lock;Grid Lock;2;0;2;1`);
def('Concord','Heir',`loretta-haynes-the-speaker;Loretta Haynes, the Speaker;0;4;1;0`);
def('Concord','Move',`quorum;Quorum;2;0;2;0
quid-pro-quo;Quid Pro Quo;2;0;1;0`);
def('Concord','Glitch',`planted-evidence;Planted Evidence;2;0;2;1`);
def('Nyra','Heir',`imani-cruz-the-socialite;Imani Cruz, the Socialite;0;3;1;0`);
def('Velo','Move',`full-sprint;Full Sprint;1;0;1;0`);
def('Obsidian','Heir',`opal-grimes-the-wallkeeper;Opal Grimes, the Wallkeeper;0;4;1;0`);
def('Velo','Heir',`sade-okoro-the-static-ghost;Sade Okoro, the Static Ghost;0;3;1;0
kai-mercer-the-relay-runner;Kai Mercer, the Relay Runner;0;3;1;0`);
def('Velo','Move',`wiped-clean;Wiped Clean;1;0;1;0`);
def('Nyra','Heir',`roman-ashe-the-debt-collector;Roman Ashe, the Debt Collector;0;4;1;0`);
def('Nyra','Move',`paid-in-full;Paid in Full;1;0;1;0
through-the-scanner;Through the Scanner;1;0;1;0`);
def('Concord','Move',`kickback;Kickback;1;0;1;0
motion-carried;Motion Carried;2;0;1;0
landslide;Landslide;3;0;1;1`);
def('Concord','Cover-Up',`filibuster;Filibuster;2;0;1;0`);
def('Concord','Heir',`augusta-bloom-the-lobbyist;Augusta Bloom, the Lobbyist;0;3;1;0`);
def('Obsidian','Heir',`dina-kettle-the-forewoman;Dina Kettle, the Forewoman;0;4;1;0`);
def('Obsidian','Move',`into-the-furnace;Into the Furnace;1;0;1;0
strike-pay;Strike Pay;1;0;1;0`);
def('Any','Heir',`esme-navarro-the-broker;Esme Navarro, the Broker;0;3;1;0
adaeze-obi-the-treasurer;Adaeze Obi, the Treasurer;0;4;1;0
harjit-singh-the-patron;Harjit Singh, the Patron;0;4;1;0`);
def('Any','Cover-Up',`rain-check;Rain Check;2;0;1;0`);
def('Shared','Event',`block-party;Block Party
skyline-sweep;Skyline Sweep`);
def('Any','Heir',`blythe-harrington-the-clerk;Blythe Harrington, the Clerk;0;1;0;0`); def('Any','Heir',`arielle-sinclair-the-maid-of-honor;Arielle Sinclair, the Maid of Honor;0;2;0;0`); const ARI='arielle-sinclair-the-maid-of-honor';
def('Any','Heir',`walter-harrington-the-retired-clerk;Walter Harrington, the Retired Clerk;0;1;0;0
tinsley-harrington-the-influencer;Tinsley Harrington, the Influencer;0;1;0;0
muffy-harrington-the-hoa-president;Muffy Harrington, the HOA President;0;1;0;0
chip-harrington-the-nepo-baby;Chip Harrington, the Nepo Baby;0;1;0;0
darnell-fisk-the-kingpin;Memphis Blake, the Kingpin;0;4;1;0
zuri-adebayo-the-first-heir;Zuri Whitmore, the First Heir;0;5;1;0`);
def('Order','Heir',`lucien-black-the-informant;Lucien Black, the Informant;0;3;1;0
mara-kessler-the-collaborator;Mara Reign, the Collaborator;0;5;1;0`);
def('Shared','Event',`citywide-audit;Citywide Audit
coronation;Coronation`);
def('Nyra','Move',`clean-getaway;Clean Getaway;1;0;1;0
burn-notice;Burn Notice;2;0;1;0`);
def('Nyra','Heir',`seraphine-dubois-the-keeper-of-secrets;Seraphine Dubois, the Keeper of Secrets;0;5;1;0`);
def('Concord','Heir',`odette-marchand-the-power-broker;Odette Marchand, the Power Broker;0;5;1;0
kiara-okoli-the-council-page;Kiara Okoli, the Council Page;0;2;1;0
percival-dunn-the-whip;Percival Dunn, the Whip;0;4;1;0`);
def('Concord','Move',`coalition;Coalition;2;0;1;0
recount;Recount;3;0;1;0`);
def('Concord','Cover-Up',`diplomatic-immunity;Diplomatic Immunity;3;0;1;0`);
def('Concord','Glitch',`impeachment;Impeachment;2;0;2;1`);
def('Concord','Heir',`ernestine-greer-the-senior-senator;Ernestine Greer, the Senior Senator;0;4;1;0
zion-pettaway-the-youth-delegate;Zion Pettaway, the Youth Delegate;0;2;1;0
valencia-sutton-the-campaign-manager;Valencia Sutton, the Campaign Manager;0;3;1;0
harold-dorsey-the-elder-statesman;Harold Dorsey, the Elder Statesman;0;5;1;0
reverend-solomon-freeman-the-pastor;Reverend Solomon Freeman, the Pastor;0;4;1;0
lorraine-merriweather-the-chief-of-staff;Lorraine Celestine, the Chief of Staff;0;3;1;0`);
def('Concord','Move',`earmark;Earmark;1;0;1;0
vote-of-no-confidence;Vote of No Confidence;2;0;1;0
emergency-session;Emergency Session;3;0;1;0`);
def('Obsidian','Cover-Up',`load-test;Load Test;2;0;1;0`);
def('Obsidian','Glitch',`live-wire;Live Wire;1;0;1;0
rebar-trap;Rebar Trap;2;0;1;0`);
def('Obsidian','Move',`hammer-down;Hammer Down;2;0;1;1
union-dues;Union Dues;2;0;1;0
overtime;Overtime;1;0;1;0
pour-the-foundation;Pour the Foundation;2;0;1;0`);
def('Obsidian','Heir',`josephine-carver-the-iron-mother;Josephine Carver, the Iron Mother;0;4;1;0`);
def('Concord','Glitch',`poison-pill;Poison Pill;2;0;1;1
red-tape;Red Tape;1;0;1;0`);
def('Concord','Cover-Up',`table-the-motion;Table the Motion;2;0;1;0`);
def('Nyra','Heir',`noor-delacroix-the-forger;Noor Delacroix, the Forger;0;3;1;0
aurelia-vane-the-expectant-heir;Aurelia Vane, the Expectant Heir;0;2;1;0
julian-ellery-the-blackmailer;Julian Ellery, the Blackmailer;0;4;1;0`);
def('Nyra','Cover-Up',`false-identity;False Identity;2;0;1;0`);
def('Nyra','Move',`ghostwritten;Ghostwritten;2;0;1;0
forged-papers;Forged Papers;1;0;1;0`);
def('Any','Heir',`amara-reign-the-princess;Mara Reign, the King's Sister;0;3;1;0`);
def('Order','Move',`marlowe-kane-the-inspector;Marlowe Kane, the Inspector;3;0;0;0
cassius-reign-king-of-halcyon;Cassius Reign, King of Elarion;0;0;0;0`);
def('Obsidian','Heir',`augustus-steele-the-unbreakable;Augustus Steele, the Unbreakable;0;6;2;0
marisela-ortiz-the-riveter;Marisela Ortiz, the Riveter;0;4;1;0
booker-nash-the-union-boss;Booker Nash, the Union Boss;0;5;1;0
rufus-overton-the-demolition-man;Rufus Overton, the Demolition Man;0;4;1;0
imogen-baptiste-the-apprentice;Imogen Baptiste, the Apprentice;0;2;1;0
cornelius-tolbert-the-bricklayer;Cornelius Tolbert, the Bricklayer;0;4;1;0
gideon-ransome-the-iron-fist;Gideon Ransome, the Iron Fist;0;5;1;0
patrice-gaines-the-safety-officer;Patrice Gaines, the Safety Officer;0;3;1;0
jalen-pryce-the-new-hire;Jalen Pryce, the New Hire;0;2;1;0
paloma-reyes-the-crane-operator;Paloma Reyes, the Crane Operator;0;3;1;0`);
def('Obsidian','Move',`foundation-day;Foundation Day;4;0;1;0
strike-line;Strike Line;3;0;1;0`);
def('Obsidian','Glitch',`collapse-clause;Collapse Clause;2;0;1;0`);
def('Obsidian','Cover-Up',`last-wall;Last Wall;3;0;1;0
hard-hat;Hard Hat;2;0;1;0`);
def('Nyra','Heir',`mother-abernathy-the-oracle;Mother Abernathy, the Oracle;0;2;1;0`);
def('Nyra','Move',`deep-cover;Deep Cover;1;0;1;0`);
def('Concord','Move',`executive-order;Executive Order;4;0;1;1`);
def('Nyra','Heir',`ines-valcourt-the-puppeteer;Ines Valcourt, the Puppeteer;0;3;1;0
constance-pryor-the-undersecretary;Constance Pryor, the Undersecretary;0;4;1;0`);
def('Nyra','Move',`pressure-point;Pressure Point;1;0;1;0
truth-serum;Truth Serum;2;0;1;0`);
def('Nyra','Glitch',`honey-trap;Honey Trap;2;0;1;0`);
def('Concord','Move',`embezzle;Embezzle;2;0;1;0`);
def('Concord','Cover-Up',`overruled;Overruled;2;0;1;0`);
def('Any','Heir',`nkem-yeboah-the-mercenary;Nkem Yeboah, the Mercenary;0;4;1;0
josiah-lyle-the-old-money;Josiah Lyle, the Old Money;0;3;1;0
ruth-ellison-the-governor;Ruth Ellison, the Governor;0;4;1;0
sasha-wynn-the-auctioneer;Sasha Wynn, the Auctioneer;0;3;1;0`);
def('Any','Move',`inheritance;Inheritance;2;0;1;0
hammer-price;Hammer Price;3;0;1;0`);
def('Order','Move',`margot-pembrooke-the-gossip;Margot Pembrooke, the Gossip;0;0;0;0
sold-out;Sold Out;2;0;0;1
blood-money;Blood Money;0;0;0;0
deal-with-the-order;Deal with the Order;1;0;0;0
scorched-earth;Scorched Earth;3;0;0;0
the-crown-files;The Crown Files;1;0;0;0`);
def('Order','Glitch',`snitch-line;Snitch Line;2;0;0;0
frame-job;Frame Job;3;0;0;0`);
def('Shared','Event',`rolling-blackout;Rolling Blackout
market-day;Market Day
order-parade;Order Parade
heat-wave;Heat Wave`);
def('Nyra','Heir',`nadira-vex-the-cipher-witch;Margaux Vane, the Cipher Witch;0;3;1;0`);
def('Velo','Heir',`rhys-okafor-the-phantom-runner;Elias Fox, the Phantom Runner;0;4;1;0`);
def('Obsidian','Heir',`saffi-mbeki-the-ghost-mechanic;Camille Graves, the Ghost Mechanic;0;2;1;0`);
def('Concord','Heir',`adwoa-langford-the-dynasty-keeper;Corinne Wells, the Dynasty Keeper;0;3;1;0`);
def('Obsidian','Heir',`pia-the-foundry-girl;Pia Mercer, the Foundry Girl;0;2;1;0
nathaniel-graves-the-quiet-engineer;Nathaniel Graves, the Quiet Engineer;0;2;1;0`);
def('Nyra','Heir',`corwin-vane-the-archivist;Corwin Vane, the Archivist;0;3;1;0`);
def('Velo','Heir',`teo-rowe-the-runner;Teo Rowe, the Runner;0;3;1;0`);
def('Concord','Heir',`bianca-celestine-the-socialite;Bianca Celestine, the Socialite;0;3;1;0`);
def('Any','Heir',`yvette-lacroix-the-seamstress;Yvette Lacroix, the Seamstress;0;2;1;0
henrietta-pruitt-the-housekeeper;Henrietta Pruitt, the Housekeeper;0;2;1;0
benny-alvarez-the-valet;Benny Alvarez, the Valet;0;2;0;0
tessa-wilde-the-bartender;Tessa Wilde, the Bartender;0;2;1;0
wendell-ames-the-bookmaker;Wendell Ames, the Bookmaker;0;3;0;0
skye-bellamy-the-undecided;Skye Bellamy, the Undecided;0;3;1;0`);
def('Concord','Heir',`odell-barnes-the-chauffeur;Odell Barnes, the Chauffeur;0;3;1;0
reese-hale-the-understudy;Reese Hale, the Understudy;0;2;1;0
maya-langley-the-medic;Maya Langley, the Medic;0;3;1;0
celine-hayes-the-eldest;Celine Hayes, the Eldest;0;5;2;0`);
def('Velo','Heir',`everett-fox-the-ex;Everett Fox, the Informant;0;4;1;0
delilah-fox-the-rival-heir;Delilah Fox, the Rival Heir;0;4;1;0`);
def('Obsidian','Heir',`malik-tate-the-foremans-son;Malik Tate, the Foreman's Son;0;4;1;0`);
def('Nyra','Heir',`octavia-price-the-rumor-mill;Octavia Price, the Rumor Mill;0;2;1;0
jasper-vane-the-charmer;Jasper Vane, the Charmer;0;3;1;0`);
def('Obsidian','Move',`the-first-pour;The First Pour;2;0;1;0`);
def('Velo','Move',`the-cut-line;The Cut Line;1;0;1;0`);
def('Shared','Event',`the-night-of-lanterns;The Night of Lanterns
the-swearing;The Swearing`);
def('Obsidian','Heir',`renata-mercer-the-eldest;Renata Mercer, the Eldest;0;5;2;0
joelle-graves-the-cousin;Joelle Graves, the Cousin;0;3;1;0`);
def('Nyra','Heir',`philippa-sloane-the-keeper-of-names;Philippa Sloane, the Keeper of Names;0;5;2;0`);
def('Obsidian','Move',`the-cooling;The Cooling;1;0;1;0`);
def('Nyra','Move',`the-last-page;The Last Page;1;0;1;0
the-first-secret;The First Secret;2;0;1;0`);
def('Concord','Move',`the-red-letter;The Red Letter;2;0;1;0
first-words;First Words;2;0;1;0`);
def('Any','Cover-Up',`twenty-one;Twenty-One;0;0;1;0`);
def('Any','Heir',`severin-reign-the-warden;Severin Reign, the Warden;0;6;2;0`);
def('Velo','Heir',`danielle-rowe-the-matriarch;Danielle Rowe, the Matriarch;0;5;2;0`);
def('Any','Heir',`mabel-kincaid-the-last-witness;Mabel Kincaid, the Last Witness;0;2;1;0`);
def('Any','Heir',`lenora-whitmore-the-lady-of-the-house;Lenora Whitmore, the Lady of the House;0;4;2;0`);def('Any','Heir',`eliana-sinclair-the-keeper-of-the-tree;Eliana Sinclair, the Keeper of the Tree;0;3;2;0
abel-mensah-the-road-walker;Abel Mensah, the Road Walker;0;3;1;0
nell-haywood-the-teacher;Nell Haywood, the Teacher;0;2;1;0`);def('Velo','Heir',`dante-ellis-the-cut-runner;Dante Ellis, the Cut Runner;0;4;1;0`);
def('Nyra','Move',`genesis-bloom;Genesis Bloom;2;0;1;1`);
def('Shared','Event',`skybridge;Skybridge
legacy-reactor;Legacy Reactor`);
const ORDERS=['margot-pembrooke-the-gossip','the-crown-files','sold-out','blood-money','deal-with-the-order','scorched-earth','snitch-line','frame-job'];
const INSP='marlowe-kane-the-inspector',KING='cassius-reign-king-of-halcyon';
const hasKing=p=>!!(typeof G!=='undefined'&&G&&p&&G.kingAt===p.i),hasInsp=p=>!!(typeof G!=='undefined'&&G&&p&&G.insp===p.i);
def('Shared','Event',`curfew;Curfew
market-crash;Market Crash
open-season;Open Season
census;Census`);
def('Velo','Heir',`evie-reign-the-cable-racer;Evie Reign, the Cable Racer;0;3;1;1
dess-wilde-rowe-the-found-girl;Dess Wilde-Rowe, the Found Girl;0;4;1;1
xavier-wilde-rowe-the-kite-flyer;Xavier Wilde-Rowe, the Kite Flyer;0;2;1;0
wren-mercer-watch-officer;Wren Mercer, the Watch Officer;0;4;1;0
abena-mensah-the-cable-tuner;Abena Mensah, the Cable Tuner;0;3;1;0`);
def('Any','Heir',`laila-and-zion-reign-the-twins;Laila and Zion Reign, the Twins;0;3;1;0
nasir-reign-the-youngest;Nasir Reign, the Youngest;0;1;2;0
zuri-reign-twenty-years-on;Zuri Reign, Twenty Years On;0;4;2;1
lark-pruitt-the-signer;Lark Pruitt, the Signer;0;3;1;0`);
def('Concord','Heir',`amari-blake-the-firstborn;Amari Blake, the Firstborn;0;4;1;0
journee-blake-the-youth-delegate;Journee Blake, the Youth Delegate;0;3;1;0
arielle-blake-first-speaker;Arielle Blake, the First Speaker;0;5;2;0`);
def('Obsidian','Heir',`eli-blake-the-tinkerer;Eli Blake, the Tinkerer;0;2;1;0
teodora-ruiz-the-bridge-engineer;Teodora Ruiz, the Bridge Engineer;0;4;1;0
kingston-graves-the-foundry-heir;Kingston Graves, the Foundry Heir;0;5;1;1`);
def('Nyra','Heir',`nova-reign-maras-daughter;Nova Reign, Mara's Daughter;0;3;1;0
paris-vane-keeper-of-the-archive;Paris Vane, the Keeper of the Archive;0;3;2;0`);
def('Order','Heir',`cairo-locke-the-new-boy;Cairo Locke, the New Boy;0;4;1;1
damon-locke-the-arbiters-hand;Damon Locke, the Arbiter's Hand;0;6;2;2
simone-locke-the-stitcher;Simone Locke, the Stitcher;0;3;1;0`);
def('Nyra','Move',`sols-notebook;Sol's Notebook;2;0;2;1`);
def('Any','Glitch',`red-door;Red Door;1;0;1;1`);
def('Shared','Event',`sols-last-spring;Sol's Last Spring;0;0;0;0
strike-them-out;Strike Them Out;0;0;0;0
the-challenge-returns;The Challenge Returns;0;0;0;0
still-here;Still Here;0;0;0;0`);
/* Part 2 cards (Still Here, The Card Room): defined but locked out of play until Part 2 */
const PART2=["evie-reign-the-cable-racer", "dess-wilde-rowe-the-found-girl", "xavier-wilde-rowe-the-kite-flyer", "wren-mercer-watch-officer", "abena-mensah-the-cable-tuner", "laila-and-zion-reign-the-twins", "nasir-reign-the-youngest", "zuri-reign-twenty-years-on", "lark-pruitt-the-signer", "amari-blake-the-firstborn", "journee-blake-the-youth-delegate", "arielle-blake-first-speaker", "eli-blake-the-tinkerer", "teodora-ruiz-the-bridge-engineer", "kingston-graves-the-foundry-heir", "nova-reign-maras-daughter", "paris-vane-keeper-of-the-archive", "cairo-locke-the-new-boy", "damon-locke-the-arbiters-hand", "simone-locke-the-stitcher", "sols-notebook", "red-door", "sols-last-spring","strike-them-out","the-challenge-returns","still-here",'lemon-cake','the-gray-slip','dessas-blanket'];const C2={};for(const id of PART2)if(C[id]){C2[id]=C[id];C2[id].part2=1;delete C[id]}
const EVENTS=Object.values(C).filter(c=>c.type==='Event').map(c=>c.id),TRIALS=Object.values(C).filter(c=>c.type==='Trial').map(c=>c.id);
const BONDS=[['ixa','soren','The Archive'],['the-marr','kendra','Eyes Everywhere'],['dela','desmond','Old Money'],['obanor','ondine','The Throne'],['junie','cyrus','The Forge'],['brick','reva','The Wall'],['naomi','isaiah','Next in Line'],['seyo','pace','Ghost Lane'],['zara','nova','Back Door Crew'],['rook','tia','Dispatch'],['imara','silas','Night Watch'],['amare','ama-','The Floor'],['mother','royce','Open Door'],['josette','augustin','The Tally'],['vivienne','celeste','Closing Time'],['ophelia','regina','The Bench'],['bernadette','clarence','The Turnout'],['kendrick','nia','Off the Map'],['langston','darius','The Blueprint'],['sienna','noelle','Open Secrets'],['jade','simone','Checkmate']];
const AGENDAS=[
{id:'kingmaker',name:'Kingmaker',pts:8,text:'Twice, a rival you made a deal with that round wins the Trial.',ok:p=>p.g.km>=2},
{id:'low',name:'Low Profile',pts:6,text:'End the game with 2 Signal or less.',ok:p=>p.signal<=2},
{id:'dyn',name:'Dynasty',pts:6,text:'End the game with 3 Heirs on your board.',ok:p=>p.board.length>=3},
{id:'chest',name:'War Chest',pts:6,text:'End the game with 10 or more Gold.',ok:p=>p.gold>=10},
{id:'clean',name:'Untouchable',pts:6,text:'Never get raided and never get Marked.',ok:p=>!p.g.raided&&!p.g.wasMarked},
{id:'crown',name:'Crowned',pts:6,text:'Ascend an Heir and still have them on your board at the end.',ok:p=>p.board.some(h=>h.asc)}];

function fixYou(t){const V='plays|gains|loses|draws|discards|takes|pays|scores|wins|challenges|answers|ascends|steals|moves|gets|keeps|reveals|exiles|returns|names|picks|chooses|spends|sends|calls|declares|blocks|cancels|copies|looks|swaps|gives|trades|passes|drops|lands|Challenges|Ascends|Infiltrates|infiltrates|flips|bets|folds|raises|matches|catches|reaches|finishes|pushes|watches|guesses|misses|uses|sets|puts|holds|leads|starts|ends|recruits|buys|sells|hides|marks|burns|claims|joins|leaves|falls|survives|defends|attacks|rescues|saves|wakes|opens|closes|lies|tells|asks|bids|loses|chains|triggers|fires|counters|stops|ignores|skips|owes|earns|tops|ties';
 return String(t).replace(new RegExp('\\bYou(:?) ('+V+')\\b','g'),(m,c,v)=>`You${c} ${/(ches|shes|sses|xes)$/.test(v)?v.slice(0,-2):v.slice(0,-1)}`).replace(/\bYou(:?) has\b/g,'You$1 have').replace(/\bYou(:?) is\b/g,'You$1 are').replace(/\bYou(:?) was\b/g,'You$1 were').replace(/\bYou(:?) does\b/g,'You$1 do').replace(/\bYou's\b/g,'Your').replace(/\bon You\b/g,'on you')}
window.fixYou=fixYou;
function L(t){t=fixYou(t);G.log.push(t);UI.log(t)}
const rivals=p=>G.players.filter(q=>q!==p);const alive=()=>G.players.filter(q=>!q.out);const foes=p=>rivals(p).filter(q=>!q.out);
const NO_DUO=['wiretap','alliance','unanimous','augustin-crane-the-strategist','laurent-hayes-the-broker','closed-vote','the-tribunal','judgment'];const duo=()=>G.players.length===2;const trialPool=()=>TRIALS.filter(t=>duo()?!NO_DUO.includes(t):G.players.length>2||t!=='judgment');
const is=(h,k)=>h.c.id.startsWith(k)||(h.inh||[]).some(i=>i.startsWith(k));
const has=(p,k)=>p.board.some(h=>is(h,k)&&!(h.scraped>=((typeof G!=='undefined'&&G)?G.round:0)));
const DL={'nathaniel-graves-the-quiet-engineer':['Obsidian','Nyra'],'lenora-whitmore-the-lady-of-the-house':['Concord','Velo'],'dante-ellis-the-cut-runner':['Velo','Obsidian']};for(const id in DL)if(C[id]){C[id].bl=DL[id][0];C[id].bl2=DL[id][1]}
const CROSS={};for(const id in CROSS)if(C[id])C[id].from=CROSS[id];
let DLOWN={};const assignDL=bls=>{DLOWN={};for(const c of Object.values(C))if(c.bl2){const o=[c.bl,c.bl2].filter(b=>bls.includes(b));if(o.length)DLOWN[c.id]=o[rnd(o.length)]}};const inBl=(c,bl)=>c.bl2?(DLOWN[c.id]===bl&&!DEALT.has(c.id)):c.bl===bl;
const isBl=(h,b)=>h.c.bl===b||h.c.bl2===b||is(h,'lena')||h.skye===b||h.sworn===b;
const bondOf=(p,h)=>BONDS.find(([a,b])=>(h.c.id.startsWith(a)&&p.board.some(x=>x.c.id.startsWith(b)))||(h.c.id.startsWith(b)&&p.board.some(x=>x.c.id.startsWith(a))));
let PERK={o:1,ol:2,v:2,n:2};function pres(p,h){if(/harrington/.test(h.c.id)&&!is(h,'walter'))return h.c.pres;let v=h.c.pres+h.mod+h.tmp+(PERK.o&&p.bl==='Obsidian'&&G.mode!=='starter'?1:0);if(is(h,'amara')&&hasKing(p))v+=3;if(p.board&&PARENT[h.c.id]&&p.board.some(x=>x.c.id===PARENT[h.c.id]))v+=1;if(p.r&&p.r.steel)v=Math.max(v,h.c.pres);
 if(!h.c.id.startsWith('vesper')&&p.board.some(x=>x!==h&&is(x,'vesper')))v++;
 if(h.c.pres<=3&&has(p,'garrison'))v++;
 if(!is(h,'marisela')&&has(p,'marisela'))v++;
 if(G.r&&G.r.heat&&!has(p,'nathaniel'))v--;
 if(is(h,'zuri')&&has(p,'nathaniel'))v++;
 if((is(h,'keisha')&&has(p,'teo'))||(is(h,'teo')&&has(p,'keisha')))v++;
 if(has(p,'adwoa')&&p.board&&p.board.some(y=>y!==h&&kinH(h,y)))v++;
 if(is(h,'isaiah'))v+=p.board.filter(x=>x!==h&&isBl(x,'Obsidian')).length;
 if(bondOf(p,h))v++;
 if(is(h,'simone')){const r=G.players.filter(q=>q!==p).flatMap(q=>q.board.map(x=>x.c.pres+x.mod+x.tmp));v=Math.max(v,(r.length?Math.max(...r):0)-1+h.mod+h.tmp)}
  if(is(h,'tessa')){const o=p.board.filter(x=>x!==h);if(o.length>=2&&o[0].c.bl!=='Any'&&o.every(x=>x.c.bl===o[0].c.bl))v+=2}
  if(is(h,'everett')&&typeof G!=='undefined'&&G&&p&&G.players.every(q=>q===p||q.gold<p.gold))v+=2;
  if(is(h,'reese')&&h.copy&&typeof G!=='undefined'&&G&&G.players.some(q=>q.board.includes(h.copy)))v=Math.max(v,h.copy.c.pres+h.mod+h.tmp);
  if((is(h,'pia')||is(h,'kai'))&&has(p,'renata'))v++;
  if(is(h,'severin')&&typeof G!=='undefined'&&G&&G.players.some(q=>has(q,'lenora')))v-=2;
  if((is(h,'keisha')||is(h,'teo'))&&has(p,'danielle'))v++;
 if(p.board&&!is(h,'nell')&&has(p,'nell')&&v<=2)v+=2;return Math.max(0,v)}
function checkBonds(p){BONDS.forEach(([a,b,n])=>{if(!p.g.bonds[n]&&p.board.some(x=>x.c.id.startsWith(a))&&p.board.some(x=>x.c.id.startsWith(b))){p.g.bonds[n]=1;gain(p,2,'Bond: '+n)}})}
function gain(p,n,why){if(!n)return;p.legacy=Math.max(0,p.legacy+n);L(`${p.name}: ${n>0?'+':''}${n} Legacy${why?' · '+why:''}`)}
const emit=(e,p,x)=>{if(G&&G.tq&&!G.noTrig&&p&&!p.out)G.tq.push({e,p,x})};
const gold=(p,n)=>{const b=p.gold;p.gold=Math.max(0,Math.min(20,p.gold+n));if(p.gold>b)emit('gold',p)};
function sig(p,n){const b=p.signal;if(n>0){if(p.r.noSigUp)return;p.signal=Math.min(has(p,'imara')?RAID-2:has(p,'eliana')?RAID-1:RAID,p.signal+n)}else p.signal=Math.max(0,p.signal+n);if(p.signal<b)emit('sigdown',p);if(p.signal>b){emit('sigup',p);const c=G&&G.cur;if(c&&c!==p&&has(c,'julian')&&(c.r.jul||0)<3){c.r.jul=(c.r.jul||0)+1;gain(c,1,'Julian Ellery')}}}
function draw(p,n=1){let d=0;for(let k=0;k<n;k++){if(p.deck.length){p.hand.push(p.deck.pop());d++}}if(d)emit('draw',p)}
const U=p=>(G&&G.remote&&G.remote(p))||UI;
const ask=async(p,text,card,ai=true)=>p.ai?(typeof ai==='function'?ai():ai):U(p).ask(text,card);
async function choose(p,title,opts,ai,cancel){if(!opts.length)return null;if(!cancel&&opts.length===1)return opts[0].v;if(p.ai)return(ai?ai(opts):pickR(opts)).v;return U(p).pick(title,opts,cancel)}
const seeHand=async(p,t)=>{if(!hid(t,'hand')&&!p.ai)await U(p).info(`${t.name}'s hand`,'',t.hand)};
const pickCard=async(p,title,cards)=>!cards.length?null:p.ai?pickR(cards):U(p).cards(title,cards,{pick:true});
const info=async(p,title,text,cards)=>{if(!p.ai)await U(p).info(title,text,cards||[])};
const topR=p=>o=>o.slice().sort((a,b)=>b.v.legacy-a.v.legacy)[0];
const R=(p,title,f=()=>true)=>foes(p).filter(f).length===1?Promise.resolve({t:foes(p).filter(f)[0]}):choose(p,title,foes(p).filter(f).map(r=>({l:`${r.name} · ${r.legacy} Legacy`,v:r})),topR(p),true).then(t=>t?{t}:null);
async function RH(p,title,f=()=>true){const o=[];rivals(p).forEach(t=>t.board.forEach(h=>{if(f(t,h))o.push({l:`${t.name}: ${h.c.name} (${pres(t,h)})`,v:{t,h},c:h.c})}));return choose(p,title,o,x=>x.slice().sort((a,b)=>pres(b.v.t,b.v.h)-pres(a.v.t,a.v.h))[0],true)}
const OH=(p,title)=>choose(p,title,p.board.map(h=>({l:`${h.c.name} (${pres(p,h)})`,v:h,c:h.c})),x=>x.slice().sort((a,b)=>pres(p,b.v)-pres(p,a.v))[0],true);
async function pickSet(p,t,title){if(t!==p&&ariGuard(t))return null;return choose(p,title,t.set.map((s,i)=>{const see=(t===p&&!p.ai)||s.shown||(!p.ai&&s.known);return{l:see?s.c.name:`Face-down card ${i+1}`,v:s,c:see?s.c:null}}),null,true)}
function hid(t,what,p){if(what==='set'&&t.g&&t.g.secretTill>=G.round){L('The First Secret: nothing can reveal those cards');return true}if(G.r.blackout){L('Rolling Blackout: nobody can see a thing');return true}if(what==='set'&&ariGuard(t))return true;if(what==='set'&&has(t,'noor')){L(`${t.name}'s files are forged by Noor Delacroix`);return true}if(what==='hand'&&has(t,'imani')){L(`${t.name}'s hand is hidden by Imani Cruz`);return true}if(what==='hand'&&has(t,'quinn')){L(`${t.name}'s hand is hidden by Quinn Archer`);return true}if(what==='set'&&has(t,'the-marr')){L(`${t.name}'s face-down cards are guarded by the Marr Sisters`);return true}return false}
async function nameCard(p,title){const pool=Object.values(C).filter(c=>!['Event','Trial'].includes(c.type));if(p.ai)return pickR(pool).id;return U(p).name(title,pool.map(c=>({id:c.id,name:c.name})).sort((a,b)=>a.name.localeCompare(b.name)))}
async function reorder(p,deck,n){if(p.ai)return;const k=Math.min(n,deck.length);if(!k)return;let cards=deck.splice(deck.length-k,k);const out=[];while(cards.length>1){const c=await U(p).cards(`Choose the card that goes on top (${out.length+1} of ${k})`,cards,{pick:true});rm(cards,c);out.push(c)}out.push(cards[0]);for(let i=out.length-1;i>=0;i--)deck.push(out[i])}
const th=p=>has(p,'thaddeus')?1:0;
const block=(a,b)=>G.r.block.add(a.i+'>'+b.i);
const pk=(a,b)=>Math.min(a.i,b.i)+'-'+Math.max(a.i,b.i);

function hold(p,o,h){if(!o.board.includes(h)||is(h,'obanor'))return false;rm(o.board,h);p.held.push({h,o,until:G.round+1});L(`${p.name}: ${o.name}'s ${h.c.name} is Held. They sit out until the end of next round`);UI.render();return true}
async function exile(o,h){if(!o.board.includes(h))return false;if(UI.moment)await UI.moment('exile',{o,h});emit('exile',o);if(!is(h,'pia'))(is(h,'kai')?G.players:[o]).forEach(q=>{if(has(q,'pia')){gain(q,1,'Pia Mercer');sig(q,-1);L(`${q.name}: Pia Mercer takes it personally`)}});if(is(h,'rhys')){rm(o.board,h);o.hand.push(h.c);sig(o,2);L(`${o.name}: Elias Fox vanishes back into their hand. +2 Signal`);return true}
  if(has(o,'joelle')&&!is(h,'joelle')){const jo=o.board.find(x=>is(x,'joelle'));if(jo&&!(jo.safe===G.round)&&await ask(o,`Joelle Graves steps in front of ${h.c.name}. Exile Joelle instead and gain 2 Legacy?`,jo.c,()=>h.c.pres>jo.c.pres)){L(`${o.name}: Joelle Graves goes down for ${h.c.name}`);h=jo;gain(o,2,'Joelle Graves')}}
  if(has(o,'eliana')&&!is(h,'eliana')&&!o.r.eliana&&o.board.includes(h)){o.r.eliana=1;rm(o.board,h);o.hand.push(h.c);L(`${o.name}: Eliana Sinclair brings ${h.c.name} home instead`);return true}
  if(h.safe===G.round){L(`${o.name}: ${h.c.name} is in the wall. They can't be Exiled this round`);return false}
  if(has(o,'malik')&&G.exBy&&G.exBy!==o){if(o.r.malikEx){L(`${o.name}: Malik Tate won't let them take two in one round`);return false}o.r.malikEx=1}
  if(has(o,'maya')&&!o.r.maya&&o.board.includes(h)&&await ask(o,`Have Maya Langley save ${h.c.name}? It goes back to your hand and you lose 1 Legacy.`,h.c,()=>h.c.pres>=3)){o.r.maya=1;rm(o.board,h);o.hand.push(h.c);gain(o,-1,'Maya Langley');L(`${o.name}: Maya Langley gets ${h.c.name} out of there`);return false}
 if(o.r.noExile){L(`${o.name}: Hold the Line keeps ${h.c.name} on the board`);return false}
 if(isBl(h,'Obsidian')&&!is(h,'ondine')&&has(o,'ondine')){L(`${o.name}: Ondine Graves protects ${h.c.name}`);return false}
 if(has(o,'amos')&&o.gold>=2&&await ask(o,`Pay 2 Gold so Amos Tate keeps ${h.c.name} on the board?`,h.c)){gold(o,-2);L(`${o.name}: Amos Tate saves ${h.c.name}`);return false}
 rm(o.board,h);o.disc.push(h.c);o.g.exiled=(o.g.exiled||0)+1;o.r.lost=1;o.r.lostBy=G.exBy;L(`${o.name}: ${h.c.name} is Exiled`);if(has(o,'naomi'))gold(o,2);if(h.lock&&h.lock.r===G.round&&h.lock.p!==o&&!h.lock.p.out){gain(h.lock.p,2,'Target Lock');draw(h.lock.p)}if(is(h,'abraham')){const rv=rivals(o);if(rv.length){const r=await choose(o,'Abraham Fields: whose secrets come out with him?',rv.map(z=>({l:z.name,v:z})),op=>op.slice().sort((x,y)=>y.v.legacy-x.v.legacy)[0]);await seeHand(o,r);if(!o.ai&&r.set.length)await U(o).info(`${r.name}'s face-down cards`,'',r.set.map(z=>z.c));sig(r,2);L(`Abraham Fields: ${r.name}'s secrets come out. +2 Signal`)}}
 if(is(h,'marisela')){o.board.forEach(x=>x.tmp+=2);L(`${o.name}: Marisela's crew rallies. +2 Presence this round`)}
 const by=G.exBy;if(by&&by!==o&&!by.out){const cc=o.set.find(s=>s.c.id==='collapse-clause'&&s.off!==G.round&&!has(by,'josephine'));const tg=by.board.filter(x=>pres(by,x)<=4).sort((a,b)=>pres(by,b)-pres(by,a))[0];
  if(cc&&tg&&await ask(o,`${by.name} Exiled your ${h.c.name}. Flip Collapse Clause and take their ${tg.c.name} down with you?`,cc.c)){rm(o.set,cc);o.disc.push(cc.c);L(`${o.name}: flips Collapse Clause`);await UI.flash(cc.c,`${o.name} flips Collapse Clause`);G.exBy=null;await exile(by,tg);gain(o,cc.c.leg,'Collapse Clause')}}
 return true}

/* ---------- chains ---------- */
function canRespond(q,c,t){const o=t.o;if(o===q)return false;if(c.id===ARI)return t.t===q&&t.kind==='Challenge'&&!has(o,'zuri');if(c.type==='Glitch'&&has(o,'josephine'))return false;const aimed=t.t===q,id=c.id;
 if(c.type==='Cover-Up'){if(t.kind==='Cover-Up'&&t.x&&t.x.o===q)return true;
  switch(id){case'override':return aimed&&(t.kind==='Move'||t.kind==='Glitch');case'go-dark':case'double-back':return aimed&&t.kind==='Glitch';
   case'gilded-wall':return aimed&&t.heir&&(t.kind==='Move'||t.kind==='Glitch');case'closed-session':return aimed&&t.kind==='Move';
   case'iron-curtain':case'the-sit-down':case'slag-wall':case'slip-the-line':case'blue-lunch-tin':return aimed&&t.kind==='Challenge';case'injunction':return aimed&&t.kind==='Challenge'&&G.r.pacts.has(pk(o,q));case'sealed-testimony':return aimed&&t.kind==='Challenge'&&t.dh&&pres(q,t.dh)<=3;case'redacted':case'need-to-know':return aimed&&!!t.look;case'static':return aimed&&t.kind==='Glitch';case'body-double':case'reinforced':return aimed&&t.kind==='Challenge';case'sealed-file':case'clean-record':return aimed&&!!t.sigup;case'point-of-order':case'odiles-locket':return aimed&&t.kind==='Move';case'rain-check':return aimed&&t.kind==='Challenge';case'poison-pill':return aimed&&t.kind==='Move';case'red-tape':return!!t.second;case'table-the-motion':return aimed&&t.kind==='Move';case'false-identity':return aimed&&['Move','Glitch','Challenge'].includes(t.kind);case'load-test':return aimed&&t.kind==='Move';case'last-wall':case'hard-hat':return aimed&&t.kind==='Challenge';case'overruled':return aimed&&t.kind==='Move';case'live-wire':return t.kind==='Heir';case'rebar-trap':return aimed&&t.kind==='Challenge'&&!t.noGl;case'diplomatic-immunity':return aimed&&['Move','Glitch','Challenge'].includes(t.kind);case'impeachment':return t.kind==='Move'&&o!==q&&maxBy(alive(),z=>z.legacy)[0]===o;case'afterimage':case'bolted-door':return aimed&&t.kind==='Challenge';case'push-back':return aimed&&(t.kind==='Move'||t.kind==='Glitch');case'the-spilled-vial':case'the-founding-record':case'sixty-years-of-ink':case'two-hundred-and-forty-steps':return aimed&&t.kind==='Move';case'mabels-tin':case'the-crimson-cap':return aimed&&!!t.look;case'the-keepers-lamp':case'fish-soup-on-the-stove':case'the-line-knife':return aimed&&t.kind==='Glitch';case'dark-screen':return aimed&&!!t.sigup;case'coming-home':case'bandaged-hands':return aimed&&t.kind==='Challenge';case'the-blue-coat':return aimed&&t.kind==='Challenge'&&q.board.length>1;case'linen-storage':return aimed&&t.kind==='Challenge'&&q.hand.some(c=>c.type==='Heir');case'the-note-in-her-hand':return aimed&&t.kind==='Challenge'&&t.dh&&t.dh.c.bl==='Any';case'the-tether':return aimed&&t.kind==='Glitch';case'the-old-key':return aimed&&!!t.look}return false}
 switch(id){case'dead-drop':case'ghost-trail':return t.kind==='Move';case'sleight-of-hand':return t.kind==='Heir'&&!t.c.id.startsWith('seyo');case'overload':return!!t.second;
  case'snap-trap':case'decoys':case'false-echo':case'mirror-route':case'molten-floor':return aimed&&t.kind==='Challenge'&&!t.noGl;
  case'hologram-hall':return aimed&&!!t.look;case'recall-vote':case'tail-light':case'misfiled':return t.kind==='Heir';case'grid-lock':return aimed&&t.kind==='Challenge'&&!t.noGl;case'planted-evidence':return t.kind==='Move';case'load-bearing':case'cave-in':case'lantern-signal':return aimed&&t.kind==='Challenge'&&!t.noGl;case'scrambler':return aimed&&!!t.sigup;case'the-margin':return t.kind==='Move';case'phase-two':return t.kind==='Move'&&o.signal>=5;case'mustache-on-the-poster':return t.kind==='Move'&&o!==q&&maxBy(alive(),z=>z.legacy)[0]===o;case'the-red-notebook':case'the-widow':return aimed&&t.kind==='Challenge'&&!t.noGl;case'the-sleeping-dragon':return aimed&&t.kind==='Challenge'&&!t.noGl&&t.dh&&q.board.every(h=>pres(q,h)<=pres(q,t.dh));case'two-full-turns':return aimed&&!!t.look;case'cinder-row':return!!t.second;case'the-night-pour':return t.kind==='Heir'&&(t.c.pres||0)>=5;case'white-roses':return t.kind==='Heir';case'three-steps-up':return aimed&&t.kind==='Challenge'&&!t.noGl;case'champagne-on-the-marble':return t.kind==='Move'&&o!==q&&maxBy(alive(),z=>z.legacy)[0]===o;case'hortense':return aimed&&!!t.look;case'the-tell':return aimed&&t.kind==='Challenge'&&!t.noGl}return false}
function aiWants(q,c,t){if(c.id===ARI)return true;if(t.kind==='Challenge'&&['grid-lock','iron-curtain','the-sit-down','phase-shift','snap-trap','decoys','body-double','reinforced','afterimage','bolted-door','rain-check','diplomatic-immunity','load-test','false-identity','hard-hat','blue-lunch-tin','coming-home','bandaged-hands','linen-storage'].includes(c.id))return pres(t.o,t.ah)+t.ab>=pres(q,t.dh);return true}
function mkResp(q,c,t){const k={o:q,c,kind:c.type,t:t.o,heir:t.kind==='Challenge',x:t};const o=t.o;if(c.id===ARI){k.kind='Cover-Up';k.run=async()=>{t.dead=true;await infiltrate(q,o,c)};return k}
 if(c.type==='Cover-Up')k.run=async()=>{t.dead=true;if(c.id==='double-back'&&t.kind==='Glitch'&&rm(o.disc,t.c))q.hand.push(t.c);if(c.id==='closed-session'){G.r.noMoves=1;L('No more Moves this round')}if(c.id==='the-sit-down'){draw(q);draw(o)}if(c.id==='body-double'&&t.ah)t.ah.tmp-=1;if(c.id==='reinforced')draw(q);if(c.id==='need-to-know')sig(o,1);if(c.id==='clean-record')sig(q,-1);if(c.id==='odiles-locket')gold(q,1);if(c.id==='afterimage')sig(q,-1);if(c.id==='rain-check')gold(q,1);if(c.id==='false-identity')sig(q,-1);if(c.id==='table-the-motion'&&rm(o.disc,t.c))o.hand.push(t.c);if(c.id==='last-wall'&&t.ah){G.exBy=q;try{await exile(o,t.ah)}finally{G.exBy=null}}if(c.id==='diplomatic-immunity')gain(q,1,'Diplomatic Immunity');if(c.id==='push-back')sig(o,1);if(c.id==='the-founding-record'||c.id==='mabels-tin'||c.id==='the-line-knife')draw(q);if(c.id==='sixty-years-of-ink'){gain(q,Math.min(3,Math.floor(q.disc.length/2)),'Sixty Years of Ink');if(t.c&&rm(o.disc,t.c)){o.deck.splice(rnd(o.deck.length+1),0,t.c);L(`Sixty Years of Ink: ${t.c.name} goes back into ${o.name}'s deck`)}}if(c.id==='the-spilled-vial')gain(o,-1,'The Spilled Vial');if(c.id==='redacted'){if(!hid(o,'hand'))await seeHand(q,o);if(o.hand.length>=3){o.disc.push(o.hand.splice(rnd(o.hand.length),1)[0]);L(`Redacted: ${o.name} drops a card`)}if(t.kind==='Move')gain(q,1,'Redacted')}if(c.id==='bolted-door'&&t.ah){t.ah.snared=G.round;if(q.board.length>=3){draw(q);if(o.gold>0)gold(o,-1)}L(`Bolted Door: ${t.ah.c.name} can't Challenge again this round`)}if(c.id==='blue-lunch-tin'&&t.dh){if(pres(q,t.dh)<=2){t.dh.mod+=2;sig(q,-1);L(`The Blue Lunch Tin: ${t.dh.c.name} is safe, and stronger for it. +2 Presence for good`)}else draw(q)}if(c.id==='load-test'){gold(q,1);if((t.c&&t.c.cost||0)>=2&&o.hand.length){o.disc.push(o.hand.splice(rnd(o.hand.length),1)[0]);L(`Load Test: ${o.name} drops a card`)}if(q.board.length>=3)q.board.forEach(h=>h.tmp+=1)}if(c.id==='hard-hat'&&t.dh){t.dh.mod+=1;if(isBl(t.dh,'Obsidian')){t.dh.safe=G.round;L(`Hard Hat: ${t.dh.c.name} can't be Exiled this round`)}}if(c.id==='overruled'){sig(o,1);if(q.legacy>o.legacy)gain(q,1,'Overruled');else if(q.legacy<o.legacy&&o.gold>0){gold(o,-1);gold(q,1)}}if(c.id==='point-of-order'){gain(o,t.second?-3:-1,'Point of Order');o.r.redtape=1;L(`Point of Order: ${o.name} can't play any more cards this turn`)}if(c.id==='iron-curtain'&&t.ah&&t.dh&&o.board.includes(t.ah)&&q.board.includes(t.dh)&&!q.out){L(`Iron Curtain: ${t.dh.c.name} hits back`);const ah0=t.ah;await fight({o:q,t:o,ah:t.dh,dh:ah0,ab:0});if(!o.board.includes(ah0))sig(o,1)}if(c.id==='static'&&o.set.length){const x=q.ai?pickR(o.set):await U(q).cards(`${o.name}'s face-down cards. Discard one.`,o.set.map(z=>z.c),{pick:true});const sx=o.set.find(z=>z.c===x)||o.set[0];rm(o.set,sx);o.disc.push(sx.c);sig(q,-1);L(`Static: ${o.name} loses a face-down card`)}if(c.id==='override'&&rm(o.disc,t.c)){q.hand.push(t.c);sig(o,1);L(`Override: ${q.name} keeps ${t.c.name}`)}if(c.id==='sealed-file'){sig(o,1);if(q.signal>=7)sig(q,-2)}if(c.id==='go-dark'){if(q.signal>=5)sig(q,-1);if(q.signal===0)draw(q,2)}if(c.id==='two-hundred-and-forty-steps')sig(o,1);if(c.id==='the-keepers-lamp'||c.id==='fish-soup-on-the-stove')sig(q,-1);if(c.id==='the-keepers-lamp'&&!hid(o,'hand')){await seeHand(q,o);const g=o.hand.find(z=>z.type==='Glitch');if(g){rm(o.hand,g);o.disc.push(g);L(`The Keeper's Lamp: ${o.name} loses another Glitch from their hand`)}}if(c.id==='fish-soup-on-the-stove'&&q.deck.length){const top=q.deck.splice(Math.max(0,q.deck.length-3),3);const pick=q.ai?top.slice().sort((a,b)=>(b.cost||0)-(a.cost||0))[0]:await U(q).cards('Fish Soup on the Stove: keep one',top,{pick:true})||top[0];rm(top,pick);q.hand.push(pick);q.deck.unshift(...top);L(`${q.name}: keeps one card, the rest go to the bottom`)}if(c.id==='dark-screen')draw(q);if(c.id==='the-crimson-cap')gold(q,1);if(c.id==='the-blue-coat'){t.dead=false;if(q.board.length){t.dh=await OH(q,'The Blue Coat: choose your defender')||t.dh;t.dh.tmp+=2}}if(c.id==='linen-storage'&&t.dh&&q.board.includes(t.dh)){const hs=q.hand.filter(c=>c.type==='Heir');const nc=await choose(q,'Linen Storage: swap in which Heir?',hs.map(c=>({l:c.name,v:c,c})),o=>o.slice().sort((a,b)=>(b.v.pres||0)-(a.v.pres||0))[0]);if(nc){rm(q.board,t.dh);q.hand.push(t.dh.c);rm(q.hand,nc);q.board.push({c:nc,mod:0,tmp:0,round:G.round});L(`${q.name}: ${nc.name} steps out of Linen Storage`)}}if(c.id==='the-note-in-her-hand')gain(q,1,'The Note in Her Hand');if(c.id==='the-tether')gold(q,1);if(c.id==='the-old-key')sig(q,-1);if(c.id==='bandaged-hands'&&t.dh)t.dh.mod+=1;if(c.id==='coming-home'&&t.dh&&q.board.includes(t.dh)){rm(q.board,t.dh);q.hand.push(t.dh.c);draw(q);L(`${q.name}: ${t.dh.c.name} comes home`)}if(c.id==='slag-wall'&&o.gold>0){gold(o,-1);L(`${o.name} hits a Slag Wall and loses 1 Gold`)}if(c.id==='sealed-testimony')sig(o,1);if(c.id==='injunction'){sig(o,2);gain(o,-2,'Injunction');L(`Injunction: ${o.name} broke faith with a pact. +2 Signal`)}if(c.id==='slip-the-line'&&t.dh&&q.board.includes(t.dh)){rm(q.board,t.dh);q.hand.push(t.dh.c);sig(q,-1);L(`${q.name}: ${t.dh.c.name} slips the line and is back in hand`)}};
 else{if(c.id==='ghost-trail')k.sigup=1;k.run=async()=>{switch(c.id){
  case'dead-drop':{if(o.gold>0){const n=Math.min(2,o.gold);gold(o,-n);gold(q,n)}else if(o.hand.length){q.hand.push(o.hand.splice(rnd(o.hand.length),1)[0]);L(`Dead Drop: ${o.name} is broke, so ${q.name} takes a card`)}if((t.c&&t.c.cost||0)>=2)draw(q);break}
  case'ghost-trail':{sig(o,2);const top=maxBy(alive(),z=>z.signal);if(top.length===1&&top[0]===o&&o.hand.length){o.disc.push(o.hand.splice(rnd(o.hand.length),1)[0]);L(`Ghost Trail: ${o.name} is the loudest on the cliff and drops a card`)}if(minBy(alive(),z=>z.signal).includes(q))draw(q);break}
  case'sleight-of-hand':if(o.hand.length)q.hand.push(o.hand.splice(rnd(o.hand.length),1)[0]);break
  case'overload':if(o.hand.length)o.disc.push(o.hand.splice(rnd(o.hand.length),1)[0]);break
  case'snap-trap':case'grid-lock':t.dead=true;t.ah.snared=G.round+1;break
  case'planted-evidence':sig(o,1);gain(o,-2,'Planted Evidence');break
  case'impeachment':gain(o,-4,'Impeachment');break
  case'decoys':t.dead=true;draw(q);break
  case'false-echo':t.ab-=3;break
  case'mirror-route':if(q.board.length){t.dh=await OH(q,'Mirror Route: choose your defender')||t.dh;t.dh.tmp+=2;t.mirror=q}break
  case'molten-floor':t.molten=true;break
  case'hologram-hall':case'scrambler':t.dead=true;sig(o,1);break
  case'recall-vote':{t.dead=true;const h=o.board.find(x=>x.c===t.c);if(h){rm(o.board,h);o.hand.push(h.c);L(`${o.name}: ${h.c.name} is recalled to their hand`)}break}
  case'tail-light':{sig(o,2);const h=o.board.find(x=>x.c===t.c);const n=Math.min(2,q.board.filter(x=>isBl(x,'Velo')).length);if(h&&n){h.mod-=n;L(`Tail Light: ${h.c.name} gets -${n} Presence for good`)}break}
  case'slag-wall':t.dead=true;if(o.gold>0)gold(o,-1);L(`${o.name} hits a Slag Wall and loses 1 Gold`);break
  case'sealed-testimony':t.dead=true;sig(o,1);break
  case'misfiled':{const h=o.board.find(x=>x.c===t.c);if(h)h.tmp-=2;draw(q);break}
  case'poison-pill':gain(o,-3,'Poison Pill');break
  case'red-tape':o.r.redtape=1;L(`${o.name} is tied up in Red Tape`);break
  case'live-wire':{const h=o.board.find(x=>x.c===t.c);if(h)h.mod-=1;break}
  case'rebar-trap':if(t.ah)t.ah.tmp-=2;break
  case'load-bearing':if(t.dh)t.dh.tmp+=3;break
  case'lantern-signal':if(t.dh)t.dh.tmp+=2;sig(q,-1);break
  case'cave-in':t.cavein=true;break
  case'the-margin':if(!q.ai)await info(q,`${o.name}'s hand`,o.hand.map(c=>c.name).join(', ')||'Empty.');draw(q);break
  case'phase-two':o.r.redtape=1;sig(o,1);L(`Phase Two: ${o.name} can't play another card this turn`);break
  case'mustache-on-the-poster':sig(o,1);break
  case'the-red-notebook':t.notebook=q;break
  case'the-widow':if(t.dh)t.dh.tmp+=1;break
  case'the-sleeping-dragon':if(t.dh)t.dh.tmp+=3;break
  case'two-full-turns':t.dead=true;sig(o,1);draw(q);break
  case'cinder-row':sig(o,2);break
  case'the-night-pour':{const h=o.board.find(x=>x.c===t.c);if(h)h.tmp-=2;break}
  case'white-roses':gain(q,1,'White Roses');break
  case'three-steps-up':draw(q,2);break
  case'the-tell':{await seeHand(q,o);const mv=o.hand.filter(c=>c.type==='Move').length;if(mv>=2){t.dead=true;L(`The Tell: ${o.name} is holding ${mv} Moves. The Challenge is called off`)}else{const g=Math.min(1,o.gold);gold(o,-g);gold(q,g);gain(q,1,'The Tell')}break}
  case'champagne-on-the-marble':gain(o,-2,'Champagne on the Marble');break
  case'hortense':if(o.hand.length)o.disc.push(o.hand.splice(rnd(o.hand.length),1)[0]);L(`Hortense: ${o.name} drops a card`);break}}}
 return k}
async function resolve(first){const ch=[first];
 for(;;){const t=ch[ch.length-1];let added=false;const n=G.players.length;
  for(let d=1;d<n&&!added;d++){const q=G.players[(t.o.i+d)%n];
   let opts=q.set.filter(s=>s.off!==G.round&&canRespond(q,s.c,t));
   if(t.kind==='Challenge'&&t.t===q&&q.gold>=1&&!G.r.noMoves){const ps=q.hand.find(c=>c.id==='phase-shift');if(ps)opts=opts.concat({c:ps,hand:true})}
   if(!opts.length)continue;
   let s;if(q.ai)s=opts.find(x=>aiWants(q,x.c,t));else s=await U(q).respond(ch,opts);
   if(!s)continue;
   let k;if(s.hand){rm(q.hand,s.c);gold(q,-1);k={o:q,c:s.c,kind:'Move',x:t,run:async()=>{if(q.board.includes(t.dh)){rm(q.board,t.dh);q.hand.push(t.dh.c);L(`${q.name}: ${t.dh.c.name} slips back to hand`)}t.dead=true}}}
   else{rm(q.set,s);k=mkResp(q,s.c,t)}
   q.disc.push(s.c);ch.push(k);added=true;L(`${q.name}: responds with ${s.c.name} (chain link ${ch.length})`);await UI.flash(s.c,`${q.name} flips ${s.c.name}`);UI.render()}
  if(!added)break}
 for(let i=ch.length-1;i>=0;i--){const k=ch[i];if(k.dead){L(`${k.c.name} is cancelled`);continue}if(k.kind==='Glitch'&&k.t&&k.t!==k.o&&has(k.t,'patrice')&&!k.t.r.pat){k.t.r.pat=1;L(`Patrice Gaines shuts down ${k.c.name}`);continue}
  await k.run(k);if(k.look&&k.c.bl==='Nyra'){sig(k.o,1);L(`${k.o.name}: the peek costs 1 Signal`)}if(k.kind!=='Challenge'&&k.kind!=='Ability'){gain(k.o,k.c.leg+(i>0?1:0),i>0?k.c.name+' + chain bonus':k.c.name);sig(k.o,k.c.sig)}UI.render()}
 return!first.dead}

/* ---------- cards ---------- */
const M={
'read-the-room':{aim:1,pre:p=>R(p,'Read the Room: whose room?'),run:async(p,x)=>{await seeHand(p,x.t);const T=['Move','Heir','Glitch','Cover-Up'],cnt=t=>x.t.hand.filter(c=>c.type===t).length;const v=await choose(p,'Read the Room: name a card type. Their Heirs get -1 Presence for each one in their hand (up to -3).',T.map(t=>({l:t+'s',v:t})),o=>o.slice().sort((a,b)=>cnt(b.v)-cnt(a.v))[0]);const n=Math.min(3,cnt(v));if(n){x.t.r.readRoom=n;L(`Read the Room: ${x.t.name} is holding ${n} ${v}${n>1?'s':''}. Their Heirs fight at -${n} this round`)}else{draw(p);L(`Read the Room: no ${v}s. ${p.name} draws a card`)}}},
'ledger-of-wagers':{run:async p=>{p.r.ledger=1;p.r.ledgerN=0;L(`${p.name} opens a Ledger of Wagers: 1 Legacy per Challenge, and 2 cards if it fills`)}},
'iron-wager':{pre:p=>OH(p,'Iron Wager: which Heir carries the wager?'),run:async(p,h)=>{if(!h||!p.board.includes(h))return;p.r.iron=h;L(`${p.name}: ${h.c.name.split(',')[0]} carries the Iron Wager`)}},
'forge-ahead':{pre:p=>OH(p,'Forge Ahead: which Heir gets +2 Presence?'),run:async(p,h)=>{if(!h||!p.board.includes(h))return;h.tmp+=2;h.forge=G.round;L(`${p.name}: ${h.c.name.split(',')[0]} is forged hot (+2 Presence)`)}},
'escrow':{pre:p=>R(p,'Escrow: name a rival'),run:async(p,x)=>{p.r.escrow=1;p.g.escrow={t:x.t.i,round:G.round};L(`${p.name} opens Escrow against ${x.t.name}`)}},
'forged-papers':{run:async p=>{const top=maxBy(alive(),z=>z.signal).includes(p)&&p.signal>0,low=p.signal<=2;sig(p,top?-3:-2);if(low){gold(p,1);L(`Forged Papers: ${p.name} is already clean. 1 Gold instead`)}else draw(p,top?2:1)}},
'ghostwritten':{run:async p=>{const lm=G.r.lastMove;if(!lm||lm.p===p||!M[lm.id]){L('Ghostwritten: nothing to copy');return}const m=M[lm.id];L(`${p.name}: Ghostwritten copies ${C[lm.id].name}`);const x=m.pre?await m.pre(p):{};if(m.pre&&!x)return;await m.run(p,x||{})}},
'earmark':{run:async p=>{gold(p,3);const x=await R(p,'Earmark: which rival gets 1 Gold?');const t=x&&(x.t||x);if(!t)return;gold(t,1);block(t,p);block(p,t);const gap=t.legacy-p.legacy;if(gap>=3){const n=Math.min(3,Math.floor(gap/3));gain(p,n,'Earmark')}L(`Earmark: ${p.name} and ${t.name} can't Challenge each other this round`)}},
'vote-of-no-confidence':{run:async p=>{const A=alive();const v={};for(const q of A){const o=A.filter(z=>z!==q).map(z=>({l:z.name,v:z.i}));if(!o.length)continue;const c=await choose(q,'Vote of No Confidence: vote for a rival',o,()=>maxBy(A.filter(z=>z!==q),z=>z.legacy)[0].i);v[c]=(v[c]||0)+1}const mx=Math.max(0,...Object.values(v));const t=A.find(z=>v[z.i]===mx);if(t){for(let i=0;i<2&&t.hand.length;i++){const c=t.hand.filter(c=>c.id!==KING&&c.id!==INSP);if(!c.length)break;const d=c[rnd(c.length)];rm(t.hand,d);t.disc.push(d)}L(`Vote of No Confidence: ${t.name} discards 2 cards`)}}},
'emergency-session':{run:async p=>{L(`${p.name}: calls an Emergency Session`);G.phase='Council';UI.render();await council();G.phase='Action';UI.render()}},
'hammer-down':{pre:async p=>{if(G.r.noChal)return null;const ah=await OH(p,'Hammer Down: who Challenges? (+3 Presence)');if(!ah)return null;const tg=await pickTarget(p,ah);return tg?{ah,tg}:null},run:async(p,x)=>{if(!p.board.includes(x.ah)||!x.tg.t.board.includes(x.tg.h))return;x.ah.tmp+=3;await challenge(p,x.ah,x.tg.t,x.tg.h,{free:1})}},
'union-dues':{run:async p=>{const per=p.board.filter(x=>isBl(x,'Obsidian')).length>=3?2:1;for(const r of foes(p)){if(r.gold>=per){gold(r,-per);gold(p,per)}else{if(r.gold>0){gold(p,r.gold);gold(r,-r.gold)}sig(r,1);L(`Union Dues: ${r.name} comes up short. +1 Signal`)}}}},
'overtime':{run:async p=>{p.r.chalMax=(p.r.chalMax||0)+1}},
'genesis-bloom':{pre:async p=>{const o=p.disc.filter(c=>c.type==='Heir'&&c.bl!=='Order'&&c.id!==ARI&&c.id!==KING);if(!o.length)return null;return await choose(p,'Genesis Bloom: which Heir grows back?',o.map(c=>({l:`${c.name} (${c.pres})`,v:c,c})),x=>maxBy(x,y=>y.v.pres)[0])},run:async(p,c)=>{if(!c||!p.disc.includes(c))return;rm(p.disc,c);p.hand.push(c);p.g.bloom=c.id;L(`${p.name}: Genesis Bloom returns ${c.name} to their hand`)}},
'pressure-point':{aim:1,sigup:1,pre:p=>R(p,'Pressure Point: which rival? (6+ Signal)',r=>r.signal>=6),run:async(p,x)=>{const t=x.t,raids=t.raids||0,b=t.signal;sig(t,2);if(b+2>=RAID||(t.raids||0)>raids){draw(p,2);L(`Pressure Point: ${t.name} breaks. ${p.name} draws 2`)}else{const cu=t.set.find(z=>z.c.type==='Cover-Up');if(cu){rm(t.set,cu);t.disc.push(cu.c);L(`Pressure Point: ${t.name} burns a Cover-Up to hold together`)}}}},
'truth-serum':{aim:1,look:1,pre:p=>R(p,'Truth Serum: whose hand?',r=>r.hand.length),run:async(p,x)=>{const t=x.t;if(hid(t,'hand')||!t.hand.length)return;const c=p.ai?t.hand.slice().sort((a,b)=>(b.type==='Heir')-(a.type==='Heir'))[0]:await U(p).cards(`${t.name}'s hand. Take one.`,t.hand,{pick:true});if(!c)return;rm(t.hand,c);p.hand.push(c);L(`${p.name}: takes a ${c.type} from ${t.name}`);if(c.type==='Move')draw(p);else if(c.type==='Heir'){sig(t,2);L(`Truth Serum: ${t.name} gave up an Heir. +2 Signal`)}else if(p.set.length<2&&!G.r.curfew&&!TRIG[c.id]&&(p.ai||await ask(p,`Truth Serum: set ${c.name} face down right now for free?`,c))){rm(p.hand,c);p.set.push({c,known:!p.ai});L(`${p.name}: sets it face down`)}}},
'embezzle':{run:async p=>{for(const r of rivals(p))if(r.gold>=5){gold(r,-2);gold(p,2)}}},
'inheritance':{run:async p=>{gain(p,Math.min(5,p.g.exiled||0),'Inheritance')}},
'hammer-price':{pre:async p=>{const o=[];for(const q of G.players)for(const c of q.disc)if(c.type==='Heir'&&c.bl!=='Order'&&c.id!==ARI&&c.id!==KING)o.push({l:`${c.name} (${q.name}'s discard)`,v:{q,c},c});if(!o.length||p.board.length>=3)return null;return await choose(p,'Hammer Price: which Heir do you buy?',o,x=>maxBy(x,y=>y.v.c.pres)[0])},run:async(p,x)=>{if(!x||p.board.length>=3||!x.q.disc.includes(x.c))return;rm(x.q.disc,x.c);p.board.push({c:x.c,mod:0,tmp:0,round:G.round});L(`${p.name}: Hammer Price. ${x.c.name} joins their board`)}},
'sold-out':{aim:1,sigup:1,pre:p=>R(p,'Sold Out: who do you give up to the Order?'),run:async(p,x)=>{sig(x.t,3)}},
'the-crown-files':{aim:1,pre:p=>R(p,'The Crown Files: whose file do you open?'),run:async(p,x)=>{const t=x.t;const k=kingHolder&&kingHolder()===t;if(k){gold(t,-Math.min(3,t.gold));gold(p,3);sig(t,3);L(`The Crown Files: ${t.name} holds the King. They pay 3 Gold AND gain 3 Signal`);return}
 const v=await choose(t,`${p.name} opened your file. Pay them 3 Gold, or let the Order have it (+3 Signal)?`,[{l:'Pay 3 Gold',v:'g'},{l:'Take 3 Signal',v:'s'}],o=>t.gold>=3&&t.signal>=5?o[0]:o[1]);if(v==='g'&&t.gold>=3){gold(t,-3);gold(p,3);L(`${t.name} pays to keep their file closed`)}else{sig(t,3);L(`${t.name} lets the file go to the Order. +3 Signal`)}}},
'margot-pembrooke-the-gossip':{pre:p=>R(p,'Margot Pembrooke: whose business is she getting into?',r=>r.hand.length>0),run:async(p,x)=>{const t=x.t;if(!t||!t.hand.length)return;const c=p.ai?pickR(t.hand):await pickCard(p,`Margot peeks at ${t.name}'s hand. Pick one card to tell everyone about.`,t.hand);if(!c)return;sig(t,1);sig(p,1);L(`${p.name}: Margot Pembrooke tells the whole terrace that ${t.name} is holding ${c.name}`);for(const q of G.players)if(!q.ai&&q!==p)await info(q,'Margot Pembrooke can\'t keep a secret',`${t.name} is holding:`,[c])}},
'blood-money':{run:async p=>{gold(p,5);gain(p,-3,'Blood Money')}},
'deal-with-the-order':{run:async p=>{p.signal=0;p.g.dwo=(p.g.dwo||0)+1;L(`${p.name}: makes a Deal with the Order. Signal drops to 0. The Order will collect`)}},
'scorched-earth':{run:async p=>{let n=0;G.exBy=p;try{for(const q of alive())for(const h of q.board.slice())if(pres(q,h)<=3&&!is(h,'augustus')){if(await exile(q,h)!==false)n++}}finally{G.exBy=null}sig(p,n);L(`Scorched Earth: ${n} Heir${n===1?'':'s'} Exiled`)}},
'foundation-day':{run:async p=>{p.board.forEach(h=>h.mod+=1);sig(p,1);L(`${p.name}: Foundation Day. Every Heir gets +1 Presence for good`)}},
'strike-line':{run:async p=>{G.r.noChal=1;L('Strike Line: no one can Challenge for the rest of this round');for(const r of rivals(p))if(r.board.length<p.board.length)gain(r,-2,'Strike Line')}},
'deep-cover':{run:async p=>{for(let i=0;i<2;i++){if(p.set.length>=2||G.r.curfew)break;const o=p.hand.filter(c=>(c.type==='Glitch'||c.type==='Cover-Up')&&!TRIG[c.id]);if(!o.length)break;const c=p.ai?o[0]:await U(p).cards('Deep Cover: set which card face down for free?',o,{pick:true});if(!c)break;rm(p.hand,c);p.set.push({c,known:!p.ai});L(`${p.name}: sets a card face down`)}}},
'executive-order':{run:async p=>{const k=await choose(p,'Executive Order: what stops for everyone else this round?',[{l:'No Challenges',v:'chal'},{l:'No Moves',v:'moves'},{l:'No face-down cards',v:'set'}],()=>({v:'chal'}));G.r.eo={k,by:p.i};L(`${p.name}: Executive Order. ${{chal:'No Challenges',moves:'No Moves',set:'No face-down cards'}[k]} for everyone else this round`)}},
'pour-the-foundation':{run:async p=>{p.board.forEach(h=>h.tmp+=1);draw(p)}},
'clean-getaway':{run:async p=>{sig(p,-2);if(p.set.length){const s=p.ai?p.set[0]:await pickSet(p,p,'Take back which face-down card?');if(s){rm(p.set,s);p.hand.push(s.c)}}}},
'burn-notice':{aim:1,sigup:1,pre:p=>R(p,'Burn Notice: whose face-down cards?',r=>r.set.length),run:async(p,x)=>{if(has(x.t,'noor')){L('Noor Delacroix protects the files');return}if(ariGuard(x.t))return;const n=x.t.set.length;x.t.set.forEach(s=>{s.known=1;s.shown=1});sig(x.t,n);L(`${p.name}: Burn Notice exposes ${n} of ${x.t.name}'s cards`);if(!p.ai&&n)await info(p,`${x.t.name}'s face-down cards`,'',x.t.set.map(s=>s.c))}},
'coalition':{aim:1,pre:p=>R(p,'Coalition with who?'),run:async(p,x)=>{gain(p,4,'Coalition');gain(x.t,4,'Coalition');G.coal={a:[p.i,x.t.i],r:G.round+1}}},
'recount':{run:async p=>{const top=maxBy(alive(),q=>q.legacy)[0];if(top===p)gain(p,-3,'Recount');else{gain(top,-3,'Recount');gain(p,3,'Recount')}}},
'full-sprint':{run:async p=>{p.r.chalMax=(p.r.chalMax||0)+1;draw(p)}},
'hot-swap':{run:async p=>{let n=0,h=0;for(;;){const o=p.hand.filter(c=>c.id!==INSP&&c.id!==KING);if(!o.length)break;let c;if(p.ai){c=o.find(z=>z.type==='Heir'&&(z.pres||0)<=2)||(n===0?o.slice().sort((a,b)=>(a.cost||0)-(b.cost||0))[0]:null)}else{const v=await choose(p,`Hot Swap: discard a card${n?` (${n} so far)`:''}, or stop`,[{l:n?'Done':'Discard nothing',v:null}].concat(o.map(z=>({l:z.name,v:z,c:z}))),x=>x[0]);c=v}if(!c)break;rm(p.hand,c);p.disc.push(c);n++;if(c.type==='Heir')h++}draw(p,n+1);if(h)sig(p,-h);L(`Hot Swap: ${p.name} swaps ${n} card${n===1?'':'s'}${h?` and lowers Signal by ${h}`:''}`)}},
'under-the-bridge':{run:async p=>{sig(p,-2);p.r.chal=chalMax(p);p.g.under={round:G.round,hit:0};L(`${p.name} goes under the bridge`)}},
'footprints':{aim:1,look:1,sigup:1,pre:p=>R(p,'Footprints: whose hand?'),run:async(p,x)=>{await seeHand(p,x.t);sig(x.t,1)}},
'lift':{aim:1,pre:p=>R(p,'Lift a card from who?',r=>r.hand.length),run:async(p,x)=>{const t=x.t,k=p.signal<t.signal?2:1,got=[];for(let i=0;i<k&&t.hand.length;i++){const c=t.hand.splice(rnd(t.hand.length),1)[0];p.hand.push(c);got.push(c)}L(`${p.name}: lifts ${got.length} card${got.length>1?'s':''} from ${t.name}`);if(got.some(c=>c.type==='Cover-Up')){sig(p,1);L('Lift: a Cover-Up is hot. +1 Signal')}if(!p.ai&&got.length)await info(p,'You lifted','',got)}},
'quorum':{run:async p=>{gain(p,p.board.length,'Quorum');if((p.r.played||[]).includes('unanimous'))gain(p,2,'Quorum combo')}},
'quid-pro-quo':{aim:1,pre:p=>R(p,'Quid Pro Quo with who?'),run:async(p,x)=>{gold(p,2);gold(x.t,2);gain(p,2,'Quid Pro Quo')}},
'back-channel':{aim:1,sigup:1,pre:p=>p.signal>0?R(p,'Back Channel: move your Signal onto who?'):null,run:async(p,x)=>{const n=Math.min(p.signal,(p.r.played||[]).includes('back-alley-route')?2:1);sig(p,-n);sig(x.t,n);L(`${p.name}: moves ${n} Signal onto ${x.t.name}`)}},
'steel-frame':{run:async p=>{p.r.steel=1;if((p.r.played||[]).includes('cornerstone'))draw(p)}},
'close-ranks':{run:async p=>{p.board.forEach(h=>h.tmp+=1);if((p.r.played||[]).includes('hold-the-line'))gain(p,2,'Close Ranks combo')}},
'heavy-lifting':{run:async p=>{gain(p,p.board.length,'Heavy Lifting');if(p.r.cards>=3)gain(p,1,'Heavy Lifting combo')}},
'second-look':{aim:1,look:1,pre:async p=>{const x=await R(p,"Second Look: whose face-down card?",r=>r.set.length);if(!x)return null;x.s=await pickSet(p,x.t,'Which card?');return x.s?x:null},run:async(p,x)=>{if(!hid(x.t,'set')){x.s.known=1;await info(p,`${x.t.name}'s face-down card`,'',[x.s.c])}if((p.r.played||[]).some(id=>id==='dossier'||id==='open-book'))gain(p,2,'Second Look combo')}},
'paper-trail':{aim:1,sigup:1,pre:p=>R(p,'Paper Trail: which rival who played a Move?',r=>(r.r.played||[]).some(id=>C[id]&&C[id].type==='Move')),run:async(p,x)=>{sig(x.t,2);gain(p,(p.r.played||[]).length,'Paper Trail combo')}},
'cornerstone':{run:async p=>{if(!p.board.length)return;const h=p.board.slice().sort((a,b)=>pres(p,a)-pres(p,b))[0];h.tmp+=2;L(`${p.name}: ${h.c.name} gets +2 Presence`)}},
'cold-read':{aim:1,look:1,pre:async p=>{const x=await R(p,'Cold Read: whose face-down card?',r=>r.set.length);if(!x)return null;x.s=await pickSet(p,x.t,'Which card?');if(!x.s)return null;x.g=p.ai?pickR(['Glitch','Cover-Up']):await U(p).pick('Is it a Glitch or a Cover-Up?',[{l:'Glitch',v:'Glitch'},{l:'Cover-Up',v:'Cover-Up'}]);return x},run:async(p,x)=>{if(hid(x.t,'set')||!x.t.set.includes(x.s))return;if(x.s.c.type===x.g){rm(x.t.set,x.s);x.t.disc.push(x.s.c);gain(p,2,'Cold Read');L(`${p.name}: reads it right. ${x.s.c.name} is discarded`)}else L(`${p.name}: guesses wrong`)}},
'the-leak':{aim:1,pre:p=>R(p,'The Leak: who discards 2 cards?',r=>r.hand.length),run:async(p,x)=>{const t=x.t,few=t.hand.length<=2,out=[];for(let i=0;i<2&&t.hand.length;i++){const c=t.hand.splice(rnd(t.hand.length),1)[0];t.disc.push(c);out.push(c)}const h=out.filter(c=>c.type==='Heir').length,m=out.filter(c=>c.type==='Move').length;if(h)sig(t,h);if(m)draw(p,m);if(few)gain(t,-2,'The Leak');L(`The Leak: ${t.name} drops ${out.map(c=>c.name).join(' and ')||'nothing'}`)}},
'open-book':{aim:1,look:1,pre:p=>R(p,'Look at whose hand?',r=>r.hand.length),run:async(p,x)=>{const t=x.t;if(hid(t,'hand')||!t.hand.length)return;const c=p.ai?pickR(t.hand):await U(p).cards(`${t.name}'s hand. Take one card.`,t.hand,{pick:true});rm(t.hand,c);p.hand.push(c);const opts=p.hand.filter(z=>z!==c&&z.id!==INSP&&z.id!==KING);if(!opts.length)return;const g=p.ai?opts.slice().sort((a,b)=>(a.cost||0)-(b.cost||0))[0]:await U(p).cards(`Open Book: give ${t.name} one card back`,opts,{pick:true})||opts[0];rm(p.hand,g);t.hand.push(g);if(g.type==='Heir')sig(p,-1);L(`Open Book: ${p.name} takes a card from ${t.name} and gives one back`)}},
'pull-the-thread':{aim:1,look:1,pre:p=>R(p,'Reveal whose face-down cards?'),run:async(p,x)=>{if(hid(x.t,'set'))return;if(!x.t.set.length){draw(p,2);L(`Pull the Thread: ${x.t.name} has nothing hidden. ${p.name} draws 2`);return}x.t.set.forEach(s=>{s.shown=1;if(s.c.type==='Glitch')s.off=G.round});L(`Pull the Thread: ${x.t.name}'s face-down cards are out, and their Glitches are dead this round`);if(!p.ai)await info(p,`${x.t.name}'s face-down cards`,'',x.t.set.map(z=>z.c))}},
'old-favors':{aim:1,pre:p=>R(p,'Collect from who?',r=>r.r.dealt&&r.gold>0),run:async(p,x)=>{const t=x.t,n=Math.min(2,t.gold);gold(t,-n);gold(p,n);if(t.legacy<p.legacy&&!hid(t,'hand'))await seeHand(p,t);else if(t.legacy>p.legacy){sig(t,1);L(`Old Favors: ${t.name} is ahead, and it shows. +1 Signal`)}}},
'long-game':{run:async p=>{const k=Math.min(5,p.deck.length);if(!k)return;const top=p.deck.splice(p.deck.length-k,k);const ny=top.filter(c=>c.bl==='Nyra').length;const keep=p.ai?top.slice().sort((a,b)=>(b.cost||0)-(a.cost||0))[0]:await U(p).cards('Long Game: take one into your hand',top,{pick:true})||top[0];rm(top,keep);p.hand.push(keep);if(top.length){const bot=p.ai?top.slice().sort((a,b)=>(a.cost||0)-(b.cost||0))[0]:await U(p).cards('Long Game: send one to the bottom',top,{pick:true})||top[0];rm(top,bot);p.deck.unshift(bot)}p.deck.push(...top);await reorder(p,p.deck,top.length);if(ny)gain(p,ny,'Long Game');L(`Long Game: ${p.name} plans ahead (${ny} Nyra card${ny===1?'':'s'})`)}},
'web-of-names':{run:async p=>{const hi=rivals(p).filter(r=>r.signal>p.signal&&!r.out),lo=rivals(p).filter(r=>r.signal<p.signal&&!r.out);draw(p,hi.length);for(const r of lo){if(!r.set.length)continue;const s2=pickR(r.set);s2.known=1;if(!p.ai)await info(p,`One of ${r.name}'s face-down cards`,'',[s2.c])}if(hi.length>=3)gain(p,2,'Web of Names');L(`Web of Names: ${p.name} draws ${hi.length} and reads ${lo.filter(r=>r.set.length).length} face-down card(s)`)}},
'dossier':{aim:1,pre:p=>R(p,"See whose secret Agenda?"),run:async(p,x)=>{sig(x.t,1);x.t.g.dossier=p;L(`${p.name} reads ${x.t.name}'s Agenda. If they finish it, ${p.name} scores half`);await info(p,`${x.t.name}'s Agenda: ${x.t.agenda.name}`,x.t.agenda.text+` Worth ${x.t.agenda.pts} Legacy.`)}},
'blacklist':{pre:async p=>({id:await nameCard(p,'Blacklist: name a card no rival can play this round')}),run:async(p,x)=>{G.r.black=x.id;G.r.blackBy=p.i;const hold=rivals(p).filter(r=>!r.out&&r.hand.some(c=>c.id===x.id));L(`${C[x.id].name} is blacklisted this round`);if(hold.length){for(const r of hold){sig(r,1);L(`Blacklist: ${r.name} was holding it. +1 Signal`)}}else draw(p)}},
'ironveil-plating':{pre:async p=>{const h=await OH(p,'Plate which Heir? (+2 Presence)');return h?{h}:null},run:async(p,x)=>{x.h.mod+=2+th(p)}},
'stronghold':{pre:async p=>p.board.length?{}:null,run:async p=>{const n=p.board.length;gain(p,n,'Stronghold');if(n>=3)draw(p);if(n===1){p.board[0].mod+=2;L(`Stronghold: ${p.board[0].c.name} stands alone. +2 Presence for good`)}}},
'hold-the-line':{run:async p=>{p.r.noExile=1}},
'burning-bridge':{pre:async p=>{if(G.r.noChal)return null;const ah=await OH(p,'Burning Bridge: who Challenges? (+2 Presence)');if(!ah)return null;const tg=await pickTarget(p,ah);return tg?{ah,tg}:null},run:async(p,x)=>{if(!p.board.includes(x.ah)||!x.tg.t.board.includes(x.tg.h))return;x.ah.tmp+=2+th(p);await challenge(p,x.ah,x.tg.t,x.tg.h,{burn:1,free:1})}},
'back-alley-route':{run:async p=>draw(p)},
'honey-candy':{aim:1,pre:p=>R(p,'Honey Candy: give 1 Gold to which rival?'),run:async(p,x)=>{if(p.gold>0){gold(p,-1);gold(x.t,1)}sig(p,-1);sig(x.t,-1);draw(p);L(`${p.name} shares Honey Candy with ${x.t.name}`)}},
'the-cedar':{run:async p=>{const hs=p.disc.filter(c=>c.type==='Heir');if(!hs.length){L('The Cedar: no Heirs to bring home');return}const c=await choose(p,'The Cedar: bring which Heir home?',hs.map(c=>({l:c.name,v:c,c})),o=>o.slice().sort((a,b)=>b.v.pres-a.v.pres)[0]);if(c){rm(p.disc,c);p.hand.push(c);L(`${p.name}: ${c.name} comes home under the Cedar`)}}},
'the-man-with-the-keys':{run:async p=>{draw(p,2);gold(p,1)}},
'the-peach':{aim:1,pre:p=>R(p,'The Peach: share it with which rival?'),run:async(p,x)=>{draw(p);draw(x.t);G.r.pacts.add(pk(p,x.t));L(`${p.name} and ${x.t.name} won't Challenge each other this round`)}},
'rooftop-glass':{aim:1,look:1,pre:p=>R(p,'Rooftop Glass: look at whose hand?',r=>r.hand.length),run:async(p,x)=>{if(!p.ai)await info(p,`${x.t.name}'s hand`,x.t.hand.map(c=>c.name).join(', ')||'Empty.');draw(p)}},
'ghost-protocol':{run:async p=>{p.r.noSigUp=1}},
'back-door':{aim:1,pre:async p=>{const x=await R(p,'Send whose face-down card back to hand?',r=>r.set.length);if(!x)return null;x.s=await pickSet(p,x.t,'Which card?');return x.s?x:null},run:async(p,x)=>{if(rm(x.t.set,x.s))x.t.hand.push(x.s.c)}},
'reroute':{run:async p=>{p.r.reroute=1}},
'breach':{aim:1,pre:async p=>{const x=await R(p,'Breach whose face-down card?',r=>r.set.length);if(!x)return null;x.s=await pickSet(p,x.t,'Which card?');return x.s?x:null},run:async(p,x)=>{x.s.shown=1;x.s.off=G.round}},
'slipstream':{run:async p=>{const n=p.signal<=3?2:1;p.r.chalMax=(p.r.chalMax||0)+n;p.r.slip=1;L(`${p.name}: Slipstream, ${n} extra Challenge${n>1?'s':''}`)}},
'nightshade-draught':{aim:1,pre:p=>R(p,'Nightshade Draught: whose glass?',r=>r.board.length),run:async(p,x)=>{const h=x.t.board.slice().sort((a,b)=>pres(x.t,b)-pres(x.t,a))[0];if(!h)return;h.tmp-=1;h.mod-=1;L(`Nightshade Draught: ${h.c.name.split(',')[0]} slows down. -2 Presence this round, -1 for good`)}},
'running-out-the-clock':{aim:1,pre:p=>R(p,'Running Out the Clock: whose clock?'),run:async(p,x)=>{x.t.r.chal=99;L(`${x.t.name} runs out of time: no more Challenges this round`)}},
'the-lineup':{aim:1,look:1,pre:p=>R(p,'The Lineup: whose face-down cards?',r=>r.set.length),run:async(p,x)=>{if(hid(x.t,'set'))return;x.t.set.forEach(s=>s.shown=1);const o=x.t.set.map(s=>({l:s.c.name,v:s,c:s.c}));if(!o.length)return;const pk2=await choose(p,'The Lineup: send one to the bottom of their deck?',o.concat([{l:'Leave them',v:null}]),q=>q[0]);if(pk2){rm(x.t.set,pk2);x.t.deck.unshift(pk2.c);L(`The Lineup: ${pk2.c.name} goes to the bottom of ${x.t.name}'s deck`)}}},
'the-fitting':{run:async p=>{draw(p,2);L(`${p.name} goes to The Fitting`)}},
'side-bet':{run:async p=>{p.r.sideBet=1;L(`${p.name} places a side bet on the next fight between two rivals`)}},
'motion-to-recess':{run:async p=>{p.r.recess=1;L(`${p.name} calls a recess: nobody Challenges their Heirs this round, and they make no Challenges`)}},
'double-line':{run:async p=>{p.r.chalMax=(p.r.chalMax||0)+2;p.r.dline={left:2,w:0,l:0};L(`${p.name} takes the double line: two extra Challenges`)}},
'unanimous':{run:async p=>{p.g.unan=1}},
'resonance':{run:async p=>{for(const r of rivals(p)){if(r.gold>=1&&await ask(r,`${p.name} played Resonance. Pay 1 Gold to join in? You gain 1 Legacy, they gain 2.`,C.resonance,()=>Math.random()<.6)){gold(r,-1);gain(r,1,'Resonance');gain(p,2,'Resonance')}}}},
'back-room-deal':{run:async p=>{p.r.bonusDeal=(p.r.bonusDeal||0)+1;if(p.ai)await aiDeal(p);else await humanCouncil(p,true)}},
'the-offer':{pre:async p=>{if(!p.hand.length)return null;const x=await R(p,'Make The Offer to who?');if(!x)return null;x.c=await pickCard(p,'Which card do you slide across the table?',p.hand);return x.c?x:null},run:async(p,x)=>{if(!p.hand.includes(x.c))return;if(await ask(x.t,`${p.name} slides you a face-down card. Take it? If you do, you both gain 2 Legacy.`,C['the-offer'],()=>Math.random()<.7)){rm(p.hand,x.c);x.t.hand.push(x.c);gain(p,2,'The Offer');gain(x.t,2,'The Offer')}else{L(`${x.t.name} refuses The Offer`);gain(p,1,'The Offer refused')}}},
'truce':{pre:p=>R(p,'Call a Truce with who?'),run:async(p,x)=>{block(p,x.t);block(x.t,p);draw(p);draw(x.t)}},
'hush-money':{aim:1,heir:1,pre:p=>RH(p,'Which Heir sits out? (3 Presence or less)',(t,h)=>pres(t,h)<=3&&!is(h,'obanor')),run:async(p,x)=>{hold(p,x.t,x.h)}},
'payoff':{pre:p=>p.gold>=3?R(p,'Pay off who? (3 Gold)'):null,run:async(p,x)=>{const n=Math.min(3,p.gold);gold(p,-n);gold(x.t,n);block(x.t,p);x.t.r.paidBy=p;L(`${p.name} pays off ${x.t.name}. Every Challenge they make elsewhere this round pays ${p.name} 2 Legacy`)}},
'alliance':{pre:p=>R(p,'Ally with who this round?'),run:async(p,x)=>{G.r.ally.push([p.i,x.t.i])}},
'target-lock':{aim:1,heir:1,pre:p=>RH(p,'Lock onto which Heir? (-2 Presence this round)'),run:async(p,x)=>{x.h.tmp-=2;x.h.lock={p,r:G.round};L(`${p.name} locks onto ${x.h.c.name}`)}},
'open-the-vault':{run:async p=>{const least=minBy(alive(),z=>z.gold).includes(p);gold(p,least?6:4);if(maxBy(alive(),z=>z.gold)[0]===p&&maxBy(alive(),z=>z.gold).length===1){sig(p,1);L(`Open the Vault: ${p.name} has the most Gold now. +1 Signal`)}}},
'data-bleed':{aim:1,sigup:1,pre:p=>R(p,'Leak whose data? (+3 Signal)'),run:async(p,x)=>{const t=x.t,top=maxBy(alive(),z=>z.signal).includes(t),b=t.signal,raids=t.raids||0;sig(t,3);if(top&&t.hand.length){t.disc.push(t.hand.splice(rnd(t.hand.length),1)[0]);L(`Data Bleed: ${t.name} was already the loudest. They drop a card`)}if(b+3>=RAID||(t.raids||0)>raids){gain(p,3,'Data Bleed');L(`Data Bleed: ${p.name} gets the credit for the Raid`)}}},
'erasure-protocol':{aim:1,heir:1,pre:p=>RH(p,'Erase which Heir? (4 Presence or less)',(t,h)=>pres(t,h)<=4&&!is(h,'augustus')),run:async(p,x)=>{G.exBy=p;try{await exile(x.t,x.h)}finally{G.exBy=null}}}};
Object.assign(M,{
'the-first-pour':{pre:async p=>{if(p.board.length>=3)return null;const o=p.hand.filter(c=>c.type==='Heir'&&c.id!==KING&&c.id!==ARI);if(!o.length)return null;const c=await pickCard(p,'The First Pour: which Heir joins the wall?',o);return c?{c}:null},
 run:async(p,x)=>{if(!p.hand.includes(x.c)||p.board.length>=3)return;rm(p.hand,x.c);const h={c:x.c,mod:2,tmp:0,round:G.round,safe:G.round};p.board.push(h);L(`${p.name}: The First Pour. ${x.c.name} is in the wall. +2 Presence for good`);const H=HP[Object.keys(HP).find(k=>x.c.id.startsWith(k))];if(H){const y=(H.pre?await H.pre(p):null)||{};await H.run(p,y)}checkBonds(p)}},
'the-cut-line':{pre:async p=>{if(!p.board.length)return null;const h=await OH(p,'The Cut Line: which of your Heirs do you let go?');return h?{h}:null},
 run:async(p,x)=>{if(!p.board.includes(x.h))return;await exile(p,x.h);if(p.board.includes(x.h)){rm(p.board,x.h);p.disc.push(x.h.c)}for(const r of rivals(p))block(r,p);gain(p,1,'The Cut Line');L(`${p.name}: The Cut Line. No one can Challenge them this round`)}}});
Object.assign(M,{
'the-cooling':{pre:async p=>p.r.lost?{}:null,run:async p=>{sig(p,-2);draw(p,2);const by=p.r.lostBy;if(by&&by!==p&&!by.out)gain(by,-3,'The Cooling');L(`${p.name}: The Cooling. One night of quiet`)}},
'the-last-page':{pre:async p=>{if(!p.board.length||!rivals(p).some(r=>r.board.length))return null;const mine=await OH(p,'The Last Page: which of your Heirs do you write out?');if(!mine)return null;const t=await RH(p,'The Last Page: whose name gets scraped?');return t?{mine,t:t.t,h:t.h}:null},
 run:async(p,x)=>{if(p.board.includes(x.mine)){await exile(p,x.mine);if(p.board.includes(x.mine)){rm(p.board,x.mine);p.disc.push(x.mine.c)}}if(x.t.board.includes(x.h)){x.h.scraped=G.round+1;L(`The Last Page: "Who is this?" "No one we wrote." ${x.h.c.name} loses its ability through next round`)}}},
'the-first-secret':{run:async p=>{draw(p,2);p.g.secretTill=G.round+1;if(p.set.length<2&&!G.r.curfew){const o=p.hand.filter(c=>(c.type==='Glitch'||c.type==='Cover-Up'));if(o.length){const c=await pickCard(p,'The First Secret: set a card face down?',o);if(c){rm(p.hand,c);p.set.push({c,known:!p.ai});L(`${p.name}: sets a card face down. No one can touch it`)}}}}},
'the-red-letter':{aim:1,pre:p=>R(p,'The Red Letter: whose name goes in red?'),run:async(p,x)=>{if(!x.t)return;x.t.r.redLetter=1;x.t.board.forEach(h=>h.tmp-=1);L(`The Red Letter goes out on ${x.t.name}. No deals, and their Heirs get -1 Presence this round`)}},
'first-words':{pre:async p=>{if(p.board.length>=3)return null;const o=p.hand.filter(c=>c.type==='Heir'&&c.id!==KING&&c.id!==ARI);if(!o.length)return null;const c=await pickCard(p,'First Words: who speaks?',o);return c?{c}:null},
 run:async(p,x)=>{if(!p.hand.includes(x.c)||p.board.length>=3)return;rm(p.hand,x.c);const h={c:x.c,mod:0,tmp:1,round:G.round};p.board.push(h);for(const r of foes(p))if(r.gold){gold(r,-1);gold(p,1)}L(`${p.name}: First Words. ${x.c.name} speaks, and the family pays`);const H=HP[Object.keys(HP).find(k=>x.c.id.startsWith(k))];if(H){const y=(H.pre?await H.pre(p):null)||{};await H.run(p,y)}checkBonds(p)}}});
const HP={ abel:{run:async p=>{const h=p.board.find(x=>is(x,'abel'));if(h)h.safe=G.round}}, dante:{pre:async p=>{const v=await choose(p,'Dante Ellis: which side of his blood?',[{l:'Velo: draw 1 card',v:'v'},{l:'Obsidian: strongest other Heir +1 Presence',v:'o'}],o=>p.board.length>1?o[1]:o[0]);return{v}},run:async(p,x)=>{if(x.v==='o'){const o=p.board.filter(h=>!is(h,'dante')).sort((a,b)=>pres(p,b)-pres(p,a))[0];if(o){o.mod+=1;L(`${p.name}: Dante Ellis stands with Obsidian. ${o.c.name} +1 Presence`)}}else{draw(p,1);L(`${p.name}: Dante Ellis runs for Velo. Draw 1`)}}},
teo:{pre:p=>R(p,'Teo Rowe: swap a card with whose hand?'),run:async(p,x)=>{const t=x.t;if(!t)return;sig(p,-1);const reps=has(p,'keisha')?2:1;for(let k=0;k<reps;k++){if(!t.hand.length||!p.hand.length)break;const give=p.ai?p.hand.slice().sort((a,b)=>(a.type==='Heir'?a.pres:a.leg+a.cost)-(b.type==='Heir'?b.pres:b.leg+b.cost))[0]:await pickCard(p,`Teo Rowe: which card goes to ${t.name}?`,p.hand);if(!give)break;const take=t.hand[rnd(t.hand.length)];rm(p.hand,give);rm(t.hand,take);t.hand.push(give);p.hand.push(take);L(`${p.name}: Teo Rowe swaps a sealed envelope with ${t.name}${k?'. Keisha routes a second one':''}`);if(!p.ai)await info(p,'Teo Rowe brings back','',[take])}}},
bianca:{run:async p=>{for(const r of rivals(p))if(!r.out&&r.signal>=5)gain(r,-1,'Bianca Celestine')}},
corwin:{run:async p=>{let id;if(p.ai){const pool=foes(p).flatMap(r=>r.hand.concat(r.deck)).filter(c=>c.type==='Heir'||c.type==='Move');id=(pool.length?pickR(pool):pickR(Object.values(C))).id}else id=await nameCard(p,'Corwin Vane: name a card. Every time a rival plays it face up, you gain 2 Legacy.');p.g.corwin=id;L(`${p.name}: Corwin Vane writes down ${C[id].name}`)}},
soren:{pre:p=>R(p,"Look at the top of whose deck?",r=>r.deck.length),run:async(p,x)=>{if(x.t)await reorder(p,x.t.deck,3)}},
nkem:{run:async p=>{const v=await choose(p,'Nkem Yeboah: name your price',[{l:'Gain 3 Gold',v:'g'},{l:'Draw 2 cards',v:'d'}],o=>p.gold<4?o[0]:o[1]);if(v==='g')gold(p,3);else draw(p,2)}},
imogen:{run:async p=>{const o=p.board.filter(h=>!is(h,'imogen'));if(!o.length)return;const h=await choose(p,'Imogen Baptiste: which Heir gets +2 Presence for good?',o.map(h=>({l:`${h.c.name} (${pres(p,h)})`,v:h,c:h.c})),x=>x.slice().sort((a,b)=>pres(p,b.v)-pres(p,a.v))[0]);if(h)h.mod+=2}},
jalen:{run:async p=>{draw(p,rivals(p).every(r=>r.board.length>p.board.length-1)?2:1)}},
'mother-abernathy':{run:async p=>reorder(p,p.deck,3)},
junie:{run:async p=>{const h=await OH(p,'Junie Kade: which Heir gets +2 Presence?');if(h)h.mod+=2}},
odessa:{pre:p=>R(p,'Odessa Vane: who discards a card?',r=>r.hand.length),run:async(p,x)=>{if(x.t&&x.t.hand.length){const c=x.t.hand.splice(rnd(x.t.hand.length),1)[0];x.t.disc.push(c);L(`${x.t.name} discards a card`)}}},
lyric:{run:async p=>{draw(p);sig(p,-1)}},sloane:{run:async p=>sig(p,-2)},
earl:{run:async p=>{p.board.filter(x=>!is(x,'earl')).forEach(x=>x.tmp+=1)}},
kendrick:{run:async p=>{p.r.chalMax=(p.r.chalMax||0)+1}},
nia:{pre:p=>R(p,'Nia Holloway: raise whose Signal by 1?'),run:async(p,x)=>{sig(p,-2);if(x.t)sig(x.t,1)}},
langston:{pre:p=>R(p,"Langston Moore: reveal whose face-down cards?",r=>r.set.length),run:async(p,x)=>{if(x&&x.t)sig(p,1);if(x.t&&!hid(x.t,'set'))x.t.set.forEach(s=>s.shown=1)}},
sienna:{pre:p=>R(p,"Sienna Park: look at whose hand?",r=>r.hand.length),run:async(p,x)=>{if(x&&x.t)sig(p,1);if(x.t&&!hid(x.t,'hand')&&!p.ai)await U(p).info(`${x.t.name}'s hand`,'',x.t.hand)}},
noelle:{run:async p=>draw(p)},
rio:{run:async p=>sig(p,-1)},
gloria:{run:async p=>{draw(p);if(!p.ai&&G.events.length)await U(p).info('Next Event','Gloria Ames sees what is coming next round.',[C[G.events[G.events.length-1]]])}},
keisha:{run:async p=>gold(p,has(p,'teo')?4:2)},
zion:{run:async p=>{const n=rivals(p).filter(r=>r.legacy>p.legacy).length;if(n)gain(p,n,'Zion Pettaway')}},
lorraine:{run:async p=>draw(p,has(p,'bianca')?2:1)},
lucien:{run:async p=>{gold(p,3);for(const r of rivals(p))sig(r,2);L(`${p.name}: Lucien Black reports to the Order`)}},
kiara:{run:async p=>{draw(p);gold(p,1)}},
harjit:{run:async p=>gold(p,2)},
opal:{run:async p=>{p.r.noSigUp=1}},
ruby:{run:async p=>{p.r.reroute=1}},
terrence:{pre:p=>R(p,'Terrence Odom: tail who?'),run:async(p,x)=>{if(x.t){await seeHand(p,x.t);sig(x.t,1)}}},
loretta:{run:async p=>rivals(p).filter(r=>r.legacy>p.legacy).forEach(r=>gain(r,-1,'Loretta Haynes'))},
imani:{pre:p=>R(p,'Imani Cruz: whose hand?',r=>r.hand.length),run:async(p,x)=>{if(x.t)await seeHand(p,x.t)}},
vernon:{run:async p=>{const o=p.board.filter(h=>!is(h,'vernon'));if(o.length){const h=o.sort((a,b)=>pres(p,a)-pres(p,b))[0];h.tmp+=1}}},
celia:{run:async p=>{const n=rivals(p).filter(r=>r.legacy>p.legacy).length;if(n){gold(p,n);L(`${p.name}: Celia Dupree collects ${n} Gold`)}}},
'lionel-tolliver':{pre:async p=>{const x=await R(p,"Lionel Tolliver: whose face-down card?",r=>r.set.length);if(x)x.s=await pickSet(p,x.t,'Which card?');return x},run:async(p,x)=>{if(x&&x.t)sig(p,1);if(x.t&&x.s&&!hid(x.t,'set')){x.s.known=1;await info(p,`${x.t.name}'s face-down card`,'',[x.s.c])}}}};
Object.assign(HP,{
yvette:{run:async p=>{p.r.heir=0;p.r.yvette=1;L(`${p.name}: Yvette Lacroix pins a hem. You can play one more Heir this turn, and it gets +2 Presence`)}},
henrietta:{run:async p=>{await tidy(p)}},
tessa:{run:async p=>{for(const r of foes(p)){await seeHand(p,r);const v=await choose(r,`Tessa Wilde has seen your hand. Pay ${p.name} 1 Gold to keep quiet, or take 1 Signal?`,[{l:'Pay 1 Gold',v:'g'},{l:'Take 1 Signal',v:'s'}],o=>r.gold>=3?o[0]:o[1]);if(v==='g'&&r.gold>=1){gold(r,-1);gold(p,1);L(`${r.name} pays Tessa to keep quiet`)}else{sig(r,1);L(`${r.name} lets Tessa talk. +1 Signal`)}}}},
everett:{run:async p=>{const t=maxBy(foes(p),q=>q.gold)[0];if(t&&t.gold){const n=Math.min(2,t.gold);gold(t,-n);gold(p,n);L(`${p.name}: Everett Fox takes ${n} Gold from ${t.name}`)}}},
reese:{pre:async p=>{const o=[];for(const q of G.players)for(const h of q.board)if(!is(h,'reese'))o.push({l:`${q.name}: ${h.c.name} (printed ${h.c.pres})`,v:h,c:h.c});return o.length?{h:await choose(p,'Reese Hale: whose part does she learn?',o,x=>x.slice().sort((a,b)=>b.v.c.pres-a.v.c.pres)[0])}:{}},
 run:async(p,x)=>{const me=p.board.slice().reverse().find(h=>is(h,'reese'));if(me&&x.h){me.copy=x.h;L(`${p.name}: Reese Hale learns ${x.h.c.name}'s lines`)}}},
jasper:{pre:p=>R(p,'Jasper Vane: who do you charm?'),run:async(p,x)=>{if(!x.t)return;G.jas=(G.jas||[]).concat({a:p.i,b:x.t.i,until:G.round+1});L(`${p.name} and ${x.t.name} are charmed. Challenging each other through next round costs 3 Legacy`)}}});
Object.assign(HP,{philippa:{pre:p=>R(p,'Philippa Sloane: whose next five cards does she arrange?',r=>r.deck.length),run:async(p,x)=>{if(!x.t)return;if(p.ai){const d=x.t.deck,k=Math.min(5,d.length),top=d.splice(d.length-k,k);top.sort((a,b)=>(b.pres||0)-(a.pres||0));d.push(...top)}else await reorder(p,x.t.deck,5);L(`${p.name}: Philippa Sloane arranges ${x.t.name}'s future`)}}});
Object.assign(HP,{severin:{run:async p=>{const x=await RH(p,'The Warden: Exile which Heir? (4 Presence or less)',(t,h)=>pres(t,h)<=4&&!is(h,'augustus'));if(x){G.exBy=p;try{await exile(x.t,x.h)}finally{G.exBy=null}L(`${p.name}: the Warden counts ${x.h.c.name} out`)}}}});
Object.assign(HP,{mabel:{run:async p=>{const fs=foes(p).filter(r=>r.set.length);const v=fs.length?await choose(p,'Mabel Kincaid: tell what she knows, or keep the secret?',[{l:'Every rival discards their face-down cards',v:'t'},{l:'Keep the secret: gain 2 Legacy',v:'k'}],o=>fs.reduce((n,r)=>n+r.set.length,0)>=2?o[0]:o[1]):'k';if(v==='t'){let n=0;for(const r of fs){if(hid(r,'set'))continue;if(typeof ariGuard==='function'&&ariGuard(r))continue;n+=r.set.length;r.set.forEach(x=>r.disc.push(x.c));r.set.length=0}L(`${p.name}: Mabel Kincaid tells it all. ${n} face-down card${n===1?'':'s'} discarded`)}else gain(p,2,'Mabel Kincaid keeps the secret')}}});
async function tidy(p){const o=foes(p).filter(r=>r.deck.length);if(!o.length)return;const x=await R(p,'Henrietta Pruitt: whose deck does she tidy?',r=>r.deck.length);const t=x&&x.t;if(!t||!t.deck.length)return;const c=t.deck[t.deck.length-1];await info(p,`Top of ${t.name}'s deck`,'Henrietta has a look.',[c]);if(await ask(p,`Send ${c.name} to the bottom of ${t.name}'s deck?`,c,()=>c.type==='Heir'&&c.pres>=3)){t.deck.pop();t.deck.unshift(c);L(`${p.name}: Henrietta tidies ${t.name}'s deck`)}}
async function startHooks(p){if(p.g.under&&G.round>p.g.under.round){if(!p.g.under.hit){sig(p,-2);draw(p);L(`Under the Bridge: nobody found ${p.name}. -2 Signal and a card`)}p.g.under=null}if(p.g.escrow&&G.round>p.g.escrow.round){const r=G.players[p.g.escrow.t];p.g.escrow=null;if(r&&p.gold>r.gold)gain(p,3,'Escrow');}if(has(p,'henrietta'))await tidy(p);for(const h of p.board)if(is(h,'skye')){const v=await choose(p,'Skye Bellamy: which Bloodline is she today?',['Obsidian','Velo','Nyra','Concord'].map(b=>({l:b,v:b})),o=>o.find(z=>z.v===p.bl)||o[0]);h.skye=v;L(`${p.name}: Skye Bellamy counts as ${v} until next turn`)}}
async function wendellBets(a,ah,d,dh){G.r.bets=[];for(const q of alive()){if(!has(q,'wendell')||q.gold<1)continue;const av=pres(a,ah),dv=pres(d,dh);const v=await choose(q,`Wendell Ames: bet on ${a.name}'s ${ah.c.name} (${av}) vs ${d.name}'s ${dh.c.name} (${dv})?`,[{l:'No bet',v:0}].concat([1,2,3].filter(n=>n<=q.gold).flatMap(n=>[{l:`Bet ${n} on ${a.name}`,v:'a'+n},{l:`Bet ${n} on ${d.name}`,v:'d'+n}])),o=>{const n=Math.min(2,q.gold);const side=av>dv?'a':'d';return o.find(z=>z.v===side+n)||o[0]},true);if(!v)continue;const n=+v.slice(1);gold(q,-n);G.r.bets.push({q,side:v[0],n});L(`${q.name}: Wendell Ames puts ${n} Gold on ${v[0]==='a'?a.name:d.name}`)}}
function settleBets(aWon){for(const b of (G.r.bets||[])){if((b.side==='a')===aWon){gold(b.q,b.n*2);L(`${b.q.name}: Wendell's bet pays ${b.n*2} Gold`)}else L(`${b.q.name}: Wendell loses the bet`)}G.r.bets=[]}
const ACT={
ixa:{n:'Look at a face-down card',aim:1,look:1,can:p=>rivals(p).some(r=>r.set.length),pre:async p=>{const x=await R(p,"Look at whose face-down card?",r=>r.set.length);if(!x)return null;x.s=await pickSet(p,x.t,'Which card?');return x.s?x:null},run:async(p,x)=>{if(hid(x.t,'set'))return;x.s.known=1;await info(p,`${x.t.name}'s face-down card`,'',[x.s.c])},ai:()=>false},
marisol:{n:'Draw 2, discard 1',can:()=>true,run:async p=>{draw(p,2);const c=await pickCard(p,'Discard one card',p.hand);if(c){rm(p.hand,c);p.disc.push(c)}},ai:()=>true},
tamsin:{n:'Name a card to take',can:p=>rivals(p).some(r=>r.hand.length),pre:async p=>{const x=await R(p,'Search whose hand?',r=>r.hand.length);if(!x)return null;x.id=p.ai?pickR(x.t.hand.concat(pickR(Object.values(C)))).id:await nameCard(p,`Name a card. If ${x.t.name} is holding it, you take it.`);return x},run:async(p,x)=>{const c=x.t.hand.find(c=>c.id===x.id);if(c){rm(x.t.hand,c);p.hand.push(c);L(`${p.name}: Tamsin Reed takes ${c.name} from ${x.t.name}`)}else L(`${p.name}: Tamsin Reed names ${C[x.id].name}. ${x.t.name} isn't holding it`)},ai:()=>Math.random()<.5},
zara:{n:'Move 1 Signal to a rival',aim:1,sigup:1,can:p=>p.signal>0,pre:p=>R(p,'Push 1 Signal onto who?'),run:async(p,x)=>{sig(p,-1);sig(x.t,1)},ai:p=>p.signal>=2},
dex:{n:'Swap a face-down card',can:p=>!p.ai&&p.set.length&&p.hand.some(c=>c.type==='Glitch'||c.type==='Cover-Up'),run:async p=>{const s=await pickSet(p,p,'Swap out which face-down card?');if(!s)return;const c=await U(p).cards('Swap in which card?',p.hand.filter(c=>c.type==='Glitch'||c.type==='Cover-Up'),{pick:true});rm(p.hand,c);p.hand.push(s.c);s.c=c;s.known=1;s.shown=0},ai:()=>false},
sable:{n:'See the next Event',can:p=>!p.ai&&G.events.length,run:async p=>info(p,'Next Event','Sable Knight sees what is coming next round.',[C[G.events[G.events.length-1]]]),ai:()=>false},
celeste:{n:'Give 2 Gold for safety',can:p=>p.gold>=2,pre:p=>R(p,"Give 2 Gold to who? They can't Challenge you this round."),run:async(p,x)=>{gold(p,-2);gold(x.t,2);block(x.t,p)},ai:p=>p.gold>=7}};
ACT.ezra=Object.assign({},ACT.dex,{n:'Swap a face-down card'});ACT.andre={n:'Pay 1 Gold, lower Signal by 1',can:p=>p.gold>=1&&p.signal>0,run:async p=>{gold(p,-1);sig(p,-1)},ai:p=>p.signal>=5&&p.gold>=2};ACT.seraphine={n:"Look at a rival's hand and expose it",can:p=>rivals(p).some(r=>r.hand.length),run:async p=>{const x=await R(p,'Seraphine: whose hand?',r=>r.hand.length);if(x){await seeHand(p,x.t);sig(x.t,2);L(`${p.name}: Seraphine Dubois exposes ${x.t.name}`)}},ai:p=>true};
ACT.odette={n:'Move the King (once per game)',can:p=>!p.g.odette&&!!kingHolder(),run:async p=>{const opts=alive().map(q=>({l:q.name,v:q.i}));const v=await choose(p,'Move the King to who?',opts,()=>maxBy(rivals(p),q=>q.legacy)[0].i);const t=G.players[v];const h=kingHolder();if(t&&h&&t!==h){setKing(t);p.g.odette=1;L(`${p.name}: Odette Marchand sends the King to ${t.name}`)}},ai:p=>{const h=kingHolder();return h===p}};
ACT['mother-abernathy']={n:'See the next Event',can:p=>!p.ai&&G.events.length,run:async p=>info(p,'Next Event','Mother Abernathy already knows what is coming next round.',[C[G.events[G.events.length-1]]]),ai:()=>false};
ACT.nadira={n:'Cipher Swap',can:p=>p.set.length&&rivals(p).some(r=>r.set.length),pre:async p=>{const x=await R(p,'Cipher Swap: trade face-down cards with whom?',r=>r.set.length);if(!x)return null;x.mine=p.ai?pickR(p.set):await choose(p,'Which of your face-down cards goes?',p.set.map(s=>({l:s.c.name,v:s,c:s.c})));return x.mine?x:null},
 run:async(p,x)=>{const t=x.t;if(!t.set.length||!p.set.includes(x.mine))return;if(hid(t,'set'))return;const th=pickR(t.set);p.set[p.set.indexOf(x.mine)]={c:th.c,known:false,off:G.round};t.set[t.set.indexOf(th)]={c:x.mine.c,known:false,off:G.round};L(`${p.name}: Margaux Vane swaps a face-down card with ${t.name}. Neither of them knows what they're holding now`)},ai:p=>Math.random()<.5};
ACT.octavia={n:'Guess a card type in a hand',can:p=>rivals(p).some(r=>r.hand.length),pre:async p=>{const x=await R(p,'Octavia Price: whose hand is she talking about?',r=>r.hand.length);if(!x)return null;x.k=await choose(p,'What kind of card is in there?',['Heir','Move','Glitch','Cover-Up'].map(k=>({l:k,v:k})),o=>{const t=x.t;const f=k=>t.hand.filter(c=>c.type===k).length;return o.slice().sort((a,b)=>f(b.v)-f(a.v))[0]});return x},run:async(p,x)=>{const t=x.t;if(!t)return;const hit=t.hand.some(c=>c.type===x.k);if(hit){sig(t,1);L(`Octavia Price was right. ${t.name} has a ${x.k}. +1 Signal`)}else{sig(p,1);L(`Octavia Price was wrong. ${p.name} +1 Signal`)}},ai:p=>Math.random()<.5};
ACT.jade={n:'Arrange your top 3 cards',can:p=>!p.ai&&p.deck.length>1,run:async p=>reorder(p,p.deck,3),ai:()=>false};
const actsOf=h=>[h.c.id].concat(h.inh||[]).map(id=>Object.keys(ACT).find(k=>id.startsWith(k))).filter(Boolean);
async function useAct(p,h,k){const A=ACT[k];h.used=h.used||{};if(h.used[k]===G.round||!A.can(p))return false;const x=A.pre?await A.pre(p):{};if(!x)return false;h.used[k]=G.round;L(`${p.name}: ${h.c.name} uses "${A.n}"`);
 if(A.aim)await resolve({o:p,c:h.c,kind:'Ability',t:x.t,look:A.look,sigup:A.sigup,run:()=>A.run(p,x)});else await A.run(p,x);UI.render();return true}

const costOf=(p,c)=>Math.max(0,c.cost-(c.type==='Glitch'&&has(p,'nova')?1:0)-(c.type==='Move'&&has(p,'darius')?1:0));
function canPlay(p,c){if(p.r.redtape)return'Red Tape: no more cards this turn';if(c.id===KING)return'You cater to the King. You cannot play him.';if((p.r.cards||0)>=1&&hasKing(p))return'The King allows you 1 card a turn';if(TRIG[c.id]&&c.type!=='Heir')return'Only plays as a chain Trigger';if(G.r.black===c.id&&G.r.blackBy!==p.i)return'Blacklisted this round';if(p.gold<costOf(p,c))return'Not enough Gold';
 if(c.type==='Heir'&&p.r.phase&&p.r.phase!=='recruit')return"Heirs come first. You're past Recruit this turn.";if(c.type!=='Heir'&&p.r.phase==='challenge')return"You're in Challenges now. No more Moves or face-down cards this turn.";
 if(c.type==='Heir'){if(p.r.heir)return'One Heir per turn';if(p.board.length>=3)return'Your board is full (3 Heirs)';if(p.r.detained)return"Detained: you can't play Heirs this round"}
 else if(c.type==='Move'){if(G.r.noMoves)return'No Moves for the rest of this round';if(eoOn('moves',p))return'Executive Order: no Moves this round';if(c.id==='phase-shift')return'Plays from your hand when you are Challenged'}
 else if(G.r.curfew)return'Curfew: no face-down cards this round';else if(eoOn('set',p))return'Executive Order: no face-down cards this round';else if(p.set.length>=2)return'Both face-down slots are full';return''}
const COMBOS=[
 {id:'full-file',name:'The Full File',bl:'Nyra',req:[['play','dossier'],['play','open-book']],leg:4,txt:'+4 Legacy and draw 1 card.',fx:p=>draw(p)},
 {id:'pattern-lock',name:'Pattern Lock',bl:'Nyra',req:[['board','micah-stone-pattern-reader'],['play','cold-read']],leg:3,txt:'+3 Legacy and lower your Signal by 1.',fx:p=>sig(p,-1)},
 {id:'leak-shred',name:'Leak and Shred',bl:'Nyra',req:[['play','the-leak'],['play','redacted']],leg:3,txt:'+3 Legacy.'},
 {id:'foundation',name:'Foundation',bl:'Obsidian',req:[['play','cornerstone'],['play','earl-mabry-the-ironworker']],leg:3,txt:'+3 Legacy and your Heirs get +1 Presence this round.',fx:p=>p.board.forEach(h=>h.tmp+=1)},
 {id:'fortress',name:'Fortress',bl:'Obsidian',req:[['play','stronghold'],['play','hold-the-line']],leg:4,txt:'+4 Legacy.'},
 {id:'scorched-earth',name:'Scorched Earth',bl:'Obsidian',req:[['play','burning-bridge'],['play','molten-floor']],leg:3,txt:'+3 Legacy and the rival with the most Legacy loses 2.',fx:p=>{const t=maxBy(foes(p),q=>q.legacy)[0];if(t)gain(t,-2,'Scorched Earth')}},
 {id:'clean-getaway',name:'Clean Getaway',bl:'Velo',req:[['play','back-alley-route'],['play','phase-shift']],leg:3,txt:'+3 Legacy and lower your Signal by 1.',fx:p=>sig(p,-1)},
 {id:'ghost-run',name:'Ghost Run',bl:'Velo',req:[['board','seyo-ghost-runner'],['play','ghost-protocol']],leg:3,txt:'+3 Legacy and draw 1 card.',fx:p=>draw(p)},
 {id:'smoke-mirrors',name:'Smoke and Mirrors',bl:'Velo',req:[['play','decoys'],['play','hologram-hall']],leg:3,txt:'+3 Legacy.'},
 {id:'whip-count',name:'The Whip Count',bl:'Concord',req:[['board','josette-wren-the-whip'],['play','unanimous']],leg:4,txt:'+4 Legacy.'},
 {id:'backroom-bargain',name:'Backroom Bargain',bl:'Concord',req:[['play','back-room-deal'],['play','the-offer']],leg:3,txt:'+3 Legacy and gain 2 Gold.',fx:p=>gold(p,2)},
 {id:'order-chamber',name:'Order in the Chamber',bl:'Concord',req:[['play','point-of-order'],['play','closed-session']],leg:3,txt:'+3 Legacy.'},
 {id:'wipe-slate',name:'Wipe the Slate',bl:'Any',req:[['play','open-the-vault'],['play','clean-record']],leg:2,txt:'+2 Legacy and lower your Signal by 2.',fx:p=>sig(p,-2)},
 {id:'ghost-ledger',name:'The Ghost Ledger',bl:'Nyra',req:[['board','abraham-fields-the-last-keeper'],['play','the-last-page']],leg:3,txt:'+3 Legacy. Every rival with 6 or more Signal gains 1 more.',fx:p=>foes(p).forEach(r=>{if(r.signal>=6)sig(r,1)})},
 {id:'read-and-take',name:'Read and Take',bl:'Nyra',req:[['play','read-the-room'],['play','truth-serum']],leg:3,txt:'+3 Legacy and draw 1 card.',fx:p=>draw(p)},
 {id:'margin-note',name:'The Margin Note',bl:'Nyra',req:[['board','corwin-vane-the-archivist'],['play','the-margin']],leg:3,txt:'+3 Legacy and lower your Signal by 1.',fx:p=>sig(p,-1)},
 {id:'keepers-hours',name:"Keeper's Hours",bl:'Nyra',req:[['play','the-keepers-lamp'],['play','the-founding-record']],leg:3,txt:'+3 Legacy and draw 1 card.',fx:p=>draw(p)},
 {id:'every-name',name:'Every Name',bl:'Nyra',req:[['board','philippa-sloane-the-keeper-of-names'],['play','web-of-names']],leg:4,txt:'+4 Legacy.'},
 {id:'cold-case',name:'Cold Case',bl:'Nyra',req:[['play','cold-read'],['play','the-lineup']],leg:3,txt:'+3 Legacy and gain 1 Gold.',fx:p=>gold(p,1)},
 {id:'night-shift',name:'Night Shift',bl:'Obsidian',req:[['board','ruben-tate-the-night-pour'],['play','iron-wager']],leg:3,txt:'+3 Legacy and gain 2 Gold.',fx:p=>gold(p,2)},
 {id:'kais-beam',name:"Kai's Beam",bl:'Obsidian',req:[['board','pia-the-foundry-girl'],['play','foundation-day']],leg:4,txt:'+4 Legacy.'},
 {id:'shutdown',name:'Nine Days Dark',bl:'Obsidian',req:[['board','renata-mercer-the-eldest'],['play','strike-line']],leg:4,txt:'+4 Legacy. Every rival gains 1 Signal.',fx:p=>foes(p).forEach(r=>sig(r,1))},
 {id:'hard-hats-on',name:'Hard Hats On',bl:'Obsidian',req:[['play','hard-hat'],['play','load-test']],leg:3,txt:'+3 Legacy and your Heirs get +1 Presence this round.',fx:p=>p.board.forEach(h=>h.tmp+=1)},
 {id:'first-last-pour',name:'First Pour, Last Pour',bl:'Obsidian',req:[['play','the-first-pour'],['play','overpour']],leg:3,txt:'+3 Legacy and draw 2 cards.',fx:p=>draw(p,2)},
 {id:'union-strong',name:'Union Strong',bl:'Obsidian',req:[['play','union-dues'],['play','heavy-lifting']],leg:3,txt:'+3 Legacy and gain 2 Gold.',fx:p=>gold(p,2)},
 {id:'two-lines',name:'Two Lines, One Rope',bl:'Velo',req:[['board','sela-mercer-the-rope-splicer'],['play','double-line']],leg:3,txt:'+3 Legacy and lower your Signal by 2.',fx:p=>sig(p,-2)},
 {id:'rope-and-knife',name:'Rope and Knife',bl:'Velo',req:[['play','rope-burn'],['play','the-line-knife']],leg:3,txt:'+3 Legacy.'},
 {id:'under-and-out',name:'Under and Out',bl:'Velo',req:[['play','under-the-bridge'],['play','go-dark']],leg:3,txt:'+3 Legacy and lower your Signal by 1.',fx:p=>sig(p,-1)},
 {id:'widow-line',name:'The Widow Line',bl:'Velo',req:[['board','kai-mercer-the-relay-runner'],['play','the-widow']],leg:4,txt:'+4 Legacy.'},
 {id:'light-fingers',name:'Light Fingers',bl:'Velo',req:[['play','lift'],['play','sleight-of-hand']],leg:3,txt:'+3 Legacy and draw 1 card.',fx:p=>draw(p)},
 {id:'wrapper-trail',name:'The Wrapper Trail',bl:'Velo',req:[['play','honey-candy'],['play','two-full-turns']],leg:3,txt:'+3 Legacy and lower your Signal by 1.',fx:p=>sig(p,-1)},
 {id:'bought-paid',name:'Bought and Paid For',bl:'Concord',req:[['play','payoff'],['play','escrow']],leg:3,txt:'+3 Legacy and gain 2 Gold.',fx:p=>gold(p,2)},
 {id:'point-taken',name:'Point Taken',bl:'Concord',req:[['play','point-of-order'],['play','overruled']],leg:3,txt:'+3 Legacy. Every rival loses 1 Legacy.',fx:p=>foes(p).forEach(r=>gain(r,-1,'Point Taken'))},
 {id:'ophelias-rule',name:"Ophelia's Rule",bl:'Concord',req:[['board','ophelia-grant-the-chair'],['play','arbitration']],leg:4,txt:'+4 Legacy.'},
 {id:'lorraines-seal',name:"Lorraine's Seal",bl:'Concord',req:[['board','lorraine-merriweather-the-chief-of-staff'],['play','injunction']],leg:4,txt:'+4 Legacy.'},
 {id:'earmarked',name:'Earmarked',bl:'Concord',req:[['play','earmark'],['play','quid-pro-quo']],leg:3,txt:'+3 Legacy and gain 2 Gold.',fx:p=>gold(p,2)},
 {id:'palace-night',name:'The Palace at One',bl:'Concord',req:[['play','the-blue-coat'],['play','linen-storage']],leg:4,txt:'+4 Legacy and draw 1 card.',fx:p=>draw(p)},
 {id:'odiles-daughter',name:"Odile's Daughter",bl:'Any',req:[['play','odiles-locket'],['play','the-note-in-her-hand']],leg:4,txt:'+4 Legacy and draw 1 card.',fx:p=>draw(p)},
 {id:'the-long-climb',name:'The Long Climb',bl:'Any',req:[['play','the-tether'],['play','the-old-key']],leg:3,txt:'+3 Legacy and lower your Signal by 2.',fx:p=>sig(p,-2)},
 {id:'lunch-for-wren',name:'Lunch for Wren',bl:'Any',req:[['board','maya-langley-the-medic'],['play','blue-lunch-tin']],leg:3,txt:'+3 Legacy and lower your Signal by 1.',fx:p=>sig(p,-1)}];
const TWINS=[['tasha-toles','vernon-toles','The Toles'],['lionel-tolliver','clarence-tolliver','The Tollivers']];
const TWIN_TXT='Two sets of twins were split up and raised in different Bloodlines. When both twins hit the table in the same round, the Arbiter calls a Reunion. Each owner secretly picks Embrace or Betray. Both Embrace: each scores +3 Legacy and loses 1 Signal. One Betrays: the betrayer takes 5 Legacy, the other loses 3. Both Betray: both twins are Exiled and both owners gain 2 Signal.';
async function checkTwins(p,h){const pr=TWINS.find(t=>is(h,t[0])||is(h,t[1]));if(!pr)return;const other=is(h,pr[0])?pr[1]:pr[0];G.r.twins=G.r.twins||[];if(G.r.twins.includes(pr[2]))return;
 const hit=G.players.filter(q=>!q.out).map(q=>({q,t:q.board.find(x=>is(x,other)&&x.round===G.round)})).find(z=>z.t);
 if(!hit){G.called=G.called||[];if(G.called.includes(pr[2]))return;for(const q of G.players.filter(q=>!q.out&&q!==p)){let c=q.deck.find(c=>c.id.startsWith(other))||q.disc.find(c=>c.id.startsWith(other));if(!c)continue;rm(q.deck,c)||rm(q.disc,c);q.hand.push(c);G.called.push(pr[2]);L(`${pr[2]}: blood calls. ${q.name} pulls ${c.name} into hand`);if(await ask(q,`Blood calls. ${h.c.name} just hit the table and their twin ${c.name} jumps into your hand. Play ${c.name.split(',')[0]} right now for free and trigger a Reunion?`,c,()=>Math.random()<.85)){rm(q.hand,c);const qh={c,mod:0,tmp:0,round:G.round};q.board.push(qh);L(`${q.name}: answers the call and plays ${c.name}`);await UI.flash(c,`${q.name} answers with the twin`);checkBonds(q);return checkTwins(q,qh)}break}return}G.r.twins.push(pr[2]);const q=hit.q,qh=hit.t;
 L(`TWINS · ${pr[2]} are reunited: ${h.c.name} and ${qh.c.name}`);await UI.flash(h.c,`Twins! ${pr[2]} meet again`);
 if(q===p){gain(p,4,'Family Reunion');return}
 const ask2=async(x,xh,y,yh)=>choose(x,`REUNION: ${xh.c.name.split(',')[0]} meets ${yh.c.name.split(',')[0]} across the table (${y.name}). Your twin's owner chooses in secret too. Both Embrace: +3 Legacy each, -1 Signal. One Betrays: betrayer +5, the other -3. Both Betray: both twins Exiled, +2 Signal each.`,[{l:'Embrace',v:'e',c:xh.c},{l:'Betray',v:'b',c:xh.c}],o=>Math.random()<(x.legacy>y.legacy+6?.55:.35)?'b':'e');
 const a=await ask2(p,h,q,qh),b=await ask2(q,qh,p,h);(p.g.twins=p.g.twins||0,q.g.twins=q.g.twins||0);p.g.twins++;q.g.twins++;
 const nm=x=>x==='e'?'Embrace':'Betray';L(`${p.name} chose ${nm(a)}. ${q.name} chose ${nm(b)}.`);
 if(a==='e'&&b==='e'){gain(p,3,'Twins embrace');gain(q,3,'Twins embrace');sig(p,-1);sig(q,-1)}
 else if(a==='b'&&b==='b'){await exile(p,h);await exile(q,qh);sig(p,2);sig(q,2);L(`${pr[2]} turn on each other. Both are Exiled.`)}
 else{const[bt,vt]=a==='b'?[p,q]:[q,p];gain(bt,5,'Twin betrayal');gain(vt,-3,'betrayed by a twin')}
 const txt=`${p.name} chose ${nm(a)}. ${q.name} chose ${nm(b)}.`;for(const x of [p,q])await info(x,`Reunion: ${pr[2]}`,txt,[h.c,qh.c]);UI.render()}
async function infiltrate(x,y,c){rm(x.disc,c);rm(x.hand,c);if(has(y,'zuri')){x.hand.push(c);return}let bump='';if(y.board.length>=3){const v=await choose(y,'Arielle needs a seat. Which of your Heirs goes back to your hand?',y.board.map(h=>({l:`${h.c.name} (${pres(y,h)})`,v:h,c:h.c})),o=>o.slice().sort((a,b)=>pres(y,a.v)-pres(y,b.v))[0]);if(v){rm(y.board,v);y.hand.push(v.c);bump=` ${v.c.name} goes back to ${y.name}'s hand to make room.`}}
 y.board.push({c,mod:0,tmp:0,ari:{owner:x.i,rounds:0}});L(`${x.name}: Arielle Sinclair flips face up and Infiltrates ${y.name}'s board`);await UI.flash(c,`Arielle Infiltrates ${y.name}`);
 for(const z of G.players)if(!z.ai)await info(z,'Arielle Infiltrates',`${x.name} flips Arielle Sinclair. She now sits on ${y.name}'s board as their Heir, and ${y.name} can't Challenge her.${bump} Nobody knows when she'll turn.`,[c]);UI.render()}
async function ariDeal(a,b){for(const [x,y] of [[a,b],[b,a]]){const s=x.set.find(z=>z.c.id===ARI);if(!s||has(y,'zuri'))continue;
 if(await ask(x,`${y.name} just made a deal with you. Flip Arielle and Infiltrate their board?`,s.c,()=>y.legacy>=x.legacy-4)){rm(x.set,s);await infiltrate(x,y,s.c);return}}}
async function ariBetray(p){if(p.g.ariDone)return;for(const y of alive()){if(y===p)continue;const h=y.board.find(z=>z.ari&&z.ari.owner===p.i);if(!h)continue;
 const n=h.ari.rounds;const last=G.round>=G.rounds;if(!await ask(p,`Betray now? Arielle has been on ${y.name}'s board for ${n} round${n===1?'':'s'}. Take her back and ${y.name} loses Legacy for every round she stayed.`,h.c,()=>n>=3||(last&&n>=1)))return;
 p.g.ariDone=1;const memHere=has(p,'darnell'),memThere=y.board.find(z=>is(z,'darnell'));
 if(memThere&&!memHere){const mine=dBl()===p.bl;L(`Arielle turns. Memphis Blake is on ${y.name}'s board. His true Bloodline: ${dBl()}`);
  if(!mine){await exile(y,h);if(y.board.includes(h))rm(y.board,h);L('Memphis chooses his brother and exposes Arielle. She is Exiled');for(const z of G.players)if(!z.ai)await info(z,'Memphis exposes her',`Memphis Blake's true Bloodline is ${dBl()}. He chooses his brother and exposes Arielle. She is Exiled and nothing happens to ${y.name}.`,[h.c,memThere.c]);UI.render();return}
  rm(y.board,memThere);if(p.board.length<3)p.board.push({c:memThere.c,mod:0,tmp:0});else p.hand.push(memThere.c);L(`Memphis's true Bloodline is ${dBl()}. He lets her go and leaves with her`)}
 const per=memHere?3:2,loss=per*n;rm(y.board,h);if(p.board.length<3)p.board.push({c:h.c,mod:0,tmp:0});else p.hand.push(h.c);gain(y,-loss,'Arielle\'s betrayal');
 let kt='';if(hasKing(y)){setKing(p);kt=' The King leaves with her.'}
 L(`${p.name}: Arielle Betrays ${y.name}. ${y.name} loses ${loss} Legacy.${kt}`);await UI.flash(h.c,`Arielle betrays ${y.name}`);
 for(const z of G.players)if(!z.ai)await info(z,'Arielle Betrays',`Arielle Sinclair was never ${y.name}'s. She goes back to ${p.name}, and ${y.name} loses ${loss} Legacy (${per} for each of ${n} round${n===1?'':'s'}).${kt}${memThere?' Memphis Blake chose her and left with her.':''}`,[h.c]);UI.render();return}}
function ariGuard(t){if(!hasKing(t)||!t.set.some(z=>z.c.id===ARI))return false;const p=G.cur;if(!p||p===t)return false;sig(p,RAID);L(`${p.name} pried at the King's favorite. The Order is coming for ${p.name}`);
 if(!p.ai)info(p,"The King's favorite",`${t.name} holds the King, and you tried to look at something he protects. Your Signal jumps to ${RAID}: the Order raids you at the end of the round.`,[]);return true}
async function checkDouble(p,h){if(!is(h,'darnell'))return;if(G.kingAt==null)return;await twoFaces(p,h,G.players[G.kingAt])}
async function kingDouble(){if(G.twoFaces||G.kingAt==null)return;const K=G.players[G.kingAt];for(const q of alive()){const dh=q.board.find(x=>is(x,'darnell'));if(dh){await twoFaces(q,dh,K);return}}}
async function twoFaces(D,dh,K){if(G.twoFaces||!K||!C[KING])return;G.twoFaces=1;const ins=inspHolder();
 const m=(ins&&(ins===D||ins===K))?'order':(D.bl===dBl()||K.bl===dBl())?'blood':(D===K||G.r.pacts.has(pk(D,K)))?'reunion':'strangers';let t,txt;
 if(m==='order'){t='Brothers. The Order knows.';txt=`Memphis Blake is the King's secret brother, and the Inspector just figured it out. The Order makes him disappear: Memphis is Exiled and ${D.name} gains 3 Signal.`;await exile(D,dh);sig(D,3)}
 else if(m==='blood'){t='Brothers. The one who got away.';txt=`Memphis Blake is the King's brother. Their mother escaped the Order with him and raised him in hiding with another Bloodline. ${D.name} gains 3 Legacy and lowers their Signal by 3. ${K.name===D.name?'':K.name+' gains 2 Signal as the palace scrambles to hide it.'}`;gain(D,3,'the secret brother');sig(D,-3);if(K!==D)sig(K,2)}
 else if(m==='reunion'){t='Brothers, reunited.';txt=D===K?`Memphis Blake and the King are brothers, and they're both with ${D.name}. ${D.name} draws 2 and gains 2 Legacy.`:`Memphis Blake and the King are brothers. ${D.name} and ${K.name} are in a pact, so the family reunites: each draws 2.`;draw(D,2);if(D===K)gain(D,2,'the reunion');else draw(K,2)}
 else{t='Brothers. Nobody knows yet.';txt='Memphis Blake has the King\'s face. Nobody at this table knows they\'re brothers yet. Nothing happens, for now.'}
 L(`TWO FACES · ${t}`);await UI.flash(C[KING],`Two faces: ${t}`);for(const z of G.players)if(!z.ai)await info(z,`Two faces: ${t}`,txt,[C[KING],dh.c]);UI.render()}
const STREAK={name:'Bloodline Streak',txt:'Play 3 cards from your own Bloodline in one turn: +2 Legacy (once per turn).'};
const reqOk=(p,[k,id])=>k==='play'?(p.r.played||[]).includes(id):p.board.some(h=>h.c.id===id);
function comboHint(p,c){return COMBOS.some(cb=>cb.req.some(r=>r[0]==='play'&&r[1]===c.id)&&!(p.r.combos||[]).includes(cb.id)&&cb.req.every(r=>(r[0]==='play'&&r[1]===c.id)||reqOk(p,r)))}
async function checkCombos(p){p.r.combos=p.r.combos||[];
 for(const cb of COMBOS){if(p.r.combos.includes(cb.id)||!cb.req.every(r=>reqOk(p,r)))continue;p.r.combos.push(cb.id);p.g.comboCount=(p.g.comboCount||0)+1;
  gain(p,cb.leg,'Combo: '+cb.name);if(cb.fx)cb.fx(p);L(`${p.name}: COMBO · ${cb.name}`);const last=C[cb.req[cb.req.length-1][1]];await UI.flash(last,`Combo! ${p.name} hits ${cb.name}`);UI.render()}
 if(!p.r.streak&&(p.r.played||[]).filter(id=>C[id]&&!(C[id].from&&!(p.g.proven||[]).includes(id))&&(C[id].bl===p.bl||C[id].bl2===p.bl||id==='zuri-adebayo-the-first-heir'||(id==='darnell-fisk-the-kingpin'&&dBl()===p.bl))).length>=3){p.r.streak=1;p.g.comboCount=(p.g.comboCount||0)+1;gain(p,2,'Bloodline Streak');L(`${p.name}: COMBO · Bloodline Streak`)}}
async function play(p,c){const ok=await play0(p,c);if(ok!==false){if(G.cur===p&&p.r.phase&&p.r.phase!=='challenge')p.r.phase='scheme';if(c.type==='Move'&&c.id!=='ghostwritten')G.r.lastMove={id:c.id,p};if(PERK.ol&&p.bl==='Obsidian'&&c.type!=='Heir'&&(PERK.ol===1||c.type!=='Move')&&c.leg)gain(p,1,'Built to Last');if(PERK.v&&p.bl==='Velo'&&c.type==='Move'){p.r.vm=(p.r.vm||0)+1;if(G.mode==='starter'){gain(p,2,'Velo speed');gold(p,1)}else if(PERK.v>=2&&p.r.vm>=2)gain(p,1,'Velo speed');if(p.r.vm===3&&PERK.v<3)sig(p,1)}(p.r.played=p.r.played||[]).push(c.id);if(c.type==='Heir'||c.type==='Move')for(const r of rivals(p))if(!r.out&&r.g.corwin===c.id&&has(r,'corwin')){gain(r,2,'Corwin Vane');sig(p,1);L(`Corwin Vane wrote that one down`)}await checkCombos(p)}await flushT();return ok}
async function onSet(p){for(const r of rivals(p)){if(has(r,'constance')&&!r.r.cons){r.r.cons=1;gold(r,1);L(`Constance Pryor takes note. ${r.name} +1 Gold`)}
 const sn=r.set.find(s=>s.c.id==='snitch-line'&&s.off!==G.round);if(sn&&!has(p,'josephine')&&await ask(r,`${p.name} just set a card face down. Flip Snitch Line?`,sn.c)){rm(r.set,sn);r.disc.push(sn.c);L(`${r.name}: flips Snitch Line`);await UI.flash(sn.c,`${r.name} flips Snitch Line`);
  if(!hid(p,'set')){p.set.forEach(s=>s.shown=1);sig(p,p.set.length);L(`Snitch Line: ${p.name}'s ${p.set.length} face-down card${p.set.length===1?'':'s'} revealed`)}gain(r,sn.c.leg,'Snitch Line')}}}
async function play0(p,c){if(canPlay(p,c))return false;if(c.id===ARI&&await ask(p,'Set Arielle face down instead? She waits with your Glitches and Cover-Ups until a rival Challenges you or makes a deal with you.',c,()=>true)){rm(p.hand,c);p.set.push({c,known:!p.ai});p.r.cards++;L(`${p.name}: sets a card face down`);UI.render();return true}rm(p.hand,c);
 if(c.type==='Glitch'||c.type==='Cover-Up'){gold(p,-costOf(p,c));p.set.push({c,known:!p.ai});p.r.cards++;L(`${p.name}: sets a card face down`);await onSet(p);
  rivals(p).forEach(r=>{if(c.type==='Glitch'&&has(r,'kaiden'))draw(r);if(has(r,'silas'))sig(r,-1)});for(const r of rivals(p))if(has(r,'julien')&&!r.ai)await U(r).info(`Julien Vane reads ${p.name}'s card`,'',[c]);UI.render();return true}
 const second=++p.r.cards===2;
 if(c.type==='Heir'){gold(p,-costOf(p,c));const h={c,mod:0,tmp:0,round:G.round};if(p.g.bloom===c.id){h.mod+=2;p.g.bloom=null;L(`Genesis Bloom: ${c.name} comes back stronger. +2 Presence`)}p.board.push(h);p.r.heir=1;if(p.r.yvette&&!is(h,'yvette')){h.tmp+=2;p.r.yvette=0;L(`Yvette's work: ${c.name} gets +2 Presence this round`)}for(const r of rivals(p))if(has(r,'benny')&&!r.r.benny&&!r.out){r.r.benny=1;h.snared=G.round;L(`${r.name}: Benny Alvarez has ${c.name}'s keys. It can't Challenge this round`)}L(`${p.name}: plays ${c.name}`);if(p.ai||G.online)await UI.flash(c,`${p.name} plays ${c.name}`);
  const H=HP[Object.keys(HP).find(k=>c.id.startsWith(k))];const x=(H&&H.pre?await H.pre(p):null)||{};
  await resolve({o:p,c,kind:'Heir',second,t:null,run:async()=>{if(H)await H.run(p,x)}});checkBonds(p);if(c.from){const q=rivals(p).find(r=>r.bl===c.from&&!r.out&&r.hand.length);if(q){L(`${c.name.split(',')[0]} crossed from ${c.from} and still knows its secrets. ${p.name} sees ${q.name}'s hand`);if(!p.ai)await U(p).cards(`${c.name.split(',')[0]} still knows ${c.from}. ${q.name}'s hand:`,q.hand,{})}}await checkTwins(p,h);await checkDouble(p,h);
  for(const r of rivals(p))if(!r.ai&&has(r,'kendra')&&!hid(p,'hand'))await U(r).info(`Kendra Cole sees ${p.name}'s hand`,'',p.hand);
  UI.render();return true}
 const m=M[c.id],x=m.pre?await m.pre(p):{};if(!x){p.hand.push(c);p.r.cards--;if(!p.ai)await U(p).info('No valid target',`${c.name} has nothing to aim at right now.`);return false}
 gold(p,-costOf(p,c));p.disc.push(c);L(`${p.name}: plays ${c.name}${x.t?' on '+x.t.name:''}`);if(p.ai||G.online)await UI.flash(c,`${p.name} plays ${c.name}${x.t?' on '+(x.t.name==='You'?'you':x.t.name):x.h&&x.h.c?' on '+x.h.c.name.split(',')[0]:''}`);
 if(!p.r.tia&&has(p,'tia')){p.r.tia=1;sig(p,-1)}
 for(const r of rivals(p))if(!r.ai&&has(r,'micah')&&p.deck.length)L(`Micah Stone sees the top of ${p.name}'s deck: ${p.deck[p.deck.length-1].name}`);
 await resolve({o:p,c,kind:'Move',second,t:m.aim?x.t:null,heir:m.heir,look:m.look,sigup:m.sigup,run:()=>m.run(p,x)});UI.render();return true}

/* ---------- secret families (never shown to players) ---------- */
const FAMILY={  'The Harringtons':{'walter-harrington-the-retired-clerk':['blythe-harrington-the-clerk','muffy-harrington-the-hoa-president'],'muffy-harrington-the-hoa-president':['chip-harrington-the-nepo-baby','tinsley-harrington-the-influencer']},  'The Reigns':{'severin-reign-the-warden':['amara-reign-the-princess']},
 'The Vanes':{'~vane':['odessa-vane-the-whisper','desmond-price-silent-partner','marisol-hart-the-architect','beatrice-sloane-the-collector'],
  'odessa-vane-the-whisper':['dela-voss-whisper-broker','kaiden-rue-the-listener','jade-vane-the-grandmaster','quinn-archer-the-shade','aurelia-vane-the-expectant-heir','nadira-vex-the-cipher-witch'],
  'desmond-price-silent-partner':['tamsin-reed-the-analyst','micah-stone-pattern-reader','kendra-cole-rooftop-eye'],
  'marisol-hart-the-architect':['soren-vale-the-cartographer','simone-darrow-the-mirror','langston-moore-the-mapmaker'],
  'beatrice-sloane-the-collector':['noelle-grier-the-archivist','sienna-park-the-insider']},
 'The Graves':{'ondine-graves-the-matriarch':['obanor-iron-crown','garrison-pike-the-old-guard','naomi-pierce-the-inheritor','saffi-mbeki-the-ghost-mechanic'],
  'obanor-iron-crown':['isaiah-cole-heir-apparent','reva-stone-shield-captain','sloane-avery-the-defector'],
  'garrison-pike-the-old-guard':['thaddeus-gray-the-foreman','amos-tate-the-welder','earl-mabry-the-ironworker'],
  'naomi-pierce-the-inheritor':['junie-kade-spark-smith','josette-wren-the-whip']},
 'The Foxes':{'~fox':['imara-fox-the-runners-voice','gloria-ames-the-city-planner'],
  'imara-fox-the-runners-voice':['seyo-ghost-runner','pace-the-blur','rook-ellis-night-courier','rhys-okafor-the-phantom-runner'],
  'gloria-ames-the-city-planner':['lyric-shaw-skyline-racer','sable-knight-the-navigator','nova-banks-code-runner','tia-brooks-the-dispatcher'],
  'seyo-ghost-runner':['jasmine-reyes-the-slip','keisha-rowe-the-router'],
  'rook-ellis-night-courier':['ruby-fields-the-pathfinder','bree-coleman-the-courier'],
  'pace-the-blur':['kendrick-lane-rail-rider']},
 'The Celestines':{'mother-celestine':['ophelia-grant-the-chair','augustin-crane-the-strategist','regina-wells-the-judge','loretta-haynes-the-speaker'],
  'ophelia-grant-the-chair':['royce-hale-the-dealmaker','vivienne-sterling-the-closer'],
  'augustin-crane-the-strategist':['celeste-moreau-the-envoy','theo-marsh-the-treasurer','celia-dupree-the-banker'],
  'regina-wells-the-judge':['bernadette-hughes-the-organizer','ama-lowe-floor-leader','adwoa-langford-the-dynasty-keeper'],
  'lorraine-merriweather-the-chief-of-staff':['bianca-celestine-the-socialite']},
 'The Rowes':{'~rowe':['keisha-rowe-the-router','teo-rowe-the-runner','danielle-rowe-the-matriarch']},
 'The Mercers':{'~mercer':['pia-the-foundry-girl','kai-mercer-the-relay-runner']},
 'The Hayes':{'laurent-hayes-the-broker':['dex-calloway-the-fixer']}};
const PARENT={};for(const f of Object.values(FAMILY))for(const[p,kids]of Object.entries(f))kids.forEach(k=>PARENT[k]=p);
function kin(a,b){if(a===b)return null;const pa=PARENT[a],pb=PARENT[b];
 if(pa===b||pb===a)return'parent';if(pa&&pa===pb)return'sibling';
 if(pa&&pb&&PARENT[pa]&&PARENT[pa]===PARENT[pb])return'cousin';
 if((pb&&PARENT[pb]&&PARENT[pb]===pa)||(pa&&PARENT[pa]&&PARENT[pa]===pb))return'aunt';return null}
const kinH=(x,y)=>kin(x.c.id,y.c.id);
/* ---------- challenges ---------- */
const chalMax=p=>(G.r&&G.r.sky===p.i?1:0)+1+(has(p,'pace')?1:0)+(has(p,'gideon')?1:0)+((p.r||{}).chalMax||0);
const eoOn=(k,p)=>G.r.eo&&G.r.eo.k===k&&G.r.eo.by!==p.i;
const canChal=p=>!(p.r&&p.r.recess)&&!G.r.noChal&&!eoOn('chal',p)&&p.r.chal<chalMax(p)&&!hasKing(p);
const heirCan=(p,h)=>!is(h,'brick')&&!is(h,'walter')&&!(h.snared>=G.round);
async function knockout(p){p.out=true;p.outAt=G.ko=(G.ko||0)+1;p.board.forEach(h=>p.disc.push(h.c));p.board=[];p.set.forEach(s=>p.disc.push(s.c));p.set=[];p.marked=false;L(`${p.name}: erased by the Onyx Order. Out of the game`);UI.render();const ghost=alive().length>1;for(const q of G.players)await info(q,'Erased',q===p?(ghost?'That was your third raid. The Onyx Order erases your line. You stay in as a ghost: you can still make deals and vote in Trials, but you can no longer win.':'That was your third raid. The Onyx Order erases your line.'):`That was ${p.name==='You'?'your':p.name+"'s"} third raid. The Onyx Order erases them.${ghost?' They stay in as a ghost who can still deal and vote.':''}`)}
function targets(p){return targets0(p).filter(x=>!is(x.h,'benny')&&!x.t.r.recess)}function targets0(p){const o=[];foes(p).forEach(d=>{if(G.r.sky===d.i)return;if(G.r.block.has(p.i+'>'+d.i))return;if(has(d,'clarence')&&(d.g.broke||[]).includes(p.i))return;if(has(d,'harold')&&G.r.pacts.has(pk(p,d)))return;if(G.coal&&G.coal.r===G.round&&G.coal.a.includes(p.i)&&G.coal.a.includes(d.i))return;if(has(d,'booker')&&p.gold<1)return;const ok=d.board.filter(h=>!((is(h,'bree')||is(h,'rhys'))&&h.round===G.round)&&!is(h,'walter')&&!(is(h,'nathaniel')&&d.board.length>1)),b=ok.filter(h=>is(h,'brick'));(b.length?b:ok).forEach(h=>o.push({t:d,h}))});return o}
const evT=(ah,o)=>o;
const pickTarget=(p,ah)=>choose(p,`${ah.c.name} (${pres(p,ah)}) Challenges who?`,evT(ah,targets(p).filter(x=>!(is(ah,'kai')&&is(x.h,'pia')))).map(x=>({l:`${x.t.name}: ${x.h.c.name} (${pres(x.t,x.h)})`,v:x,c:x.h.c})),o=>o.slice().sort((a,b)=>pres(a.v.t,a.v.h)-pres(b.v.t,b.v.h))[0],true);
async function challenge(a,ah,d,dh,o={}){try{return await challenge0(a,ah,d,dh,o)}finally{await flushT()}}
async function challenge0(a,ah,d,dh,o={}){if(is(ah,'kai')&&is(dh,'pia')){L('Kai Mercer won\'t Challenge his sister');return}if(!o.free)a.r.chal++;if(has(d,'odell')&&!d.r.odell&&d.gold>=2&&await ask(d,`${a.name} is coming for your ${dh.c.name}. Pay 2 Gold and let Odell Barnes get you out of there?`,(d.board.find(x=>is(x,'odell'))||dh).c,()=>pres(d,dh)<pres(a,ah))){d.r.odell=1;gold(d,-2);L(`${d.name}: Odell Barnes pulls the car around. The Challenge is off`);return}
 if((G.jas||[]).some(j=>j.until>=G.round&&((j.a===a.i&&j.b===d.i)||(j.a===d.i&&j.b===a.i))))gain(a,-3,'broke Jasper Vane\'s charm');
 if(G.r.pacts.has(pk(a,d))&&has(d,'celine')){gain(a,-3,'crossed Celine Hayes');gain(d,3,'Celine Hayes')}
 
 const k=pk(a,d);if(G.r.pacts.has(k)){G.r.pacts.delete(k);sig(a,2);(d.g.broke=d.g.broke||[]).push(a.i);for(const q of rivals(a))if(has(q,'percival'))gain(q,3,'Percival Dunn');if(has(d,'leonard'))gain(d,3,'Leonard Pratt');const fp=d.set.find(x=>x.c.id==='fine-print');if(fp){rm(d.set,fp);d.disc.push(fp.c);gain(a,-3,'Fine Print');gain(d,3,'Fine Print');gain(d,fp.c.leg,'Fine Print');L(`${d.name}: Fine Print goes off`);await UI.flash(fp.c,`${d.name} springs Fine Print`)}L(`${a.name}: breaks the pact with ${d.name}. Word gets around: +2 Signal`)}
 if(has(d,'lenora')){sig(a,1);(d.r.chBy=d.r.chBy||[]).push(a.i);L(`Lenora Whitmore will remember this. ${a.name} +1 Signal`)}
 if(has(d,'booker')&&a.gold>=1){gold(a,-1);gold(d,1);L(`${a.name} pays Booker Nash's toll`)}
 const reva=d.board.find(h=>is(h,'reva'));if(reva&&reva!==dh&&await ask(d,`Have Reva Stone step in to defend ${dh.c.name}?`,reva.c,()=>pres(d,reva)>pres(d,dh)))dh=reva;
 if(!a.ai)await tip('attack');else if(!d.ai)await tip('defend');await wendellBets(a,ah,d,dh);L(`${a.name}: ${ah.c.name} Challenges ${d.name}'s ${dh.c.name}`);if(a.ai||G.online)await UI.flash(ah.c,`${a.name} Challenges ${d.name==='You'?'you':d.name}`);
 const noGl=!!a.r.reroute||(is(ah,'seyo')&&ah.round===G.round);a.r.reroute=0;
 const lk={o:a,kind:'Challenge',c:{name:`Challenge on ${dh.c.name}`,id:ah.c.id},t:d,heir:true,ah,dh,noGl,ab:0,burn:o.burn};lk.run=()=>fight(lk);await resolve(lk);UI.render()}
async function chalBets(a,ah,av,d,dh,dv){let ab=0,db=0;const fx={};
 for(const q of G.players)if(q!==a&&q!==d&&q.r&&q.r.sideBet&&!q.out){q.r.sideBet=0;const pick=await choose(q,`Side Bet: ${a.name}'s ${ah.c.name.split(',')[0]} (${av}) vs ${d.name}'s ${dh.c.name.split(',')[0]} (${dv}). Who wins?`,[{l:a.name,v:a},{l:d.name,v:d}],o=>av>dv?o[0]:o[1]);G.r.sb=(G.r.sb||[]).concat([[q,pick]])}
 const spring=async(p,id,msg)=>{const x=p.set.find(z=>z.c.id===id);if(!x)return null;rm(p.set,x);p.disc.push(x.c);gain(p,x.c.leg||0,x.c.name);L(`${p.name}: ${msg}`);await UI.flash(x.c,`${p.name} springs ${x.c.name}`);return x};
 if(await spring(d,'arbitration','Arbitration. Both Heirs fight at printed Presence, and nobody is Exiled'))fx.arb=1;
 if(await spring(d,'snapback','Snapback. A slack line snaps tight, +2 Presence')){db+=2;fx.sb=1}
 if(av>=5&&await spring(d,'rope-burn',`Rope Burn. ${a.name}'s Heir gets -2 and they gain 2 Signal`)){ab-=2;sig(a,2);fx.rb=1}
 for(const q of G.players)if(q.r&&q.r.ledger&&(q.r.ledgerN||0)<5&&!q.out){q.r.ledgerN=(q.r.ledgerN||0)+1;gain(q,1,'Ledger of Wagers');if(q.r.ledgerN===5){draw(q,2);L(`${q.name}: the Ledger is full. Draw 2`)}}
 if(a.r.readRoom){ab-=a.r.readRoom;L(`Read the Room: ${a.name}'s Heir fights at -${a.r.readRoom}`)}if(d.r.readRoom){db-=d.r.readRoom;L(`Read the Room: ${d.name}'s Heir fights at -${d.r.readRoom}`)}
 {const xa=has(a,'abraham'),xd=has(d,'abraham');if(xd&&!xa){ab-=1;L('Abraham Fields: the attacker fights at -1')}if(xa&&!xd){db-=1;L('Abraham Fields: the defender fights at -1')}}
 if(a.r.iron&&a.r.iron===ah){a.r.iron=0;ab+=2;fx.ia=1;L(`Iron Wager: ${ah.c.name.split(',')[0]} fights at +2`)}if(d.r.iron&&d.r.iron===dh){d.r.iron=0;db+=2;fx.id=1;L(`Iron Wager: ${dh.c.name.split(',')[0]} fights at +2`)}
 if(a.r.dline&&a.r.dline.left>0){if(a.r.dline.left===2){ab+=1;L('Double Line: +1 Presence on the first line')}a.r.dline.left--;fx.dl=1}
 if(is(ah,'ruben'))ab+=2;if(is(dh,'ruben'))db+=2;
 for(const p of[a,d]){const h=p===a?ah:dh;if(!is(h,'sela')||p.r.sela===G.round)continue;const kai=p.board.some(x=>is(x,'kai-mercer'));if(!kai&&p.gold<1)continue;const mine=p===a?av+ab:dv+db,theirs=p===a?dv+db:av+ab;const loses=p===a?mine<=theirs:mine<theirs;const n=kai?2:1;const flips=p===a?mine+n>theirs:mine+n>=theirs;
  const y=kai?true:await ask(p,`Sela Mercer: ${h.c.name.split(',')[0]} fights at ${mine}, your rival at ${theirs}. Pay 1 Gold for +1 Presence?`,h.c,()=>loses&&flips);
  if(y){p.r.sela=G.round;fx.sela=p;if(!kai)gold(p,-1);if(p===a)ab+=n;else db+=n;L(kai?`Sela Mercer: Kai is here. +2 Presence, free`:`Sela Mercer: ${p.name} pays 1 Gold, +1 Presence`)}}
 if(fx.arb){ab=(ah.c.pres||0)-av;db=(dh.c.pres||0)-dv}
 return[0,0,ab,db,fx]}
async function fight(k){if(k.t&&k.dh&&has(k.t,'danielle')&&k.t.r.danielle!==G.round&&k.t.board.includes(k.dh)){const d=k.t,o=d.hand.filter(c=>c.type==='Heir'&&c.id!==KING&&c.id!==ARI);if(o.length){const c=d.ai?(o.slice().sort((x,y)=>(y.pres||0)-(x.pres||0))[0].pres>pres(d,k.dh)?o.slice().sort((x,y)=>(y.pres||0)-(x.pres||0))[0]:null):await pickCard(d,`Danielle Rowe: ${k.dh.c.name} is being Challenged. Swap in an Heir from your hand?`,o);if(c&&d.hand.includes(c)){d.r.danielle=G.round;const i=d.board.indexOf(k.dh),nh={c,mod:0,tmp:0,round:G.round};rm(d.hand,c);d.board[i]=nh;d.hand.push(k.dh.c);L(`${d.name}: Danielle Rowe swaps ${k.dh.c.name} out for ${c.name}. You never catch a Rowe where you left her`);k.dh=nh;checkBonds(d)}}}
const a=k.o,d=k.t,ah=k.ah,dh=k.dh;if(!a.board.includes(ah)||!d.board.includes(dh))return;
 let av=pres(a,ah)+k.ab+(dh.c.from&&isBl(ah,dh.c.from)?1:0)+(is(ah,'delilah')&&maxBy(alive(),q=>q.legacy)[0]===d?2:0)+(is(ah,'lenora')&&(a.r.chBy||[]).includes(d.i)?2:0),dv=pres(d,dh)+(ah.c.from&&isBl(dh,ah.c.from)?1:0);if(a.r.paidBy&&a.r.paidBy!==d&&a.r.paidBy!==a&&!a.r.paidBy.out)gain(a.r.paidBy,2,'Payoff');if(d.g.under&&!d.g.under.hit){d.g.under.hit=1;dv+=2;L(`Under the Bridge: ${d.name}'s Heir fights at +2`)}const BB=await chalBets(a,ah,av,d,dh,dv);av+=BB[2];dv+=BB[3];const aw=av>dv||(av===dv&&has(a,'regina')&&!has(d,'regina'));
 const[w,wh,l,lh]=aw?[a,ah,d,dh]:[d,dh,a,ah];if((ah.c.from&&isBl(dh,ah.c.from))||(dh.c.from&&isBl(ah,dh.c.from)))L(`The old Bloodline remembers: +1 Presence against the one who crossed`);if(wh.c.from){w.g.proven=w.g.proven||[];if(!w.g.proven.includes(wh.c.id)){w.g.proven.push(wh.c.id);L(`${wh.c.name.split(',')[0]} has proven himself to ${w.bl}. He counts toward your Bloodline streak now`)}}settleBets(w===a);if(has(l,'renata')&&!w.out){const v=await choose(w,`Renata Mercer: you beat her family. Pay ${l.name} 2 Gold, or take 2 Signal?`,[{l:'Pay 2 Gold',v:'g'},{l:'Take 2 Signal',v:'s'}],o=>w.gold>=4?o[0]:o[1]);if(v==='g'&&w.gold>=2){gold(w,-2);gold(l,2);L(`${w.name} pays Renata Mercer 2 Gold`)}else{sig(w,2);L(`${w.name} takes 2 Signal for crossing Renata Mercer`)}}if(w===a&&is(ah,'delilah')&&is(dh,'zuri'))gain(a,5,'Delilah Fox takes down Zuri');if(is(lh,'augustus')&&l.board.length>=3){L(`${ah.c.name} ${av} vs ${dh.c.name} ${dv}. Augustus Steele doesn't fall. Nothing happens.`);return}L(`${ah.c.name} ${av} vs ${dh.c.name} ${dv}. ${w.name} ${w.name!=='You'?'wins':'win'}.`);
 {const op=l.set.find(x=>x.c.id==='overpour');if(op){rm(l.set,op);l.disc.push(op.c);gold(l,2);gain(l,1+(op.c.leg||0),'Overpour');const lp=pres(l,lh);if(lp>=4)draw(l,2);else if(lp<=2)sig(w,1);L(`${l.name}: Overpour goes off. 2 Gold and 1 Legacy back from the pot${lp>=4?', and 2 cards':lp<=2?`. ${w.name} gains 1 Signal`:''}`);await UI.flash(op.c,`${l.name} springs Overpour`)}}
 {if(w.r.escrow&&l.gold>0){const n=Math.min(2,l.gold);gold(l,-n);gold(w,n);L(`Escrow: ${w.name} collects ${n} Gold from ${l.name}`)}if(wh.forge===G.round)gain(w,2,'Forge Ahead');G.lastWinH=wh;emit('lost',l);if(G.r.sb){for(const[q,pick]of G.r.sb)if(pick===w){gain(q,2,'Side Bet');gold(q,2);L(`Side Bet: ${q.name} called it`)}G.r.sb=null}}
 emit('win',w);const kk=kinH(ah,dh);if(kk==='parent')L('No one cheers.');else gain(w,3,'won the Challenge');if(kk&&kk!=='parent'){sig(a,-1);sig(d,-1);L('The Veyl looks away.')}G.r.ally.forEach(([x,y])=>{if(x===w.i||y===w.i){gain(G.players[x],1,'Alliance');gain(G.players[y],1,'Alliance')}});
 if(is(wh,'jace'))sig(w,-1);if(is(wh,'cal-whitaker'))draw(w);if(is(wh,'darnell')){const n=Math.min(2,l.gold);gold(l,-n);gold(w,n)}if(w===d&&is(dh,'cyrus'))ah.mod-=1;
 if(w===a&&k.cavein)hold(d,a,ah);if(l===a&&k.molten)gain(a,-2,'Molten Floor');if(w===a&&k.notebook)gain(k.notebook,2,'The Red Notebook');if(l===a&&k.burn)gain(a,-2,'Burning Bridge');
 if(is(wh,'rufus')){const o2=l.board.filter(x=>x!==lh).sort((a,b)=>pres(l,a)-pres(l,b))[0];if(o2){o2.mod-=1;L(`Rufus Overton: ${o2.c.name} loses 1 Presence for good`)}}
 if(has(w,'paloma')&&!w.r.pal){w.r.pal=1;gold(w,1)}
 if(is(lh,'bianca')){const give=w.hand.length&&(w.ai?true:await ask(w,`Bianca Celestine is owed an apology. Give ${l.name} a card from your hand? (No means you lose 2 Legacy)`,lh.c));if(give){const c=w.ai?w.hand.slice().sort((a,b)=>a.cost-b.cost)[0]:await pickCard(w,'Which card do you give up?',w.hand);rm(w.hand,c);l.hand.push(c);L(`${w.name} apologizes to ${l.name}. In writing, with a card`)}else gain(w,-2,'no apology for Bianca')}
 if(is(lh,'jasmine')&&l.board.includes(lh)){rm(l.board,lh);l.hand.push(lh.c);L(`${l.name}: Jasmine Reyes slips back to their hand`);return}
 {const fx=BB[4]||{};
  if(k.mirror===d&&w===d&&a.hand.length&&!hid(a,'hand')){const c=d.ai?pickR(a.hand):await U(d).cards(`Mirror Route: ${a.name}'s hand. Take one.`,a.hand,{pick:true});if(c){rm(a.hand,c);d.hand.push(c);L(`Mirror Route: ${d.name} takes a card from ${a.name}`)}}
  if(a.r.slip&&w===a)sig(a,-1);
  if(fx.sb&&w===d){const n=Math.min(2,a.gold);gold(a,-n);gold(d,n);sig(d,-1);L(`Snapback: ${d.name} takes ${n} Gold and slips 1 Signal`)}
  if(fx.rb&&l===d){sig(d,-2);L(`Rope Burn: ${d.name} lowers their Signal by 2`)}
  if(fx.sela&&fx.sela===w&&is(wh,'sela'))draw(w);
  if(is(wh,'ruben')&&w.r.rub!==G.round){w.r.rub=G.round;const n=w.board.filter(x=>isBl(x,'Obsidian')).length;gold(w,n);L(`Ruben Tate: ${n} Gold, one for every Obsidian Heir`)}
  if(is(lh,'ruben'))for(const q of rivals(l))gold(q,1);
  if(fx.dl){const dl=a.r.dline;if(dl){if(w===a)dl.w++;else dl.l++;if(dl.left===0){if(dl.w===2)gain(a,3,'Double Line');if(dl.l===2){sig(a,2);L('Double Line: both lines snapped. +2 Signal')}a.r.dline=null}}}
  if((fx.ia&&w===a)||(fx.id&&w===d))gold(w,2);
  if(fx.arb){gain(l,-2,'Arbitration');L(`Arbitration: nobody is Exiled. ${l.name} loses 2 Legacy`);return}
  if(((fx.ia&&l===a)||(fx.id&&l===d))&&l.board.includes(lh)){rm(l.board,lh);l.hand.push(lh.c);sig(l,1);L(`Iron Wager: ${lh.c.name} goes back to ${l.name}'s hand instead. +1 Signal`);return}}
 G.exBy=w;try{await exile(l,lh)}finally{G.exBy=null}}
const ASC_GOLD=3,ASC_SIG=2;const blsOf=c=>c.bl2?[c.bl,c.bl2]:[c.bl];
function ascWhy(p,keep,give){if(!G||!p||!keep)return'No Heir.';if(G.round<2)return'No Ascensions in round 1. The Order has to know your name first.';
 if(p.r.asc)return'You already Ascended this round.';if(keep.asc)return keep.c.name+' has already Ascended.';if(p.board.some(h=>h.asc))return'You already have an Ascended Heir on your board. Only one at a time.';
 if(p.marked)return'Marked players can\'t Ascend.';if(keep.round>=G.round)return keep.c.name+' only just arrived. An Heir has to be on your board since before this round.';
 if(p.gold<ASC_GOLD)return`Ascension costs ${ASC_GOLD} Gold. You have ${p.gold}.`;if(p.signal+ASC_SIG>=RAID)return`Ascending adds ${ASC_SIG} Signal and that would get you Raided.`;
 if(!give){const ok=p.board.filter(g=>g!==keep&&!giveWhy(p,keep,g));return ok.length?'':'You need another Heir of the same Bloodline who has been on your board since before this round.'}
 return giveWhy(p,keep,give)}
function giveWhy(p,keep,g){if(g===keep||!p.board.includes(g))return'Not on your board.';if(g.asc)return'An Ascended Heir can\'t be given up.';if(g.round>=G.round)return g.c.name+' only just arrived.';
 const a=blsOf(keep.c),b=blsOf(g.c);if(g.c.bl==='Any'||keep.c.bl==='Any'||a.some(x=>b.includes(x)))return'';return`${g.c.name} isn't ${a.join(' or ')}. Blood only passes inside a Bloodline (Unsworn Heirs can give to anyone).`}
async function ascend(p,keep,give){if(!p.board.includes(keep)||ascWhy(p,keep,give))return false;p.r.asc=1;gold(p,-ASC_GOLD);sig(p,ASC_SIG);rm(p.board,give);p.disc.push(give.c);if(has(p,'naomi'))gold(p,2);
 keep.mod+=Math.ceil(give.c.pres/2);keep.inh=(keep.inh||[]).concat(give.c.id,give.inh||[]);keep.asc=true;L(`${p.name}: ${keep.c.name} Ascends, inheriting ${give.c.name}'s ability`);gain(p,2,'Ascension');UI.render();return true}

/* ---------- council ---------- */
const dealsLeft=p=>p.r.redLetter?0:1+(has(p,'mother-celestine')?1:0)+(has(p,'bernadette')?1:0)+(has(p,'odette')?1:0)+(has(p,'lorraine')?1:0)+(has(p,'rook')?1:0)+(has(p,'leonard')?1:0)+(G.r.summit?1:0)+(p.r.bonusDeal||0)-(p.r.deals||0);
async function deal(a,b,kind,card){if(a.r.redLetter||b.r.redLetter){L('The Red Letter: no Concord deals for that house this round');return}a.r.deals=(a.r.deals||0)+1;a.r.dealt=b.r.dealt=1;a.r.partners.push(b.i);b.r.partners.push(a.i);let giver=null,desc='';
 if(kind==='pact'){G.r.pacts.add(pk(a,b));desc='a pact not to Challenge each other this round'}
 if(kind==='buy'){const n=Math.min(3,a.gold);gold(a,-n);gold(b,n);giver=a;if(b.hand.length)a.hand.push(b.hand.splice(rnd(b.hand.length),1)[0]);desc=`${a.name} ${a.ai?"pays":"pay"} 3 Gold for one of ${b.name}'s cards`}
 if(kind==='sell'){rm(a.hand,card);b.hand.push(card);const n=Math.min(2,b.gold);gold(b,-n);gold(a,n);giver=b;desc=`${b.name} ${b.ai?"pays":"pay"} 2 Gold for one of ${a.name}'s cards`}
 const seen=G.players.some(x=>!x.ai&&(x===a||x===b||has(x,'dela')));L(`Deal: ${a.name} and ${b.name}${seen?' · '+desc:''}`);
 if(giver&&has(giver,'delphine')&&!giver.r.delph){giver.r.delph=1;gain(giver,1,'Delphine Ross')}
 [a,b].forEach(x=>{if(has(x,'desmond'))gain(x,1,'Desmond Price')});if(has(a,'royce'))gold(a,2);
 for(const r of G.players){if(r===a||r===b)continue;for(const s of r.set.slice()){if(s.off===G.round)continue;
  if(s.c.id==='wiretap'&&await ask(r,`${a.name} and ${b.name} made a deal. Flip Wiretap?`,s.c)){rm(r.set,s);r.disc.push(s.c);L(`${r.name}: flips Wiretap`);await UI.flash(s.c,`${r.name} flips Wiretap`);[a,b].forEach(x=>{if(x.gold){gold(x,-1);gold(r,1)}});gain(r,s.c.leg,'Wiretap');sig(r,s.c.sig);for(const x of[a,b]){if(!hid(x,'hand'))await seeHand(r,x);if(x.signal>=5)sig(x,1)}}
  else if(s.c.id==='side-deal'&&await ask(r,`${b.name} took a deal with ${a.name}. Flip Side Deal?`,s.c)){rm(r.set,s);r.disc.push(s.c);L(`${r.name}: flips Side Deal`);await UI.flash(s.c,`${r.name} flips Side Deal`);if(b.hand.length)r.hand.push(b.hand.splice(rnd(b.hand.length),1)[0]);gain(r,s.c.leg,'Side Deal');sig(r,s.c.sig)}}}
 [a,b].forEach(x=>{if(has(x,'ruth')&&!x.r.ruth){x.r.ruth=1;draw(x,1);L(`Ruth Ellison: ${x.name} draws a card`)}});
 if(kind==='pact')for(const[x,y]of[[a,b],[b,a]]){const ht=x.set.find(s=>s.c.id==='honey-trap'&&s.off!==G.round);if(ht&&!has(y,'josephine')&&await ask(x,`${y.name} made a pact with you. Flip Honey Trap?`,ht.c)){rm(x.set,ht);x.disc.push(ht.c);L(`${x.name}: flips Honey Trap`);await UI.flash(ht.c,`${x.name} flips Honey Trap`);await seeHand(x,y);sig(y,2);sig(x,1);gain(x,ht.c.leg,'Honey Trap')}}
 if(a.bl==='Concord'||b.bl==='Concord'){gain(a,1,'Concord deal');gain(b,1,'Concord deal')}UI.render();await ariDeal(a,b)}
async function aiDeal(p,q0){const q=q0||pickR(rivals(p));let o=null;
 if(!o){const kind=p.gold>=6&&q.hand.length>1&&Math.random()<.4?'buy':'pact';if(G.r.pacts.has(pk(p,q))&&kind==='pact')return;
  o={kind,txt:kind==='pact'?`${p.name} offers a pact: neither of you Challenges the other this round. Accept?`:`${p.name} offers 3 Gold for a random card from your hand. Accept?`}}
 const aiYes=()=>Math.random()<.6;
 if(await ask(q,o.txt,o.c||null,aiYes))await deal(p,q,o.kind,o.card);else L(`${q.name} turns down a deal from ${p.name}`)}
async function humanCouncil(p,one){while(dealsLeft(p)>0){const d=await U(p).council(p);if(!d)break;const t=d.t;p.r.asked[t.i+d.kind]=1;
  if(has(p,'vivienne')&&!hid(t,'hand'))await U(p).info(`Vivienne Sterling reads ${t.name}'s hand`,'',t.hand);
  const yes=!t.ai?await U(t).ask(d.kind==='pact'?`${p.name} offers a pact: neither of you Challenges the other this round. Accept?`:d.kind==='buy'?`${p.name} offers 3 Gold for a random card from your hand. Accept?`:`${p.name} offers you ${d.card.name} for 2 Gold. Accept?`,d.kind==='sell'?d.card:null):d.kind==='pact'?Math.random()<.8:d.kind==='buy'?t.hand.length>1&&Math.random()<.7:t.gold>=2&&Math.random()<.7;
  if(yes)await deal(p,t,d.kind,d.card);else{L(`${t.name} turns down ${p.name}`);await U(p).info('No deal',`${t.name} turns you down.`)}if(one)break}}
const isLocal=p=>!p.ai&&!(G.remote&&G.remote(p))&&typeof UI!=='undefined'&&UI.councilAll;
async function council(){if(G.r.lockdown){L('Lockdown: no deals this round');return}
 const inbox=new Map();
 for(const p of G.players)if(p.ai&&Math.random()<.5&&dealsLeft(p)>0){const q=pickR(rivals(p));if(!q)continue;
  if(isLocal(q)){const kind=p.gold>=6&&q.hand.length>1&&Math.random()<.4?'buy':'pact';if(kind==='pact'&&G.r.pacts.has(pk(p,q)))continue;if(!inbox.has(q))inbox.set(q,[]);inbox.get(q).push({from:p,kind})}
  else await aiDeal(p,q)}
 for(const p of G.players)if(!p.ai){if(isLocal(p))await quickCouncil(p,inbox.get(p)||[]);else await humanCouncil(p)}}
async function quickCouncil(p,inc){const rs=rivals(p),outs=[];
 rs.forEach(t=>{outs.push({l:`Pact with ${t.name}`,sub:'Neither of you Challenges the other this round. Breaking it: +2 Signal.',v:{t,kind:'pact'},no:G.r.pacts.has(pk(p,t))});
  outs.push({l:`Buy a card from ${t.name}`,sub:'Pay 3 Gold, take a random card from their hand.',v:{t,kind:'buy'},no:p.gold<3||!t.hand.length});
  outs.push({l:`Sell a card to ${t.name}`,sub:'Give them a card from your hand for 2 Gold.',v:{t,kind:'sell'},no:!p.hand.length||t.gold<2})});
 const r=await UI.councilAll(p,inc.map(o=>({l:o.kind==='pact'?`${o.from.name} offers a pact`:`${o.from.name} offers 3 Gold for a random card from your hand`,sub:o.kind==='pact'?'Neither of you Challenges the other this round.':''})),outs,Math.max(0,dealsLeft(p)));
 const res=[];
 for(let i=0;i<inc.length;i++){const o=inc[i];if(r.acc[i]){if(o.kind==='buy'&&(o.from.gold<3||!p.hand.length))continue;await deal(o.from,p,o.kind);res.push(`You accept ${o.from.name}'s ${o.kind==='pact'?'pact':'offer'}.`)}else L(`${p.name} turns down a deal from ${o.from.name}`)}
 for(const d of r.picks){if(dealsLeft(p)<=0)break;const t=d.t;p.r.asked[t.i+d.kind]=1;
  if(d.kind==='pact'&&G.r.pacts.has(pk(p,t)))continue;if(d.kind==='buy'&&(p.gold<3||!t.hand.length))continue;if(d.kind==='sell'){if(!p.hand.length||t.gold<2)continue;d.card=await UI.cards(`Which card do you sell to ${t.name}?`,p.hand,{pick:true});if(!d.card)continue}
  if(has(p,'vivienne')&&!hid(t,'hand'))await UI.info(`Vivienne Sterling reads ${t.name}'s hand`,'',t.hand);
  const yes=d.kind==='pact'?Math.random()<.8:d.kind==='buy'?t.hand.length>1&&Math.random()<.7:t.gold>=2&&Math.random()<.7;
  if(yes){await deal(p,t,d.kind,d.card);res.push(`${t.name} accepts your ${d.kind==='pact'?'pact':d.kind==='buy'?'offer to buy':'sale'}.`)}else{L(`${t.name} turns down ${p.name}`);res.push(`${t.name} turns down your ${d.kind==='pact'?'pact':d.kind==='buy'?'offer to buy':'sale'}.`)}}
 if(res.length)await UI.info('Council results',res.join('\n'))}

/* ---------- events ---------- */
const EV={
'the-night-of-lanterns':async()=>{G.r.noChal=1;for(const p of alive()){sig(p,-2);const bls=new Set(p.board.map(h=>h.c.bl).filter(b=>b!=='Any'));const n=Math.max(0,bls.size-1);if(n)draw(p,n)}L('The Night of Lanterns: no Challenges, and the sky belongs to the city')},
'the-swearing':async()=>{const free=new Set();for(const p of alive()){const s21=p.set.find(s=>s.c.id==='twenty-one');if(s21&&p.board.some(h=>h.c.bl==='Any')){rm(p.set,s21);p.disc.push(s21.c);free.add(p);draw(p);L(`${p.name}: flips Twenty-One. Their Unsworn stay free`)}}for(const p of alive())for(const h of p.board){if(free.has(p))continue;if(h.c.bl!=='Any'||h.sworn)continue;const v=await choose(p,`The Swearing: ${h.c.name} must choose`,[{l:`Swear to ${p.bl} (+2 Presence this round)`,v:'s'},{l:'Stay Unsworn (+1 Legacy)',v:'u'}],o=>o[0]);if(v==='s'){h.sworn=p.bl;h.tmp+=2;L(`${p.name}: ${h.c.name} swears to ${p.bl}`)}else gain(p,1,'stayed Unsworn')}for(const p of alive())if(!free.has(p))for(const h of p.board)if(h.c.bl==='Any'&&!h.sworn)h.tmp-=1},
'citywide-audit':async()=>{const t=maxBy(alive(),q=>q.gold)[0];for(const q of alive())if(q.gold>=6)gold(q,-2);if(t&&C[INSP]){const h=inspHolder();if(h!==t){setInsp(t);L(`Citywide Audit: the Inspector moves to ${t.name}`)}}},
'coronation':async()=>{if(!C[KING])return;const A=alive();const votes={};for(const q of A){const opts=A.filter(z=>z!==q).map(z=>({l:z.name,v:z.i}));if(!opts.length)continue;const v=await choose(q,'Coronation: secretly vote for who the King moves to',opts,()=>opts[rnd(opts.length)].v);votes[v]=(votes[v]||0)+1}
 const mx=Math.max(0,...Object.values(votes));const top=A.filter(z=>votes[z.i]===mx);const t=minBy(top,z=>z.legacy)[0];if(!t)return;setKing(t);L(`Coronation: the city sends the King to ${t.name}`);await UI.flash(C[KING],`Coronation: the King goes to ${t.name}`)},
'block-party':async()=>{for(const p of alive()){gold(p,2);sig(p,-1)}},
'skyline-sweep':async()=>{for(const p of alive())if(p.signal>=5)sig(p,1)},
celebration:async()=>{G.players.forEach(p=>sig(p,-1));const m=Math.min(...G.players.map(p=>p.signal));G.players.filter(p=>p.signal===m).forEach(p=>gain(p,3,'Celebration'))},
'drone-sweep':async()=>G.players.forEach(p=>{if(p.signal>=6)p.set.forEach(s=>s.shown=1)}),
'the-address':async()=>{G.r.noChal=1},
'public-broadcast':async()=>{for(const p of G.players)if(p.set.length){const s=await choose(p,'Public Broadcast: reveal one of your face-down cards',p.set.map(s=>({l:s.c.name,v:s,c:s.c})));s.shown=1}},
lockdown:async()=>{G.r.lockdown=1},
curfew:async()=>{G.r.curfew=1},
'market-crash':async()=>{G.players.forEach(p=>gold(p,-Math.floor(p.gold/2)))},
'open-season':async()=>{G.players.forEach(p=>p.r.chalMax=(p.r.chalMax||0)+1)},
census:async()=>{const P=alive();const mx=Math.max(...P.map(p=>p.board.length)),mn=Math.min(...P.map(p=>p.board.length));if(mx!==mn){P.filter(p=>p.board.length===mx).forEach(p=>sig(p,2));P.filter(p=>p.board.length===mn).forEach(p=>draw(p))}},
detained:async()=>{const m=Math.max(...G.players.map(p=>p.signal));if(m>0)G.players.filter(p=>p.signal===m).forEach(p=>{p.r.detained=1;L(`${p.name}: Detained. No Heirs this round`)})},
'last-train':async()=>{const give=[];for(const p of G.players)give.push(p.hand.length?await pickCard(p,'Last Train: pass one card to the player on your left',p.hand):null);G.players.forEach((p,i)=>{if(give[i]){rm(p.hand,give[i]);G.players[(i+1)%G.players.length].hand.push(give[i])}})},
'skip-town':async()=>{for(const p of G.players)if(p.board.length&&await ask(p,'Skip Town: return one Heir to your hand and lower your Signal by 1?',C['skip-town'],()=>p.signal>=6)){const h=await OH(p,'Which Heir skips town?');if(h){rm(p.board,h);p.hand.push(h.c);sig(p,-1)}}},
'the-summit':async()=>{G.r.summit=1},
'clear-skies':async()=>G.players.forEach(p=>sig(p,-2)),'the-hollow':async()=>{G.r.noRaid=1;for(const p of alive()){const hs=p.disc.filter(c=>c.type==='Heir');if(!hs.length)continue;const c=await choose(p,'The Hollow: bring one Exiled Heir home?',hs.map(c=>({l:c.name,v:c,c})),o=>o.slice().sort((a,b)=>b.v.pres-a.v.pres)[0],true);if(c){rm(p.disc,c);p.hand.push(c);L(`${p.name}: ${c.name} comes home from the Hollow`)}}L('The Hollow: no raids this round')},
'rolling-blackout':async()=>{G.r.blackout=1;G.players.forEach(p=>sig(p,-1))},
'the-white-room':async()=>{for(const p of alive())if(p.signal>=5){if(p.hand.length){const c=pickR(p.hand);rm(p.hand,c);p.disc.push(c);L(`The White Room: ${p.name} loses ${c.name}`)}sig(p,1)}},
'the-registry-lab':async()=>{for(const p of alive())sig(p,p.board.length>=3?2:1);L('The Registry Lab: the Order checks every file')},
'the-broken-crown':async()=>{const top=maxBy(alive(),z=>z.legacy)[0];if(top)gain(top,-2,'The Broken Crown');for(const p of alive())if(p!==top)draw(p);L('The Broken Crown hits the steps')},
'the-seven-wheels':async()=>{G.r.noRaid=1;for(const p of alive())sig(p,-3);L('The Seven Wheels turn. No Raids this round')},
'the-old-road-gate':async()=>{const A=alive();if(!A.length)return;const hi=A.slice().sort((a,b)=>b.legacy-a.legacy)[0],lo=A.slice().sort((a,b)=>a.legacy-b.legacy)[0];sig(hi,2);draw(lo,2);L(`The Old Road Gate: ${hi.name} +2 Signal, ${lo.name} draws 2`)},
'market-day':async()=>{for(const p of alive()){draw(p,1);gold(p,1)}},
'order-parade':async()=>{for(const p of alive())if(p.board.some(h=>pres(p,h)>=5))sig(p,1)},
'heat-wave':async()=>{G.r.heat=1},
'skybridge':async()=>{const lo=minBy(alive(),q=>q.legacy);if(lo.length===1){G.r.sky=lo[0].i;L(`Skybridge: ${lo[0].name} gets 1 extra Challenge and can't be Challenged this round`)}},
'legacy-reactor':async()=>{const bids=[];for(const p of alive()){const mx=Math.min(p.gold,6);const o=[];for(let n=0;n<=mx;n++)o.push({l:n+' Gold',v:n});bids.push([p,mx?await choose(p,'Legacy Reactor: secretly feed it how much Gold?',o,x=>x[Math.min(x.length-1,rnd(4))]):0])}
 for(const[p,b]of bids){if(b){gold(p,-b);sig(p,1)}L(`${p.name} fed the Reactor ${b} Gold`)}const top=Math.max(...bids.map(x=>x[1]));const w=bids.filter(x=>x[1]===top);if(top>0&&w.length===1)gain(w[0][0],4,'Legacy Reactor');else L('Legacy Reactor: a tie. The core burns it all and nobody wins')}};

/* ---------- trials ---------- */
const best=g=>g.slice().sort((a,b)=>(has(b,'ophelia')-has(a,'ophelia'))||(a.signal-b.signal)||(Math.random()-.5))[0];
const worst=g=>g.slice().sort((a,b)=>(has(a,'ophelia')-has(b,'ophelia'))||(b.signal-a.signal)||(Math.random()-.5))[0];
const maxBy=(g,f)=>{const m=Math.max(...g.map(f));return g.filter(x=>f(x)===m)},minBy=(g,f)=>maxBy(g,x=>-f(x));
async function clue(p,others,txt,show){if(p.ai||p.gold<1||!others.length)return;if(!await U(p).ask(`Pay the Arbiter 1 Gold for a clue? ${txt}`,null))return;gold(p,-1);const t=others.length===1?others[0]:await U(p).pick('A clue about who?',others.map(r=>({l:r.name,v:r})));await U(p).info('The Arbiter whispers',show(t))}
const wt=p=>has(p,'amare')?2:1;
async function stopUnan(u){for(const r of rivals(u))if(r.gold>=3&&await ask(r,`${u.name} played Unanimous and is about to take this vote. Pay 3 Gold to stop it?`,C.unanimous,()=>r.gold>=4&&Math.random()<.6)){gold(r,-3);L(`${r.name}: pays 3 Gold to break Unanimous`);return true}return false}
async function trial(){const P=G.players;if(!G.trials.length)G.trials=shuffle(trialPool());let id=G.trials.pop();
 for(const p of P)if(has(p,'ama-')&&!p.g.ama&&await ask(p,`The Arbiter drew ${C[id].name}. Use Ama Lowe to choose a different Trial? (once per game)`,C[id],false)){p.g.ama=1;id=await U(p).pick('Choose the Trial',trialPool().map(t=>({l:C[t].name,v:t,c:C[t]})));L(`${p.name}: Ama Lowe sets the Trial`)}
 G.trial=id;L(`The Trial: ${C[id].name}`);UI.render();for(const p of P)await info(p,`The Trial: ${C[id].name}`,TRIAL_TXT[id],[C[id]]);
 let w=null,m=null;const vote=id==='closed-vote'||id==='judgment';
 if(id==='sealed-bid'){const b=new Map;P.filter(p=>p.ai).forEach(p=>b.set(p,rnd(Math.min(p.gold,5)+1)));
  for(const p of P)if(!p.ai){await clue(p,rivals(p),'Learn if one rival bid high or low.',t=>`${t.name} bid ${b.get(t)>=3?'high (3 to 5)':'low (0 to 2)'}.`);b.set(p,await U(p).number('Your secret bid',0,Math.min(5,p.gold)))}
  P.forEach(p=>gold(p,-b.get(p)));L('Bids: '+P.map(p=>`${p.name} ${b.get(p)}`).join(', '));
  const uniq=P.filter(p=>P.filter(q=>b.get(q)===b.get(p)).length===1);w=uniq.length?maxBy(uniq,p=>b.get(p))[0]:best(maxBy(P,p=>b.get(p)));
  if(!uniq.length)L('Every bid was matched. The tie goes to whoever is quieter');m=worst(minBy(P.filter(p=>p!==w),p=>b.get(p)))}
 else if(id==='the-ante'){const a=new Map,hv=new Map;P.filter(p=>p.ai).forEach(p=>{a.set(p,rnd(Math.min(p.gold,3)+1));hv.set(p,Math.max(0,...p.board.map(h=>pres(p,h))))});
  for(const p of P)if(!p.ai){await clue(p,rivals(p).filter(q=>a.has(q)),"Learn one rival's ante.",t=>`${t.name} anted ${a.get(t)} Gold.`);const h=p.board.length?await OH(p,'Send which Heir to the table?'):null;hv.set(p,h?pres(p,h):0);a.set(p,await U(p).number('Your secret ante',0,Math.min(3,p.gold)))}
  let pot=0;P.forEach(p=>{gold(p,-a.get(p));pot+=a.get(p)});const tot=p=>hv.get(p)+a.get(p);L('The Ante: '+P.map(p=>`${p.name} ${hv.get(p)}+${a.get(p)}`).join(', '));
  w=best(minBy(maxBy(P,tot),p=>a.get(p)));gold(w,pot);L(`${w.name}: takes the pot of ${pot} Gold`);m=worst(minBy(P.filter(p=>p!==w),tot))}
 else if(id==='closed-vote'){const u=P.find(p=>p.g.unan);if(u){u.g.unan=0;if(!await stopUnan(u)){w=u;L(`${u.name}: the vote is Unanimous`)}}
  const v=new Map;P.filter(p=>p.ai).forEach(p=>{const o=rivals(p);const fr=o.filter(q=>p.r.partners.includes(q.i));v.set(p,fr.length?pickR(fr):pickR(o.length>1?o.filter(q=>q!==maxBy(o,x=>x.legacy)[0]):o))});
  for(const p of P)if(!p.ai){if(has(p,'augustin'))await U(p).info('Augustin Crane reads the room',P.filter(q=>q.ai).map(q=>`${q.name} votes for ${v.get(q).name}.`).join(' '));else await clue(p,rivals(p).filter(q=>v.has(q)),"See one rival's vote.",t=>`${t.name} is voting for ${v.get(t).name}.`);v.set(p,await U(p).pick('Cast your secret vote',rivals(p).map(r=>({l:r.name,v:r}))))}
  const n=q=>P.reduce((s,p)=>s+(v.get(p)===q?wt(p):0),0);L('Votes: '+P.map(p=>`${p.name} for ${v.get(p).name}`).join(', '));
  if(!w)w=best(maxBy(P,n));P.forEach(p=>{if(p!==w&&v.get(p)===w)gain(p,1,'backed the winner')});m=worst(minBy(P.filter(p=>p!==w),n))}
 else if(id==='the-tribunal'){const v=new Map;const opts=p=>{const o=[];rivals(p).forEach(t=>t.board.forEach(h=>o.push({t,h})));return o};
  P.filter(p=>p.ai).forEach(p=>{const o=opts(p);if(!o.length)return;const lead=maxBy(rivals(p),x=>x.legacy)[0];const pref=o.filter(x=>x.t===lead&&!p.r.partners.includes(x.t.i));v.set(p,(pref.length?pref:o).slice().sort((a,b)=>pres(b.t,b.h)-pres(a.t,a.h))[0])});
  for(const p of P)if(!p.ai){const o=opts(p);if(has(p,'augustin'))await U(p).info('Augustin Crane reads the room',P.filter(q=>q.ai&&v.get(q)).map(q=>`${q.name} votes to Exile ${v.get(q).t.name}'s ${v.get(q).h.c.name}.`).join(' ')||'Nobody has a target.');else await clue(p,rivals(p).filter(q=>v.get(q)),"See one rival's vote.",t=>`${t.name} is voting to Exile ${v.get(t).t===p?'your':v.get(t).t.name+"'s"} ${v.get(t).h.c.name}.`);
   if(o.length)v.set(p,await U(p).pick('The Tribunal: vote to Exile one rival Heir',o.map(x=>({l:`${x.t.name}: ${x.h.c.name} (${pres(x.t,x.h)})`,v:x,c:x.h.c}))))}
  const tally=new Map;P.forEach(p=>{const x=v.get(p);if(x)tally.set(x.h,(tally.get(x.h)||0)+wt(p))});L('Tribunal votes: '+P.filter(p=>v.get(p)).map(p=>`${p.name} → ${v.get(p).h.c.name}`).join(', '));
  if(tally.size){const top=Math.max(...tally.values());const hs=[...tally.keys()].filter(h=>tally.get(h)===top);const own=h=>P.find(p=>p.board.includes(h));const h=hs.sort((a,b)=>pres(own(b),b)-pres(own(a),a))[0];const o=own(h);
   P.forEach(p=>{const x=v.get(p);if(x&&x.h===h)gain(p,1,'voted with the room')});L(`The Tribunal condemns ${o.name}'s ${h.c.name}`);m=o;await exile(o,h);
   const votesOn=p=>[...tally.entries()].filter(([hh])=>p.board.includes(hh)||(hh===h&&p===o)).reduce((s,[,n])=>s+n,0);w=best(minBy(P.filter(p=>p!==o),votesOn))}
  else{L('No Heirs on the board. The Tribunal has nobody to judge');w=best(minBy(P,p=>p.signal));m=null}}
 else if(id==='the-oath'){const c=new Map;P.filter(p=>p.ai).forEach(p=>c.set(p,Math.random()<(p.legacy<Math.max(...P.map(q=>q.legacy))?.35:.2)));
  for(const p of P)if(!p.ai){await clue(p,rivals(p).filter(q=>c.has(q)),"Learn one rival's choice.",t=>`${t.name} plans to ${c.get(t)?'Betray':'stay Loyal'}.`);c.set(p,await U(p).pick('The Oath: keep it or break it?',[{l:'Stay Loyal',v:false},{l:'Betray',v:true}]))}
  const bt=P.filter(p=>c.get(p)),ly=P.filter(p=>!c.get(p));L('The Oath: '+P.map(p=>`${p.name} ${c.get(p)?'Betrays':'stays Loyal'}`).join(', '));
  if(!bt.length){P.forEach(p=>gain(p,2,'everyone kept the Oath'));w=best(minBy(P,p=>p.signal));m=null}
  else if(bt.length===1){w=bt[0];m=worst(minBy(ly,p=>p.legacy))}
  else{bt.forEach(p=>gain(p,-2,'broke the Oath'));w=ly.length?best(minBy(ly,p=>p.signal)):null;m=worst(maxBy(bt,p=>p.legacy))}}
 else if(id==='the-pot'){const roll=G.potRoll||0;if(roll)L(`The pot carries ${roll} extra Legacy from last time`);const k=new Map,top=Math.max(...P.map(q=>q.legacy));P.filter(p=>p.ai).forEach(p=>k.set(p,Math.random()<(p.legacy<top?.5:.3)));
  for(const p of P)if(!p.ai){await clue(p,rivals(p).filter(q=>k.has(q)),"Learn one rival's choice.",t=>`${t.name} plans to ${k.get(t)?'Keep':'Pass'}.`);k.set(p,await U(p).pick(`The Pot: ${5+roll} Legacy is on the table. Keep or Pass?`,[{l:'Keep',v:true},{l:'Pass',v:false}]))}
  const kp=P.filter(p=>k.get(p)),ps=P.filter(p=>!k.get(p));L('The Pot: '+P.map(p=>`${p.name} ${k.get(p)?'Keeps':'Passes'}`).join(', '));
  if(kp.length===1){w=kp[0];if(roll)gain(w,roll,'the pot rolled over');G.potRoll=0;m=worst(maxBy(ps,p=>p.signal))}
  else if(kp.length>1){kp.forEach(p=>gain(p,-2,'grabbed for the pot'));w=ps.length?best(minBy(ps,p=>p.signal)):null;m=worst(maxBy(kp,p=>p.signal));if(w&&roll){gain(w,roll,'the pot rolled over');G.potRoll=0}}
  else{G.potRoll=roll+3;L('Nobody Keeps. The pot grows by 3 for the next Trial');w=null;m=worst(maxBy(P,p=>p.signal))}}
 else{const acc=best(maxBy(P,p=>p.legacy)),jur=rivals(acc);L(`${acc.name} ${acc.name!=='You'?'stands':'stand'} accused`);const br=new Set;let spared=false;
  if(acc.g.unan){acc.g.unan=0;if(!await stopUnan(acc)){spared=true;L(`${acc.name}: Unanimous. The room spares them`)}}
  if(!spared)for(const j of jur){if(acc.gold<2)break;if(acc.ai){if(Math.random()<.5&&(j.ai||await U(j).ask(`${acc.name} slides you 2 Gold and asks you to vote Spare. Take it? You can still vote how you like.`,null))){gold(acc,-2);gold(j,2);br.add(j)}}
   else if(await U(acc).ask(`Pay ${j.name} 2 Gold for a promise to Spare you? They might not keep it.`,null)){gold(acc,-2);gold(j,2);br.add(j)}}
  const v=new Map;jur.filter(j=>j.ai).forEach(j=>v.set(j,Math.random()<(br.has(j)?.3:G.r.pacts.has(pk(j,acc))?.4:.75)));
  for(const p of P)if(!p.ai&&!spared){await clue(p,jur.filter(j=>j.ai),"See one juror's vote.",t=>`${t.name} is voting ${v.get(t)?'Guilty':'Spare'}.`);if(p!==acc)v.set(p,await U(p).pick(`Judgment on ${acc.name}`,[{l:'Guilty',v:true},{l:'Spare',v:false}]))}
  let g=0,s=0;jur.forEach(j=>v.get(j)?g+=wt(j):s+=wt(j));if(!spared)L('Verdict: '+jur.map(j=>`${j.name} ${v.get(j)?'Guilty':'Spare'}`).join(', '));
  const guilty=jur.filter(j=>v.get(j));
  if(!spared&&g>s){m=acc;w=best(minBy(guilty,p=>p.legacy))}else{w=acc;if(!spared&&guilty.length)m=worst(maxBy(guilty,p=>p.legacy))}}
 if(vote)P.forEach(p=>{if(has(p,'laurent'))gain(p,1,'Laurent Hayes')});
 if(w){gain(w,5,'won the Trial');if(has(w,'valencia'))gain(w,3,'Valencia Sutton');w.otg=true;if(has(w,'josette'))gold(w,2);P.forEach(p=>{if(p!==w&&p.agenda.id==='kingmaker'&&p.r.partners.includes(w.i))p.g.km++})}else L('Nobody wins the Trial');
 if(m){m.marked=true;L(`${m.name}: Marked`)}UI.render();
 if(w&&m&&m!==w){const sp=m.board.filter(h=>!is(h,'obanor'));if(sp.length&&await ask(w,`Spoils: make one of ${m.name}'s Heirs sit out until the end of next round? Nobody can use them while they're Held.`,null,true)){const h=await choose(w,`Which of ${m.name}'s Heirs sits out?`,sp.map(h=>({l:`${h.c.name} (${pres(m,h)})`,v:h,c:h.c})),o=>o.slice().sort((a,b)=>pres(m,b.v)-pres(m,a.v))[0]);if(h)hold(w,m,h)}}
 for(const p of P)await info(p,'Trial result',`${w?`${w.name} ${w.name!=='You'?'wins':'win'} the Trial: +5 Legacy.`:'Nobody wins the Trial.'} ${m?m.name+(m.name!=='You'?' is':' are')+' Marked and lose'+(m.name!=='You'?'s':'')+' 3 Legacy.':'Nobody is Marked.'}`)}
const TRIAL_TXT={'the-pot':'The Arbiter puts 5 Legacy in the pot. Everyone secretly chooses Keep or Pass. If exactly one player Keeps, they win. If more than one Keeps, each of them loses 2 Legacy and the Passer with the least Signal wins. If nobody Keeps, nobody wins and the pot grows by 3 for the next Trial. Last place is Marked: the Passer with the most Signal if one player Kept, otherwise the Keeper or player with the most Signal.','sealed-bid':'Everyone secretly bids 0 to 5 Gold and pays it. The highest bid that nobody else matched wins. The lowest bid is Marked.','the-ante':'Send one Heir and a secret ante of 0 to 3 Gold. Presence plus ante, highest total wins the whole pot. Ties go to whoever anted less. The lowest total is Marked.','closed-vote':'Everyone secretly votes for a rival. Most votes wins. Fewest votes is Marked. If you voted for the winner, you gain 1 Legacy.','the-tribunal':'Everyone secretly votes for one rival Heir on the board. The Heir with the most votes is Exiled and its owner is Marked. Everyone who voted for it gains 1 Legacy. The player whose Heirs got the fewest votes wins.','the-oath':'Everyone secretly chooses to stay Loyal or Betray. If everyone stays Loyal, everyone gains 2 Legacy and nobody is Marked. If exactly one player Betrays, they win, and the Loyal player with the least Legacy is Marked. If two or more Betray, each Betrayer loses 2 Legacy and the Betrayer with the most Legacy is Marked.','judgment':'The Legacy leader stands accused and can pay rivals 2 Gold each for a promise to Spare them. Rivals vote Guilty or Spare. Guilty: the leader is Marked, and the Guilty voter with the least Legacy wins. Spared: the leader wins, and the Guilty voter with the most Legacy is Marked.'};

const DUEL_TXT='You each hold tiles 1 to 5. Odd tiles (1, 3, 5) are gold, even tiles (2, 4) are black. One player leads a tile face down and the other only sees its color, then answers. Higher tile wins the round, except a 1 beats a 5. You never see the numbers, only who won. The winner of each round leads the next. First to 3 wins.';
function duelLead(t){const w=t.map(x=>x===5?2:x===1?2:x===3?3:x===4?3:2);let r=Math.random()*w.reduce((a,b)=>a+b,0);for(let i=0;i<t.length;i++){r-=w[i];if(r<=0)return t[i]}return t[0]}
function duelFollow(t,cand){const bt=(x,y)=>(x===1&&y===5)?1:(x===5&&y===1)?-1:x>y?1:x<y?-1:0;let best=null;for(const v of t){const sc=cand.reduce((s,c)=>s+bt(v,c),0)/cand.length-v*0.04;if(!best||sc>best.sc)best={v,sc}}return Math.random()<.15?pickR(t):best.v}
async function dCount(m,d){
 const tl=new Map([[m,[1,2,3,4,5]],[d,[1,2,3,4,5]]]),sc=new Map([[m,0],[d,0]]),other=p=>p===m?d:m;
 const col=v=>v%2?'gold':'black',left=p=>{const t=tl.get(p);return`${t.filter(v=>v%2).length} gold, ${t.filter(v=>!(v%2)).length} black`};
 const beats=(x,y)=>(x===1&&y===5)?true:(x===5&&y===1)?false:x>y;
 let lead=d;
 for(let r=1;r<=5&&sc.get(m)<3&&sc.get(d)<3;r++){const fo=other(lead),lt=tl.get(lead),ft=tl.get(fo);
  const lv=lead.ai?duelLead(lt):await U(lead).tiles({r,me:sc.get(lead),them:sc.get(fo),foe:fo.name,tiles:lt,theirs:tl.get(fo),led:null});
  rm(lt,lv);L(`${lead.name} ${lead.name!=='You'?'leads':'lead'} a ${col(lv)} tile`);
  const fv=fo.ai?duelFollow(ft,lv%2?[1,3,5]:[2,4]):await U(fo).tiles({r,me:sc.get(fo),them:sc.get(lead),foe:lead.name,tiles:ft,theirs:tl.get(lead),led:col(lv)});
  rm(ft,fv);const rw=beats(lv,fv)?lead:beats(fv,lv)?fo:null;if(rw){sc.set(rw,sc.get(rw)+1);lead=rw}
  const msg=`Round ${r}: ${fo.name} ${fo.name!=='You'?'answers':'answer'} with a ${col(fv)} tile. ${rw?`${rw.name} ${rw.name!=='You'?'takes':'take'} it`:'A tie'}. Score ${m.name} ${sc.get(m)}, ${d.name} ${sc.get(d)}.`;L(msg);for(const p of[m,d])await info(p,'The Count',msg+(rw===null||sc.get(m)>=3||sc.get(d)>=3?'':` ${rw.name===p.name?'You lead':rw.name+' leads'} next.`))}
 const w=sc.get(m)>sc.get(d)?m:sc.get(d)>sc.get(m)?d:null;return{w,tie:lead}}
async function dDoors(m,d){const sc=new Map([[m,0],[d,0]]),fd=new Map([[m,0],[d,0]]);
 for(let r=1;r<=4;r++){const hd=r%2?d:m,sk=hd===m?d:m;
  const hv=hd.ai?rnd(3)+1:await U(hd).pick(`Three Doors · Round ${r} of 4. You ${sc.get(hd)}, ${sk.name} ${sc.get(sk)}. Hide the token behind a door.`,[1,2,3].map(x=>({l:'Door '+x,v:x})));
  const sv=sk.ai?rnd(3)+1:await U(sk).pick(`Three Doors · Round ${r} of 4. You ${sc.get(sk)}, ${hd.name} ${sc.get(hd)}. ${hd.name} hid the token. Which door?`,[1,2,3].map(x=>({l:'Door '+x,v:x})));
  const found=hv===sv;if(found){sc.set(sk,sc.get(sk)+2);fd.set(sk,fd.get(sk)+1)}else{sc.set(hd,sc.get(hd)+1)}
  const msg=`Round ${r}: ${sk.name} ${sk.name!=='You'?'opens':'open'} door ${sv}. ${found?`Found it. ${sk.name} +2`:`Empty. The token was behind door ${hv}. ${hd.name} +1`}. Score ${m.name} ${sc.get(m)}, ${d.name} ${sc.get(d)}.`;L(msg);for(const p of[m,d])await info(p,'Three Doors',msg)}
 return{w:sc.get(m)>sc.get(d)?m:sc.get(d)>sc.get(m)?d:null,tie:fd.get(m)>fd.get(d)?m:fd.get(d)>fd.get(m)?d:pickR([m,d])}}
async function dSqueeze(m,d){const sc=new Map([[m,0],[d,0]]),ch=new Map([[m,6],[d,6]]);let last=d;
 for(let r=1;r<=3&&sc.get(m)<2&&sc.get(d)<2;r++){const bid=new Map;
  for(const p of[m,d]){const o=p===m?d:m,mx=ch.get(p);bid.set(p,p.ai?Math.min(mx,r===3?mx:pickR([0,1,2,2,3,3,4])):await U(p).pick(`The Squeeze · Round ${r} of 3. You ${sc.get(p)}, ${o.name} ${sc.get(o)}. You have ${mx} chips left. ${o.name} has ${ch.get(o)}. Burn how many?`,Array.from({length:mx+1},(_,i)=>({l:i+(i===1?' chip':' chips'),v:i}))))}
  for(const p of[m,d])ch.set(p,ch.get(p)-bid.get(p));const a=bid.get(m),b=bid.get(d),rw=a>b?m:b>a?d:null;if(rw){sc.set(rw,sc.get(rw)+1);last=rw}
  const msg=`Round ${r}: ${m.name} ${m.name!=='You'?'burns':'burn'} ${a}, ${d.name} ${d.name!=='You'?'burns':'burn'} ${b}. ${rw?`${rw.name} ${rw.name!=='You'?'takes':'take'} it`:'A tie'}. Score ${m.name} ${sc.get(m)}, ${d.name} ${sc.get(d)}.`;L(msg);for(const p of[m,d])await info(p,'The Squeeze',msg)}
 return{w:sc.get(m)>sc.get(d)?m:sc.get(d)>sc.get(m)?d:null,tie:ch.get(m)>ch.get(d)?m:ch.get(d)>ch.get(m)?d:last}}
const DUELS=[{name:'The Count',run:dCount,txt:'You each hold tiles 1 to 5. Odd tiles are gold, even tiles are black. The leader plays a tile face down and the other player only sees its color before answering. Higher tile wins the round, except a 1 beats a 5. Whoever wins a round leads the next. First to 3.'},
 {name:'Three Doors',run:dDoors,txt:'Take turns hiding a token behind one of 3 doors while the other player picks a door. Find it and you score 2. Miss and the hider scores 1. You each hide twice. Most points after 4 rounds wins.'},
 {name:'The Squeeze',run:dSqueeze,txt:'The Arbiter gives you each 6 chips for the whole Duel. Each round you both secretly burn some of your chips. Whoever burns more takes the round, and burned chips are gone. First to 2 rounds wins. If it ends even, whoever has more chips left wins.'}];
/* ---------- duel ---------- */
async function duel(){const m=G.players.find(p=>p.marked);if(!m)return;if(m.out)return;const opts=duo()?foes(m):foes(m).filter(r=>!r.otg);if(!opts.length){L('Everyone else is Off the Grid. No Duel');return}
 const d=await choose(m,'You are Marked. Who do you drag into the Duel?',opts.map(r=>({l:`${r.name} · ${r.legacy} Legacy`,v:r})),topR(m));
 const game=pickR(DUELS);L(`The Duel: ${m.name} vs ${d.name} · ${game.name}`);for(const p of[m,d])await info(p,`The Duel: ${game.name}`,`The Arbiter picks the game. ${game.txt}`);
 const res=await game.run(m,d);
 let w=res.w||(has(m,'regina')&&!has(d,'regina')?m:has(d,'regina')&&!has(m,'regina')?d:res.tie);const l=w===m?d:m;
 L(`${w.name} ${w.name!=='You'?'wins':'win'} the Duel`);gain(w,2,'won the Duel');gain(l,-5,'lost the Duel');l.g.lostDuel=1;
 if(l.board.length)await exile(l,l.board.slice().sort((x,y)=>pres(l,y)-pres(l,x))[0]);UI.render()}

async function cleanup(){for(const p of G.players)p.held=p.held.filter(x=>{if(G.round>=x.until){if(!x.o.out){x.h.tmp=0;x.o.board.push(x.h);L(`${x.h.c.name} returns to ${x.o.name}'s board`)}return false}return true});
 for(const p of G.players){if(p.out)continue;gold(p,2+(PERK.n&&((p.bl==='Nyra'&&(PERK.n>=2||G.round%2===0))||(p.bl==='Concord'&&(G.round===3||G.round===6)))?1:0)+(has(p,'theo')?1:0)+(has(p,'calvin')&&p.board.length>=3?2:0));
  if(WATCH&&p.signal>=WATCH&&p.signal<RAID&&!has(p,'imara')&&!has(p,'tasha')){sig(p,1);L(`${p.name}: the Veyl locks on. +1 Signal`)}
  if(p.signal>=RAID&&has(p,'mara')&&!p.g.maraUsed){p.g.maraUsed=1;p.signal=RAID-1;L(`${p.name}: Mara Reign keeps the Order away, once`)}
  if(p.signal>=RAID&&G.r&&G.r.noRaid){p.signal=RAID-1;L(`${p.name}: no raids tonight. The Hollow is answering`)}if(p.signal>=RAID){const fj=p.set.find(s=>s.c.id==='frame-job'&&s.off!==G.round);const fr=rivals(p).filter(r=>!r.out&&!has(r,'josephine'));
   if(fj&&fr.length&&await ask(p,`Signal ${RAID}: the Order is coming for you. Flip Frame Job and send them to a rival instead?`,fj.c)){const t=await choose(p,'Frame Job: who takes the raid?',fr.map(r=>({l:`${r.name} (${r.legacy} Legacy)`,v:r})),o=>maxBy(o,x=>x.v.legacy)[0]);rm(p.set,fj);p.disc.push(fj.c);await UI.flash(fj.c,`${p.name} flips Frame Job`);p.signal=RESET;L(`${p.name}: Frame Job. The Order raids ${t.name} instead`);gain(t,-RAIDLOSS,'framed');t.signal=RESET;t.g.raided=1;t.g.raids=(t.g.raids||0)+1}}
  if(p.signal>=RAID){const v=p.board.find(h=>is(h,'vesper'));if(v&&!p.g.vesper&&await ask(p,`Signal ${RAID}: the Order is about to raid you. Use Vesper Laine to cancel it? (once per game)`,v.c)){p.g.vesper=1;p.signal=RESET;L(`${p.name}: Vesper Laine calls off the raid`)}
   else{L(`${p.name}: RAIDED by the Onyx Order`);if(UI.moment)await UI.moment('raid',{p});gain(p,-RAIDLOSS,'raided');p.signal=RESET;p.g.raided=1;p.g.raids=(p.g.raids||0)+1;if(p.g.raids>=3){await knockout(p);continue}await info(p,'Raided',`Your Signal hit ${RAID}. The Onyx Order raids you: -${RAIDLOSS} Legacy and your Signal resets to ${RESET}. That's raid ${p.g.raids} of 3. A third raid erases you from the game.`)}}
  if(p.board.some((x,i)=>p.board.some((y,j)=>j>i&&['cousin','aunt'].includes(kinH(x,y)))))gain(p,1,"the Arbiter's favor");
  if(p.board.some((x,i)=>p.board.some((y,j)=>j>i&&kinH(x,y)==='sibling'))){gold(p,1);L(`${p.name}: someone slips them a little extra`)}
  if(has(p,'mara')){const q=minBy(rivals(p),r=>r.signal)[0];if(q){sig(q,2);L(`Mara Reign reports ${q.name}`)}}
  {const a=p.board.find(h=>is(h,'aurelia')&&!h.born&&G.round-h.round>=2);if(a){a.born=1;const c=p.deck.find(c=>c.type==='Heir');if(c){rm(p.deck,c);p.board.push({c,mod:0,tmp:0,round:G.round});L(`${p.name}: Aurelia Vane's baby arrives. ${c.name} joins the board`)}}}
  if(has(p,'zuri')&&p.board.length>=3)gain(p,2,'Zuri Whitmore');
  if(has(p,'cornelius')&&!p.r.chal)gain(p,2,'Cornelius Tolbert');
  if(has(p,'josiah'))gold(p,p.board.length);
  if(has(p,'nathaniel'))sig(p,-1);
  if((has(p,'saffi')||p.disc.some(c=>c.id.startsWith('saffi')))&&p.r.lost&&!p.g.saffi&&p.board.length<3){const c=p.disc.slice().reverse().find(c=>c.type==='Heir'&&c.bl!=='Order'&&c.id!==ARI&&c.id!==KING);if(c){p.g.saffi=1;rm(p.disc,c);p.board.push({c,mod:-1,tmp:0,round:G.round});L(`${p.name}: Camille Graves rebuilds ${c.name}. Back on the board with -1 Presence`)}}
  if(has(p,'sasha')&&rivals(p).every(r=>r.gold<p.gold))gain(p,2,'Sasha Wynn');
  if(has(p,'ines')&&rivals(p).some(r=>r.signal>=6))gain(p,2,'Ines Valcourt');
  if(has(p,'ernestine')&&(p.r.deals||0)>0)gain(p,2,'Ernestine Greer');
  if(has(p,'reverend')){const lo=minBy(alive(),q=>q.legacy)[0];if(lo)gain(lo,lo===p?2:1,'Reverend Freeman')}
  p.board.forEach(h=>{h.tmp=0;if(h.ari)h.ari.rounds++});p.otg=false;p.marked=false}
 await inspector();await king();await kingDouble()}
const inspHolder=()=>G.insp!=null?G.players[G.insp]:null;
const setInsp=t=>{G.insp=t?t.i:null},setKing=t=>{G.kingAt=t?t.i:null};
const DEMANDS={
 tribute:{n:'Tribute',t:'Have 2 Gold to pay him at the end of the round.',ok:p=>p.gold>=2,pay:p=>gold(p,-2)},
 strength:{n:'Show of Strength',t:'Play an Heir this round.',ok:p=>(p.r.played||[]).some(id=>C[id]&&C[id].type==='Heir')},
 quiet:{n:'Quiet',t:'End the round with no more Signal than you started with.',ok:p=>p.signal<=p.r.startSig},
 offering:{n:'Offering',t:'Have a card in hand to give him at the end of the round.',ok:p=>p.hand.some(c=>c.id!==KING&&c.id!==INSP),pay:p=>{const o=p.hand.filter(c=>c.id!==KING&&c.id!==INSP);const c=o[rnd(o.length)];rm(p.hand,c);p.disc.push(c)}}};
let KINGEND=10;const kingHolder=()=>G.kingAt!=null?G.players[G.kingAt]:null;
async function kingDemand(){const h=kingHolder();if(!h||h.out){G.kingD=null;return}if(!G.demandDeck||!G.demandDeck.length)G.demandDeck=shuffle(Object.keys(DEMANDS));G.kingD=G.demandDeck.pop();const d=DEMANDS[G.kingD];L(`The King demands ${d.n} from ${h.name}`);await info(h,`The King demands: ${d.n}`,`Flipped from the Demand deck. ${d.t} Meet it and he stays. Let him down and he leaves you.`,[C[KING]])}
async function king(){if(!C[KING])return;let h=kingHolder();if(h&&h.out){setKing(null);h=null}
 const give=async(ex)=>{const pool=alive().filter(q=>q!==ex);const t=minBy(pool,q=>q.legacy)[0];if(!t)return;setKing(t);L(`Cassius Reign, King of Elarion, now sits in front of ${t.name}`);await UI.flash(C[KING],`The King moves to ${t.name}`);await info(t,'The King sits in front of you',`Cassius Reign expects to be catered to. While he sits in front of you, you can't Challenge, you can play only 1 card a turn, and your chain Triggers don't fire. Every round a Demand card is flipped, and if you fail it he leaves you. Have him at the end of the game and you score ${KINGEND} Legacy.`,[C[KING]])};
 if(!h){await give(null);return}
 const d=DEMANDS[G.kingD];if(!d)return;
 if(d.ok(h)){if(d.pay)d.pay(h);L(`The King is pleased with ${h.name}`)}
 else{setKing(null);L(`The King is displeased with ${h.name} and leaves`);await give(h)}}
async function inspector(){if(!C[INSP])return;let h=inspHolder();if(h&&h.out){setInsp(null);h=null}
 if(!h&&G.round>=1){const t=maxBy(alive(),q=>q.legacy)[0];if(!t)return;setInsp(t);L(`The Onyx Order sends Marlowe Kane, the Inspector, to ${t.name}`);await UI.flash(C[INSP],`The Inspector visits ${t.name}`);await info(t,'The Inspector is here','The Onyx Order noticed you. Marlowe Kane now sits face up in front of you. You lose 2 Legacy and gain 1 Signal at the end of every round. Pay 3 Gold on your turn to slide the Inspector to a rival. Whoever has the Inspector at the end loses 5 Legacy.',[C[INSP]]);return}
 if(h){gain(h,-2,'the Inspector');sig(h,1)}}
async function passInsp(p){if(!hasInsp(p)||p.gold<3)return;const x=await R(p,'Slide the Inspector to who?',r=>!(G.r.inspFrom&&G.r.inspFrom[0]===r.i&&G.r.inspFrom[1]===p.i));if(!x)return;gold(p,-3);setInsp(x.t);G.r.inspFrom=[p.i,x.t.i];L(`${p.name}: slides the Inspector to ${x.t.name}`);await UI.flash(C[INSP],`${p.name} slides the Inspector to ${x.t.name}`);await info(x.t,'The Inspector is in front of you now',`${p.name} paid 3 Gold to send Marlowe Kane your way. You lose 2 Legacy and gain 1 Signal every round. Pay 3 Gold on your turn to pass the Inspector on.`,[C[INSP]])}
/* ---------- chain reactions ---------- */
const TRIG={
 'heat-check':{on:'lost',me:1,run:async p=>{const h=G.lastWinH;if(h&&!h.dead){h.mod-=2;L(`Heat Check: ${h.c.name.split(',')[0]} loses 2 Presence for good`)}}},
 'sade-okoro-the-static-ghost':{on:'sigdown',me:1,run:async p=>draw(p)},
 'kai-mercer-the-relay-runner':{on:'draw',me:1,run:async p=>sig(p,-1)},
 'wiped-clean':{on:'exile',me:1,run:async p=>sig(p,-2)},
 'roman-ashe-the-debt-collector':{on:'sigup',me:0,run:async(p,v)=>{if(v.gold>0){gold(v,-1);gold(p,1);L(`${p.name}: Roman Ashe collects 1 Gold from ${v.name}`)}}},
 'paid-in-full':{on:'gold',me:1,run:async p=>{const t=await R(p,'Paid in Full: who gains 1 Signal?');if(t)sig(t.t||t,1)}},
 'through-the-scanner':{on:'sigup',me:0,run:async(p,v)=>{await seeHand(p,v);gain(p,1,'Through the Scanner')}},
 'kickback':{on:'gold',me:0,run:async p=>gold(p,3)},
 'motion-carried':{on:'gold',me:1,run:async p=>{gain(p,1,'Motion Carried');draw(p)}},
 'landslide':{on:'chain3',me:1,run:async p=>rivals(p).forEach(r=>gain(r,-2,'Landslide'))},
 'augusta-bloom-the-lobbyist':{on:'gold',me:1,run:async p=>{const t=maxBy(rivals(p).filter(r=>r.gold>0),r=>r.gold)[0];if(t){gold(t,-1);L(`${t.name} loses 1 Gold to Augusta Bloom`)}}},
 'dina-kettle-the-forewoman':{on:'exile',me:-1,run:async(p,v,h)=>{h.tmp+=1}},
 'into-the-furnace':{on:'win',me:1,run:async p=>gold(p,2)},
 'strike-pay':{on:'gold',me:1,run:async p=>{const w=p.board.slice().sort((a,b)=>pres(p,a)-pres(p,b))[0];if(w)w.tmp+=2}},
 'esme-navarro-the-broker':{on:'chain2',me:1,run:async p=>{}},
 'adaeze-obi-the-treasurer':{on:'chain3',me:0,run:async p=>gold(p,2)},
 'filibuster':{on:'chain2',me:0,run:async(p,v)=>{v.r.chainX=1;sig(v,1);L(`${p.name}: Filibuster. ${v.name}'s chain ends.`)}}};
const isTrig=c=>!!TRIG[c.id];
async function flushT(){if(!G.tq||G.flushing)return;G.flushing=1;let guard=0;
 try{while(G.tq.length&&guard++<60){const ev=G.tq.shift();
  for(const q of G.players){if(q.out)continue;
   for(const c of q.hand.slice()){const t=TRIG[c.id];if(!t||t.on!==ev.e)continue;
    if(t.me===1&&q!==ev.p)continue;if(t.me===0&&q===ev.p)continue;
    if(q.r.chainX||hasKing(q))continue;if(!q.hand.includes(c))continue;const cost=c.type==='Heir'?0:costOf(q,c);if(q.gold<cost)continue;
    const what={sigdown:'your Signal went down',draw:'you drew from a card',exile:'an Heir was Exiled',sigup:`${ev.p.name}'s Signal went up`,gold:ev.p===q?'you gained Gold':`${ev.p.name} gained Gold`,win:'you won a Challenge',lost:'you lost a Challenge',chain2:ev.p===q?'your chain hit 2 links':`${ev.p.name}'s chain hit 2 links`,chain3:ev.p===q?'your chain hit 3 links':`${ev.p.name}'s chain hit 3 links`}[ev.e];
    const go=await ask(q,`Chain! ${what}. Play ${c.name}${cost?` for ${cost} Gold`:' for free'}?`,c,()=>Math.random()<.85);if(!go||!q.hand.includes(c))continue;
    rm(q.hand,c);G.noTrigGold=1;if(cost)q.gold-=cost;let h=null;
    if(c.type==='Heir'){h={c,mod:0,tmp:0,round:G.round};q.board.push(h);checkBonds(q)}else{q.disc.push(c);if(c.leg)gain(q,c.leg,c.name);if(c.sig)sig(q,c.sig)}
    q.r.chain=(q.r.chain||0)+1;L(`CHAIN ${q.r.chain} · ${q.name}: ${c.name}`);await UI.flash(c,`Chain ${q.r.chain}: ${q.name} plays ${c.name.split(',')[0]}`);
    await t.run(q,ev.p,h);
    if(q.r.chain===2)emit('chain2',q);if(q.r.chain===3){emit('chain3',q);gain(q,2,'Chain 3')}if(q.r.chain===5){gain(q,4,'Full Chain');draw(q,2)}
    UI.render()}}}}finally{G.flushing=0}}
const SUMMONS=['the-address','drone-sweep','detained'];const tip=k=>(G.mode==='tutorial'||G.pro)&&UI.coach?UI.coach(k):null;
function trialCall(){const P=G.players;if(G.round===G.rounds)return'It is the final round. The Final Trial decides who Elarion remembers.';
 if(SUMMONS.includes(G.event))return`${C[G.event].name} is the Order's doing. The Arbiter follows it with a Trial.`;
 const mi=Math.round(WIN*.6),up=P.filter(p=>p.r.startLeg<mi&&p.legacy>=mi);if(up.length)return`${up.map(p=>p.name).join(' and ')} ${up.length>1||up[0].name==='You'?'are':'is'} rising too fast. The Arbiter has noticed.`;
 const avg=P.reduce((s,p)=>s+p.signal,0)/P.length;if(avg>=6)return`The city is too loud (average Signal ${avg.toFixed(1)}). The Arbiter steps in.`;
 return''}
function newRound(){G.tq=G.tq||[];G.r={block:new Set,pacts:new Set,ally:[]};G.players.forEach(p=>p.r={startLeg:p.legacy,startSig:p.signal,cards:0,chal:0,partners:[],asked:{}});G.players.forEach(p=>{if(p.out||!has(p,'hollis')||p.gold<1)return;const t=alive().filter(q=>q!==p).sort((x,y)=>x.gold-y.gold)[0];if(!t)return;gold(p,-1);gold(t,1);gain(p,1,'Hollis Grant');sig(p,-1);L(`Hollis Grant gives ${t.name} 1 Gold`)});G.players.forEach(p=>{if(p.out||!has(p,'abel'))return;const m=p.disc.filter(c=>c.type==='Move');if(m.length){const c=m[Math.floor(Math.random()*m.length)];rm(p.disc,c);p.hand.push(c);L(`${p.name}: Abel Mensah brings ${c.name} back up the road`)}})}
let FULLR=6,FULLWIN=45,WIN=50,RAID=10,WATCH=0,RESET=7,RAIDLOSS=8,AISAFE=1;WATCH=6;const over=()=>alive().some(p=>p.legacy>=WIN)||alive().length<=1;

/* ---------- AI ---------- */
function aiComboStart(p,ok,safe){for(const cb of COMBOS){if((p.r.combos||[]).includes(cb.id))continue;const need=cb.req.filter(r=>!reqOk(p,r));if(need.length!==2)continue;const cs=need.map(r=>p.hand.find(c=>c.id===r[1]));if(cs.some(c=>!c)||cs.reduce((t,c)=>t+costOf(p,c),0)>p.gold)continue;if(need.some(r=>r[0]==='board')&&p.r.heir)continue;const f=cs.find(c=>ok.includes(c)&&safe(c));if(f)return f}return null}
async function aiTurn(p){const tried={};
 if(hasInsp(p)&&p.gold>=4){await passInsp(p);await sleep(220)}
 {const hs=p.hand.filter(c=>c.type==='Heir'&&!canPlay(p,c)).sort((a,b)=>b.pres-a.pres);if(hs.length){tried[hs[0].id]=1;await play(p,hs[0]);await sleep(260);if(over())return}}
 for(let g=0;g<14;g++){const ok=p.hand.filter(c=>!canPlay(p,c)&&!tried[c.id]);if(!ok.length)break;const safe=c=>c.type!=='Move'||p.signal+Math.max(0,c.sig)<=RAID-AISAFE;
  let c=ok.find(c=>comboHint(p,c)&&safe(c))||aiComboStart(p,ok,safe)||ok.filter(c=>c.type==='Heir').sort((a,b)=>b.pres-a.pres)[0];
  if(!c){const st=ok.filter(c=>c.type==='Glitch'||c.type==='Cover-Up');if(st.length&&p.gold-costOf(p,st[0])>=1)c=st[0];else{const mv=ok.filter(c=>c.type==='Move'&&p.signal+Math.max(0,c.sig)<=RAID-AISAFE);if(mv.length&&Math.random()<.85)c=pickR(mv)}}
  if(!c)break;tried[c.id]=1;await play(p,c);await sleep(260);if(over())return}
 if(!p.r.asc&&p.board.length===3&&p.hand.some(c=>c.type==='Heir'&&p.gold>=c.cost)){const s=p.board.slice().sort((a,b)=>pres(p,a)-pres(p,b));const give=s[0];const keep=s.slice().reverse().find(h=>h!==give&&!ascWhy(p,h,give));if(keep&&give.c.pres<=3&&p.gold>=ASC_GOLD+2){await ascend(p,keep,give);await sleep(260)}}
 for(const h of p.board.slice())for(const k of actsOf(h))if(p.board.includes(h)&&ACT[k].ai(p)){await useAct(p,h,k);await sleep(220)}
 if(canChal(p))p.r.phase='challenge';
 for(let g=0;g<4&&canChal(p)&&!(G.mode==='tutorial'&&G.round===1)&&!(G.kingD==='restraint'&&kingHolder()===p);g++){let bestO=null;for(const ah of p.board.filter(h=>heirCan(p,h)))for(const x of targets(p)){if(is(ah,'kai')&&is(x.h,'pia'))continue;const mar=pres(p,ah)-pres(x.t,x.h)-(x.t.set.some(s=>s.off!==G.round)?1:0);if(mar<=0)continue;if(G.r.pacts.has(pk(p,x.t))&&Math.random()<.75)continue;const sc=mar+x.t.legacy/10;if(!bestO||sc>bestO.sc)bestO={ah,x,sc}}
  if(!bestO)break;await challenge(p,bestO.ah,bestO.x.t,bestO.x.h);await sleep(260);if(over())return}}

/* ---------- flow ---------- */
const dBl=()=>G.darnellBl||(G.darnellBl=['Nyra','Obsidian','Velo','Concord'][rnd(4)]);
const AGENTS=['lucien-black-the-informant','mara-kessler-the-collaborator'];
let DEALT=new Set(),AGQ=[],ORQ=[],ANYS=null;const ONE_ANY=[ARI,'darnell-fisk-the-kingpin','zuri-adebayo-the-first-heir','amara-reign-the-princess'];const splitAny=N=>{const a=shuffle(Object.values(C).filter(c=>c.bl==='Any').map(c=>c.id)),o=Array.from({length:N},()=>new Set());a.forEach((id,k)=>o[k%N].add(id));ANYS=o};const dealReset=()=>{DEALT=new Set();AGQ=shuffle(AGENTS.filter(id=>C[id]));ORQ=shuffle(ORDERS.filter(id=>C[id]))};
let STARTER=false,CUSTOM=null;function buildDeck(bl,two,si){if(CUSTOM&&si===0&&CUSTOM.bl===bl){const d=CUSTOM.ids.map(id=>C[id]).filter(Boolean);d.forEach(c=>{if(c.bl==='Any'||c.bl2)DEALT.add(c.id)});if(ORQ.length)d.push(C[ORQ.pop()]);return shuffle(d)}if(STARTER){const pool=Object.values(C).filter(c=>inBl(c,bl)&&(c.type==='Heir'||c.type==='Move')),hs=shuffle(pool.filter(c=>c.type==='Heir')),mv=shuffle(pool.filter(c=>c.type==='Move'));const d=hs.splice(0,14).concat(mv.splice(0,16));while(d.length<30&&(hs.length||mv.length))d.push((mv.length?mv:hs).pop());return shuffle(d)}const pool=Object.values(C).filter(c=>(inBl(c,bl)||(c.bl==='Any'&&!(ONE_ANY.includes(c.id)&&DEALT.has(c.id))))&&!(two&&NO_DUO.includes(c.id))),hs=shuffle(pool.filter(c=>c.type==='Heir')),ot=shuffle(pool.filter(c=>c.type!=='Heir'));const d=hs.splice(0,12).concat(ot.splice(0,18));while(d.length<30&&(hs.length||ot.length))d.push((hs.length?hs:ot).pop());const nh=d.filter(c=>c.type!=='Heir');while(d.length<30)d.push(pickR(nh));d.forEach(c=>{if(c.bl==='Any'||c.bl2)DEALT.add(c.id)});if(ORQ.length)d.push(C[ORQ.pop()]);return shuffle(d)}
function openingHeirs(){if(G.mode==='tutorial'||G.mode==='starter')return;for(const p of G.players){const ok=c=>c.type==='Heir'&&c.id!==KING&&c.id!==ARI&&(c.cost||0)<=3;let c=p.hand.filter(ok).sort((a,b)=>(a.pres||0)-(b.pres||0))[0],src=p.hand;if(!c){c=p.deck.filter(ok).sort((a,b)=>(a.pres||0)-(b.pres||0))[0];src=p.deck}if(!c)continue;rm(src,c);p.board.push({c,mod:0,tmp:0,round:0});if(src===p.hand){G.noTrig=1;draw(p);G.noTrig=0}L(`${p.name} opens with ${c.name.split(',')[0]} on the board`)}}
function newGame(bl,n,allAI,mode='full'){dealReset();const st=mode==='starter';STARTER=st;const short=mode!=='full'&&!st;WIN=st?40:short?30:FULLWIN;const bls=shuffle(['Nyra','Obsidian','Velo','Concord'].filter(b=>b!==bl)).slice(0,n);
 G={mode,rounds:st?6:short?3:FULLR,win:WIN,round:0,phase:'',players:[],log:[],r:{},events:shuffle(EVENTS.slice()),trials:[],event:null,trial:null};
 splitAny(bls.length+1);assignDL([bl,...bls]);[bl,...bls].forEach((b,i)=>G.players.push({i,name:i||allAI?b:'You',bl:b,ai:i>0||!!allAI,deck:buildDeck(b,n===1,i),hand:[],disc:[],board:[],set:[],gold:short?6:5,signal:mode==='quick'?3:0,legacy:0,held:[],otg:false,marked:false,r:{},g:{bonds:{},km:0}}));
 if(mode==='tutorial'){const d=G.players[0].deck,want=[c=>c.type==='Heir'&&c.pres<=4,c=>c.type==='Heir'&&c.pres<=4,c=>c.type==='Glitch',c=>c.type==='Move'&&c.cost<=2&&c.sig>0];for(const f of want){const i=d.findIndex((c,j)=>f(c)&&j<d.length-4);if(i>=0)d.push(d.splice(i,1)[0])}}
 if(!STARTER)shuffle(G.players.slice()).forEach(p=>{if(AGQ.length){p.deck.push(C[AGQ.pop()]);p.deck=shuffle(p.deck)}});
 const ag=shuffle(AGENDAS.filter(a=>n>1||a.id!=='kingmaker'));G.players.forEach(p=>{p.agenda=st?{id:'none',name:'None',text:'There are no Agendas in a Starter game.',pts:0,ok:()=>false}:ag.pop();draw(p,short?6:5)});STARTER=false;openingHeirs();newRound()}
function newGameSeats(seats,mode='full'){dealReset();STARTER=false;const short=mode!=='full',n=seats.length-1;WIN=short?30:FULLWIN;
 G={mode,rounds:short?3:FULLR,win:WIN,round:0,phase:'',players:[],log:[],r:{},events:shuffle(EVENTS.slice()),trials:[],event:null,trial:null,online:true};
 splitAny(seats.length);assignDL(seats.map(st=>st.bl));seats.forEach((st,i)=>G.players.push({i,name:st.name,bl:st.bl,ai:!st.human,rid:st.rid||null,deck:buildDeck(st.bl,n===1,i),hand:[],disc:[],board:[],set:[],gold:short?6:5,signal:mode==='quick'?3:0,legacy:0,held:[],otg:false,marked:false,r:{},g:{bonds:{},km:0}}));
 if(!STARTER)shuffle(G.players.slice()).forEach(p=>{if(AGQ.length){p.deck.push(C[AGQ.pop()]);p.deck=shuffle(p.deck)}});
 const ag=shuffle(AGENDAS.filter(a=>n>1||a.id!=='kingmaker'));G.players.forEach(p=>{p.agenda=ag.pop();draw(p,short?6:5)});openingHeirs();newRound()}
async function turn(p){if(p.out)return;G.cur=p;if(!p.ai&&typeof SFX!=='undefined'&&SFX.yourTurn)SFX.yourTurn();p.r.phase='recruit';G.noTrig=1;draw(p,2+(has(p,'beatrice')?1:0)+(G.mode==='starter'&&p.bl==='Nyra'?1:0));if(G.mode==='starter'&&p.bl==='Nyra')gain(p,1,'Nyra knows');G.noTrig=0;await ariBetray(p);await startHooks(p);if(p.ai){const a=p.hand.find(c=>c.id===ARI);if(a&&!canPlay(p,a))await play0(p,a)}L(`· ${p.name==='You'?'Your':p.name+"'s"} turn ·`);UI.render();if(p.ai){await tip('rival'+G.round);await sleep(260);await aiTurn(p)}else{await tip('turn'+G.round);if(p.signal>=6)await tip('watched');if(p.board.length>=2)await tip('ascend');await U(p).turn(p)}await flushT();p.r.phase='';G.cur=null}
async function deckPrep(){return;const TO={Heir:0,Move:1,Glitch:2,'Cover-Up':3};
 for(const p of G.players){const full=p.deck.concat(p.hand),hn=p.hand.length;const pool=Object.values(C).filter(c=>(inBl(c,p.bl)||(c.bl==='Any'&&!DEALT.has(c.id)))&&TO[c.type]!=null&&!full.includes(c));
  const side=shuffle(pool).slice(0,5);side.forEach(c=>{if(c.bl==='Any'||c.bl2)DEALT.add(c.id)});let n=0;
  if(p.ai){const hs=()=>full.filter(c=>c.type==='Heir').sort((a,b)=>a.pres-b.pres);for(const c of side){if(n>=5)break;if(c.type==='Heir'){const lo=hs()[0];if(lo&&c.pres>lo.pres){full.splice(full.indexOf(lo),1,c);n++}}}}
  else{if(!await U(p).ask(`Before the game: you have 5 extra cards from your Bloodline and the Unsworn. Want to swap any of them into your deck? You can swap up to 5.`,side[0]||null)){}else{
   while(n<5&&side.length){const inC=await choose(p,`Extra cards (${5-n} swap${5-n===1?'':'s'} left). Pick one to bring in, or close when you're done.`,side.map(c=>({l:`${c.name} · ${c.type}${c.type==='Heir'?' · Presence '+c.pres:''}`,v:c,c})),null,true);if(!inC)break;
    const outC=await choose(p,`Which card leaves your deck for ${inC.name}?`,full.slice().sort((a,b)=>TO[a.type]-TO[b.type]||a.name.localeCompare(b.name)).map(c=>({l:`${c.name} · ${c.type}${c.type==='Heir'?' · Presence '+c.pres:''}`,v:c,c})),null,true);if(!outC)continue;
    full.splice(full.indexOf(outC),1,inC);side.splice(side.indexOf(inC),1,outC);n++}}}
  if(n)L(`${p.name}: swaps ${n} card${n===1?'':'s'} into their deck`);p.deck=shuffle(full);p.hand=[];G.noTrig=1;draw(p,hn);G.noTrig=0}UI.render()}
async function run(){await deckPrep();for(G.round=1;G.round<=G.rounds;G.round++){if(G.round>1&&typeof UI!=='undefined'&&UI.recap&&G.players.some(p=>isLocal(p)))await UI.recap(G.round-1,G.players.map(p=>({name:p.name,bl:p.bl,leg:p.legacy,d:p.legacy-((p.r||{}).startLeg||0),out:p.out})));newRound();L(`ROUND ${G.round}`);
  const ST=G.mode==='starter';if(!ST){G.phase='Event';G.trial=null;const e=G.events.pop();G.event=e;L(`Event: ${C[e].name}`);UI.render();await tip('event'+G.round);for(const p of G.players)await info(p,`Round ${G.round} Event: ${C[e].name}`,SUMMONS.includes(e)?'This is an Order crackdown. The Arbiter will call a Trial at the end of this round.':'',[C[e]]);await EV[e]();await flushT();UI.render();await tip('event'+G.round);if(over())break;
  await kingDemand();UI.render();G.phase='Council';UI.render();if(G.mode==='tutorial'&&G.round===1)L('No Council in your first round');else{await tip('council');await council()}}
  G.phase='Action';const n=G.players.length;let stop=false;for(let k=0;k<n;k++){await turn(G.players[(G.round-1+k)%n]);if(over()){stop=true;break}}if(stop)break;
  const why=ST?'':trialCall();if(why){G.trials_run=(G.trials_run||0)+1;L('The Arbiter calls a Trial: '+why);for(const p of G.players)await info(p,'The Arbiter calls a Trial',why);G.phase='Trial';UI.render();await tip('trial');await trial();if(over())break;
  {const mk=G.players.find(p=>p.marked&&!p.out);if(mk){gain(mk,-3,'Marked by the Arbiter');mk.g.wasMarked=1;UI.render()}}}else L('No Trial this round');
  G.phase='Cleanup';await tip('cleanup'+G.round);G.noTrig=1;await cleanup();G.noTrig=0;if(G.tq)G.tq.length=0;UI.render();if(over())break}
 return finish()}
function finish(){const P=G.players,early=over();const notes=[];
 if(!early){P.forEach(p=>{if(!p.out&&p.agenda.ok(p)){gain(p,p.agenda.pts,'Agenda: '+p.agenda.name);if(p.g.dossier&&!p.g.dossier.out){const h=Math.floor(p.agenda.pts/2);gain(p.g.dossier,h,'Dossier');notes.push(`${p.g.dossier.name}: Dossier on ${p.name} +${h}`)}notes.push(`${p.name}: Agenda "${p.agenda.name}" +${p.agenda.pts}`)}});
  maxBy(alive(),p=>p.board.length).forEach(p=>{gain(p,3,'most Heirs');notes.push(`${p.name}: most Heirs +3`)});minBy(alive(),p=>p.signal).forEach(p=>{gain(p,3,'lowest Signal');notes.push(`${p.name}: lowest Signal +3`)})}
 {for(const q of alive())if(q.bl===dBl()&&has(q,'darnell')){gain(q,5,'Memphis Blake comes home');notes.push(`${q.name}: Memphis Blake was secretly ${q.bl} all along +5`)}if(alive().some(q=>has(q,'darnell')))L(`The secret is out: Memphis Blake was ${dBl()} all along`)}
 {const k=kingHolder();if(k&&!k.out){gain(k,KINGEND,'held the King at the end');notes.push(`${k.name}: held the King at the end +${KINGEND}`)}}
 for(const q of alive())if(has(q,'adwoa')){let n=0;q.board.forEach((x,i)=>q.board.forEach((y,j)=>{if(j>i&&kinH(x,y))n++}));if(n){gain(q,2*n,'Corinne Wells');notes.push(`${q.name}: Corinne Wells keeps the family together +${2*n}`)}}
 for(const q of P)if(q.g.dwo){gain(q,-6*q.g.dwo,'the Order collects');notes.push(`${q.name}: Deal with the Order -${6*q.g.dwo}`)}
 {const h=inspHolder();if(h&&!h.out){gain(h,-5,'held the Inspector at the end');notes.push(`${h.name}: held the Inspector at the end -5`)}}
 G.kol=alive().length<=1;const rank=P.slice().sort((a,b)=>(!!a.out-!!b.out)||(a.out?b.outAt-a.outAt:0)||b.legacy-a.legacy||a.signal-b.signal);G.phase='Over';return{rank,early,notes}}
if(HEADLESS)module.exports={hasKing,hasInsp,passInsp,KING,kin,FAMILY,INSP,TWINS,TWIN_TXT,COMBOS,newGameSeats,NO_DUO,tip,TRIAL_TXT,newGame,run,get G(){return G},C,setWin:w=>WIN=w,setCfg:o=>{if('KE'in o)KINGEND=o.KE;if('PO'in o)PERK.o=o.PO;if('PV'in o)PERK.v=o.PV;if('PN'in o)PERK.n=o.PN;if('POL'in o)PERK.ol=o.POL;if('R'in o)FULLR=o.R;if('W'in o)FULLWIN=o.W;if('RAID'in o)RAID=o.RAID;if('WATCH'in o)WATCH=o.WATCH;if('RESET'in o)RESET=o.RESET;if('RAIDLOSS'in o)RAIDLOSS=o.RAIDLOSS;if('AISAFE'in o)AISAFE=o.AISAFE},setP:(id,v)=>C[id].pres=v};
