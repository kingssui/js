function add(a, b) {
  return a + b;
}
let result = add(5, 5);
console.log(result);
function CalculateGold(a, b) {
  return a + b;
}
let totalgold = CalculateGold(67, 89);
console.log("total treasure collected  is " + totalgold);
function Vending(money) {
  if (money > 10) {
    return "Chocolate Bar";

  } else if (money > 5) {
    return "the bag chip";
  } else if (money < 5) {
    return "A piece of gum";
  }
  
}
let myscake=Vending(7)
console.log(myscake)
function craftItem(rawMaterial) {
  if (rawMaterial === "wood") {
    return "Crafting Table";
  }
  else if (rawMaterial === "iron") {
    return "Iron Sword";
  }
  else if (rawMaterial === "diamond") {
    return "Diamond Pickaxe";
  }

}
let myItem = craftItem("diamond");
console.log("You placed the material in the bench and got a: " + myItem);
function accesslevel (securityLevel) {
  if (securityLevel > 90) {
    return "Admin Access Granted";
  }
else if (securityLevel >50 && securityLevel <90) {
  return "User Access Granted";

}
else if (securityLevel < 50) {
  return "Access Denied: Firewall Locked";
}
}
let status= accesslevel(956);
console.log(status);