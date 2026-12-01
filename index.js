import chalk from 'chalk';

// Couleur simple
console.log(chalk.blue('Texte en bleu'));

// Combinaison de styles (chaînage)
console.log(chalk.red.bold.underline('Erreur critique !'));

// Couleur de fond (background)
console.log(chalk.bgYellow.black(' Attention '));

// Couleurs personnalisées (RGB ou Hexadécimal)
console.log(chalk.hex('#FF8800')('Texte orange personnalisé'));
