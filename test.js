// check is user earning amout is sorting accending mode
// check highest amount of the earnings
// check second highest amout
// check second and first lowest amout of the earnings day
//

let dayEarnings = [324, 232, 356, 675];

// find highest day earning
const highestDayEarning = (arr = []) => {
  let assumeHighestEarning = arr[0];
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] > assumeHighestEarning) {
      assumeHighestEarning = arr[i];
    }
  }

  return assumeHighestEarning;
};

const secondHighestDayEarning = (arr = []) => {
  // assumeHighest
  let highest = arr[0];

  // assumeSecondHighest
  let secondHighest = arr[0];

  // find highest first and return
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] > highest) {
      return (highest = arr[i]);
    }

    // check all arr[i] > secHighest and lowerThen highest
    if (arr[i] > secondHighest && arr[i] < highest) {
      //update i to asumsechigh
      secondHighest = arr[i];
    }
  }

  // return
  return secondHighest;
};

// check is amount is sorted
const sortedAmount = (arr = []) => {
  for (let i = 0; i <= arr.length; i++) {
    if (arr[i] > arr[i + 1]) {
      return false;
    }
  }
  return true;
};

// console.log(sortedAmount([1,2,3,1,5,6]));

// ssoted amout in decending

const sortedAmountDecending = (arr = []) => {
  let result = [];
  for (let i = arr.length - 1; i >= 0; i--) {
    result.push(arr[i]);
    if (arr[i] < arr[i + 1]) {
      return {
        res: false,
        orgArr: arr,
        revArr: result,
      };
    }
  }

  return {
    res: true,
    orgArr: arr,
    revArr: result,
  };
};

// console.log("DECCENDING: ",sortedAmountDecending([5,4,3,2,1]))
// console.log("NOT_DECCENDING:",sortedAmountDecending([5,4,12,2,1]))

// TOTAL EARNINGS OF DRIVER

const totalDriverDayEarnings = (arr = []) => {
  let totalEarnings = 0;

  for (let i = 0; i < arr.length; i++) {
    totalEarnings = totalEarnings + arr[i];
  }

  return totalEarnings;
};

// console.log(totalDriverDayEarnings([12,34,56,87]))

// [12, 7, 4, 9, 10, 3, 8] count evenAmout

const countEvenDayAmount = (arr = []) => {
  let evenCountNumbers = 0;
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] % 2 == 0) {
      evenCountNumbers++;
    }
  }
  return evenCountNumbers;
};

// console.log(countEvenDayAmount([12, 7, 4, 9, 10, 3, 8]))

// count oddDayEarnings

const countOddDaysDriverEarnings = (arr = []) => {
  let oddDays = 0;
  let evenDays = 0;
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] % 2 == 0) {
      evenDays++;
    } else {
      oddDays++;
    }
  }

  return oddDays;
};

// console.log(countOddDaysDriverEarnings([12, 7, 4, 9, 10, 3, 8]));

// FIND THE MAX AND MIN DAY EARNINGS OF THE DRIVER
const minMaxEarningOfDriver = (arr = []) => {
  let max = arr[0];
  let min = arr[0];

  for (let i = 0; i < arr.length; i++) {
    //max
    if (arr[i] > max) {
      max = arr[i];
    }

    //min
    if (arr[i] < min) {
      min = arr[i];
    }
  }
  return {
    MAXIMUM_DAY_EARNING: max,
    MINIMUM_DAY_EARNING: min,
  };
};

// console.log(minMaxEarningOfDriver([12, 7, 4, 9, 10, 3, 8]));

// search the index of given data TARGET_EARNING = 40

const searchMostEarningDayOfTheDriverFromWeek = (week = [], target) => {
  let index = 0;
  // for loop over week
  for (let i = 0; i < week.length; i++) {
    if (week[i] === target) {
      index = i;
    }
  }

  return {
    result: index,
  };
};

// let result = searchMostEarningDayOfTheDriverFromWeek([300,212,434,543,435,541],543)
// console.log(result);

// COUNT the week same earnings day

const countSameEarningsDay = (week = []) => {
  let number = 0;
  let repeat = 0;

  // for loop over week
  for (let i = 0; i < week.length; i++) {
    let count = 0;
    for (let j = 0; j < week.length; j++) {
      if (week[i] === week[j]) {
        count++;
      }
    }

    if (count > repeat) {
      repeat = count;
      number = week[i];
    }
  }

  return {
    number: number,
    repeat: repeat,
  };
};

