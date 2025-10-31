const filterVipUsers = (users, vipUserIdsSet) => {
  return users.filter((user) => vipUserIdsSet.has(user.id));
};

const multiplicativeAverage = (nums) => {
  return nums.reduce((acc, num) => acc = acc*num, 1)/nums.length;
};

module.exports = {
  filterVipUsers,
  multiplicativeAverage,
};
