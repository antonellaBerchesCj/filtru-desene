// "Today I am…" in English. intro: at most 30 words. ask: before the video. look: the clue to watch for.
// act: 5 to 10 minutes without a screen. fact: "Did you know?". bravo: at the end of the mission.
window.SHOO_JOB_TEXT = window.SHOO_JOB_TEXT || {};
window.SHOO_JOB_TEXT.en = {
worlds: { wild: "Animals and nature", rescue: "Health and rescue", travel: "Travel and exploring", build: "Building and inventing", art: "Art and stage", daily: "Kitchen and everyday jobs", sport: "Sport and teams", school: "School and stories" },
skills: { animals: "Animals", nature: "Nature", help: "Helping people", listen: "Listening", hands: "Skillful hands", science: "Science", patience: "Patience", notice: "Noticing details", calm: "Staying calm", plan: "Making plans", team: "Teamwork", brave: "Courage", move: "Moving and sport", explain: "Explaining", machines: "Machines", travel: "Travel", build: "Building", measure: "Measuring and counting", puzzles: "Solving puzzles", draw: "Drawing and colors", imagine: "Imagination", computers: "Computers", stage: "Performing", music: "Music", food: "Food and cooking", words: "Books and words", ask: "Asking questions" },
jobs: {
  vet: {
    name: "Vet",
    title: "Paw detective",
    intro: "You are a vet. A puppy is limping and cannot tell you why. Look, listen and touch gently to solve the mystery.",
    ask: "How do you find out what is bothering a puppy?",
    look: "Find one tool that helps the vet see or hear what is wrong.",
    act: "Open a clinic for a soft toy. Listen to its heart, wrap its paw in toilet paper, then write what it needs: rest, water and two hugs.",
    fact: "Every dog's nose has its own pattern, a bit like your fingerprint.",
    bravo: "Well done, doctor! Your furry patient feels better already."
  },
  dogtrainer: {
    name: "Dog trainer",
    title: "The language of tails",
    intro: "You train dogs. A playful puppy is looking at you. It does not know your words yet, but it loves to learn.",
    ask: "How does a puppy learn a new command?",
    look: "Watch the dog's ears and tail. When is it listening?",
    act: "Ask someone at home to be the puppy. Without words, teach them three hand signs: sit, turn around, come. Clap each time they get it right.",
    fact: "Guide dogs begin learning when they are puppies and live with a family.",
    bravo: "Good job! You were patient, and your puppy learned."
  },
  ranger: {
    name: "Forest ranger",
    title: "Guardian of the forest",
    intro: "You are a forest ranger. Early morning, soft steps, fresh tracks on the path. The whole forest counts on you.",
    ask: "How do you find out which animals live in a forest?",
    look: "What does the ranger take care of? Find two things.",
    act: "Sit by a window or in the garden and be silent for three minutes. Then draw everything you saw and heard: birds, trees, wind, clouds.",
    fact: "A tree grows a new ring every year. Count the rings and you know its age.",
    bravo: "Well done, ranger! The forest is safe with you."
  },
  beekeeper: {
    name: "Beekeeper",
    title: "The secret of the hive",
    intro: "You are a beekeeper. You put on the white suit and open the hive slowly. Thousands of bees are at work.",
    ask: "How do bees find the way back to their hive?",
    look: "Where do the bees keep their honey?",
    act: "Hide a paper flower in the room. Now dance like a bee to show someone where it is, without words or pointing. Then swap.",
    fact: "Bees dance to tell each other where the flowers are.",
    bravo: "Bravo! The bees would gladly share their honey with you."
  },
  gardener: {
    name: "Gardener",
    title: "A garden wakes up",
    intro: "You are a gardener. You hold a tiny seed in your hand. A whole plant is sleeping inside, waiting for you.",
    ask: "How do you choose a good place for a plant?",
    look: "What does a plant need to grow? Find two things.",
    act: "Put a dry bean on wet kitchen paper in a glass, near a window. Draw it today. Look every day and draw what changes.",
    fact: "A sunflower is not one flower. Hundreds of tiny flowers live in its middle.",
    bravo: "Great work! Something green is growing thanks to you."
  },
  doctor: {
    name: "Family doctor",
    title: "The heart listener",
    intro: "You are a doctor. A child with a cough comes in, a little scared. You smile, listen carefully and help.",
    ask: "What does the doctor hear when listening to your heart?",
    look: "What does the doctor use to listen to the heart?",
    act: "Put a kitchen roll tube on someone's chest and listen to the heart. Ask them to jump ten times. Listen again. What changed?",
    fact: "Your heart is about as big as your fist.",
    bravo: "Well done, doctor! You listened with your ears and with your heart."
  },
  dentist: {
    name: "Dentist",
    title: "The smile keeper",
    intro: "You are a dentist. Your patient opens wide: aaaah! With a small mirror and gentle hands you look after every tooth.",
    ask: "How does a dentist see the back of a tooth?",
    look: "Which tools do you see near the teeth?",
    act: "An egg box is a big mouth. Put paper crumbs between the \"teeth\" and clean them all with an old brush. Count to sixty.",
    fact: "The outside of your teeth is the hardest part of your whole body.",
    bravo: "Sparkling work! Your patient leaves with a big smile."
  },
  nurse: {
    name: "Nurse",
    title: "The good morning round",
    intro: "You are a nurse. You go from bed to bed, with a kind word for everyone. Small things help a lot.",
    ask: "How does a nurse measure the temperature of the body?",
    look: "How does the nurse help people feel safe?",
    act: "Make a card for a toy patient. Measure it with a ribbon, put a scarf around its arm, and write down how it slept, ate and feels.",
    fact: "In summer or winter, your body stays at about 37 degrees.",
    bravo: "Thank you, nurse! Everyone feels better with you around."
  },
  firefighter: {
    name: "Firefighter",
    title: "The alarm is ringing!",
    intro: "You are a firefighter. The bell rings. Boots, jacket, helmet, and your team is ready. Together you go and help.",
    ask: "Why do firefighters wear special clothes?",
    look: "What do firefighters wear to stay safe? Find three things.",
    act: "Lay out a jacket, boots and a hat. Count how long you need to put them on. Then find two ways out of your home with a grown-up.",
    fact: "Firefighters keep their trousers ready inside their boots, so they can jump right in.",
    bravo: "Bravo! Your team can count on you."
  },
  lifeguard: {
    name: "Lifeguard",
    title: "Eyes on the waves",
    intro: "You are a lifeguard. From your tall chair you see the whole beach. You watch the water so that everyone can play.",
    ask: "What do the flags on the beach mean?",
    look: "How can you tell where it is safe to swim?",
    act: "Make three paper flags: green, yellow, red. Green: everybody \"swims\" around the room. Yellow: slowly. Red: freeze! Take turns as the lifeguard.",
    fact: "On many beaches a red flag means: do not go into the water.",
    bravo: "Well done! You watched, and everyone is safe."
  },
  police: {
    name: "Police officer",
    title: "The street helper",
    intro: "You are a police officer near a school. Cars stop when you lift your hand, and the children cross safely.",
    ask: "How do police officers help children cross the street near a school?",
    look: "How do police officers keep people safe? Find one way.",
    act: "Make a crossing on the floor from strips of paper. Help your toys across: stop, look left, look right, look again, then walk.",
    fact: "In some cities, police officers ride horses.",
    bravo: "Thank you, officer! The whole street feels safer."
  },
  astronaut: {
    name: "Astronaut",
    title: "Floating to work",
    intro: "You are an astronaut. You float through the space station, your pencil floats too, and Earth shines in the window.",
    ask: "What does water do when you wring out a towel in space?",
    look: "Look at the things nobody is holding. What do they do?",
    act: "Put two pairs of socks on your hands. Those are your space gloves! Now build the tallest tower you can. Astronauts work like this.",
    fact: "Astronauts on the space station see about sixteen sunrises every day.",
    bravo: "Mission complete! Welcome back to Earth."
  },
  pilot: {
    name: "Airplane pilot",
    title: "Above the clouds",
    intro: "You are a pilot. You check every button, speak to the tower and take off. Below you, houses look like toys.",
    ask: "How does a pilot know the way through the clouds?",
    look: "Find a button, a lever or a screen in the cockpit. What could it be for?",
    act: "Fold a paper plane. Put a sheet on the floor as the runway. Make five landings and count how many end on it.",
    fact: "The black box of a plane is really bright orange, so that it is easy to find.",
    bravo: "Perfect landing! Your passengers are clapping."
  },
  train: {
    name: "Train driver",
    title: "Next stop: adventure",
    intro: "You are a train driver. The doors close, the signal is green. Hundreds of people are travelling with you.",
    ask: "How does the driver know when to start braking?",
    look: "What does the driver look at while the train is moving?",
    act: "Put a sheet of paper on the floor as the station. Roll a toy car so that it stops exactly there. Try ten times.",
    fact: "A fast train can need more than a kilometer to stop. So stay far from the tracks.",
    bravo: "All aboard! You brought everyone there safely."
  },
  bus: {
    name: "Bus driver",
    title: "The city on wheels",
    intro: "You drive a bus. Good morning, good morning! You know every street, and everyone gets where they need to go.",
    ask: "How does the driver see what is happening behind the bus?",
    look: "Which parts of the bus keep people safe?",
    act: "Put chairs in a row. Draw a route with four stops and make tickets. Call out each stop, and let your passengers on and off.",
    fact: "There are places around a bus where the driver cannot see you. Wait until it leaves, then cross.",
    bravo: "Thank you, driver! Everybody arrived with a smile."
  },
  diver: {
    name: "Diver",
    title: "The silent world",
    intro: "You are a diver. One big breath from your tank, and down you go. Around you it is blue, quiet and full of surprises.",
    ask: "How do you talk under water?",
    look: "What does the diver put on before going into the water?",
    act: "Play under water on dry land! Move slowly and use only signs: look, stop, come, all good. Find three hidden things together.",
    fact: "For divers, a thumb up does not mean \"great\". It means \"let's go up\".",
    bravo: "Wonderful dive! You came back with treasure."
  },
  bridge: {
    name: "Bridge engineer",
    title: "The strongest bridge",
    intro: "You are a bridge engineer. Two towns, one river between them. Your idea will bring the people together.",
    ask: "Which shape makes a paper bridge stronger?",
    look: "Which shapes do you see in the bridges?",
    act: "Lay a sheet of paper across two piles of books. How many coins does it hold? Now fold it like a fan and try again.",
    fact: "Metal gets a little longer when it is hot, so big bridges grow in summer.",
    bravo: "Bravo, engineer! Your bridge stands strong."
  },
  architect: {
    name: "Architect",
    title: "The house in your head",
    intro: "You are an architect. Your sheet is still white. Soon there will be doors, windows and maybe a slide from the bedroom.",
    ask: "How do you draw a house before you build it?",
    look: "What comes first, before a house is built?",
    act: "Draw your dream house as a bird sees it from above. Then build one room from boxes, books or bricks, and give it to a toy.",
    fact: "Very tall buildings move a little in the wind, and that is how they stay safe.",
    bravo: "What a house! Somebody would love to live there."
  },
  mechanic: {
    name: "Car mechanic",
    title: "The engine whisperer",
    intro: "You are a mechanic. A car comes in and says: clonk, clonk! You listen, look underneath and find the reason.",
    ask: "Why does a car need suspension?",
    look: "Which tools do you recognize?",
    act: "Make a ramp from a book and roll a toy car down. Change one thing: higher, lower, a towel on the road. When does it go farthest?",
    fact: "A car has thousands of parts, from big doors to tiny screws.",
    bravo: "Great repair! The car is purring like a cat."
  },
  carpenter: {
    name: "Carpenter",
    title: "The smell of wood",
    intro: "You are a carpenter. A plain board lies in front of you. Measure, think, join, and soon it is a chair.",
    ask: "How do you build a chair that does not wobble?",
    look: "Watch the wood. How does it change?",
    act: "Build a chair for a toy from cardboard, blocks or bricks. Measure the toy with your fingers first. Does it sit without wobbling?",
    fact: "Some very old wooden buildings were put together without a single nail.",
    bravo: "Beautiful work! You measured well and built with care."
  },
  robotics: {
    name: "Robotics engineer",
    title: "Wake up, robot!",
    intro: "You build robots. On your table there are wheels, wires and two shiny eyes. One click, and it says hello!",
    ask: "How does a robot feel that something is in its way?",
    look: "What can the robot do? Find two things.",
    act: "Someone at home is your robot. Say exact commands: two steps forward, turn right, lift your arm. Can you bring it to the kitchen door?",
    fact: "Robots have driven on Mars and sent pictures back to Earth.",
    bravo: "Beep beep, bravo! Your robot is proud of you."
  },
  programmer: {
    name: "Programmer",
    title: "The secret commands",
    intro: "You are a programmer. You write small commands, one after another, and a character on the screen comes to life.",
    ask: "How do you tell a character to jump?",
    look: "What happens after each command?",
    act: "Draw arrows on paper that lead a toy through the room: forward, forward, left. Somebody else follows them. Wrong way? Find the mistake and fix it.",
    fact: "Deep inside, a computer knows only two signs: 0 and 1.",
    bravo: "Code complete! You found the mistakes and did not give up."
  },
  gamedesigner: {
    name: "Game designer",
    title: "The rule inventor",
    intro: "You invent games. Players are waiting. Will there be a dragon, a maze or a flying cake? You decide!",
    ask: "How do you invent a level that is fun?",
    look: "What has to be decided before a game can be played?",
    act: "Draw a path with twenty squares and three surprises. Play it with someone, using a dice. Then change one rule to make it more fun.",
    fact: "Many video games begin on paper, with a pencil.",
    bravo: "Level complete! People had fun because of your idea."
  },
  actor: {
    name: "Actor",
    title: "The one with many faces",
    intro: "You are an actor. The curtain opens, the light is on you. Today you can be a king, a cat or the wind.",
    ask: "How do you show a feeling without words?",
    look: "Look at faces and hands. Which feeling do you discover?",
    act: "Say \"Good morning\" in five ways: happy, sleepy, scared, proud, secret. Then show a feeling without words and let your family guess.",
    fact: "In ancient Greece, actors wore masks that showed a feeling.",
    bravo: "Bravo! Take a bow, the audience is clapping."
  },
  singer: {
    name: "Singer",
    title: "The voice wakes up",
    intro: "You are a singer. Behind the curtain you hum softly. Soon the hall will be quiet, and everyone will hear you.",
    ask: "How does a singer warm up the voice before a concert?",
    look: "Which sounds do you hear: high, low, loud, soft?",
    act: "Hum like a bee, go up and down like a siren, then buzz your lips. Now give a small concert with a spoon as microphone.",
    fact: "When you sing, two small folds in your throat move hundreds of times each second.",
    bravo: "Encore, encore! Your voice made the day brighter."
  },
  dancer: {
    name: "Dancer",
    title: "A story without words",
    intro: "You are a dancer. The music starts in your feet, climbs to your shoulders, and your whole body begins to speak.",
    ask: "How do you tell a story with movement?",
    look: "Which feeling do the dancers show with their body?",
    act: "Put on music or hum. Dance the story of a seed: it sleeps, feels the rain, grows, opens and sways in the wind.",
    fact: "The tips of ballet shoes are made hard with layers of cloth and glue.",
    bravo: "Bravo! You told a story without one word."
  },
  painter: {
    name: "Painter",
    title: "The color hunter",
    intro: "You are a painter. Your brush is waiting, your paper is white. Which color comes first today?",
    ask: "How do you get ten shades of green?",
    look: "Which colors do you see? What happens when they meet?",
    act: "Take paints or colored pencils. Make as many greens as you can: more yellow, more blue, a little white. Give each one a funny name.",
    fact: "With red, yellow, blue and white you can mix a huge number of colors.",
    bravo: "What colors! Your picture makes the world more beautiful."
  },
  photographer: {
    name: "Photographer",
    title: "Catching the light",
    intro: "You are a photographer. You wait quietly. Then, for one second, the light is perfect. Click!",
    ask: "How do you change a photo with light?",
    look: "What does the photographer do to get a good picture?",
    act: "Shine a flashlight on a toy from the side, from above, from below. How does its face change? Draw the picture you like most.",
    fact: "The word \"photography\" means drawing with light.",
    bravo: "Click! You see things that others walk past."
  },
  animator: {
    name: "Animator",
    title: "Drawings that run",
    intro: "You are an animator. Your drawing sits still on the paper. Turn the page, and another one, and suddenly it jumps!",
    ask: "How do you make a drawing move?",
    look: "What changes from one drawing to the next?",
    act: "In the corner of ten notebook pages draw a ball, each time a little higher. Flip the pages fast with your thumb. It jumps!",
    fact: "One second of film can need twenty-four pictures.",
    bravo: "It moves! You brought a drawing to life."
  },
  fashion: {
    name: "Fashion designer",
    title: "From drawing to dress",
    intro: "You design clothes. Cloth, buttons and a pencil are on your table. What should a brave explorer wear?",
    ask: "How does a piece of clothing go from a drawing to the stage?",
    look: "Which materials and tools do you see?",
    act: "Draw an outfit for a toy. Then make it from napkins, a scarf, socks or ribbon, and hold a fashion show on the carpet.",
    fact: "Silk thread is made by caterpillars.",
    bravo: "What style! Your idea can now be worn."
  },
  chef: {
    name: "Cook",
    title: "The orchestra of pots",
    intro: "You are a cook. Something bubbles, something smells wonderful. Your team is waiting for you to say: ready!",
    ask: "How do you combine crunchy and soft ingredients?",
    look: "What does the cook get ready before cooking?",
    act: "With a grown-up, choose one soft and one crunchy food that you like. Make a funny face from them on a plate. Then taste: which do you hear?",
    fact: "The tall white hat of a cook has a name: toque.",
    bravo: "Delicious! Everybody is asking for more."
  },
  baker: {
    name: "Baker",
    title: "Awake before the sun",
    intro: "You are a baker. The town is asleep, but your hands are already in the soft dough. Soon the street will smell of bread.",
    ask: "Why does dough rise?",
    look: "What happens to the dough before it becomes bread?",
    act: "With a grown-up, mix flour, water and a little salt into play dough. Knead it for three minutes and shape five tiny breads. They are for playing, not for eating.",
    fact: "Yeast is alive! It makes the bubbles that lift the dough.",
    bravo: "Well done, baker! The morning begins with you."
  },
  pastry: {
    name: "Pastry chef",
    title: "A cake like a planet",
    intro: "You are a pastry chef. In front of you stands a white cake. One more swirl, one more star, and it is magic.",
    ask: "How do you decorate a cake like a planet?",
    look: "Which step would you like to try?",
    act: "Turn a bowl upside down: that is your cake. Decorate it as a planet with paper, buttons and modeling clay. Which planet is it?",
    fact: "Chocolate is made from seeds that grow on a tree.",
    bravo: "Wow! It is almost too beautiful to eat."
  },
  barber: {
    name: "Hairdresser",
    title: "The scissors dance",
    intro: "You are a hairdresser. Comb, spray bottle, snip, snip! Your guest looks in the mirror and smiles.",
    ask: "How does a hairdresser make both sides equal?",
    look: "Which tools does the hairdresser use?",
    act: "Draw a face on paper and glue on strips of paper as hair. Cut it so that both sides are equal. Only paper hair, never real hair!",
    fact: "Your hair grows about one centimeter each month.",
    bravo: "What a great haircut! Your guest feels like new."
  },
  footballer: {
    name: "Football player",
    title: "Eyes up, ball close",
    intro: "You play football. The ball is at your feet, your teammates call, the crowd sings. Who gets the pass?",
    ask: "How do you see whom to pass to when opponents are all around you?",
    look: "What do the players practice again and again?",
    act: "Roll up a pair of socks: your ball. Pass it ten times between two chairs with the inside of your foot. Look up before each pass.",
    fact: "A football player can run about ten kilometers in one match.",
    bravo: "Goal! And the best pass was yours."
  },
  coach: {
    name: "Coach",
    title: "The team maker",
    intro: "You are a coach. Some players are fast, some are shy, one is laughing. Together they can become a real team.",
    ask: "How do you help a team work together?",
    look: "How does the coach help the players get better?",
    act: "Invent a training with three stations: jump, balance, throw a pair of socks into a box. Coach your family and say something good to each one.",
    fact: "Your body also learns while you sleep. That is why coaches want rested players.",
    bravo: "Great training! Everyone got a little better because of you."
  },
  teacher: {
    name: "Teacher",
    title: "The one who explains",
    intro: "You are a teacher. Twenty pairs of eyes look at you. You take a pizza, and suddenly numbers are easy.",
    ask: "How do you explain fractions with a pizza?",
    look: "How does the teacher make something hard easy?",
    act: "Draw and cut out a paper pizza. Fold it into halves, then quarters. Explain to a toy or to your family what one half is.",
    fact: "When you explain something to a friend, you learn it better yourself.",
    bravo: "Thank you, teacher! Now we all understand."
  },
  writer: {
    name: "Writer",
    title: "Once upon a time, you",
    intro: "You are a writer. You have a pencil, and nobody knows yet what will happen. Not even the dragon.",
    ask: "How do you invent a hero that nobody forgets?",
    look: "What happens before a story or a book is ready?",
    act: "Invent a hero. What do they love? What are they afraid of? What is in their pocket? Draw them and write two sentences.",
    fact: "Writers often write the same story again and again until it is right.",
    bravo: "The end? No, the beginning! Your hero wants more stories."
  },
  librarian: {
    name: "Librarian",
    title: "The treasure room",
    intro: "You are a librarian. Thousands of stories stand on your shelves, and a child asks: do you have one about whales?",
    ask: "How do you find one book among thousands?",
    look: "How do you find a book in a library?",
    act: "Take ten books. Sort them by size, then by color, then by topic. Which way is best for finding one? Make a bookmark too.",
    fact: "In some places, books travel to children on the back of a donkey or a camel.",
    bravo: "Well done! Thanks to you, a book has found its reader."
  },
  reporter: {
    name: "Reporter",
    title: "The question hunter",
    intro: "You are a reporter. Notebook, microphone, good shoes. Something happened today, and you want to tell it truthfully.",
    ask: "What would you ask an explorer?",
    look: "What does the reporter do before speaking into the microphone?",
    act: "Take a spoon as a microphone. Ask someone at home five questions: who, what, where, when, why. Then tell the news to the whole family.",
    fact: "Good reporters check a story with more than one person.",
    bravo: "And now the news: you did a great job!"
  }
}
};
