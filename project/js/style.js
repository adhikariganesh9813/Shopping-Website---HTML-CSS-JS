var slideIndex = 0;
showSlides();

function showSlides() {
  var i;
  var slides = document.getElementsByClassName("mySlides");
  var dots = document.getElementsByClassName("dot");
  for (i = 0; i < slides.length; i++) {
    slides[i].style.display = "none";  
  }
  slideIndex++;
  if (slideIndex > slides.length) {slideIndex = 1}    
    for (i = 0; i < dots.length; i++) {
      dots[i].className = dots[i].className.replace(" active", "");
    }
    slides[slideIndex-1].style.display = "block";  
    dots[slideIndex-1].className += " active";
  setTimeout(showSlides, 3500); // Change image every 3.5 seconds
}

function validate() {
  console.log("success");
  name = document.getElementById("name").value;
  email = document.getElementById("email").value;
  var re = /\S+@\S+\.\S+/;
  if(name != "" && re.test(email) == true)
  {
    // console.log("name and email is", name, email);
    var z = confirm("Do you want to subscribe to our newsletter?");
    if(z == true){
      document.getElementById("success").innerHTML="You have successfully subscribed to our newsletter";
    }
  }
  
  else{
    alert("Enter a valid email address and name");
  }

}