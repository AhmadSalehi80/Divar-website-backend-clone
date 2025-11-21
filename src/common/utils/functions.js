const isTrue = (value) => ["true", 1, true].includes(value);
const isFalse = (value) => ["false", 0, false].includes(value);
const removePropertyInobject = (target = {}, properties = []) => {
  properties.forEach((property) => {
    delete target[property];
  });
  return target;
};
module.exports = {
  isTrue,
  isFalse,
  removePropertyInobject
};
