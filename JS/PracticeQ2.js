let url3 = "http://universities.hipolabs.com/search?name=";

let btn = document.querySelector("button");
btn.addEventListener("click",async () => {
    let state_province = document.querySelector("input").value;
    let colArr = await getColleges(state_province);
    Show(colArr);
})
function Show (colArr){
    let list = document.querySelector("#list");
    list.innerText = ""
    for(col of colArr){
        console.log(col.name);
        let li = document.createElement("li");
        li.innerText = col.name;
        list.appendChild(li);
    }
}
let country = "India";
let stateProvince = "Uttar Pradesh"
async function getColleges(country,stateProvince) {
    try{
        let res = await axios.get(url3 + country + stateProvince) ;
        return res.data;
    } catch (err){
        return [];
    }   
}