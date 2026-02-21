const productsContainer = document.getElementById("product-list");
export function product1(){
  const config = {
  type: "carousel",
  perView: 4,
  gap: 4,
  autoplay : 3000,  
  breakpoints: {
    992:{
        perView:3,
    },
    768:{
        perView:2,
    },
    576: {
        perView:1,
    },
    
  },
};

productsContainer  && new Glide(".glide", config).mount();
}

const config2 = {
  type: "carousel",
  perView: 4,
  gap: 4,
  autoplay : 3000,  
  breakpoints: {
    992:{
        perView:3,
    },
    768:{
        perView:2,
    },
    576: {
        perView:1,
    },
    
  },
};

productsContainer  && new Glide(".glide2", config2).mount();

export function singleThumbs(){
  const config3 = {
  perView: 3,
  gap: 4,
  breakpoints: {
    992:{
        perView:3,
    },
  },
};

new Glide(".product-thumb", config3).mount();
}

