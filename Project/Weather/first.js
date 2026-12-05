document.querySelector('button').addEventListener('click',() => {
    
    
    function updateTemp(data){

    document.getElementById('result').innerHTML = `Today's temprature in ${place}: ${data.current.temp_c}`;
    
    }

    const place = document.getElementById('location').value;

    fetch(`http://api.weatherapi.com/v1/current.json?key=b6aae88b01384b178b055522261207&q=${place}&aqi=no`)
    .then((response) => response.json())
    .then((data) => updateTemp(data));

})