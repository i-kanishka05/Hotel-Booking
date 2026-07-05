let hotels = [];

async function hotelData() {

    let res = await fetch("https://demohotelsapi.pythonanywhere.com/hotels/");

    let data = await res.json();

    hotels = data.data;

    displayData(hotels);

}

function displayData(data){

    let main = document.querySelector("main");

    main.innerHTML = "";

    document.getElementById("count").innerText =
    "Total Hotels : " + data.length;

    data.map(function(el){

        let div = document.createElement("div");

        let img = document.createElement("img");
        img.src = el.thumbnail;

        let name = document.createElement("h2");
        name.innerText = el.name;

        let location = document.createElement("p");
        location.innerText = "📍 Location : " + el.location;

        let price = document.createElement("h3");
        price.innerText = "₹ " + Math.ceil(el.price);

        let rating = document.createElement("p");
        rating.innerText = "⭐ " + el.rating;

        let detailBtn = document.createElement("button");
        detailBtn.innerText = "View Details";

        detailBtn.onclick = function(){

            window.location.href = `HotelDetail.html?id=${el.id}`;

        }

        let bookBtn = document.createElement("button");
        bookBtn.innerText = "Book Now";
        bookBtn.style.marginLeft = "10px";

        bookBtn.onclick = function(){

            window.location.href = `HotelDetail.html?id=${el.id}`;

        }

        div.append(
            img,
            name,
            location,
            price,
            rating,
            detailBtn,
            bookBtn
        );

        main.append(div);

    });

}

function searchHotel(){

    let value = document.getElementById("search").value.toLowerCase();

    if(value == ""){

        displayData(hotels);

        return;

    }

    let filterData = hotels.filter(function(el){

        return el.name.toLowerCase().includes(value);

    });

    displayData(filterData);

}

function sortHotel(value){

    let sorted = [...hotels];

    if(value == "low"){

        sorted.sort(function(a,b){

            return a.price - b.price;

        });

    }

    else if(value == "high"){

        sorted.sort(function(a,b){

            return b.price - a.price;

        });

    }

    else{

        sorted = [...hotels];

    }

    displayData(sorted);

}

function filterLocation(value){

    if(value == ""){

        displayData(hotels);

        return;

    }

    let filterData = hotels.filter(function(el){

        return el.location == value;

    });

    displayData(filterData);

}

hotelData();