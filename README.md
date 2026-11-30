**Problem**

A number of ants move along a 100 cm stick at a speed of 1 cm/s. When two ants meet, they bounce off each other and change direction.

The goal is to calculate how long it takes for the last ant to fall off the stick.

**Solution**

Instead of simulating collisions, we can treat ants as if they pass through each other. Since all ants have the same speed, swapping their identities does not affect their positions or the final result.

For each ant, we calculate the time needed to reach the end of the stick based on its position and direction.

The maximum of these times is the time when the last ant falls off.
