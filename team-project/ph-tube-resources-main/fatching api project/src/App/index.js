// const categoryContainer = document.getElementById("btn_categories");
// const videoContainer = document.getElementById("card_container");

// let allVideos = [];
// let activeCategory = null;
// const loadCategories = () => {
//   fetch("https://openapi.programming-hero.com/api/phero-tube/categories")
//     .then((res) => res.json())
//     .then((data) => displayCategories(data.categories))
//     .catch((error) => console.log(error));
// };

// const displayCategories = (categories) => {
//    console.log(categories);
//   categoryContainer.innerHTML = ``;
//   categories.forEach((item) => {
//     // Create Button
//     const btn = document.createElement("button");
//     btn.classList =
//       "capitalize text-[16px] font-medium text-black bg-gray-300 w-[80px] h-8 rounded-[8px] hover:bg-red-700 cursor-pointer hover:text-white";
//     btn.innerText = item.category;
//     btn.onclick = () => {
//       const allButtons = categoryContainer.querySelectorAll("button");
//       allButtons.forEach((btn) => {
//         btn.classList.remove("bg-red-700", "text-white");
//         btn.classList.add("bg-gray-300", "text-black");
//       });
//     };
//     btn.classList.remove("bg-gray-300", "text-black");
//     btn.classList.add("bg-red-700", "text-white");
//     // add Button to Container
//     categoryContainer.append(btn);
//     // loadVideos(item.category_id);
//   });
// };

// // lode video from api

// const loadVideos = () => {
//   fetch("https://openapi.programming-hero.com/api/phero-tube/videos")
//     .then((res) => res.json())
//     .then((data) => displayVideo(data.videos));
// };

// const displayVideo = (videos) => {
//   console.log(videos);

//   videos.forEach((video) => {
//     // console.log(video);
//     const card = document.createElement("div");
//     card.classList.add("card");
//     console.log(card);
//     card.innerHTML = `

//         <figure class="w-[300px]  h-[200px]">
//           <img
//              class="w-full h-full object-cover"
//              src= ${video.thumbnail}
//              alt ="picture"
//            />
//         </figure>
//         <div class=" flex gap-4 py-5">
//           <div class="w-10 h-10">
//             <img
//               class="w-full h-full rounded-full object-cover cursor-pointer"
//                 src=${video.authors[0].profile_picture}
//             />
//           </div>
//           <div class="txt -mt-3">
//             <h2 class="head text-2xl font-medium mt-2">
//               ${video.title}
//             </h2>
//             <div class=" flex gap-4">
//               <p class="name font-medium">${video.authors[0].profile_name}</p>
//                 ${
//                   video.authors[0].verified
//                     ? `<img class="w-5 h-5" src="https://img.icons8.com/?size=96&id=D9RtvkuOe31p&format=png"/>`
//                     : ``
//                 }
//             </div

//             <div>
//               <p class="text-[12px] text-gray-400 font-medium">
//                 ${video.others.views} <span> Views </span>
//               </p>
//             </div>

//           </div>
//         </div>

//    `;
//     videoContainer.append(card);
//   });
// };
// loadCategories();
// loadVideos();
// console.log(data);

//🔶 Step 2: script.js (ডেটা লোড এবং ইন্টারঅ্যাকশন)
// ✅ সব ক্যাটেগরি API থেকে এনে দেখানো

const loadCategories = async () => {
  const res = await fetch(
    "https://openapi.programming-hero.com/api/phero-tube/categories"
  );
  const data = await res.json();
  const categories = data.categories;
  console.log(categories);
  const categoriesId = data.categories[0].category_id;
  abd(categories);
  console.log(categoriesId);

  for (let i = 0; i < categories.length; i++) {
    names.push(categories[i].category_id);
  }
  console.log(names);

  const categorySection = document.getElementById("category-section");
  // categorySection.innerHTML = "";
  const allBtn = document.createElement("button");
  allBtn.classList = "bg-gray-300 px-4 py-2 rounded   hover:text-white";
  allBtn.innerText = "All";
  allBtn.onclick = () => {
    loadVideosByCategory(); // সব ভিডিও লোড করবো
    setActiveButton(allBtn);
    // console.log("kjngkdfsnj");
  };
  categorySection.appendChild(allBtn);

  categories.forEach((category) => {
    const btn = document.createElement("button");
    btn.classList = "bg-gray-300 px-4 py-2 rounded  hover:text-white";
    console.log(category);
    btn.innerText = category.category;

    btn.onclick = (nasim) => {
      loadVideosByCategory(nasim.category_id);
      setActiveButton(btn);
      console.log("jeuirturyg");
    };
    categorySection.appendChild(btn);
  });
};

function abd(e) {
  const names = [];
  for (let i = 0; i < e.length; i++) {
    names.push(e[i].category_id);
  }
  console.log(names);
  const sufal_vai = names.map((e) => {
    return `https://openapi.programming-hero.com/api/phero-tube/category/${e}`;
  });
  console.log(sufal_vai);
}
// ✅ Active বাটনের স্টাইল সেট
const setActiveButton = (activeBtn) => {
  // ক্যাটেগরি সেকশনের সব বাটন খুঁজে বের করো
  const buttons = document.querySelectorAll("#category-section button");

  // প্রতিটি বাটনের থেকে active class (রঙ) সরিয়ে দাও
  buttons.forEach((btn) => {
    btn.classList.remove("bg-red-500", "text-white");
  });

  // ক্লিক করা বাটনে active class যোগ করো
  activeBtn.classList.add("bg-blue-500", "text-white");
  console.log("Active Button:", activeBtn.classList);
};

