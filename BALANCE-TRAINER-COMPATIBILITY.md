# Back It Up! • Balance trainer compatibility

Applies to the [0.5.0 mobile playtest](https://github.com/calke96861/Back-It-Up-Releases/releases/tag/v0.5.0). The [control preview](https://calke96861.github.io/Back-It-Up-Releases/#play) illustrates intended responses. It does not read sensors. No physical trainer or phone pairing is verified yet.

Boat return uses touch controls even if you use tilt for the land courses.

## Current behavior and evidence

The 0.5.0 build handles menu taps directly on mobile. The Android and iPhone builds can use a gravity sensor when available. The web player uses touch or keyboard. The pictured trainer has a recessed slot for either portrait or landscape placement. Both 0.5.0 mobile builds specify portrait in their build settings. Lay the phone flat and secure in the slot, screen up, with the top edge away from you. A phone on a nearby table cannot measure deck movement. The player watches the phone. External mirroring depends on the device and has not been tested.

| Intended movement | Software response | Evidence and open checks |
| --- | --- | --- |
| Left / right | Negative / positive steering input | RampGame.Read and Motion.Angles use the gravity X component. Rig.Tick steers the pickup. When reversing from straight, the trailer initially swings opposite the steering input. Check each side in both gears. |
| Forward / backward | Negative drive moves forward, positive reverses | RampControls prompts a backward lean for reverse. Motion.Angles measures pitch from gravity Y and negative Z. RampGame passes the change from neutral directly into Rig.Tick. A phone tipping its top edge down may produce positive pitch and reverse when the player expects forward. Verify sign and axis isolation on each mount. |
| Return to center | Brake, then hold | Motion.Filter clears neutral demand immediately. Rig.Tick decelerates before stopping. Hold both wheels in green within 10 degrees for one second. Hold the opposite gear request for half a second after stopping to change direction. |

If the actual response differs, switch to touch. Drag down for reverse, up for forward and sideways to steer. Lift to brake.

## Profile A — Full motion

- Two independent input channels are implemented. Physical independence depends on mount geometry. A steep phone angle may reduce lateral response.
- RampGame requires the player to start calibration. It averages 60 fixed steps over one second, requires at least ten fresh readings and rejects movement above 0.035 radians from the initial sample. It checks sample age, magnitude and orientation. Invalid readings during a run trigger a pause.
- Motion.Filter uses a fixed 2° dead zone, quadratic response up to 18° on each axis and 60 ms smoothing. Sensitivity and dead zones are not user adjustable. Neutral is measured again for a retry or resume. The reported 43° total travel of one reference unit is neither a requirement nor a player target.
- RampBuild.RampTests covers stale and missing samples, offsets, neutral filtering and synthetic independent inputs at two update rates. These checks do not establish mounted direction, comfortable travel or physical compatibility.

## Profile B — Simplified motion

A single-axis rocker cannot provide independent steering, braking and forward/reverse control today. Touch is a separate input mode. No assisted speed or gear selection is shipped.

## Equipment assessment

These are design assessments of equipment types, not brand endorsements. Expected Compatibility assumes a secure moving mount, both tilt axes and equipment rated for the intended use. No setup qualifies as Tested and Supported.

| Type | Status | Basis and outstanding check |
| --- | --- | --- |
| Inflatable half-dome forearm trainer | Expected Compatibility | Reference design has pads, two grips and a central recessed slot. Verify retention, tilt signs and repeatable neutral. |
| Multidirectional core trainer | Expected Compatibility | For two-axis models with integrated mounts, confirm full response within comfortable travel. |
| Circular wobble board | Requires Additional Testing | Check permitted use, mounting clearance, rotation and drift. |
| Single-axis rocker plank board | Planned Support | Requires a simplified drive mode. No release date is committed. |
| Spring platform | Requires Additional Testing | Check rebound, cross-axis movement and false commands. |
| Air-cushion board | Requires Additional Testing | Verify that the holder tracks the deck even when the cushion deforms. |

Use compatible equipment according to its manufacturer's instructions. Secure your smartphone before playing and maintain a clear exercise area. Stay within your comfortable range of movement.

## Proposed engine changes

1. Offer an opt-in setup check to detect reversed axes. Let players set separate comfortable ranges and dead zones. Retain sensitivity per device and mount, then recenter after a steady sample at every start, retry and resume.
2. Prototype rocker steering with low-speed assistance. Start stopped. Use an explicit forward/reverse selector while stationary and a separate hold-to-drive input that brakes on release. Require a reachable control that preserves grip and test it before offering this mode. Pause on signal loss.
3. Evaluate any change in Practice before enabling scored attempts.

## Physical test plan and status

Pending on both platforms. Record phone, OS, build, equipment, mounting angle, permitted posture and result for each test.

1. Confirm mount retention and screen visibility between grips. Verify stable neutral on three consecutive calibrations.
2. In Practice, check each direction separately with small movements, then combine pitch and roll. Record comfortable repeatable ranges, cross-axis drift, steering sign, stopping distance and gear delay. Do not force full travel.
3. Check target hold, a retry, pause and resume, loss of focus and interrupted sensor data. Verify fallback to touch. Stop if the setup shifts or the response is unexpected.
4. Repeat on each equipment and phone combination before upgrading its status. Check mirroring delay separately if used.
