document.addEventListener("DOMContentLoaded", () => {
    const categories = document.querySelectorAll(".category");
    const categoryContainer = document.querySelector(".catgeory-conatiner");
    const categoryTitle = document.querySelector(".catgeory-title");
    const categorydescription = document.querySelector(".category-description");
    const categoryImage = document.querySelector(".category-image");
    const categoryTitleText = document.querySelector(".catgeory-title-text");
    const categoryDescriptionText = document.querySelector(".category-description-text");
    const categoryImageSrc = document.querySelector(".category-image-src");
    const categoryImageAlt = document.querySelector(".catgeory-image-alt");
    const categoryImageContainer = document.querySelector(".category-image-conatiner");

    

    const streams = document.querySelectorAll(".stream");
    const streamContainer = document.querySelector(".stream-container");
    const streamTitle = document.querySelector(".stream-title");
    const streamdescription = document.querySelector(".stream-description");
    const streamImage = document.querySelector(".stream-image");

     


    
    categories.forEach(category => {
        category.addEventListener("click", () => {
            const categoryId = category.id;
            const categoryTitleText = category.querySelector(".category-title-text").textContent;

            categories.forEach(cat => cat.classList.remove("active-category"));
            categoryTitleText.textContent = categoryTitleText;




            
            category.classList.add("active-category");


            
            const selectedCategory = category.id.toLowerCase();
            


            
            filterStreams(selectedCategory);

        });
    });

    
    function filterStreams(categoryId) {
        streams.forEach(stream => {
            const streamCategory = stream.getAttribute("data-category").toLowerCase();
            if(streamCategory === categoryId) {
                stream.style.display = "block";

            }else if (categoryId === "all") {
                stream.style.display = "block";
            }else {
                stream.style.display = "none";
            }


            
            if (categoryId === "music") {
                stream.style.display = "none";
            } else {
                stream.style.display = "block";
            }

        });
        console.log(`Filtered by category: ${categoryId}`);

    }
});
