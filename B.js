 try {
      let username = prompt("Enter your name:");
if (username) {
  const myjson = { "Name": username };
  const x = JSON.stringify(myjson);
  console.log(x);}
      if(!username) {
        alert("Name not entered.Exiting");
        throw Error(" No name entered");
      }
      let confirmorder=confirm(`Hello ${username}! Do you want to order food?`);
      if (!confirmorder) {
        alert("Goodbye! See you next time!");
        throw Error(" User cancelled the order");
      }
const menu = {
        1:{ item:"Pizza",price: 150},
        2:{ item:"Burger",price: 100 },
        3:{item:"Sandwich",price:80 }
      };
      let menuList = "Menu:\n";
      for(let key in menu){
        menuList += `${key}. ${menu[key].item} - ₹${menu[key].price}\n`;
      }
let choice = prompt(menuList + "\nEnter the number of the item you want to order:");

      if (!menu[choice]) {
        alert("Invalid choice!");
        throw new Error("Invalid food choice");
      }
      let quantity=prompt(`Enter the quantity of ${menu[choice].item}:`);
      quantity=Number(quantity);

      if (isNaN(quantity) || quantity < 1) {
        alert("Invalid quantity!");
        throw new Error("Invalid quantity input");
      }
      let total = menu[choice].price * quantity;

      const processBill = new Promise((resolve, reject) =>{
        setTimeout(() => {
          if (total > 0) {
            resolve(`You ordered ${quantity} ${menu[choice].item}${quantity > 1 ? "s" : ""}. Total = ₹${total}`);
          } else {
            reject("Error calculating bill!");
          }
        }, 1500); 
      });
       processBill
        .then((message) => {
          alert(message);
          console.log(message);
        })
        .catch((error) => {
          alert(error);
          console.log(error);
        });

    } catch (error) {
      alert(`Something went wrong: ${error.message}`);
      console.log(`Something went wrong: ${error.message}`);
}