// console.log(countSameEarningsDay([3,5,4,2,5,5]));

// REMOVE DUPLICATE USER_ID
const remove_duplicate_user_id = (arr = []) => {
  // make new empty array for upcoming ids
  let newArr = [];

  // itrate over array
  for (let i = 0; i < arr.length; i++) {
    // make a isDuplicate variable make false
    let isDuplicate = false;

    // itrateover new array
    for (let j = 0; j < newArr.length; j++) {
      // if any elemet of array is equal to newArray
      if (arr[i] === newArr[j]) {
        // mark isDuplicate true break
        isDuplicate = true;
        break;
      }
    }
    // check if isDuplicate is false so push elements to new array
    if (!isDuplicate) {
      newArr.push(arr[i]);
    }
  }

  // return new array
  return newArr;
};

// console.log(remove_duplicate_user_id([12,12,33,44,55,66,33]))

const find_duplicate_id_with_help_of_include = (arr = []) => {
  // create empty newArr
  let new_array = [];

  //forloop over newArr
  for (let i = 0; i < arr.length; i++) {
    // if newArr not have same elements as arr push into new array
    if (!new_array.includes(arr[i])) {
      new_array.push(arr[i]);
    }
  }
  // return newArr
  return new_array;
};
// console.log(find_duplicate_id_with_help_of_include([12,12,33,44,55,66,33]));

const find_percentage_of_total_earnings = (arr = []) => {
  let totalWeekEarnings = 0;
  let earningsNumber = 0;

  for (let i = 0; i < arr.length; i++) {
    totalWeekEarnings += arr[i];
    earningsNumber = arr[i];
  }

  let result = (earningsNumber / totalWeekEarnings) * 100;
  return result;
};

// const pr = (arr =[]) =>{
//    return pr(arr)

// }
// console.log(pr([100, 200, 300, 400]));

// move all no earnings day in the end of tha week

const move_all_zero_earnings_day = (arr = []) => {
  let zero_elements = [];
  let number_elements = [];

  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === 0) {
      zero_elements.push(arr[i]);
    } else {
      number_elements.push(arr[i]);
    }
  }

  let merged = [...number_elements, ...zero_elements];

  return merged;
};

// console.log(move_all_zero_earnings_day([0,2,0,2,3,]))

const find_missing_ids = (arr = [], number) => {
  let missing_id_array = [];
  for (let i = 1; i <= number; i++) {
    if (!arr.includes(i)) {
      missing_id_array.push(i);
    }
  }
  if (missing_id_array.length == 1) {
    return missing_id_array[0];
  } else {
    return missing_id_array;
  }
};
// console.log(find_missing_ids([1,2,3,4,5,6,7],8));

// find the duplicate user_name

const duplicate_user_name = (arr = []) => {
  // assume value
  let newArr = [];
  let duplicate_numbers = [];
  for (let i = 0; i < arr.length; i++) {
    if (!newArr.includes(arr[i])) {
      newArr.push(arr[i]);
    } else {
      duplicate_numbers.push(arr[i]);
    }
  }

  if (duplicate_numbers.length === 1) {
    return duplicate_numbers[0];
  } else {
    return duplicate_numbers;
  }
};

// console.log(duplicate_user_name([5, 3, 1, 4, 3, 2]));

// find the first duplicate id
const find_first_duplicate_number_id = (arr = []) => {
  let newArr = [];
  let first_duplicate_number = 0;

  for (let i = 0; i < arr.length; i++) {
    if (!newArr.includes(arr[i])) {
      newArr.push(arr[i]);
    } else {
      first_duplicate_number = arr[i];
      break;
    }
  }

  return first_duplicate_number;
};

//  console.log(find_first_duplicate_number_id([5, 3, 1, 4, 3, 2]));

// find all earnings-day that comes only one time
// const returnAllEarningsDayThatAppearOnce = (arr = []) => {
//   let duplicateNumbers = [];
//   let appearOnceNumbers = [];

//   for (let i = 0; i < arr.length; i++) {
//     let isDuplicate = false;
//     for (let j = 0; j < arr.length; j++) {
//       if (arr[i] === arr[j]) {
//         isDuplicate = true;
//       }
//     }

//     if (isDuplicate) {
//       duplicateNumbers.push(arr[i]);
//     }
//   }

//   return {
//     duplicateNumbers: duplicateNumbers,
//     appearOnceNumbers: appearOnceNumbers,
//   };
// };

