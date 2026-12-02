// rectangle objects have:
// -A width field
// -A height field

function getArea(rect) {
    return rect.width * rect.height;
}

// let rec1 = makeRectangle(3, 5); // { 'width': 3, 'height': 5 };
// let rec2 = makeRectangle(4, 7); // { 'width': 4, 'heighjnt': 7 };
// getArea(rec2)

function makeRectangle(w, h) {
    return { 'width': w, 'height': h };
}

// Constructors - take parameters, make an object
function Rectangle(w, h) {
    // this: a reference to the object being created
    // this = {};
    this.width = w;
    this.height = h;
    // return this;
}

// Java: class-based inheritance
//    Define classes
//    Classes inherit from other classes
//
// JavaScript: prototype-based inheritance
//    Define objects
//    Objects inherit from other objects

