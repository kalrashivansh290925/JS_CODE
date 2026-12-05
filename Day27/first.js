const form = document.querySelector("form");

const monthMap = {
    January: 1,
    February: 2,
    March: 3,
    April: 4,
    May: 5,
    June: 6,
    July: 7,
    August: 8,
    September: 9,
    October: 10,
    November: 11,
    December: 12
};

const horoscope = {

    Aries:{
        color:"Red",
        number:9,
        advice:"Take bold decisions today."
    },

    Taurus:{
        color:"Green",
        number:6,
        advice:"Patience will reward you."
    },

    Gemini:{
        color:"Yellow",
        number:5,
        advice:"Communication is your strength."
    },

    Cancer:{
        color:"White",
        number:2,
        advice:"Spend time with family."
    },

    Leo:{
        color:"Gold",
        number:1,
        advice:"Leadership opportunities await."
    },

    Virgo:{
        color:"Blue",
        number:3,
        advice:"Stay organized."
    },

    Libra:{
        color:"Pink",
        number:7,
        advice:"Balance is important."
    },

    Scorpio:{
        color:"Maroon",
        number:8,
        advice:"Trust your intuition."
    },

    Sagittarius:{
        color:"Purple",
        number:4,
        advice:"Adventure is calling."
    },

    Capricorn:{
        color:"Brown",
        number:10,
        advice:"Hard work pays off."
    },

    Aquarius:{
        color:"Sky Blue",
        number:11,
        advice:"Think differently."
    },

    Pisces:{
        color:"Sea Green",
        number:12,
        advice:"Follow your heart."
    }

};

function getZodiac(day,month){

    if((month==3 && day>=21)||(month==4 && day<=19))
        return "Aries";

    if((month==4 && day>=20)||(month==5 && day<=20))
        return "Taurus";

    if((month==5 && day>=21)||(month==6 && day<=20))
        return "Gemini";

    if((month==6 && day>=21)||(month==7 && day<=22))
        return "Cancer";

    if((month==7 && day>=23)||(month==8 && day<=22))
        return "Leo";

    if((month==8 && day>=23)||(month==9 && day<=22))
        return "Virgo";

    if((month==9 && day>=23)||(month==10 && day<=22))
        return "Libra";

    if((month==10 && day>=23)||(month==11 && day<=21))
        return "Scorpio";

    if((month==11 && day>=22)||(month==12 && day<=21))
        return "Sagittarius";

    if((month==12 && day>=22)||(month==1 && day<=19))
        return "Capricorn";

    if((month==1 && day>=20)||(month==2 && day<=18))
        return "Aquarius";

    return "Pisces";

}

form.addEventListener("submit",function(e){

    e.preventDefault();

    const first=form.querySelectorAll("input")[0].value.trim();
    const last=form.querySelectorAll("input")[1].value.trim();

    const day=parseInt(form.querySelectorAll("select")[0].value);

    const monthName=form.querySelectorAll("select")[1].value;

    const year=parseInt(form.querySelectorAll("select")[2].value);

    if(!first || !last){

        alert("Please enter your name.");

        return;

    }

    if(isNaN(day)||isNaN(year)||monthName=="Month"){

        alert("Please select your birth details.");

        return;

    }

    const month=monthMap[monthName];

    const dob=new Date(year,month-1,day);

    if(
        dob.getFullYear()!=year ||
        dob.getMonth()!=month-1 ||
        dob.getDate()!=day
    ){

        alert("Invalid Date");

        return;

    }

    const zodiac=getZodiac(day,month);

    const age=new Date().getFullYear()-year;

    const data=horoscope[zodiac];

    alert(
`Hello ${first} ${last}

Your Zodiac Sign : ${zodiac}

Age : ${age}

Lucky Number : ${data.number}

Lucky Color : ${data.color}

Today's Advice :
${data.advice}`
);

});