// Time Function 
function timeCount(time){
    const hour = parseInt(time / 3600);
    let remainingSecond = time % 3600 ;
    let minute = parseInt(remainingSecond / 60) ;
    remainingSecond = remainingSecond % 60 ;
    return`${hour} hour ${minute} minute ${remainingSecond} second ago`;
}
//remove active function here

const removeActiveBtn = () =>{
    const buttons = document.getElementsByClassName("categoryBtn");
    // console.log(buttons);
    for(let button of buttons){
        // console.log(button);
        button.classList.remove("active");
    }
}

//Fetch or Load Categories 
const loadCategories = () => {
    // console.log("Checking")
    fetch('https://openapi.programming-hero.com/api/phero-tube/categories')
        .then((res) => res.json())
        .then((data) => displayCategories(data.categories))
        .catch((err) => console.log(err))

}

// Video Show Section (1)
const loadVideos = (search="") => {
    // console.log("Checking");
    fetch(`https://openapi.programming-hero.com/api/phero-tube/videos?title=${search}`)
        .then((res) => res.json())
        .then((data) => displayLoadVideos(data.videos))
        .catch((err) => console.log(err))

}

//Button Category load with id

const loadCategoryId = (id) => {
    // console.log(id);
    fetch(`https://openapi.programming-hero.com/api/phero-tube/category/${id}`)
    .then((res) => res.json())
    .then((data) =>{
        const activeBtn = document.getElementById(`btn-${id}`);
        // console.log(activeBtn);
        // sob class gular active remove koro 

        removeActiveBtn()
        //id ar class ke active koro
        activeBtn.classList.add("active")
         displayLoadVideos(data.category)
    })
    .catch((err) => console.log(err))
}

//Details Show

const detailsShow = (video_id) => {
    // console.log(video_id);
    fetch(`https://openapi.programming-hero.com/api/phero-tube/video/${video_id}`)
    .then((res) => res.json())
    .then((data) => showDetailsDisplay(data.video))
    .catch((err) => console.log(err))
}

// Details Show Display

const showDetailsDisplay = (videos) => {
    // console.log(videos);
    const showModal = document.getElementById("modalContainer");
    showModal.innerHTML =  `
            <div class="flex flex-col items-center">
                <div class="h-[350px] w-[350px] mx-auto ">
                    <img    class = "h-full w-full object-cover  rounded-sm"
                    src="${videos.thumbnail}"
                    alt="Image" />
                </div>
                <h1 class="mt-3">
                    "${videos.title}"
                      <p>${videos.authors[0].profile_name}</p>
                </h1>
            </div>
    `


    // document.getElementById("showModalData").click(); Way One
    //Way Two
    document.getElementById("my_modal").showModal();
}

//Display Load Videos (1)
const displayLoadVideos = (video) => {
    // console.log(video);
    const videoContainer = document.getElementById("videosDisplay");
    videoContainer.innerHTML = "";
    if(video.length === 0){
        videoContainer.classList.remove("grid");
        videoContainer.innerHTML = `
           <div class="w-11/12 mx-auto flex flex-col items-center">
                 <img    class = "h-[90px] w-[90px] object-cover"
                src="asstes/Icon.png"
                alt="Image" />
                <h1 class="mt-4 text-2xl font-extrabold text-red-500">
                    No Content Here !!
                </h1>
           </div>
        `;
    }else{
        videoContainer.classList.add("grid");
    }
    video.forEach((videoItem) => {
        // console.log(videoItem);
        const card = document.createElement("div");
        card.classList = "card bg-base-100  shadow-sm";
        card.innerHTML = `
            <div>
                <figure class="h-[200px]" relative>
                <img    class = "h-full w-full object-cover"
                src="${videoItem.thumbnail}"
                alt="Image" />
                ${videoItem.others.posted_date?.length === 0 ? "" : 
                    ` <span class="absolute text-sm right-2 top-34 bg-black text-white p-2 rounded-md">
                    ${timeCount(videoItem.others.posted_date)}</span>`}
                    </figure>
                <div class="card-body">
                    <div class="h-[50px] w-[50px]">
                        <img    class = "h-full w-full object-cover rounded-full"
                        src="${videoItem.authors[0].profile_picture}"
                        alt="Image" />
                    </div>
                    <h2 class="card-title">${videoItem.title}</h2>

                    <div class="flex items-center">
                        <p>${videoItem.authors[0].profile_name}</p>
                        <div class="h-[15px] w-[15px] mr-32">
                            ${videoItem.authors[0].verified === true ? `<img class = "h-full w-full object-cover rounded-full" src="https://img.icons8.com/?size=48&amp;id=98A4yZTt9abw&amp;format=png"
                            alt="Image"/>` : "" }
                        </div>
                    </div>

                    <p>${videoItem.others.views}</p>
                    <div class="card-actions justify-end">
                    <button onclick="detailsShow('${videoItem.video_id}')" class="btn btn-primary">Details</button>
                    </div>
                </div>
            </div>
        
        `
        videoContainer.append(card);
    })
}

//Create Display Categories 

const displayCategories = (categories) => {
    // console.log(categories);
    const getButtonId = document.getElementById("button");

    categories.forEach((item) => {
        // console.log(item);
        // Create Button Here
        const buttonContainer = document.createElement("div")
        buttonContainer.innerHTML =
        `
        <button id="btn-${item.category_id}" class="btn categoryBtn" onclick="loadCategoryId(${item.category_id})" >
            ${item.category}
        </button>
        
        `

        
        // Add Button 
        getButtonId.append(buttonContainer);
    })


}

document.getElementById("search_id").addEventListener("keyup", (e)=> {
       loadVideos(e.target.value);
})

loadCategories();
loadVideos();
// displayCategories();