const returnAllEarningsDayThatAppearOnce = (arr = []) => {
  let removeDuplicateDays = [];
  let duplicateSingleEarningsDay = [];

  for (let i = 0; i < arr.length; i++) {
    if (!removeDuplicateDays.includes(arr[i])) {
      removeDuplicateDays.push(arr[i]);
    } else {
      duplicateSingleEarningsDay.push(arr[i]);
    }
  }

  let firstAppearanceValue = [];
  let includesNumber = [];

  for (let i = 0; i < removeDuplicateDays.length; i++) {
    if (duplicateSingleEarningsDay.includes(removeDuplicateDays[i])) {
      includesNumber.push(removeDuplicateDays[i]);
    } else {
      firstAppearanceValue.push(removeDuplicateDays[i]);
    }
  }
  return firstAppearanceValue;
};

// console.log(returnAllEarningsDayThatAppearOnce([4, 5, 4, 2, 5, 7, 8]));

const getNonDuplicateId = (arr = []) => {
  let duplicateId = [];
  let removedDuplicate = [];
  let result = [];

  for (let i = 0; i < arr.length; i++) {
    let isDuplicate = false;
    for (let j = 0; j < duplicateId.length; j++) {
      if (arr[i] === duplicateId[j]) {
        isDuplicate = true;
        break;
      }
    }

    if (!isDuplicate) {
      duplicateId.push(arr[i]);
    } else {
      removedDuplicate.push(arr[i]);
    }

    for (let i = 0; i < duplicateId.length; i++) {
      if (arr[i] !== duplicateId[i]) {
        result.push(arr[i]);
      }
    }
  }

  return { duplicateId, removedDuplicate, result };
};

// console.log(getNonDuplicateId([4, 5, 4, 2, 5, 7, 8]));

const pushNegativesToleft = (arr = []) => {
  let negative = [];
  let positive = [];

  for (let i = 0; i < arr.length; i++) {
    if (arr[i] < 1) {
      negative.push(arr[i]);
    } else {
      positive.push(arr[i]);
    }
  }

  const result = [...negative, ...positive];

  return result;
};

// console.log(pushNegativesToleft([2, -4, 5, -7, 8, -1]));

const findIntractionNumberFromTwoArray = (arrOne = [], arrTwo = []) => {
  let result = [];

  for (let i = 0; i < arrOne.length; i++) {
    let isAvailable = false;
    for (let j = 0; j < arrTwo.length; j++) {
      if (arrOne[i] === arrTwo[j]) {
        isAvailable = true;
        break;
      }
    }
    if (isAvailable) {
      result.push(arrOne[i]);
    }
  }

  return result;
};

// console.log(findIntractionNumberFromTwoArray([1, 2, 3, 4, 5], [3, 4, 5, 6, 7]));

const findUniqueValueOfBothArray = (arrOne = [], arrTwo = []) => {
  // array one uniqe
  let arrOneUnique = [];
  for (let i = 0; i < arrOne.length; i++) {
    if (!arrOneUnique.includes(arrOne[i])) {
      arrOneUnique.push(arrOne[i]);
    }
  }

  // array two unique
  let arrTwoUnique = [];
  for (let i = 0; i < arrTwo.length; i++) {
    if (!arrTwoUnique.includes(arrTwo[i])) {
      arrTwoUnique.push(arrTwo[i]);
    }
  }

  const unique = [];
  for (let i = 0; i < arrTwoUnique.length; i++) {
    if (!arrOneUnique.includes(arrTwoUnique[i])) {
      unique.push(arrTwoUnique[i]);
    }
  }

  let result = [...unique, ...arrOneUnique];
  return result;
};
// console.log(findUniqueValueOfBothArray([1, 2, 3, 4, 6, 6], [3, 4, 5, 1, 3]));

const findElementExistedInOnNotInTwo = (arrOne = [], arrTwo = []) => {
  const result = [];

  for (let i = 0; i < arrOne.length; i++) {
    if (!arrTwo.includes(arrOne[i])) {
      result.push(arrOne[i]);
    }
  }

  return result;
};

// console.log(findElementExistedInOnNotInTwo([1, 2, 3, 4, 5], [2, 4]));

const findMostApearValue = (arr = []) => {
  let mostAppear = 0;
  let maxAppear = 0;

  for (let i = 0; i < arr.length; i++) {
    let count = 0;
    for (let j = 0; j < arr.length; j++) {
      if (arr[i] === arr[j]) {
        count++;
      }
    }

    if (count > maxAppear) {
      maxAppear = count;
      mostAppear = arr[i];
    }
  }

  return {
    mostAppear,
    maxAppear,
  };
};
// console.log(findMostApearValue([1, 3, 2, 3, 4, 3, 2, 3, 6]));

