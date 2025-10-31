// find
const getUserById = (users, Identity) => {
  return users.find((user) => user.id === Identity);
};

// findIndex
const getIndexOfApple = (foods) => {
  return foods.findIndex((food) => food.name === "apple");
};

// reduce
const getSquaredTotal = (nums) => {
  return nums.reduce((acc, nums) => acc + (nums*nums), 0)
};

// every
const hasOnlyEvenNumbers = (nums) => {
  return nums.length === 0 ? false : nums.every((num) => num % 2 === 0);
};

// some
const anyGreaterThan10 = (nums) => {
  return nums.some((num) => num > 10);
};

// Use your judgement to decide which array method to use!
const roundAll = (nums) => {
  return nums.map((num) => Math.round(num));
};

const onlyStrings = (strings) => {
  return strings.filter((string) => typeof string === "string");
};

const stringsToLength = (strings) => {
  return strings.map((string) => string.length);
};

const totalGreaterThanGiven = (nums, number) => {
  return number < nums.reduce((acc, num) => acc + num, 0);
};

const numberOfLongWords = (words) => {
  return words.reduce((acc, word) => word.length>4 ? acc + 1 : acc, 0)
};

const numberOfCharacters = (strings) => {
  const stringed = strings.split("");
  const freq = {};
  stringed.forEach((string) => {
    if (!freq[string]) {
      freq[string] = 1;
    } else {
      freq[string] ++;
    }
  });
  return freq;
};

const removeJerkFromCompany = (people) => {
  const newPeople = people.filter((person) => person.personality != "jerk");
  people.splice(0,people.length, ...newPeople);
}

const chosenCoordinates = (coordinates, num) => {
  return coordinates.find((coord) => coord[0] + coord[1] === num);
};

// Sorting Functions
const sortWords = (words) => {
  return [...words].sort();
};

const sortNumbers = (nums) => {
  return nums.sort((a,b) => a-b);
};

const sortNumbersBetter = (nums, isDescending) => {
  if (isDescending) {
    return nums.sort((a,b) => b-a);
  }
  return sortNumbers(nums);
};

const sortUsersByOrder = (users) => {
  return [...users].sort((a,b) => a.order - b.order);
};

const sortUsersByName = (users) => {
  return [...users].sort((a,b) => a.name > b.name ? 1 : -1);
};

module.exports = {
  getUserById,
  getSquaredTotal,
  hasOnlyEvenNumbers,
  getIndexOfApple,
  numberOfCharacters,
  anyGreaterThan10,
  roundAll,
  removeJerkFromCompany,
  onlyStrings,
  chosenCoordinates,
  stringsToLength,
  totalGreaterThanGiven,
  numberOfLongWords,
  sortWords,
  sortNumbers,
  sortNumbersBetter,
  sortUsersByOrder,
  sortUsersByName,
};
