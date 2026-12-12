// Events only. Use a verified personal or academic homepage, never a search
// result or a guessed profile. Public People bios take precedence at build time.
export const eventHomepages: Record<string, string> = {
  'Aaron Roth': 'https://www.cis.upenn.edu/~aaroth/',
  'Adam Gleave': 'https://www.gleave.me/',
  'Andrew Lo': 'https://alo.mit.edu/',
  'Avrim Blum': 'https://home.ttic.edu/~avrim/',
  'Boaz Barak': 'https://www.boazbarak.org/',
  'Cynthia Dwork': 'https://dwork.seas.harvard.edu/',
  'David Bau': 'https://baulab.info/',
  'Dravyansh Sharma': 'https://dravy.ttic.edu/',
  'Elad Hazan': 'https://www.ehazan.com/',
  'Emily Ryu': 'https://emilyryu.github.io/',
  'Hidenori Tanaka': 'https://sites.google.com/view/htanaka/home',
  'Korinna Fragkia': 'https://kiriakifragkia.github.io/',
  'Maria-Florina Balcan': 'https://www.cs.cmu.edu/~ninamf/',
  'Meena Jagadeesan': 'https://mjagadeesan.github.io/',
  'Michael Kearns': 'https://www.cis.upenn.edu/~mkearns/',
  'Michael Winer': 'https://mikewinsgithub.github.io/',
  'Mirah Shi': 'https://www.engineering.upenn.edu/~mirahshi/',
  'Mitchell Gordon': 'https://mitchellg.github.io/',
  'Natalie Collina': 'https://people.csail.mit.edu/ncollina/',
  'Nickolai Zeldovich': 'https://people.csail.mit.edu/nickolai/',
  'Orr Paradise': 'https://orrp.net/',
  'Roy Rinberg': 'https://royrinberg.com/',
  'Sikata Sengupta': 'https://psamathe50.github.io/sikatasengupta/',
  'Sophia Pi': 'https://hemlock-pi.github.io/',
  'Surbhi Goel': 'https://www.surbhigoel.com/',
  'Vincent Conitzer': 'https://www.cs.cmu.edu/~conitzer/',
  'Zhiyuan Li': 'https://zhiyuanli.ttic.edu/',
  'Zico Kolter': 'https://zicokolter.com/',
};

// Alternate names in the supplied abstracts and biographies.
export const eventNameAliases: Record<string, string> = {
  'Andrew W. Lo': 'Andrew Lo',
  'Mike Winer': 'Michael Winer',
};

// A surname alone can only identify someone in the context of their own talk.
export const eventSurnames: Record<string, Record<string, string>> = {
  'anat-perry-2026-10-21': { Perry: 'Anat Perry' },
  'avrim-blum-2026-09-16': { Blum: 'Avrim Blum' },
};
