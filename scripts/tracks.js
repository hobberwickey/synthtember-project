let vp = [0.5, 0.5];
let depth = 10;
let speed = Math.max(0.01, effect_y);

const perc = lfo(0, 1, speed).saw();

const saw = function (min, max) {
    return perc * (max - min) + min;
};

let offset = saw(0.5, 0);
let last_offset = registry.offset || 0;
registry.offset = offset;

// So this has to rotate and get tracked in the registry
let shifts = registry.shifts || [0, 0, 0, 0, 0, 0, 0, 0, 0, 0];

let lastShift = registry.lastShift || 0;
let control = effect_x + 0.5 - 1;
let nextShift = Math.max(
    -0.5,
    Math.min(0.5, shifts[shifts.length - 1] + control * 0.1),
);

if (offset > last_offset) {
    let prev = shifts.shift();
    let shift = nextShift;

    shifts.push(shift || 0);

    lastShift = prev;
    registry.lastShift = prev;
}

registry.shifts = [...shifts];

for (let i = 0; i < depth; i++) {
    let idx1 = i;
    let idx2 = idx1 + 1;

    let h1 = 1 - (vp[1] / depth) * idx1;
    let h2 = 1 - (vp[1] / depth) * idx2;

    let s1 = vp[1] / (vp[0] - 0.25);
    let s2 = vp[1] / (vp[0] - 0.75);

    let y1 = 1 - (h1 * idx1) / depth; //h1 * (idx / (idx + depth)) + vp[1];
    let y2 = 1 - (h2 * idx2) / depth; //h2 * (idx2 / (idx2 + depth)) + vp[1];

    let x1 = (y2 - vp[1]) / s1 + vp[0];
    let x2 = (y2 - vp[1]) / s2 + vp[0];
    let x3 = (y1 - vp[1]) / s1 + vp[0];
    let x4 = (y1 - vp[1]) / s2 + vp[0];

    let xShift1 = saw(shifts[idx1], shifts[idx2] || nextShift);
    let xShift2 = saw(shifts[idx1 - 1] || lastShift, shifts[idx1]);

    // console.log(lastShift, shifts[idx1], shifts[idx2], xShift2)

    state.shapes.push({
        type: "quad",
        label: "",
        opacity: [1, 0, 0, 0, 0, 0],
        tris: [
            {
                input: [
                    [0, 0 + offset],
                    [1, 0 + offset],
                    [1, 0.5 + offset],
                ],
                output: [
                    [x1 + xShift1, y2],
                    [x2 + xShift1, y2],
                    [x4 + xShift2, y1],
                ],
            },
            {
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

let bgShift = saw(lastShift, shifts[0]);
bgShift = ((bgShift + 0.5) * 2) % 1;

let targetShift = saw(shifts[8], shifts[9]);
targetShift = targetShift + 0.5;

setValues("Shift", 1, targetShift, 0.9);
setValues("Shift", 2, bgShift, 0);