const arr = [2, 4, 2, 5, 4, 2];
let count = 0;
let most = 0;
for (let i = 0; i < arr.length; i++) {
  if (arr[i] === 2) {
    count++;
    most = arr[i];
  }
}

// console.log(count, " ", most);
// import { log } from "console";

let arrr = [1, 2, 3];

for (let i = 0; i < arrr.length; i++) {
  for (let j = 0; j < arrr.length; j++) {
    // log("I =>", arrr[i], ":", "J =>", arrr[j]);
  }
}

//  find the Max most appear number with max time

// const findMostMaxAppearValue = (arr = []) => {
//   let max = 0;
//   let most = 0;

//   for (let i = 0; i < arr.length; i++) {
//     let count = 0;
//     for (let j = 0; j < arr.length; j++) {
//       if (arr[i] === arr[j]) {
//         count++;
//       }
//     }

//     most = arr[i];
//   }
//   return {
//     max,
//     most,
//   };
// };

// console.log(findMostMaxAppearValue([3, 4, 5, 3, 63, 3, , 7, 7]));

// count how many time number comes
const countFreOfNumber = (arr = []) => {
  let max = 0;
  for (let i = 0; i < arr.length; i++) {
    let count = 0;
    for (let j = 0; j < arr.length; j++) {
      if (arr[i] === arr[j]) {
        count++;
      }
    }
  }
};
// console.log(countFreOfNumber([2, 5, 2, 7, 2, 9]));

const findfrequentlyComingNumberAndTime = (arr = []) => {
  let max = 0;
  let most = 0;

  for (let i = 0; i < arr.length; i++) {
    let count = 0;
    for (let j = 0; j < arr.length; j++) {
      if (arr[i] === arr[j]) {
        count++;
      }
    }
    if (count > max) {
      max = count;
      most = arr[i];
    }
  }

  return {
    most,
    max,
  };
};

// console.log(findfrequentlyComingNumberAndTime([4, 2, 4, 7, 2, 4, 7]));

// find max times coming value through target

const findMaxOfAppearValue = (arr = [], target) => {
  let count = 0;
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === target) {
      count++;
    }
  }

  return count;
};

// console.log(findMaxOfAppearValue([2, 5, 2, 7, 2, 9], 2));

// count every numbers appearance and give full array with max

const countEveryNumberAppearInTheArray = (arr = []) => {
  for (let i = 0; i < arr.length; i++) {
    let count = 0;
    for (let j = 0; j < arr.length; j++) {
      if (arr[i] === arr[j]) {
        count++;
      }
    }
    console.log(arr[i], ":", count);
  }
};

// console.log(countEveryNumberAppearInTheArray([4, 2, 4, 7, 2, 4, 7]));

// find  first duplicate number

const findFirst = (arr = []) => {
  let first = 0;
  let nonDuplicate = [];
  for (let i = 0; i < arr.length; i++) {
    if (!nonDuplicate.includes(arr[i])) {
      nonDuplicate.push(arr[i]);
    } else {
      first = arr[i];
      break;
    }
  }
  return first;
};

const findFirstFromLoop = (arr = []) => {
  let nonDuplicate = [];

  for (let i = 0; i < arr.length; i++) {
    let isDuplicate = false;
    for (let j = 0; j < nonDuplicate.length; j++) {
      if (arr[i] === nonDuplicate[j]) {
        isDuplicate = true;
        break;
      }
    }
    if (isDuplicate) {
      return arr[i];
    }

    nonDuplicate.push(arr[i]);
  }

  return null;
};
// console.log(findFirstFromLoop([8, 1, 8, 10, 1, 3, 10, 7, 3, 9, 5]));

// FIND THE SECOUND LARGEST DISTRICT

const findSecondLargestDistrict = (arr = []) => {
  let largestDistrict = 0;
  let secondLargestDistrict = 0;

  for (let i = 0; i < arr.length; i++) {
    if (arr[i] > largestDistrict) {
      largestDistrict = arr[i];
    }
    if (arr[i] > secondLargestDistrict && arr[i] < largestDistrict) {
      secondLargestDistrict = arr[i];
    }
  }

  return secondLargestDistrict;
};

// console.log(findSecondLargestDistrict([10, 5, 8, 10, 3, 8]));

