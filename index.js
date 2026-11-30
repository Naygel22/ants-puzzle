const penLength = 100; // cm
const antSpeed = 1; // cm/s

const right = 1;
const left = -1;

//example ant positions and directions
const ants = [
    { position: 10, direction: right },
    { position: 30, direction: left },
    { position: 50, direction: right },
    { position: 80, direction: left },
];

const times = ants.map((ant) => {
    if (ant.direction === right) {
        return (penLength - ant.position) / antSpeed;
    }

    return ant.position / antSpeed;
});

const lastAntTime = Math.max(...times);

console.log("Time when the last ant falls off:", lastAntTime, "seconds");
