// let obj = document.getElementById("root");
// obj.style.backgroundColor="";

function timer(){
    let obj = document.getElementById("b");
    obj.display= "flex";
    obj.style.justifyContent= "center";
    obj.style.alignItems="center";
    obj.style.height="100vh";
    obj.style.padding = "200px 0px"
    let days = document.getElementById("days");
    let date1 = new Date()
    
    const date2  = new Date(2028,6,21);
    // console.log(date1);
    // console.log(date2);
    let diff = date2 - date1;
    
    const dd= Math.floor(diff/(1000*60*60*24));
    const hh= Math.floor(diff/(1000*60*60)%24);
    const mm= Math.floor(diff/(1000*60)%60);
    const ss= Math.floor(diff/(1000)%60);
    const Itime = document.getElementById("days");
    Itime.innerHTML= `${dd} days, ${hh} hours, ${mm} minutes, ${ss} seconds`;
}
// timer();
setInterval(timer,1000);
