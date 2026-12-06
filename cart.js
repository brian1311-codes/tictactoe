const ShoppingCart = (() => {
    const items = [];
    const prices = [100, 200, 300];

    return{
        addItem : function(name, price){
            items.push(
                {
                    name : name,
                    price : price
                }
            );
        },

        getItems : function() {
            return[...items];
        },

        getItemsCount : function(){
            return items.length;
        },

        removeItem : function(name){
            const removedItem = items.findIndex(item => item.name === name);
             if (removedItem !== -1){
                    items.splice(removedItem ,1);
             } else {
                console.log("Sorry there is no product selected as you typed")
             }
        },
        getTotalPrice : function(){
            // let grandTotal = 0;

            // for(let item of items){
            //     grandTotal += item.price;
            // }

            // return grandTotal;

            // return items.reduce((total, item) => {
            //     total + item.price ;
            // }, 0);

            items.reduce((total, item) => total + item.price, 0);
        },
        calculateTotal : function(){
            let priceTotal = 0;

            for(let price of prices){
                priceTotal += price;
            }

            return priceTotal;
        }


    }
})();

ShoppingCart.addItem("Keyboard", 15000);
ShoppingCart.addItem("Mouse", 5000);
ShoppingCart.addItem("Monitor", 85000);

console.log(ShoppingCart);

const myCart = ShoppingCart.getItems();

myCart.push({ name: "Headphones", price: 12000 });

console.log(ShoppingCart);
console.log(myCart);


ShoppingCart.removeItem("Mouse");

console.log(ShoppingCart);
console.log(myCart);

console.log(ShoppingCart.getTotalPrice());

// ShoppingCart.removeItem("Mouse");
// ShoppingCart.removeItem("Laptop");

