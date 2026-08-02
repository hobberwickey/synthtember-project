// Basic parameters
let vp = [0.5, 0.5]; 
let depth = 10; 
let speed = Math.max(0.01, effect_y); 
let layer_opacity = [0, 1, 0, 0, 0, 0]; // setting the opacity on the shape for each layer

// This is super important, in order to sync all the movement
// happening. I'm just using a single LFO keeping track of the
// loop
const perc = lfo(0, 1, speed).saw(); 

// All the various other lfos, I'm just stealing
// using a saw function that uses the common perc
// from above
const saw = function (min, max) {
    return perc * (max - min) + min; 
};

// This calculated the vertical movement of the tracks in the loop
let offset = saw(0.5, 0);

// Retrieving the last offset, and storing the new one in order to
// check when a loop has completed
let last_offset = registry.offset || 0;
registry.offset = offset;

// grabbing the cycle of shifts, and setting the default
// for the first iteration
let shifts = registry.shifts || [0, 0, 0, 0, 0, 0, 0, 0, 0, 0]; 

// lastShift is the most recent shift that got booted out of the array
let lastShift = registry.lastShift || 0;

// Grabbing the user input and calculating where the tracks are headed
let control = effect_x + 0.5 - 1;
let nextShift = Math.max(
    -0.5,
    Math.min(0.5, shifts[shifts.length - 1] + control * 0.1),
);

// Checking if we've completed a cycle, if we have pop off the oldest shift
// and store it
if (offset > last_offset) {
    let prev = shifts.shift();
    let shift = nextShift;

    shifts.push(shift || 0);

    lastShift = prev;
    registry.lastShift = prev;
}

// storing the shifts array
registry.shifts = [...shifts]; 

// Now we start to create the quads
for (let i = 0; i < depth; i++) {
    // These are stupid variables but kinda useful
    let idx1 = i;
    let idx2 = idx1 + 1;

    // h1 and h2 are the top and bottom y coords of the current quad
    // before they're perspective corrected
    let h1 = 1 - (vp[1] / depth) * idx1;
    let h2 = 1 - (vp[1] / depth) * idx2;

    // Calculating the slope for the left and right
    // side of the current quads sides
    let s1 = vp[1] / (vp[0] - 0.25);
    let s2 = vp[1] / (vp[0] - 0.75);

    // Perspective correcting the h1 and h2 to get the
    // actual y coordinated
    let y1 = 1 - (h1 * idx1) / depth;
    let y2 = 1 - (h2 * idx2) / depth;

    // Getting each of the x coords using the y coords and slope
    let x1 = (y2 - vp[1]) / s1 + vp[0];
    let x2 = (y2 - vp[1]) / s2 + vp[0];
    let x3 = (y1 - vp[1]) / s1 + vp[0];
    let x4 = (y1 - vp[1]) / s2 + vp[0];

    // This is the smoothing magic. We smoothly transition
    // from where the x coords are, to where they will be in
    // the next cycle
    let xShift1 = saw(shifts[idx1], shifts[idx2] || nextShift);
    let xShift2 = saw(shifts[idx1 - 1] || lastShift, shifts[idx1]);

    // Here we're actually pushing the quads into the shape array.
    // We're creating quads, and quads have two tris, which are
    // clockwise mapped. First tri is [tl, tr, br], and the second
    // is [tl, br, bl]
    state.shapes.push({
        type: "quad", // options are 'tri' and 'quad'
        label: "", // doesn't matter since this is an ephemeral shape
        opacity: layer_opacity, // setting the opacity on the shape for each layer
        tris: [
            {
                // We're shifting the input tris down across the tracks to create the
                // vertical movement of the tracks
                input: [
                    [0, 0 + offset],
                    [1, 0 + offset],
                    [1, 0.5 + offset],
                ],
                // setting the vertecies of the output to the points we calculated above
                output: [
                    [x1 + xShift1, y2],
                    [x2 + xShift1, y2],
                    [x4 + xShift2, y1],
                ],
            },
            {
                // same as above
                input: [
                    [0, 0 + offset],
                    [1, 0.5 + offset],
                    [0, 0.5 + offset],
                ],
                output: [
                    [x1 + xShift1, y2],
                    [x4 + xShift2, y1],
                    [x3 + xShift2, y1],
                ],
            },
        ],
    });
}

// This just calculated the background shift based on the
// shift of the nearest quad
let shift = saw(lastShift, shifts[0]);
// We're 1- it so that the movement is reversed and we
// move towards the background instead of with it
shift = 1 - ((shift + 0.5) % 1);

// Setting the shift
setValues("Shift", 1, shift, 0);