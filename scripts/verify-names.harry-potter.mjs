/**
 * Harry Potter's rows (#2576) for `verify-names.mjs`, kept apart from the
 * other series' for the file-length cap: each record's Italian Wikipedia
 * page, as `Page#Section` for a section.
 * @type {Record<string, string>}
 */
export const HARRY_POTTER_TITLES = {
  'minerva-mcgonagall': 'Personaggi di Harry Potter#Minerva McGranitt',
  'petunia-dursley': 'Personaggi di Harry Potter#Petunia Dursley',
  'dudley-dursley': 'Personaggi di Harry Potter#Dudley Dursley',
  'vernon-dursley': 'Personaggi di Harry Potter#Vernon Dursley',
  'ollivander': 'Personaggi di Harry Potter#Garrick Olivander',
  'quirrell': 'Personaggi di Harry Potter#Quirinus Raptor',
  'crabbe': 'Personaggi di Harry Potter#Tiger e Goyle',
  'percy-weasley': 'Personaggi di Harry Potter#Percy Weasley',
  'fred-weasley': 'Personaggi di Harry Potter#Fred e George Weasley',
  'george-weasley': 'Personaggi di Harry Potter#Fred e George Weasley',
  'filch': 'Personaggi di Harry Potter#Argus Gazza',
  'flitwick': 'Personaggi di Harry Potter#Filius Vitious',
  'dobby': 'Personaggi di Harry Potter#Dobby',
  'gilderoy-lockhart': 'Personaggi di Harry Potter#Gilderoy Allock',
  'lily-potter': 'Personaggi di Harry Potter#Lily Potter',
  'james-potter': 'Personaggi di Harry Potter#James Potter',
  'cornelius-fudge': 'Personaggi di Harry Potter#Cornelius Caramell',
  'bill-weasley': 'Personaggi di Harry Potter#Bill Weasley',
  'charlie-weasley': 'Personaggi di Harry Potter#Charlie Weasley',
  'molly-weasley': 'Personaggi di Harry Potter#Molly Weasley',
  'arthur-weasley': 'Personaggi di Harry Potter#Arthur Weasley',
  'lucius-malfoy': 'Personaggi di Harry Potter#Lucius Malfoy',
  'mundungus-fletcher': 'Personaggi di Harry Potter#Mundungus Fletcher',
  'the-burrow': 'Luoghi di Harry Potter#La Tana',
  'flourish-and-blotts': 'Luoghi di Harry Potter#Il Ghirigoro',
  'madam-malkin': 'Luoghi di Harry Potter#Madama McClan',
  'knockturn-alley': 'Luoghi di Harry Potter#Notturn Alley',
  'borgin-and-burkes': 'Luoghi di Harry Potter#Magie Sinister',
  'diagon-alley': 'Luoghi di Harry Potter#Diagon Alley',
  'leaky-cauldron': 'Luoghi di Harry Potter#Il Paiolo Magico',
  'gringotts': 'Luoghi di Harry Potter#Gringott',
  'great-hall': 'Hogwarts#Sala grande',
  'forbidden-forest': 'Hogwarts#Foresta proibita',
}

/**
 * Names kept after a hand check found no section to read them from (#2583).
 * @type {Record<string, string>}
 */
export const HARRY_POTTER_NAMES_KEPT = {
  // Named in the prose of the Little Whinging section.
  'privet-drive': 'Privet Drive',
  // The King's Cross section writes it in figures, "binario 9 ¾".
  'platform-nine-and-three-quarters': 'Binario Nove e Tre Quarti',
  // Not on the places page nor on Hogwarts': a plain translation.
  'third-floor-corridor': 'Corridoio del terzo piano',
  // On no Italian Wikipedia page: the Italian Fandom wiki's names (#2679).
  'miranda-goshawk': 'Miranda Goshawk',
  'quality-quidditch-supplies': 'Accessori di Prima Qualità per il Quidditch',
  'mr-mason': 'Signor Mason',
  'mrs-mason': 'Signora Mason',
  'mafalda-hopkirk': 'Mafalda Hopkirk',
  'celestina-warbeck': 'Celestina Warbeck',
  'mr-borgin': 'Signor Sinister',
  'gladys-gudgeon': 'Gladys Gudgeon',
  'veronica-smethley': 'Veronica Smethley',
  'madam-nettles': 'Madama Z. Nettles',
  'warlock-prod': 'D. J. Prod',
  // On no Italian page read: the English name, or a plain translation.
  'mr-granger': 'Signor Granger',
  'mrs-granger': 'Signora Granger',
  'hetty-bayliss': 'Hetty Bayliss',
  'angus-fleet': 'Angus Fleet',
  'ogden': 'Ogden',
}
