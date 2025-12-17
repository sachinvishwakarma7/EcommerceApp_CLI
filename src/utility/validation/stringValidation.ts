const checkEmail = (value: string) => {
  const condition = new RegExp(/^\w+([\.-]?\w+)*@[a-zA-Z0-9]+\.[a-zA-Z]{2,3}$/);
  return condition.test(value);
};

const checkNumber = (value: string) => {
  const condition = new RegExp(/^[0-9-]{10}$/);
  return condition.test(value);
};

const checkMobileNumber = (value: string) => {
  const condition = new RegExp(/^(?!0000)[6,7,8,9][0-9]{9}$/);
  return condition.test(value);
};
const checkNumeric = (value: string) => {
  const condition = new RegExp(/^[0-9]+$/);
  return condition.test(value);
};
const checkPswd = (value: string) => {
  const condition = new RegExp(
    /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[#?!@$%^&*-/+_]).{6,}$/,
  );
  return condition.test(value);
};

const checkName = (value: string) => {
  const nameRegex = /^[A-Za-z]+(?: [A-Za-z]+)*$/;
  return nameRegex.test(value) && value.length >= 2 && value.length <= 50;
};

//  const checkName = (name: string): boolean => {
//   const trimmed = name.trim();
//   const cleaned = trimmed.replace(/\s+/g, ' ');
//   const nameRegex = /^[A-Za-z]{2,}(?: [A-Za-z]+)*$/;
//   return nameRegex.test(cleaned);
// };

const checkMinTwoChars = (value: string) => {
  const condition = new RegExp(/^[A-Za-z0-9 ]{2,}$/);
  return condition.test(value);
};

const checkString = (value: string) => {
  const condition = new RegExp(/^[a-zA-Z ]+$/);
  return condition.test(value);
};
const isOnlyNumbers = (value: string): boolean => {
  const condition = new RegExp(/^\d+$/); // Ensures the string contains only digits
  return condition.test(value);
};

const phoneRegex = (value: string) => {
  const condition = new RegExp(/^[6-9]\d{9}$/); // Ensures phone numbers start with 6-9 and have exactly 10 digits
  return condition.test(value);
};
const emailRegex = (value: string) => {
  const condition = new RegExp(/^[a-zA-Z._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/);
  return condition.test(value);
};

export {
  checkEmail,
  checkNumber,
  checkPswd,
  checkName,
  checkString,
  checkNumeric,
  isOnlyNumbers,
  phoneRegex,
  emailRegex,
  checkMinTwoChars,
  checkMobileNumber,
};