const moveAllZerosToTheEnd = (arr = []) => {
  let arrayWithoutZero = [];
  let zerosArray = [];

  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === 0) {
      zerosArray.push(arr[i]);
    } else {
      arrayWithoutZero.push(arr[i]);
    }
  }

  let result = [...arrayWithoutZero, ...zerosArray];
  return result;
};

// console.log(moveAllZerosToTheEnd([0, 5, 0, 3, 8, 0, 2]));

const sortArryInAscendingOrder = (arr = []) => {
  let assumeSmallest = arr[0];
  let sorted = [];

  for (let i = 0; i < arr.length; i++) {
    if (arr[i] < assumeSmallest) {
      assumeSmallest = arr[i];
    }
  }
  sorted.push(assumeSmallest);

  let removed = arr.filter((num) => {
    return num !== assumeSmallest;
  });

  assumeSmallest = 0;

  // sortArryInAscendingOrder(removed);

  return sorted;
};

const findFirstAppearDuplicateNumber = (arr = []) => {
  let nonDuplicate = [];
  for (let i = 0; i < arr.length; i++) {
    let count = 0;

    for (let j = 0; j < nonDuplicate.length; j++) {
      if (arr[i] === nonDuplicate[j]) {
        count++;
      }
    }

    if (count === 0) {
      nonDuplicate.push(arr[i]);
    } else {
      return arr[i];
    }
  }

  return null;
};
// console.log(findFirstAppearDuplicateNumber([5, 8, 3, 8, 2, 5]));

// find the smallest number in the array

const findSmallestElement = (arr = []) => {
  let smallestIndex = 0;
  for (let i = 1; i < arr.length; i++) {
    if (arr[i] < arr[smallestIndex]) {
      smallestIndex = i;
    }
  }

  let temp = arr[0];
  arr[0] = arr[smallestIndex];
  arr[smallestIndex] = temp;

  return arr;
};

// console.log(findSmallestElement([7, 3, 1, 5, 2]));

// callback function

const sort = (arr = []) => {
  for (let i = 0; i < arr.length; i++) {
    let SmallestIndex = i; // [0,1,2,3,4];
    for (let j = i + 1; j < arr.length; j++) {
      // [7,3,1,5,2]
      if (arr[j] < arr[SmallestIndex]) {
        // if [1] < [7,3,1,5,2];
        SmallestIndex = j; //  index =3
      }
    }
    let temp = arr[i];
    arr[i] = arr[SmallestIndex];
    arr[SmallestIndex] = temp;
  }

  return arr;
};

// console.log(sort([7, 3, 1, 5, 2]));

const bubbleSort = (arr = []) => {
  for (let i = 0; i < arr.length; i++) {
    for (let j = 0; j < arr.length - 1; j++) {
      if (arr[j] > arr[j + 1]) {
        let temp = arr[j];
        arr[j] = arr[j + 1];
        arr[j + 1] = temp;
      }
    }
  }

  return arr;
};
// console.log(bubbleSort([7, 3, 1, 5, 2]));

const sumArr = (arr = []) => {
  let sum = 0;
  for (let i = 0; i < arr.length; i++) {
    sum += arr[i];
  }
  return sum;
};

// console.log(sumArr([4, 7, 2, 9, 6]));

const countEven = (arr = []) => {
  let count = 0;
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] % 2 == 0) {
      count++;
    }
  }
  return count;
};

// console.log(countEven([4, 7, 2, 9, 6, 3]));

const findLargestNumberInArray = (arr = []) => {
  let largestNumber = arr[0];
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] > largestNumber) {
      largestNumber = arr[i];
    }
  }
  return largestNumber;
};

// console.log(findLargestNumberInArray([8, 3, 12, 5, 7]));

const countDuplicateNumber = (arr = []) => {
  let count = 0;

  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === 2) {
      count++;
    }
  }

  return count;
};

// console.log(countDuplicateNumber([5, 2, 8, 2, 9, 2]));

const countOddNumberInArray = (arr = []) => {
  let countOdd = 0;
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] % 2 !== 0) {
      countOdd++;
    }
  }
  return countOdd;
};

// console.log(countOddNumberInArray([3, 8, 5, 10, 7, 2]));

const rev = (arr = []) => {
  let revArr = [];
  for (let i = arr.length - 1; i >= 0; i--) {
    revArr.push(arr[i]);
  }
  return revArr;
};

// console.log(rev([3, 8, 5, 10, 7, 2]));

let a = 10;
let b = 20;

let temp = a;
a = b;
b = temp;

// console.log("a = ", a);
// console.log("b = ", b);

