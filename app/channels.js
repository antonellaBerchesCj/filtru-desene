'use strict';
// Children's channels: shown under "Channels" and checked by parents under Parents > Channels.
// One per line: YouTube id | name | exact name on YouTube, if it differs | language | kind | recommended age | what it has.
// "unmarked" at the end: a children's channel that doesn't mark its videos "made for kids", so they are shown without the mark.
// "calm" or "fast" at the end: how parents' guides describe its pace. Nobody measured it. Calm mode uses it.
// "older" at the end: not for little ones, so it is checked only after a parent entered the ages of the children.
// Ages are a guide, not an official rating. The kind "Christian" follows the Christian channels switch.
window.SHOO_CHANNELS = `
UCz74hdkIryFPBt2yuZmmI3w | Oița Mița |  | Romanian | Christian | 2–4 | Christian songs, carols and Bible themes for ages 2 to 4.
UCNJ5oqihIU9PKf8J4F3Fl6g | Itsy Bitsy |  | Romanian | Arts and activities | 4–10 | Family activities and clips. Some are for parents.
UClLJjh1lVG67Fd42inFI6rQ | Opera Comică pentru Copii |  | Romanian | Arts and activities | 4–10 | Scenes from musicals, opera and other shows.
UCmcX68J2fZMzp-CQK1b3F-A | PitiClic |  | Romanian | Arts and activities | 4–10 | Educational cartoons and crafts.
UCKQ_JQHRBz7fYT5aBqTyo_g | Teatrul de Animație Țăndărică |  | Romanian | Arts and activities | 4–10 | Puppet theater and behind the scenes of the shows.
UCKZ1jiTvcWFVES_DE6oea5g | Alinușca |  | Romanian | Songs | 2–6 | Original songs and episodes that explain things.
UCOEu7oZZO8RRP0uLk_Lnqlg | BabyBus în română |  | Romanian | Songs | 2–7 | Songs, cartoons and daily routines.
UC9MqY_4Sjp2dI7I4r4kKh4w | Bim Bam Bum |  | Romanian | Songs | 2–6 | Songs and videos for children.
UCgtHhe52mxg2jSNm5y_n1Ug | Cântece Copilași |  | Romanian | Songs | 2–6 | Kindergarten songs.
UCsXAJXrbey5OOdQ9JiynYyg | Cântece și Povești Hazlii |  | Romanian | Songs | 2–6 | Songs and stories for little ones.
UCSdPOiEre3SkKiSYp74pZ8A | Copilași Drăgălași |  | Romanian | Songs | 2–6 | Songs and rhymes for little ones.
UCViyABZFmR-ufm6gtbUthXA | Gașca Zurli | Zurli Official | Romanian | Songs | 2–6 | Songs, dances and shows.
UCRhHwyC680T6vGBfHdKDvMA | HeyKids – Cântece pentru copii | HeyKids - Cântece Pentru Copii | Romanian | Songs | 2–6 | Kindergarten songs with 3D cartoons.
UCJQ8C2UzN16a4h2ALDdr1DA | Lumea lui Morcovel |  | Romanian | Songs | 2–7 | Cheerful songs in Romanian.
UC75uz4Jq-xNlXcYVT1Az_Yg | Paradisul Vesel TV |  | Romanian | Songs | 2–6 | Songs and cartoons.
UC3_KtOkrE7KhwpByu5-O3yg | TeoPedia |  | Romanian | Songs | 2–7 | Songs and stories for children.
UCfz5rmyvOJK16EBW7ILaahQ | TraLaLa | TraLaLa - Cantece si desene animate pentru copii | Romanian | Songs | 2–6 | Kindergarten songs and cartoons.
UCcT-Q7UFnIFuRMiAqUnfwNA | Atenție, cad mere! |  | Romanian | Curious facts | 11+ | Curious facts and history, for a wider audience.
UCJqbuoVIEmJhQ-Hr-uJOHdA | Istoria pe șleau |  | Romanian | Curious facts | 11+ | Short documentaries on Romanian history, for a wider audience.
UCgF6FKjVsXta_27CPaYxOFg | Why & Wow? – Română |  | Romanian | Curious facts | 6–12 | Questions and curious facts in Romanian.
UCSuznPlszXMuww7dNJuwhSg | Academia lui Rio |  | Romanian | Curious facts | 5–10 | Mini documentaries about animals, and play and learning with Rio. | unmarked
UCER3it3ijX-2RUYHR9hCs_w | AlaBala |  | Romanian | Cartoons | 3–8 | Leo the truck and other cartoons with vehicles.
UC33IlmoTLJM__7f5zW1R4bg | Animații TV |  | Romanian | Cartoons | 2–7 | Cartoons and clips for children.
UC-IKplU_M8NlHcPjJ-FmaUQ | BabyRiki Română | BabyRiki Romana - Desene animate pentru copii | Romanian | Cartoons | 2–7 | Cartoons for preschoolers.
UCZTiJgYV7A2VngNZqEf08EA | Bobiță și Buburuză |  | Romanian | Cartoons | 3–8 | Stories about friendship and play.
UCkLu2_aP-7MZKRjybRUHDYA | Cartoonito România |  | Romanian | Cartoons | 3–8 | Clips from preschool cartoons.
UCefcr2GL6WaVr-RWAGt5giQ | Disney Kids Romania |  | Romanian | Cartoons | 2–7 | Clips from Disney shows for children.
UCUc0wO6O4Qhd_WRjg_fIg3A | Kids Planet Română |  | Romanian | Cartoons | 2–7 | Cartoons in Romanian.
UC4-nUfQD3KZe7I1-77SWg5Q | Masha și Ursul | Masha și Ursul | Romanian | Cartoons | 3–8 | Funny adventures dubbed in Romanian, with plenty of mischief.
UCFmM0tVDPt98X0W7OB_94Tw | Micul Mecanic (The Young Mechanic) |  | Romanian | Cartoons | 3–8 | Cartoons with cars and workshops.
UCgK0cizVVM4xwWI6q_-wOgQ | Minimax România |  | Romanian | Cartoons | 3–8 | Clips and previews of children's programs.
UCDcwOSvTbGNHPIMeXbwSjZw | Pocoyo România | Pocoyo 🇷🇴 România - Canal oficial | Romanian | Cartoons | 3–8 | Preschool cartoons in Romanian.
UC46CfmbXJyAJUhc_7CIMs8w | Purcelușa Peppa | Purcelușa Peppa - Canalul Oficial în Limba Română | Romanian | Cartoons | 3–8 | Family stories dubbed in Romanian.
UCbzBrNyKtJPnMAiB73DszUw | Tom the Tow Truck – Română |  | Romanian | Cartoons | 3–8 | Cartoon adventures with cars and trucks.
UCngnRNg2Q5xxVgbbLJFKeXg | TraLaLa DSN |  | Romanian | Cartoons | 3–8 | Cartoons in Romanian.
UCzW9PCErPf48g7eltbhDyRw | Universul Mia |  | Romanian | Cartoons | 3–8 | Romanian cartoons and the series Mia's School.
UCkG44_Ugu1w3DLkKlHL3ICg | Editura FișeMate |  | Romanian | Lessons | 6–12 | Maths step by step, from preparatory class to 4th grade.
UCEml7uQKuKgsc6szC1ISjIw | Eduboom România |  | Romanian | Lessons | 6–12 | Maths, Romanian and science lessons.
UCAy3De788B9BywOkCHb1VUg | Educație Online |  | Romanian | Lessons | 6–18 | Filmed lessons, from primary to high school.
UCTeKfoQpRLXNVoAreWFCREg | Grădinița Piticilor |  | Romanian | Lessons | 3–6 | Activities for ages 3 to 6.
UCxApYHFuP8ySzue3NaE1GTQ | Căsuța Dianei (Grădinița Virtuală) |  | Romanian | Lessons | 3–6 | Activities and lessons for ages 3 to 6.
UCQyttKgvPZtGz21vKrtzgYg | Școala Intuitext |  | Romanian | Lessons | 6–12 | Maths and Romanian for primary school.
UCZBUlMeb0mTy8UlNrM_oajQ | HeyKids – Desene animate și povești | HeyKids - Desene animate si povesti pentru copii | Romanian | Stories | 4–9 | Animated fairy tales and stories.
UC4KwU72lZTQdEqDeg0esPfQ | Povești Animate | Povesti Animate - Desene si povesti pentru copii | Romanian | Stories | 4–9 | Illustrated fairy tales. Some have a wolf or a witch.
UCT4sh8illHBn32N7tU7J76Q | Vulpița cu Povești (Doamna Valentina) |  | Romanian | Stories | 4–9 | Stories read aloud.
UCYxMufes1HI7H4kWHAd7ZQQ | Povești cu FLOvsDYA |  | Romanian | Stories | 4–9 | Audio stories for children. | calm
UC1QxW1x9saamvmk5zjwD76A | Povești pentru copii |  | Romanian | Stories | 4–9 | Stories in Romanian.
UC-l5z0UgZ5VAZFLDXSTY6pw | Povești pentru copii, cu Daria |  | Romanian | Stories | 4–9 | Stories in Romanian.
UCdxSjYhpjP9zLE8SBj3mtSw | Povești și Basme Românești (Louie) |  | Romanian | Stories | 4–9 | Audio stories and fairy tales. | calm
UCZkdhBq67yG5Eo3ccghYLOQ | Poveștile Elenei |  | Romanian | Stories | 4–9 | Audio readings, including stories by Ion Creangă. | calm
UCxaTNzQMUuTWKmGKYdwVPXA | Romanian Fairy Tales |  | Romanian | Stories | 4–9 | Classic fairy tales in Romanian. Some have witches or villains.
UCdaagaMXWFSnnF6s1RnbdYQ | TocToc Kids |  | Romanian | Stories | 4–9 | Stories in Romanian.
UCheZsiA4fV1a8Wp13XrKf6g | Fixiki |  | Romanian | Science and nature | 5–12 | Cartoons about how objects and machines work.
UCh4OZHiEFZ8SWD7hxP6EenA | MiniExperiențe |  | Romanian | Science and nature | 5–12 | Science demonstrations and experiments.
UCtiSEjnxRHUKWRP1lfx02aw | David și Goliat |  | Romanian | Christian | 2–6 | Christian songs for preschoolers, and cartoons.
UCG_HrSTe-IWbhTIXO_eHyAw | Cartea Cărților |  | Romanian | Christian | 6–12 | The Superbook series in Romanian, based on Bible stories.
UCsbEVjvV99BwR596yt4cZxg | Sam & Eva – Aventuri din Biblie |  | Romanian | Christian | 4–10 | Adventures based on the Bible.
UC0gGKrEN4Patva_rXv-whvQ | Lecții cu Obiecte |  | Romanian | Christian | 5–11 | Christian lessons shown with everyday objects.
UC5ojmmx9pOVdl2RpTx0MU8w | Eldad Kids | Eldad KIDS | Romanian | Christian | 4–10 | Christian songs sung by children, animated songs and carols. | unmarked
UCJoLtSwTSfVFsu-c87N8xGQ | Bucuria vine cântând |  | Romanian | Christian | 3–8 | Christian songs for children.
UC9ZmP9buijyeCnsLSXay-hQ | Patrula Cățelușilor | PAW Patrol Romania | Romanian | Cartoons | 3+ | Rescue pups help their neighbors. Fast, with some tense moments. | fast
UC5XMF3Inoi8R9nSI8ChOsdQ | Art for Kids Hub |  | English | Arts and activities | 4–10 | Drawing step by step, with a dad and his children.
UC5uIZ2KOZZeQDQo_Gsi_qbQ | Cosmic Kids Yoga |  | English | Arts and activities | 4–10 | Movement and yoga told as stories.
UC4ltLpkV8sP6nuu8mxcf7Aw | Super Simple Draw! |  | English | Arts and activities | 4–10 | Drawing lessons for children.
UCxG6Tbopv4XcHfem65bgFeg | Super Simple Play |  | English | Arts and activities | 4–10 | Activities, songs and play with Caitie.
UC56cowXhoqRWHeqfSJkIQaA | Bounce Patrol |  | English | Songs | 2–6 | Songs with gestures and dance.
UCBnZ16ahKA2DZ_T5W0FPUXg | ChuChu TV |  | English | Songs | 2–6 | Animated songs and rhymes.
UCbCmjCuTUZos6Inko4u57UQ | CoComelon | Cocomelon - Nursery Rhymes | English | Songs | 2–6 | Songs about routines, family and play. Bright and fast. | fast
UC3wCAOfSB0W9iuKDDtNJeGw | Danny Go! |  | English | Songs | 2–6 | Dance, movement and games for preschoolers.
UC6zhI71atP7YLoZyIyCIGNw | Dave and Ava |  | English | Songs | 2–6 | Animated rhymes for preschoolers.
UC2YBT7HYqCbbvzu3kKZ3wnw | GoNoodle |  | English | Songs | 2–6 | Movement and dance breaks for kindergarten and school.
UCQ2FzqIvWSE7ysvL1sLWQ5Q | Gracie’s Corner |  | English | Songs | 2–6 | Songs about numbers, letters and routines.
UCVcQH8A634mauPrGbWs7QlQ | Jack Hartmann Kids Music Channel |  | English | Songs | 2–6 | Alphabet, counting and movement through songs.
UCJfz4ZD1ADS08wFg70j0Niw | Koo Koo |  | English | Songs | 2–6 | Songs with easy dance moves.
UCvksjnr7kInzcIjMpJpqF2A | Little Angel |  | English | Songs | 2–6 | Songs about family, friendship and routines. | fast
UCKAqou7V9FAWXpZd9xtOg3Q | Little Baby Bum | Little Baby Bum - Nursery Rhymes & Kids Songs | English | Songs | 2–6 | Rhymes, songs and cartoon characters.
UC4NALVCmcmL5ntpV0thoH6w | LooLoo Kids | LooLoo Kids - Nursery Rhymes and Children's Songs | English | Songs | 2–6 | Animated songs, made by a studio in Romania.
UCG2CL6EUjG8TVT1Tpl9nJdg | Ms Rachel | Ms Rachel - Toddler Learning Videos | English | Songs | 1–4 | First words, songs and language games.
UCcdwLMPsaU2ezNSJU1nFoBQ | Pinkfong Baby Shark | Baby Shark - Pinkfong Kids’ Songs & Stories | English | Songs | 2–6 | Songs, dances and cartoons, including Baby Shark.
UCLsooMJoIpl_7ux2jvdPB-Q | Super Simple Songs | Super Simple Songs - Kids Songs | English | Songs | 2–6 | Simple songs with basic English words.
UC4Hdb26_xnPQsntwLazMqYw | The Learning Station |  | English | Songs | 2–6 | Musical games and movement.
UCe1VpF4wS_kdcjyTRSXBcnQ | The Singing Walrus | The Singing Walrus - English Songs For Kids | English | Songs | 2–6 | Songs with numbers, shapes and English words.
UCR_6C8MGPmasS-4QMKclRGw | Prodigies Music Lessons (Prodigies Bells) |  | English | Songs | 2–12 | Music lessons with colored bells, rhythm and reading notes.
UC5PYHgAzJ1wLEidB58SK6Xw | Blippi | Blippi - Educational Videos for Kids | English | Cartoons | 3–8 | Visits to museums and machines. Loud and lively. | fast
UCBx2mmZhRBkPC2MK4bqcSHQ | Puffin Rock |  | English | Cartoons | 2–5 | A young puffin and her brother explore their island. Gentle and slow. | calm
UCncFzSeWqySvOXEbQoEJsZg | Little Bear | Little Bear - Official | English | Cartoons | 2–6 | Quiet stories about a little bear, his family and friends. | calm
UC3OUMU3s7Oy6Ta0wnpZFBWw | Sarah and Duck | Sarah and Duck Official | English | Cartoons | 3–7 | A girl and her duck friend. Soft colors, one small story at a time. | calm
UCVzLLZkDuFGAE2BGdBuBNBg | Bluey | Bluey - Official Channel | English | Cartoons | 3–8 | Pretend play and family life with a dog family. | calm
UCRXbpll4gYlq3JIwjSDbfvQ | Carl’s Car Wash |  | English | Cartoons | 3–8 | Cartoons with vehicles and a car wash.
UC0fXNmjDoC7ckPyT6qM8Urw | CBeebies |  | English | Cartoons | 3–8 | Programs and games for preschoolers.
UC6aSP-ovnLX2W-tNiz1df4g | Disney Jr. |  | English | Cartoons | 3–8 | Clips and episodes from preschool series.
UChvv9JgHVFWzd1IgGInC5dA | Finley’s Factory |  | English | Cartoons | 3–8 | Animated play and building.
UC6SyiVWGViNSKF5-UOAuQ5w | Finny the Shark |  | English | Cartoons | 3–8 | A family's adventures under the sea.
UChULBXQf9VDYAi3vRLu_U-w | Gecko's Garage | Gecko's Garage - Trucks For Children | English | Cartoons | 3–8 | Cartoons with vehicles, colors and shapes.
UCj_mFUb-47d9QNiJ5556LjQ | Hey Duggee |  | English | Cartoons | 3–8 | Group adventures, play and discovery.
UCvH92FDs3M0W46i6s9BzarA | Milo’s World |  | English | Cartoons | 3–8 | Cartoon adventures about play and family.
UCsYW9HsgBESDA5xBkYGvPqA | Mr. Monkey, Monkey Mechanic |  | English | Cartoons | 3–8 | Stories with vehicles and problems to solve.
UCUe6ZpY6TJ0no8jI4l2iLxw | Nick Jr. |  | English | Cartoons | 3–8 | Clips from Nick Jr. series.
UCXLLQkbYE-G9jYrra7R4Qsw | Octonauts |  | English | Cartoons | 3–8 | Adventures and facts about sea animals.
UCSVSJ1OCSv5ClFgKFTHIDew | PAW Patrol |  | English | Cartoons | 3–8 | Adventures with rescue pups. Some moments are tense. | fast
UCrNnk0wFBnCS1awGjq_ijGQ | PBS KIDS |  | English | Cartoons | 3–8 | Educational series and activities.
UCAOtE1V7Ots4DjM8JLlrYgg | Peppa Pig |  | English | Cartoons | 3–8 | Cartoons about family and friends.
UCr-rCvgg21KqfrnGopaQeGw | Robocar POLI TV |  | English | Cartoons | 3–8 | Adventures with vehicles and rescue teams.
UCoookXUzPciGrEZEXmh4Jjg | Sesame Street |  | English | Cartoons | 3–8 | Words, numbers and feelings with Elmo and friends.
UCx1xhxQyzR4TT6PmXO0khbQ | Steve and Maggie |  | English | Cartoons | 3–8 | Dialogues and word games.
UCdIWg_E1ckuONPTsdvevYgg | Super Simple TV |  | English | Cartoons | 3–8 | Short series and cartoons for preschoolers.
UCRgRxaGa8Qty3V19soBX2GA | The Bumble Nums |  | English | Cartoons | 3–8 | Cartoon adventures with imaginary ingredients.
UC0qrcKuayvbMtPj-WXNFylA | Thomas & Friends |  | English | Cartoons | 3–8 | Stories about trains and friendship.
UCpflrigFkDrXkYpgq8UVFvA | Tobee & Friends |  | English | Cartoons | 3–8 | Puppets, songs and play.
UClGqoNpu7G7uvqAuCl_gI9Q | Treetop Family |  | English | Cartoons | 3–8 | Cartoon stories with animals and songs.
UCxEmDFo1yUbbxjEb9RjitVA | Wild Kratts |  | English | Cartoons | 5–9 | Cartoon adventures about animals and what they can do.
UC3v0yBPHPPrpl35QMNvFTrQ | A Kid Explains History |  | English | Lessons | 7–13 | History told by a young presenter.
UCJ5dVwsCLKlWuOZyi7WDwfw | BrainPOP |  | English | Lessons | 7–13 | Cartoons about science and other subjects.
UCJyEBMU1xVP2be1-AoGS1BA | CodeAI (Code.org) |  | English | Lessons | 7–13 | First steps in programming, for pupils and teachers.
UCebMFnw6WxozGmqGekJHOJg | FreeSchool |  | English | Lessons | 7–12 | Nature, history, art and general knowledge.
UCfPyVJEBD7Di1YYjTdS2v8g | Homeschool Pop |  | English | Lessons | 7–13 | Science, geography and history lessons.
UCKCsVSA5THlkHbnkZTPm6-g | Learn Bright |  | English | Lessons | 7–13 | Science, geography and history for pupils.
UCBuMwlP7kHkNxdPAqtFSJTw | Math Antics | mathantics | English | Lessons | 7–13 | Fractions, percentages, geometry and more maths.
UCSp33mayhMy2KInAglKAaLw | The Daily Bell Ringer |  | English | Lessons | 7–13 | Short lessons on American and world history.
UC_qs3c0ehDvZkbiEbOj6Drg | Alphablocks |  | English | Letters and numbers | 3–8 | Letter sounds and reading in English.
UCDxcyOVOEltJgVCzrh71tyg | Captain Seasalt and the ABC Pirates |  | English | Letters and numbers | 3–8 | Cartoon adventures with letters and words.
UC2ri4rEb8abnNwXvTjg5ARw | Khan Academy Kids |  | English | Letters and numbers | 3–8 | Stories, alphabet, numbers and preschool activities.
UCPlwvN0w4qFSP1FllALB92w | Numberblocks |  | English | Letters and numbers | 3–8 | Counting, adding and how numbers work together.
UCWKuiktSh-V3E4ysPU0VC3Q | Numberjacks |  | English | Letters and numbers | 3–8 | Cartoon adventures with maths problems.
UCp5Nhw2YMCMUemXC1oWTkkA | Super Simple ABCs |  | English | Letters and numbers | 3–8 | English sounds and letters.
UC8mWYDxedkJmUReAiA3ze9w | English Fairy Tales |  | English | Stories | 4–9 | Animated fairy tales. Some have witches or villains.
UCnBdzaRy-Ky9Vh54XJlFz1Q | Storyline Online | StorylineOnline | English | Stories | 4–9 | Picture books read by actors. | calm
UCNR06PEAvBj_siYZCBtk1hw | Super Simple Storytime |  | English | Stories | 4–9 | Stories in English for preschoolers.
UChz5aEi3dfrDVC8-YJsMUDA | T-Series Kids Hut |  | English | Stories | 4–9 | Animated stories and rhymes.
UCO_DaPp4ifhMAmiyybSLx9w | BBC Earth Kids |  | English | Science and nature | 5–12 | Clips about animals and where they live.
UCONtPx56PSebXJOxbFv-2jQ | Crash Course Kids |  | English | Science and nature | 8–12 | Ecosystems, matter, engineering and astronomy.
UCQ0_JQL4wdQd-Xe5hC4PwTg | Maddie Moate |  | English | Science and nature | 6–11 | Technology, nature and how real things work.
UCXVCgDuD_QCkI7gTKU7-tpg | Nat Geo Kids |  | English | Science and nature | 6–12 | Animals, nature and curious facts.
UCQJDFI9j8UeNoqra37p5OkA | Operation Ouch |  | English | Science and nature | 8–13 | The human body, shown with real demonstrations.
UCxlJ45KjG4XVcQ_hd8j227A | Peekaboo Kidz |  | English | Science and nature | 6–12 | Dr. Binocs explains the body, nature and space.
UCRFIPG2u1DxKLNuE3y2SjHA | SciShow Kids |  | English | Science and nature | 5–10 | Science questions and demonstrations.
UC8i_7zLDmtmeg6bIY9VR0CQ | Earth Rangers |  | English | Science and nature | 6–12 | Wild animals, where they live and how to protect them. | unmarked
UC0Wzfh2IxOlTOAnufFRDnHg | Monterey Bay Aquarium Kids |  | English | Science and nature | 5–10 | Sea otters and other sea animals, filmed at the aquarium. | unmarked
UCM9o4LFMuM_y0COTi0VO2DA | Smithsonian's National Zoo |  | English | Science and nature | 6–11 | Films from the zoo in Washington, and lessons about protecting animals. | unmarked
UCUNYSwNARexFwxXp3oPAtvg | Horrible Histories |  | English | Curious facts | 8–13 | History in sketches and songs. Dark humor about battles and deaths. | older unmarked
UCKlqMc-09XZknXO8jsK-15A | BBC Newsround |  | English | Curious facts | 8–12 | News for children. Some of it is about wars or disasters. | older unmarked
UCRMglfYUoxL1GQKoARmWNAg | Paxi (ESA Education) | ESA Education | English | Science and nature | 6–12 | Paxi the alien and the European Space Agency explain space and Earth, in several languages. | unmarked
UCgubQciObMej1k8VJBk1kog | Young Ocean Explorers |  | English | Science and nature | 7–12 | A girl and her father film the ocean and its animals, and how to protect them. | unmarked
UCMRzqb0rmcil3OxeVFVRIMw | NASA Space Place |  | English | Science and nature | 7–12 | NASA explains space and Earth for older primary school children. | unmarked
UCbprhISv-0ReKPPyhf7-Dtw | Science Max | Science Max - Scholastic | English | Science and nature | 8–12 | Home experiments built at a huge size. | unmarked
UC6NK5gGgPre8ziihPGl2eIA | Turn & Learn |  | English | Science and nature | 6–12 | Discovery games about animals and objects.
UCewxcWJd20P0dzo-Fk0xWdg | Listener Kids |  | English | Christian | 2–6 | Animated Christian songs for little ones.
UC_oVYDT613F6viE3JENV-Yg | Minno – Bible Stories for Kids |  | English | Christian | 4–9 | Animated Bible stories and songs.
UCEbM1vIWVubIANRR54YuS0g | Saddleback Kids |  | English | Christian | 4–10 | Cartoons and Bible lessons.
UCcGvV66gr1IItGbbBodqc7A | LifeKids |  | English | Christian | 4–10 | Bible lessons, songs and episodes with characters.
UCFTaZnlUliKe1MT8VRLRfTw | Douglas Talks |  | English | Christian | 5–11 | Christian lessons with puppets.
UCmkgg5el8Fg3IX_baZyfSaQ | Superbook |  | English | Christian | 6–12 | The animated Bible series in English.
UChddokv0fxIN3BS-KZpxFfA | VeggieTales |  | English | Christian | 4–10 | Christian cartoon stories with funny characters.
UCmMySSzKknjgAVVCOPXu_qg | Crossroads Kids’ Club |  | English | Christian | 5–11 | Bible stories and explanations, including God's Story.
UC60qTd49XyAIoPpJYHHhTAw | Seeds Kids Worship |  | English | Christian | 4–11 | Songs on Bible verses.
UChsmRxJ_c4i3H1SjtD9-Mmw | Bible Kids |  | English | Christian | 5–11 | Animated series about Bible characters and themes.
UCiM9mWNxTWpKY-V9Eb9TfkA | The Beginners Bible |  | English | Christian | 4–10 | Animated Bible stories.
UCl2boPpb2X5tjJ21rhtWrIA | The Holy Tales: Bible |  | English | Christian | 5–11 | Animated episodes from the Old and New Testament.
UChKXhMfwL7tnszuU_3mIXrw | Yancy & Little Praise Party |  | English | Christian | 2–8 | Praise songs with movement, also for preschoolers.
UCJ-wlL3_x_XbF--5a9rW3sg | Catholic Kids Media |  | English | Christian | 6–12 | Illustrated Bible readings, prayers and Catholic lessons.
UCD-YfcjeFWBpjaxVd0-ASaw | Brother Francis |  | English | Christian | 4–10 | Catholic cartoons about prayer and the sacraments.
UC4ZnK7U7Sx0BbHdl5tu7OcA | Slugs & Bugs |  | English | Christian | 3–9 | Family songs, including songs on Bible verses.
UCtmFp04dn440gFbhCxYtJlQ | Good News Guys |  | English | Christian | 3–8 | Christian songs, movement and Bible stories.
UCgAzAcruf90Es8lhnj4-3_Q | God’s Greenhouse (Minno) |  | English | Christian | 3–8 | Bible songs and puppets for little ones.
UClr4rj31fB-O1s3SRGjUCQg | Chosen Kids – Christian Education & Fun |  | English | Christian | 2–7 | Play, songs and Christian lessons for preschoolers.
UCJkWoS4RsldA1coEIot5yDA | Mother Goose Club |  | English | Songs | 2+ | Actors in costume sing classic rhymes.
UCp1JHdCQWfbTxhkX70EEfYg | ZooMoo |  | English | Science and nature | 5+ | Wild animals in the places where they live.
UC3hGM2kxOs8vRYCcvfH6vuw | Mister Maker |  | English | Arts and activities | 5+ | Quick crafts from things you have at home.
UC6xWWl1AxIe-WE5l1iKqqsw | Bichikids |  | Spanish | Songs | 2–6 | Animated songs with insects.
UCZcsG6kUpOLQZZpTMSAernw | Bob Zoom |  | Spanish | Songs | 2–6 | Songs with cartoon characters.
UCizr5gqjxUoz623B8B78VPQ | CantaJuego |  | Spanish | Songs | 2–7 | Songs with gestures and dance.
UCNRD6I1Kzuw63yL35nAbWRQ | Canticuénticos |  | Spanish | Songs | 3–8 | Children's music with Latin American rhythms.
UCekv56TJEQj3RvqX0hV2qZA | Cantoalegre |  | Spanish | Songs | 3–9 | Songs and performances for children.
UCBbsyG0o_cWlyY46ZRSdYJg | ChuChu TV Español |  | Spanish | Songs | 2–6 | Animated songs in Spanish.
UCu60hbJGH8nlCSFwfVe_wwA | CoComelon en Español |  | Spanish | Songs | 2–5 | Songs about play and routines. | fast
UCcgwWnYqAN7blOe7YwmplcQ | Cocotoons |  | Spanish | Songs | 2–7 | Songs and cartoons.
UCkAgDByNHuxojjSADB9tJlA | Diego Topa |  | Spanish | Songs | 3–8 | Songs and shows for children.
UCK1i2UviaXLUNrZlAFpw_jA | El Reino Infantil |  | Spanish | Songs | 2–6 | Songs and cartoon characters.
UCKdEsgHiM0SulsFXm7QMJAg | Gallina Pintadita |  | Spanish | Songs | 2–6 | Rhymes and songs from the farm.
UChQLE-Uo8oy4NAHgNsvJKgA | Hi-5 Latino |  | Spanish | Songs | 3–8 | Dance and songs in Spanish.
UCwpcLKMwiuPg4aqImpGk6Ew | La Granja de Zenón |  | Spanish | Songs | 2–6 | Farm songs and cartoon characters.
UCTdRly9T3iyCJFjmRoCaepQ | Little Angel Español |  | Spanish | Songs | 2–6 | Songs about family, friendship and routines. | fast
UCHicabXz9rUMWLcdMqBtbxQ | Little Baby Bum en Español |  | Spanish | Songs | 2–5 | Animated rhymes for preschoolers.
UC5WwPdvAHvdS1ZK_v6AE90A | LooLoo Kids en Español |  | Spanish | Songs | 2–6 | Animated rhymes and songs.
UCCw5Xsx3WazdczGTKJdjwPQ | Luli Pampín |  | Spanish | Songs | 2–7 | Songs, dance and characters.
UCscIA6WB0CrHlhmD-D7_bSA | Lunacreciente |  | Spanish | Songs | 2–7 | Songs about animals and other kindergarten themes.
UCCtOkFqVankW_OMs7da92Pw | Menú Infantil Musical |  | Spanish | Songs | 2–7 | Songs for children.
UCsF2xJz1ciaZlxHGk-PSSvg | Mi Perro Chocolo |  | Spanish | Songs | 2–6 | Songs and movement games.
UCSe6-SftIx__MSfNiO6ic-Q | Mundo Bita en Español |  | Spanish | Songs | 2–7 | Animated songs about family and nature.
UCfasN8yPGTweEGtC_WK7O2Q | Mundo Canticuentos |  | Spanish | Songs | 2–7 | Songs and musical stories.
UCsMzDrCwLDR_dqlDwSinLRg | Panam |  | Spanish | Songs | 3–8 | Songs and shows for children.
UCQFZLyU7ndDUk4epI-7QqXw | Pica-Pica |  | Spanish | Songs | 3–8 | Musical shows and songs.
UCrYwqJZ-AnvnyF8vRndgvnA | Pinkfong en español |  | Spanish | Songs | 2–6 | Songs and dances in Spanish.
UCHv2eeVa_oz4IoeTfOHorPg | Piñón Fijo |  | Spanish | Songs | 3–8 | Songs and comedy shows for children.
UCyY3Wd5x85o8AKXjYSoxFAQ | Super Simple Español |  | Spanish | Songs | 2–6 | The Super Simple songs in Spanish.
UCK8CNubAy-JliGzKft-lV5w | Tikitiklip |  | Spanish | Songs | 4–9 | Music and cartoons inspired by art.
UC2xjgvWb9cx5F637XjsUNxw | Toycantando |  | Spanish | Songs | 2–6 | Songs for preschoolers.
UC4YImPQT-_0kCh5joATwyhw | Blippi en Español |  | Spanish | Curious facts | 3–7 | Visits and exploring for preschoolers. | fast
UCau4-kG-esaX6dc3X1g44vg | CNTV Infantil |  | Spanish | Curious facts | 6–12 | Educational programs from Chilean television.
UCX16cLWl6dCjlZMgUBxgGkA | CuriosaMente |  | Spanish | Curious facts | 9+ | Illustrated science and general knowledge, for a wider audience.
UC6JAB3NnDvupyvtswkZJxWg | Mi Señal |  | Spanish | Curious facts | 5–12 | Children's programs from Señal Colombia.
UCukBByJIAtuW-4BC_XXGfbg | Mundo Zamba |  | Spanish | Curious facts | 7–12 | History of Argentina and Latin America with cartoon characters.
UC0zvIM2UXP8tgBzAlW2ffCQ | Once Niñas y Niños |  | Spanish | Curious facts | 5–12 | Children's programs from Mexican public television.
UCVVNYxncuD4EfHpKDlPIYcQ | Pakapaka |  | Spanish | Curious facts | 5–12 | Children's programs from Argentinian public television.
UCrVhY_d0L0qayRhMsRlPBOA | 31 minutos |  | Spanish | Cartoons | 7+ | Comedy and music in a puppet news show.
UCYvpkMpzo1S_rmcj2Axmbig | Bluey Español |  | Spanish | Cartoons | 4–8 | Play and family adventures. | calm
UCeyFLupSTP9JoeA4BJHwfyA | Clan RTVE |  | Spanish | Cartoons | 4–10 | Children's programs from Spanish public television.
UChlTeveFUK6bvHrmCb8J99w | Cleo y Cuquín |  | Spanish | Cartoons | 3–7 | Family stories and songs.
UC9PIfDp0yx6QRTMVMltMZyA | Discovery Kids Latinoamérica |  | Spanish | Cartoons | 4–10 | Clips and programs for children.
UCclkOs8xPjjrV1t-NDwUXcQ | Hey Duggee Español |  | Spanish | Cartoons | 3–7 | Group activities and games in cartoons.
UCda-Jq-zcuAUvm8vYakv-hw | Lala Kids |  | Spanish | Cartoons | 3–8 | Cartoons and animated stories.
UC5C4WQDIeILRnT4hiHUfspg | Mundo Gaturro |  | Spanish | Cartoons | 6–11 | Characters and adventures from Gaturro's world.
UCJNBZaQWMIHACqvHT_k2cWw | PAW Patrol en Español |  | Spanish | Cartoons | 3–8 | Adventures of the rescue pups. | fast
UCrreHSUa5rnuCVDeO8dX4eA | Peppa Pig Español Latino |  | Spanish | Cartoons | 3–7 | Family stories in Latin American Spanish.
UCYQo8CdhXD22qfwUBUw591Q | Plim Plim |  | Spanish | Cartoons | 2–6 | Songs and adventures with cartoon characters.
UCnB5W_ZJgiDFnklejRGADxw | Pocoyó Español |  | Spanish | Cartoons | 2–6 | The preschool series in Spanish.
UCGkVdu_EVrqqxQ7OnLFK8RQ | Happy Learning Español |  | Spanish | Lessons | 6–12 | Science, nature and history.
UCCZpm6436NiU__lcBAlEZmQ | Smile and Learn Español |  | Spanish | Lessons | 4–10 | Cartoons about words, science and maths.
UCW0fLAGU31dyY7PDgjCs0pQ | BabyFirst Español |  | Spanish | Letters and numbers | 2–5 | Words, colors and shapes for little ones.
UCq92lBRJphgY_veFaJLCbvA | Cantando Aprendo a Hablar |  | Spanish | Letters and numbers | 2–6 | Speech exercises and songs.
UC9OPCNZAAtuKNzP40OdgM9A | Hogi y Pinkfong |  | Spanish | Letters and numbers | 2–6 | Songs, games and words.
UC2H_ikinZV8cHVGawVENHpg | Plaza Sésamo |  | Spanish | Letters and numbers | 3–7 | Letters, numbers and games with Sesame characters.
UCyB7goen3S44id1pArbh-Vg | Steve and Maggie Español |  | Spanish | Letters and numbers | 3–7 | Dialogues and word games.
UC4lWfhhFK94PzbXdj8izDEA | Cuentacuentos Beatriz Montero |  | Spanish | Stories | 4–9 | Stories told aloud.
UCHZNxj90Y2Eu66iY3AzEmpg | Imagínatelo |  | Spanish | Stories | 4–9 | Children's stories in Spanish.
UCiNaA87ufWEMP_-oMUkvoNg | Las Aventuras de Curileta |  | Spanish | Stories | 3–8 | Stories for children.
UCu9-HLbjEbczQDBXzEqaSVQ | Superlibro |  | Spanish | Christian | 6–12 | Animated Bible stories from the Superbook series.
UCwnmHLNwY0WRLFqnZMMIIFQ | Pequeños Héroes |  | Spanish | Christian | 4–10 | Animated episodes based on the Bible.
UCYslmQ8uJYORVagKOtejwAQ | Biper y sus Amigos |  | Spanish | Christian | 3–8 | Christian songs, characters and Bible stories.
UCrEq7yIE2_VVlYMeM8KReqQ | Valivan – La Casita sobre la Roca |  | Spanish | Christian | 4–10 | The parables of Jesus in songs, puppets and cartoons.
UCX5oWMApqf1Oe-trTTOPuNw | Generación 12 Kids |  | Spanish | Christian | 4–10 | Christian songs and videos based on the Bible.
UCHLJcBZ_iQpC955yTnsHRGg | JudahSketch Animation – Español |  | Spanish | Christian | 4–10 | Animated Bible stories in Spanish.
UC6PeYgXYHDQ4kXGLpcDQ1Mg | ABC de la fe |  | Spanish | Christian | 6–12 | Catholic catechism and lessons about faith.
UC_tmAD478ZE91_d7rVytKPQ | Comunidad Catolikids |  | Spanish | Christian | 6–12 | Catholic catechism and faith explained to children.
UCJ2a1DWKlewcrre4z47RNuQ | 1 jour, 1 question |  | French | Curious facts | 7–12 | Animated answers to general knowledge questions.
UCjdkAvy-ii4bHBzmuKVUUDA | Smile and Learn – Français |  | French | Curious facts | 4–10 | Cartoons about maths, words and nature.
UCBwSqx6A83sNQ5SIYWpmucQ | Caillou – Français |  | French | Stories | 4–9 | Stories about everyday life.
UCnr0qy3c3F8qBB4n1cjZ4wg | L’école des loisirs pour les enfants |  | French | Stories | 4–9 | Picture books, authors and reading.
UCENv8pH4LkzvuSV_qHIcslg | C’est pas sorcier |  | French | Science and nature | 7–13 | Science, technology and nature.
UCfEcBFEBd8DutdOo8NXpj_w | Coccole Sonore |  | Italian | Songs | 2–7 | Rhymes, songs and movement games.
UCf4h6YIoS5R3NXStc6TLSUQ | Superbook Italian |  | Italian | Christian | 6–12 | Animated Bible stories, dubbed in Italian.
UCciAvp0Ysh6uK0bwd7J66jg | Yada Kids Songs |  | Italian | Christian | 3–8 | Christian songs about creation, Christmas and the parables.
UCE8fe_e6hU5ngLEA4vFMGmQ | Alelulu Italia |  | Italian | Christian | 3–9 | Songs about Jesus, Mary and Bible characters.
UCYwGbiuhMYgfMitSkibHr5w | Bibbia Kids |  | Italian | Christian | 5–11 | Bible content for children in Italian.
UCY4XJ8dX4PwbThIKF1HZW9Q | Der Elefant |  | German | Cartoons | 3–6 | A preschool magazine with stories and activities.
UC96SN7JzzCvTdJCEYhBnP_w | Wilde Tierwelt (Annas und Paulas Tiere) |  | German | Science and nature | 6–12 | Reports and explanations about animals.
UCQtsd17U8NOM1VRI8oxdwiQ | Checker Welt |  | German | Science and nature | 7–12 | Science, jobs and how everyday things work.
UCBAb_DK4GYZqZR9MFA7y2Xg | Galinha Pintadinha |  | Portuguese | Songs | 2–7 | Brazilian rhymes and songs.
UC0cGVh96osM7yqMu0ENSKKQ | Mundo Bita |  | Portuguese | Songs | 2–7 | Animated songs about family, animals and nature.
UCGs6qb1ohFhDzeHbYeJlsAA | Palavra Cantada |  | Portuguese | Songs | 2–7 | Songs and musical games for children.
UCb08zJgXapidkizIaEN5EfQ | 3 Palavrinhas |  | Portuguese | Christian | 2–7 | Christian songs and cartoons.
UC2fe3YPSkCRtKOj40hYtCww | Superbook Hungarian – A könyvek könyve |  | Hungarian | Christian | 6–12 | Superbook episodes in Hungarian.
UCYlHJP6YX-td7qKP58Jp2LA | Bibliai Történetek |  | Hungarian | Christian | 7–12 | Bible stories in Hungarian, including the Old Testament.
UC2mcPN2YDX31oaLnfZScx_g | Adam & Mishmish |  | Arabic | Songs | 2–7 | Songs for learning Arabic.
UCWIdqSQekeGmUWlSFeCiEnA | Osratouna TV |  | Arabic | Songs | 2–7 | Songs and stories in Arabic.
UCFYikUxvZ2sxD_P8efgFFvw | Super Simple 日本語 |  | Japanese | Songs | 2–6 | Children's songs in Japanese.
`.trim().split('\n').map(line => {
  const [id, name, title, lang, cat, age, about, note] = line.split(' | ');
  return { id, name, title, lang, cat, age, about, unmarked: /unmarked/.test(note), older: /older/.test(note), calm: note === 'calm', fast: note === 'fast' };
});
