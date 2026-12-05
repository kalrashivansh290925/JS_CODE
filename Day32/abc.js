const restaurant = []

for(let i=0; i<100; i++){
    const obj = {};
    obj["image"] = ["one", "two", "three", "four", "five", "six", "seven", "eight","nine", "ten"][Math.floor(Math.random()*10)];  

    obj["name"] = [
        "McDonald's",
        "Burger King",
        "KFC",
        "Subway",
        "Domino's Pizza",
        "Pizza Hut",
        "Starbucks",
        "Taco Bell",
        "Chipotle",
        "Wendy's",
        "Haldiram's",
        "Bikanervala",
        "Barbeque Nation",
        "Saravana Bhavan",
        "Sagar Ratna",
        "Theobroma",
        "Wow! Momo",
        "Behrouz Biryani",
        "Paradise Biryani",
        "Kake Da Hotel"
        ][Math.floor(Math.random()*10)];

    obj["rating"] = Math.floor(Math.random()*5+1);

    obj["food_type"] = [
        "Pizza",
        "Burger",
        "Pasta",
        "Biryani",
        "Sushi",
        "Tacos",
        "Sandwich",
        "Noodles",
        "Salad",
        "Ice Cream"
        ][Math.floor(Math.random()*10)];

    obj["price"] = Math.floor(Math.random()*2401+100);

    obj["locations"] = [
        "Connaught Place",
        "India Gate",
        "Red Fort",
        "Qutub Minar",
        "Lotus Temple",
        "Chandni Chowk",
        "Karol Bagh",
        "Hauz Khas",
        "Saket",
        "Dwarka"
        ][Math.floor(Math.random()*10)];

    obj["distance"] = (Math.random()*10+1).toFixed(1);

    obj["offers"] = Math.floor(Math.random()*30);

    obj["alcohol"] = Math.random() > 0.7;

    obj["Restaurant_open_time"] = Math.random()*24;

    obj["Restaurant_closing_time"] = (obj["Restaurant_open_time"]+12)%24;

    restaurant.push(obj)

}

const fs = require("fs");
const resJson = JSON.stringify(restaurant, null, 2);
fs.writeFileSync("restaurant", resJson);
console.log("JSON file successfully created...");