// ✅ ভিডিও লোড করে দেখানো
const loadVideosByCategory = async () => {
  const res = await fetch(
    "https://openapi.programming-hero.com/api/phero-tube/videos"
  );
  const data = await res.json();
  console.log(data);
  showVideos(data.videos);
};

// ✅ ভিডিও কার্ড HTML দেখানো
const showVideos = (videos) => {
  const videoSection = document.getElementById("video-section");
  videoSection.innerHTML = "";

  if (videos.length === 0) {
    videoSection.innerHTML = `<div class="text-center col-span-4 text-red-600 text-xl">😞 কোনো ভিডিও পাওয়া যায়নি</div>`;
    return;
  }

  videos.forEach((video) => {
    const card = document.createElement("div");
    console.log(card);
    card.classList = "bg-white p-4 rounded shadow cursor-pointer";
    card.onclick = () => showModal(video);

    card.innerHTML = `
      <img src="${
        video.thumbnail
      }" alt="thumbnail" class="w-full h-40 object-cover rounded">
      <h2 class="font-bold text-lg mt-2">${video.title}</h2>
      <p class="text-sm text-gray-600">${video.others.views} views</p>
      <div class="flex items-center mt-2 gap-2">
        <img src="${
          video.authors[0]?.profile_picture
        }" class="h-8 w-8 rounded-full" />
        <span>${video.authors[0]?.profile_name}</span>
        ${
          video.authors[0]?.verified
            ? '<span class="text-blue-500">✔️</span>'
            : ""
        }
      </div>
    `;
    videoSection.appendChild(card);
  });
};

// fetch(`https://openapi.programming-hero.com/api/phero-tube/category/${}`)
//   .then((res) => res.json())
//   .then((data) => {
//     console.log(data);
//     // console.log(data);
//   });

// ✅ সার্চ বাটনে ক্লিক করলে কাজ
const handleSearch = async () => {
  const input = document.getElementById("search-input").value;
  console.log(input);
  const res = await fetch(
    `https://openapi.programming-hero.com/api/phero-tube/videos?title=${input}`
  );

  const data = await res.json();
  console.log(data);
  showVideos(data.videos);

  // ক্যাটেগরি Active স্টেট রিসেট
  const buttons = document.querySelectorAll("#category-section button");
  buttons.forEach((btn) => btn.classList.remove("bg-blue-500", "text-white"));
};

// ✅ Modal দেখানো
const showModal = async (video) => {
  const modal = document.getElementById("video-modal");
  const content = document.getElementById("modal-content");
  modal.classList.remove("hidden");

  content.innerHTML = `
    <h2 class="text-xl font-bold">${video.title}</h2>
    <p>Author: ${video.authors[0]?.profile_name} ${
    video.authors[0]?.verified ? "✔️" : ""
  }</p>
    <p>Views: ${video.others.views}</p>
    <img src="${video.thumbnail}" class="mt-4 rounded" />
  `;
};

// ✅ Modal বন্ধ
const closeModal = () => {
  document.getElementById("video-modal").classList.add("hidden");
};

// ✅ শুরুতেই ডেটা লোড
loadVideosByCategory();
loadCategories();

// function clickMe(e) {
//   console.log(e, " yyyyyyyyyyyyyy");

//   if (e == 1008) {
//     loadVideos();
//   }

//   fetch(https://openapi.programming-hero.com/api/phero-tube/category/${e})
//     .then((res) => res.json())
//     .then((data) => {
//       displayVideos(data.category, data);
//       // console.log(data);
//     });

//   const displayVideos = (e, r) => {
//     console.log(r.status);

//     const videosContainer = document.getElementById("videos");

//     if (r.status === false) {
//       videosContainer.innerHTML = <div class="flex flex-col justify-center items-center w-full">
//           <img
//             src="./gradient-no-photo-sign-design.png"
//             alt=""
//             class="w-[130px]"
//           />

//           <h3 class="text-[25px] text-[#eb1111] font-[600]">
//             Oops!! Sorry, There is no content here
//           </h3>
//         </div>;
//     } else {
//       const allVideo = e.map((e) => {
//         return
//       <div class="max-w-xs mx-auto p-4 bg-white rounded-lg shadow-md">

//           <img
//             src=${e.thumbnail}
//             alt="Video Thumbnail"
//             class="rounded-lg w-full"
//           />

//           <div class="flex mt-4 items-start gap-3">
//             <!-- Profile Image -->
//             <img
//               src=${e.authors[0].profile_picture}
//               alt="Author"
//               class="w-10 h-10 rounded-full object-cover"
//             />

//             <div>
//               <h3 class="text-md font-semibold text-gray-900">
//               ${e.title}

//               </h3>
//               <p class="text-sm text-gray-600">${e.authors[0].profile_name}</p>
//               <p class="text-sm text-gray-500">${e.others.views}</p>
//             </div>
//           </div>
//         </div>;
//       });

//       videosContainer.innerHTML = allVideo.join("");
//     }
//   };
//   // console.log("hello", x, y);
// }
