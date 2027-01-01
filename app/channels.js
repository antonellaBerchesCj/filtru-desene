'use strict';
// Channels shown under "Channels" on the kids' screen.
// age: youngest recommended age. Ages come from Common Sense Media, or Care.com where it has none;
// guess: true means neither rates it and the age is our own estimate.
// title: the exact name on YouTube, when it differs from the short name here (used when a parent hides a channel).
window.SHOO_CHANNELS = [
  // Romanian
  { id: 'UCfz5rmyvOJK16EBW7ILaahQ', name: 'TraLaLa', title: 'TraLaLa - Cantece si desene animate pentru copii', age: 2, guess: true, lang: 'Romanian', about: 'Romanian children\'s songs with cheerful cartoons.' },
  { id: 'UCRhHwyC680T6vGBfHdKDvMA', name: 'HeyKids songs', title: 'HeyKids - Cântece Pentru Copii', age: 2, guess: true, lang: 'Romanian', about: 'Nursery rhymes and kindergarten songs for the very young.' },
  { id: 'UC-IKplU_M8NlHcPjJ-FmaUQ', name: 'BabyRiki', title: 'BabyRiki Romana - Desene animate pentru copii', age: 2, lang: 'Romanian', about: 'Five baby animals learn to play together and solve small problems.' },
  { id: 'UCDcwOSvTbGNHPIMeXbwSjZw', name: 'Pocoyo', title: 'Pocoyo 🇷🇴 România - Canal oficial', age: 3, lang: 'Romanian', about: 'A curious little boy and his animal friends, in short episodes.' },
  { id: 'UC46CfmbXJyAJUhc_7CIMs8w', name: 'Purcelușa Peppa', title: 'Purcelușa Peppa - Canalul Oficial în Limba Română', age: 3, lang: 'Romanian', about: 'Everyday family stories with Peppa and her brother George.' },
  { id: 'UC9ZmP9buijyeCnsLSXay-hQ', name: 'Patrula Cățelușilor', title: 'PAW Patrol Romania', age: 3, lang: 'Romanian', about: 'Rescue pups help their neighbors. Fast, with some tense moments.' },
  { id: 'UCViyABZFmR-ufm6gtbUthXA', name: 'Gașca Zurli', title: 'Zurli Official', age: 3, guess: true, lang: 'Romanian', about: 'Songs and stories about feelings, friends and good manners.' },
  { id: 'UCZBUlMeb0mTy8UlNrM_oajQ', name: 'HeyKids stories', title: 'HeyKids - Desene animate si povesti pentru copii', age: 3, guess: true, lang: 'Romanian', about: 'Animal tales and short cartoons.' },
  { id: 'UC4-nUfQD3KZe7I1-77SWg5Q', name: 'Mașa și Ursul', title: 'Masha și Ursul', age: 4, lang: 'Romanian', about: 'A cheeky girl and a patient bear. Funny, with plenty of mischief.' },
  { id: 'UC4KwU72lZTQdEqDeg0esPfQ', name: 'Povești Animate', title: 'Povesti Animate - Desene si povesti pentru copii', age: 5, guess: true, lang: 'Romanian', about: 'Classic fairy tales. Some have a wolf or a witch.' },
  // English
  { id: 'UCLsooMJoIpl_7ux2jvdPB-Q', name: 'Super Simple Songs', title: 'Super Simple Songs - Kids Songs', age: 2, guess: true, lang: 'English', about: 'Slow, clear songs that are good for first English words.' },
  { id: 'UCG2CL6EUjG8TVT1Tpl9nJdg', name: 'Ms Rachel', title: 'Ms Rachel - Toddler Learning Videos', age: 2, lang: 'English', about: 'A teacher sings and helps toddlers say their first words.' },
  { id: 'UCPlwvN0w4qFSP1FllALB92w', name: 'Numberblocks', age: 2, lang: 'English', about: 'Blocks that turn counting and adding into stories.' },
  { id: 'UC_qs3c0ehDvZkbiEbOj6Drg', name: 'Alphablocks', age: 2, lang: 'English', about: 'Letters that come alive and build words.' },
  { id: 'UCoookXUzPciGrEZEXmh4Jjg', name: 'Sesame Street', age: 2, guess: true, lang: 'English', about: 'Elmo and friends: songs, letters, numbers and feelings.' },
  { id: 'UCKAqou7V9FAWXpZd9xtOg3Q', name: 'Little Baby Bum', title: 'Little Baby Bum - Nursery Rhymes & Kids Songs', age: 2, lang: 'English', about: 'Nursery rhymes old and new, with Mia and her family.' },
  { id: 'UCbCmjCuTUZos6Inko4u57UQ', name: 'CoComelon', title: 'Cocomelon - Nursery Rhymes', age: 2, lang: 'English', about: 'Songs about daily routines. Bright and fast.' },
  { id: 'UCcdwLMPsaU2ezNSJU1nFoBQ', name: 'Pinkfong Baby Shark', title: 'Baby Shark - Pinkfong Kids’ Songs & Stories', age: 2, lang: 'English', about: 'Animal songs and dances, including Baby Shark.' },
  { id: 'UC4NALVCmcmL5ntpV0thoH6w', name: 'LooLoo Kids', title: 'LooLoo Kids - Nursery Rhymes and Children\'s Songs', age: 2, guess: true, lang: 'English', about: 'Nursery rhymes from the makers of TraLaLa.' },
  { id: 'UCJkWoS4RsldA1coEIot5yDA', name: 'Mother Goose Club', age: 2, lang: 'English', about: 'Actors in costume sing classic rhymes.' },
  { id: 'UCe1VpF4wS_kdcjyTRSXBcnQ', name: 'The Singing Walrus', title: 'The Singing Walrus - English Songs For Kids', age: 2, lang: 'English', about: 'Easy songs for counting, seasons and daily life.' },
  { id: 'UChULBXQf9VDYAi3vRLu_U-w', name: 'Gecko\'s Garage', title: 'Gecko\'s Garage - Trucks For Children', age: 2, lang: 'English', about: 'Gecko the mechanic repairs trucks and buses.' },
  { id: 'UC2ri4rEb8abnNwXvTjg5ARw', name: 'Khan Academy Kids', age: 2, lang: 'English', about: 'Read-aloud books, letters and early maths.' },
  { id: 'UC5uIZ2KOZZeQDQo_Gsi_qbQ', name: 'Cosmic Kids Yoga', age: 2, lang: 'English', about: 'Yoga told as an adventure, plus calm-down exercises.' },
  { id: 'UC5PYHgAzJ1wLEidB58SK6Xw', name: 'Blippi', title: 'Blippi - Educational Videos for Kids', age: 4, lang: 'English', about: 'Visits to playgrounds, museums and machines. Loud and lively.' },
  { id: 'UCnBdzaRy-Ky9Vh54XJlFz1Q', name: 'Storyline Online', title: 'StorylineOnline', age: 4, lang: 'English', about: 'Actors read picture books aloud.' },
  { id: 'UCVzLLZkDuFGAE2BGdBuBNBg', name: 'Bluey', title: 'Bluey - Official Channel', age: 5, lang: 'English', about: 'A dog family that plays pretend. Warm and funny for parents too.' },
  { id: 'UCxEmDFo1yUbbxjEb9RjitVA', name: 'Wild Kratts', age: 5, lang: 'English', about: 'Two brothers learn what real animals can do.' },
  { id: 'UCp1JHdCQWfbTxhkX70EEfYg', name: 'ZooMoo', age: 5, lang: 'English', about: 'Wild animals in the places where they live.' },
  { id: 'UCXVCgDuD_QCkI7gTKU7-tpg', name: 'Nat Geo Kids', age: 5, lang: 'English', about: 'Animals, science and amazing facts.' },
  { id: 'UCRFIPG2u1DxKLNuE3y2SjHA', name: 'SciShow Kids', age: 5, lang: 'English', about: 'Answers to "why?" questions, with simple experiments.' },
  { id: 'UCQ0_JQL4wdQd-Xe5hC4PwTg', name: 'Maddie Moate', age: 5, lang: 'English', about: 'How things are made and how nature works.' },
  { id: 'UC3hGM2kxOs8vRYCcvfH6vuw', name: 'Mister Maker', age: 5, lang: 'English', about: 'Quick crafts from things you have at home.' },
  { id: 'UC5XMF3Inoi8R9nSI8ChOsdQ', name: 'Art for Kids Hub', age: 5, lang: 'English', about: 'A dad and his children draw step by step.' },
  { id: 'UCO_DaPp4ifhMAmiyybSLx9w', name: 'BBC Earth Kids', age: 8, lang: 'English', about: 'Real animals around the world. Nature can be harsh at times.' },
  { id: 'UCONtPx56PSebXJOxbFv-2jQ', name: 'Crash Course Kids', age: 8, lang: 'English', about: 'Short lessons about space, Earth and living things.' },
  { id: 'UCBuMwlP7kHkNxdPAqtFSJTw', name: 'Math Antics', title: 'mathantics', age: 10, lang: 'English', about: 'Clear maths lessons for school.' }
];
