// module 3-1
// 1. Class
// 2. Object
class Animal {
  name: string;
  species: string;
  sound: string;

  constructor(name: string, species: string, sound: string) {
    this.name = name;
    this.species = species;
    this.sound = sound;
  }
}

const dog = new Animal("Dogesh vai", "dog", "Ghew ghew");
console.log(dog);
