'use strict';
// Hobbies a child can choose from under "What do you like?".
// One group per block. First line: picture | group | YouTube search used when a hobby in it has few videos for children.
// Then one hobby per line: picture | name | what to search for on YouTube | its Romanian name, when the search is in English.
// Instruments look for cartoons and songs. Tutorials and lessons are left out, see TEACHING in app.js.
window.SHOO_HOBBIES = `
🎨 | Drawing and painting | desenăm pas cu pas pentru copii
✏️ | Pencil drawing | desen în creion pentru copii
🖍️ | Coloring | colorăm desene pentru copii
🎨 | Watercolors | pictură în acuarelă pentru copii
🖼️ | Painting on canvas | pictură pe pânză pentru copii
🪨 | Painting stones | pictură pe pietre pentru copii
👕 | Painting on fabric | pictură pe textile pentru copii
☀️ | Chalk drawing | desen cu creta pe asfalt pentru copii
💬 | Comics | cum desenăm benzi desenate pentru copii
🖋️ | Calligraphy | caligrafie pentru copii
📱 | Digital drawing | desen digital pentru copii

✂️ | Crafts | activități creative lucru manual pentru copii
🦢 | Origami | origami ușor pentru copii
📰 | Collages | colaje din hârtie pentru copii
🟠 | Clay | modelaj din plastilină pentru copii
🏺 | Pottery | ceramică olărit pentru copii
🧶 | Crochet | croșetat pentru copii începători
🧣 | Knitting | tricotat pentru copii începători
🪡 | Embroidery | broderie pentru copii
🧵 | Sewing | cusut pentru copii începători
📿 | Bead bracelets | brățări din mărgele pentru copii
♻️ | Recycled crafts | decorațiuni din materiale reciclate pentru copii
🧦 | Sock puppets | marionete din șosete pentru copii
🟫 | Weaving | țesut pe carton pentru copii
📄 | Making paper | cum facem hârtie reciclată pentru copii

🎵 | Music | cântece despre instrumente muzicale pentru copii
🎤 | Singing | karaoke cântece pentru copii
👧 | Choir | cor de copii cântece
🎹 | Piano | piano cartoon for kids | pian
🎸 | Guitar | guitar cartoon for kids | chitară
🏝️ | Ukulele | ukulele song cartoon for kids | ukulele
🎻 | Violin | violin cartoon for kids | vioară
🪈 | Flute | flute cartoon for kids | flaut
🥁 | Drums | drums cartoon for kids | tobe percuție
🎼 | Making songs | cum compunem un cântec pentru copii
🎶 | Making up music | improvizație muzicală pentru copii

💃 | Dance and theater | cântece cu dans și mișcare pentru copii
🩰 | Ballet | balet pentru copii
💃 | Modern dance | dans modern pentru copii
👯 | Folk dance | dansuri populare pentru copii
🧢 | Hip-hop | dans hip hop pentru copii
🎀 | Ribbon dance | dans cu panglici pentru copii
🎭 | Theater | teatru pentru copii
🗣️ | Improv theater | improvizație teatrală jocuri pentru copii
🧸 | Puppet theater | teatru de păpuși pentru copii
🔦 | Shadow theater | teatru de umbre pentru copii
🤫 | Mime | mimă pentru copii
🪄 | Magic tricks | trucuri de magie pentru copii

📚 | Reading and writing | povești pentru copii în română
📖 | Picture books | cărți ilustrate citite pentru copii
🎧 | Audiobooks | povești audio pentru copii
👓 | Book club | cărți recomandate pentru copii
📔 | Journal | jurnal creativ pentru copii
🌹 | Writing poems | poezii pentru copii
💭 | Making up stories | cum inventăm o poveste pentru copii
📒 | Homemade magazines | cum facem o revistă pentru copii
🗞️ | Class newspaper | cum facem un ziar școlar pentru copii

🧱 | Building and inventions | desene animate cu construcții pentru copii
🧱 | LEGO | construcții lego duplo pentru copii
🧲 | Magnetic blocks | cuburi magnetice construcții pentru copii
📦 | Cardboard building | construcții din carton pentru copii
🏠 | Model houses and cities | machetă casă din carton pentru copii
🚂 | Toy trains | trenulețe pentru copii
✈️ | Paper planes | avioane de hârtie pentru copii
🏞️ | Dioramas | dioramă pentru copii
🔵 | Marble runs | pistă pentru bile marble run copii
🌉 | Stick bridges | pod din bețe de lemn pentru copii
⚙️ | Pulleys | scripete mecanisme simple pentru copii
💡 | Circuits | circuite electrice pentru copii

🧩 | Puzzles and games | ghicitori și jocuri pentru copii
🧩 | Puzzles | puzzle pentru copii
♟️ | Chess | șah pentru copii
⚫ | Checkers | jocul de dame pentru copii
🀄 | Dominoes | domino pentru copii
🎲 | Board games | jocuri de societate pentru copii
🟩 | Rubik's Cube | cubul rubik pentru copii începători
🔢 | Sudoku | sudoku pentru copii
🔠 | Crosswords | rebus pentru copii
❓ | Riddles | ghicitori pentru copii
🗺️ | Treasure hunts | vânătoare de comori pentru copii
🌀 | Cardboard mazes | labirint din carton pentru copii
🦸 | Role play | jocuri de rol pentru copii
🔐 | Secret codes | coduri secrete pentru copii

🔬 | Science and technology | știință pentru copii desene animate
🧪 | Experiments | experimente pentru copii
🔬 | Microscope | microscop pentru copii
🪐 | Space | planete și spațiu pentru copii
🤖 | Robots | robotică pentru copii
🐱 | Scratch | programare scratch pentru copii
🎮 | Making video games | cum creăm un joc video pentru copii
🧊 | 3D models | modelare 3d pentru copii

📷 | Photo, video and audio | cum se fac desenele animate pentru copii
🍁 | Nature photos | fotografie pentru copii
🎥 | Family films | cum facem un film pentru copii
🎬 | Video editing | montaj video pentru copii
🎞️ | Making cartoons | animație stop motion pentru copii
🎙️ | Family radio | podcast pentru copii
👵 | Interviews | interviu cu copii și bunici
🔴 | Recording stories | povești înregistrate citite de copii

⚽ | Team sports | sport pentru copii desene animate
⚽ | Football | fotbal pentru copii
🏀 | Basketball | baschet pentru copii
🏐 | Volleyball | volei pentru copii
🤾 | Handball | handbal pentru copii
🏉 | Tag rugby | rugby tag pentru copii
🏒 | Hockey | hochei pentru copii
🤽 | Water polo | polo pe apă pentru copii
🥏 | Frisbee | frisbee pentru copii

🤸 | Sports and movement | gimnastică pentru copii
🏊 | Swimming | înot pentru copii
🏃 | Running and jumping | atletism pentru copii
🤸 | Gymnastics | gimnastică pentru copii
🎾 | Tennis | tenis pentru copii
🏓 | Table tennis | tenis de masă pentru copii
🏸 | Badminton | badminton pentru copii
🚲 | Cycling | bicicleta pentru copii
⛸️ | Ice skating | patinaj pentru copii
🛼 | Roller skating | mers pe role pentru copii
🛹 | Skateboard | skateboard pentru copii
⛷️ | Skiing | schi pentru copii
🧗 | Climbing | escaladă pentru copii
🥋 | Judo | judo pentru copii
👊 | Karate | karate pentru copii
⭕ | Hula hoop | hula hoop pentru copii
🪢 | Jump rope | sărit coarda pentru copii
🤹 | Juggling | jonglerie pentru copii
🎪 | Stilts | mers pe picioroange pentru copii
🏁 | Obstacle courses | traseu cu obstacole pentru copii

🏕️ | Nature and adventure | natura pentru copii desene animate
🥾 | Hiking | drumeție pe munte cu copii
⛺ | Camping | camping cu copii
🧭 | Maps and compass | orientare cu harta și busola pentru copii
📍 | Geocaching | geocaching pentru copii
🪁 | Kites | zmeu de hârtie pentru copii
🐦 | Birds | păsări și cântecul lor pentru copii
🐞 | Insects | insecte pentru copii
☁️ | Clouds and weather | vremea și norii pentru copii
🌿 | Nature journal | jurnal de natură pentru copii
🍂 | Leaf prints | amprente de frunze pentru copii
🏨 | Insect houses | hotel pentru insecte copii

🌻 | Plants and animals | animale și plante cântece pentru copii
🦖 | Dinosaurs | desene animate cu dinozauri pentru copii
🥕 | Growing vegetables | grădinărit legume pentru copii
🪴 | Caring for plants | îngrijirea plantelor pentru copii
🌸 | Pressed flowers | flori presate pentru copii
🐶 | Pets | animale de companie pentru copii
🐠 | Aquarium fish | acvariu pești pentru copii
🐴 | Horse riding | echitație cai pentru copii
🦋 | Butterflies | cum se transformă omida în fluture pentru copii

🍪 | Cooking and baking | desene animate despre gătit pentru copii
🍞 | Baking bread | facem pâine cu copiii
🍕 | Pizza | facem pizza cu copiii
🍪 | Decorating cookies | decorăm biscuiți pentru copii
🥪 | Snacks | gustări sănătoase pentru copii
👩‍🍳 | Inventing recipes | rețete ușoare făcute de copii
📕 | Making a cookbook | carte de bucate pentru copii

🐚 | Collections | colecții pentru copii
✉️ | Stamps | colecție de timbre pentru copii
🪙 | Coins | colecție de monede pentru copii
🏖️ | Postcards | cărți poștale pentru copii
💎 | Stones | pietre și minerale pentru copii
🐚 | Shells | scoici pentru copii
🍃 | Leaves | colecție de frunze pentru copii
🪆 | Figures | figurine pentru copii
🚗 | Toy cars | mașinuțe pentru copii
🃏 | Cards | cartonașe de colecție pentru copii
🏡 | Miniatures | miniaturi pentru copii

🌍 | Languages and culture | țările lumii pentru copii
🗨️ | A new language | învățăm limba engleză pentru copii
🤟 | Sign language | limbajul semnelor pentru copii
🗾 | Maps | harta lumii pentru copii
🏛️ | Museums | muzeu pentru copii
🥚 | Traditions | tradiții românești pentru copii
🏰 | Geography and history | istorie și geografie pentru copii
🌳 | Family tree | arborele genealogic pentru copii
📊 | Giving talks | cum facem o prezentare pentru copii
⚖️ | Debates | dezbateri pentru copii

🤝 | Community and faith | povești despre prietenie și bunătate pentru copii
🏞 | Scouts | cercetași pentru copii
🎈 | Kids' clubs | club pentru copii activități
🫶 | Volunteering | voluntariat pentru copii
🔔 | Church choir | cor de copii biserică cântece
🎭 | Bible plays | teatru biblic pentru copii
🌾 | Parables | pilde biblice pentru copii
🎄 | Christmas and Easter plays | scenete de crăciun și de paște pentru copii
🕊️ | Bible verses | versete biblice pentru copii
📜 | Bible stories | povești biblice pentru copii
💌 | Greeting cards | felicitări făcute de copii
❤️ | Helping others | fapte bune pentru copii
`.trim().split(/\n\s*\n/).map(block => {
  const [head, ...rows] = block.split('\n').map(line => line.split(' | '));
  return { face: head[0], name: head[1], q: head[2], hobbies: rows.map(([face, name, q, ro = '']) => ({ face, name, q, ro, group: head[1] })) };
});
// Shown first: easy ones for small children, then a few for school age.
window.SHOO_FIRST = ['Clay', 'Dinosaurs', 'LEGO', 'Modern dance', 'Puppet theater', 'Growing vegetables', 'Chess', 'Nature photos', 'Football', 'Piano', 'Robots'];
