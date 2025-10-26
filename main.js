// Returns a random DNA base
const returnRandBase = () => {
  const dnaBases = ["A", "T", "C", "G"];
  return dnaBases[Math.floor(Math.random() * 4)];
};

// Returns a random single stand of DNA containing 15 bases
const mockUpStrand = () => {
  const newStrand = [];
  for (let i = 0; i < 15; i++) {
    newStrand.push(returnRandBase());
  }
  return newStrand;
};

const pAequorFactory = (specimenNum, dna) => {
  return {
    specimenNum,
    dna,
    mutate() {
      const randomBaseIndex = Math.floor(Math.random() * 15);
      let randomDna = returnRandBase();
      while (this.dna[randomBaseIndex] === randomDna) {
        randomDna = returnRandBase();
      }
      this.dna[randomBaseIndex] = randomDna;
      return this.dna;
    },
    compareDNA(obj) {
      const thisDna = this.dna;
      const passedDna = obj;
      //  Have a counter that keeps tracks of how many  indexes are identical.
      let counter = 0;

      //  create a for loop to comapare the indexes of both arrays.
      for (let i = 0; i < thisDna.length; i++) {
        //  for each index that is identical, increase the counter.
        if (thisDna[i] === passedDna[i]) {
          counter++;
        }
      }
      // calculate the percentage based on the lenght of the DNA
      const percentage = Number(((counter / thisDna.length) * 100).toFixed(2));
      // print message specimen #1 and specimen #2 have 25% DNA in common
      console.log(
        `specimen #1 and specimen #2 have ${percentage}% DNA in common`
      );
    },
    willLikelySurvive() {
      // This will check if the dna of this object will have at least 60 percent of either C or G of the dna base
      let counter = 0;
      for (const base of this.dna) {
        if (base === "G" || base === "C") {
          counter++;
        }
      }
      const percentage = Number(((counter / this.dna.length) * 100).toFixed(2));

      return percentage >= 60;
    },
  };
};

const getSurvivingDna = (num) => {
  let survivingDnaCounter = 0;
  const survivingDna = [];
  let dnaNum = 1;

  while (survivingDnaCounter !== num) {
    const currentDNA = pAequorFactory(dnaNum, mockUpStrand());

    if (currentDNA.willLikelySurvive()) {
      survivingDna.push(currentDNA);
      survivingDnaCounter++;
      dnaNum++;
    }
  }

  return survivingDna;
};

console.log(getSurvivingDna(30));