// const swap = (arr = []) => {
//   let lastIndex = 0;
//   for (let i = 0; i < arr.length; i++) {
//     if (i > lastIndex) {
//       lastIndex = i;
//     }
//   }

//   let temp =
//   return lastIndex;
// };

// console.log(swap([50, 20, 30, 40, 10]));

const swap = [50, 20, 30, 40, 10];

let firstIndex = swap[0];
swap[0] = swap[3];
swap[3] = firstIndex;

// console.log(swap);

// setTimeout(() => {
//   console.log("One");
// }, 0);
// Promise.resolve().then(() => {
//   setTimeout(() => {
//     console.log("two");
//   }, 0);
// });

// Promise.resolve().then(() => {
//   console.log("Three");
// });

// class merged {
//   constructor(arr, arr2) {
//     return [...arr, ...arr2];
//   }
// }

// const merging = new merged();

// console.log(merging([2, 3, 4, 56], [12, 2, 4, 5, 3]));

const findTheFirstDuplicateNumberThatAppearFirst = (arr = []) => {
  let nonDuplicate = [];
  for (let i = 0; i < arr.length; i++) {
    let isDuplicate = false;
    for (let j = 0; j < nonDuplicate.length; j++) {
      if (arr[i] === nonDuplicate[j]) {
        isDuplicate = true;
        return arr[i];
      }
    }
    if (!isDuplicate) {
      nonDuplicate.push(arr[i]);
    }
  }

  return null;
};

// console.log(findTheFirstDuplicateNumberThatAppearFirst([2, 4, 5, 2, 6, 5, 2]));

const findElementThatAppearOnlyOnce = (arr = []) => {
  for (let i = 0; i < arr.length; i++) {
    let count = 0;
    for (let j = 0; j < arr.length; j++) {
      if (arr[i] === arr[j]) {
        count++;
      }
    }

    if (count === 1) {
      return arr[i];
    }
  }

  return null;
};

// console.log(findElementThatAppearOnlyOnce([2, 4, 2, 5, 4, 7, 5]));

const findSecondSmallestNumber = (arr = []) => {
  let smallestNumber = arr[0];
  let secondSmallestNumber = arr[0];

  for (let i = 0; i < arr.length; i++) {
    if (arr[i] < smallestNumber) {
      secondSmallestNumber = smallestNumber;
      smallestNumber = arr[i];
    } else if (arr[i] < secondSmallestNumber && arr[i] > smallestNumber) {
      secondSmallestNumber = arr[i];
    }
  }
  return secondSmallestNumber;
};
// console.log(findSecondSmallestNumber([7, 9, 2, 4, 2, 6]));

const movesAllZerosToEnd = (arr = [0, 1, 0, 3, 12]) => {
  for (let i = 0; i < arr.length; i++) {
    for (let j = i + 1; j < arr.length; j++) {
      if (arr[i] === 0 && arr[j] !== 0) {
        let temp = arr[i];
        arr[i] = arr[j];
        arr[j] = temp;
        break;
      }
    }
  }

  return arr;
};

// console.log(movesAllZerosToEnd());

const findHighestDayEarningByDriver = (arr = []) => {
  let assumehighest = arr[0];

  for (let i = 0; i < arr.length; i++) {
    if (arr[i] > assumehighest) {
      assumehighest = arr[i];
    }
  }
  return assumehighest;
};

// console.log(findHighestDayEarningByDriver([12, 34, 56, 76, 43]));

// lowest

const findLowest = (arr = []) => {
  let assumeLowest = arr[0];
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] < assumeLowest) {
      assumeLowest = arr[i];
    }
  }
  return assumeLowest;
};

// console.log(findLowest([12, 45, 64, 2, 23]));

// secondHoghest

const secH = (arr = []) => {
  let assumeSecH = arr[0];
  let assumeFih = arr[0];

  for (let i = 0; i < arr.length; i++) {
    if (arr[i] > assumeFih) {
      assumeSecH = assumeFih;
      assumeFih = arr[i];
    }
  }
  return { assumeSecH, assumeFih };
};

// console.log(secH([12, 45, 64, 2, 23]));

const secL = (arr = []) => {
  let assumeSecSmallest = arr[0];
  let assumeSmallest = arr[0];
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] < assumeSmallest) {
      assumeSecSmallest = assumeSmallest;
      assumeSmallest = arr[i];
    }
  }
  return assumeSecSmallest;
};
console.log(secL([12, 45, 64, 2, 23]));
