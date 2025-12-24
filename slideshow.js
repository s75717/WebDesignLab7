let slideIndex = 0;

function showSlides(){
    let slides = document.getElementsByClassName("slide")

    //Hide all slides
    for(let i=0; i< slides.length; i++){
        slide[i].style,display = "none";
    }

    //Increment the slide index
    slideIndex++;
 
    //Reset to the first slide if the index exceeds the number of slides
    if(slideIndex > slides.lentgh){
        slideIndex = 1;
    }

    //Display the current slide
    slide[slideIndex - 1].style.display = "block";

    //Call this function again after 3 seconds
    setTimeout(showSlides, 1000);
}

//Initialize the slideshow
showSlides();
