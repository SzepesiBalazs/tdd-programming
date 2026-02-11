const FIX_PRICE = 1000;
const HIGH_SEASON = 1.25;
const DISCOUNT = 0.75;
const CLEANING_FEE = 100;

export default function calculatePrice(comingDate, leavingDate) {
  const night = calculateNights(comingDate, leavingDate)
  if (containsOnlyDigits(night)) {
    if (highSeason(leavingDate) && decideIfDiscountApllies(night)) {
      return baseFixPrice(night) * HIGH_SEASON * DISCOUNT + CLEANING_FEE;
    } else if (highSeason(date)) {
      return baseFixPrice(night) * HIGH_SEASON + CLEANING_FEE;
    } else if (decideIfDiscountApllies(night)) {
      return baseFixPrice(night) * DISCOUNT + CLEANING_FEE;
    } else {
      return baseFixPrice(night) + CLEANING_FEE;
    }
  }
}

function baseFixPrice(night) {
  return FIX_PRICE * night;
}

function containsOnlyDigits(night) {
  return /^\d+$/.test(night);
}

export function highSeason(date) {
  date = new Date(date);
  const month = date.getMonth();
  if (month >= 5 && month <= 8) {
    return true;
  }

  return false;
}

function decideIfDiscountApllies(night) {
  return night > 3;
}
