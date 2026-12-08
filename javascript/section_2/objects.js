function getArea(rec) {
    return rec.width * rec.height;
}

function makeRectangle(w, h) {
    return { 'width': w,
	     'height': h };
}

// constructor
function Rectangle(w, h) {
    // this = {}
    this.width = w;
    this.height = h;
    // return this;
}
