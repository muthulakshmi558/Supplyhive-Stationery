import calcproduct from "../assets/images/calcproduct.png";
import stabler from "../assets/images/stabler.png";
import notebook from "../assets/images/notebook.png";
import penproduct from "../assets/images/penproduct.png";
import scissors from "../assets/images/scissors.png"
// import notebook from "./images/notebook.png";
// import drawingPad from "./images/drawingPad.png";
// import pen from "./images/pen.png";
// import marker from "./images/marker.png";
// import schoolBag from "./images/schoolBag.png";
// import lunchBox from "./images/lunchBox.png";

export const productImages = {
  calcproduct,
  stabler,
  notebook,
  penproduct,
  scissors,
  // fileSet,
  // notebook,
  // drawingPad,
  // pen,
  // marker,
  // schoolBag,
  // lunchBox,
};
export const categories = [
  "Office Basics",
  "Files & Folders",
  "Paper & Notebooks",
  "Pens & Writing",
  "School Supplies",
];

export const allProducts = [
  // Office Basics
  {
    id: 1,
    name: "Scientific Calculator",
    category: "Office Basics",
    price: 150,
    image: productImages.calcproduct,
    rating: 4,
  },
  {
    id: 2,
    name: "Stabler",
    category: "Office Basics",
    price: 90,
    image: productImages.stabler,
    rating: 5,
  },
    {
    id: 3,
    name: "Notebook",
    category: "Office Basics",
    price: 90,
    image: productImages.notebook,
    rating: 5,
  },
    {
    id: 4,
    name: "Pen",
    category: "Office Basics",
    price: 90,
    image: productImages.penproduct,
    rating: 5,
  },
    {
    id: 5,
    name: "Scissors",
    category: "Office Basics",
    price: 90,
    image: productImages.scissors,
    rating: 5,
  },
      {
    id: 6,
    name: "Sketch",
    category: "Office Basics",
    price: 90,
    image: productImages.sketch,
    rating: 5,
  },

  

  // Files & Folders
  {
    id: 7,
    name: "File Folder",
    category: "Files & Folders",
    price: 80,
    image: productImages.folder1,
    rating: 5,
  },
  {
    id: 8,
    name: "File Set",
    category: "Files & Folders",
    price: 150,
    image: productImages.fileSet,
    rating: 4,
  },

  // Paper & Notebooks
  {
    id: 9,
    name: "Notebook",
    category: "Paper & Notebooks",
    price: 120,
    image: productImages.notebook,
    rating: 4,
  },
  {
    id: 10,
    name: "Drawing Pad",
    category: "Paper & Notebooks",
    price: 200,
    image: productImages.drawingPad,
    rating: 5,
  },

  // Pens & Writing
  {
    id: 7,
    name: "Ball Pen",
    category: "Pens & Writing",
    price: 60,
    image: productImages.pen,
    rating: 4,
  },
  {
    id: 8,
    name: "Marker",
    category: "Pens & Writing",
    price: 90,
    image: productImages.marker,
    rating: 3,
  },

  // School Supplies
  {
    id: 9,
    name: "School Bag",
    category: "School Supplies",
    price: 500,
    image: productImages.schoolBag,
    rating: 5,
  },
  {
    id: 10,
    name: "Lunch Box",
    category: "School Supplies",
    price: 250,
    image: productImages.lunchBox,
    rating: 4,
  },
];
